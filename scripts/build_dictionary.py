#!/usr/bin/env python3
"""
Atelier Français — Open-Data CEFR French Dictionary Builder

Builds CEFR-graded French dictionary JSON files (data/dict-A1.json .. dict-C2.json)
by combining:
  1. FLELex / Beacco (CENTAL, UCLouvain) — CEFR A1–C2 levels, POS tags, corpus frequency
  2. vi.wiktionary.org (CC BY-SA 4.0; includes FVDP contributions) — Vietnamese glosses & examples
  3. en.wiktionary.org (CC BY-SA 4.0) — English glosses, gender, register tags, examples
  4. fr.wiktionary.org (CC BY-SA 4.0) — Standardized French IPA pronunciation & register tags

Zero third-party Python dependencies (uses Python 3 standard library only).

Usage:
    python3 scripts/build_dictionary.py --target-imported 428
"""

import argparse
import csv
import io
import json
import os
import re
import socket
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone

# Prefer IPv4 to avoid intermittent IPv6 ENETUNREACH in container environments
_orig_getaddrinfo = socket.getaddrinfo
def _ipv4_getaddrinfo(host, port, family=0, type=0, proto=0, flags=0):
    try:
        res = _orig_getaddrinfo(host, port, socket.AF_INET, type, proto, flags)
        if res:
            return res
    except socket.gaierror:
        pass
    return _orig_getaddrinfo(host, port, family, type, proto, flags)
socket.getaddrinfo = _ipv4_getaddrinfo

USER_AGENT = "AtelierFrancaisDictBuilder/1.0 (https://github.com/KhangOnDaWeb/atelier-francais; educational)"
FLELEX_URL = "https://cental.uclouvain.be/cefrlex/static/resources/fr/FleLex_TT_Beacco.tsv"
LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"]
ALLOWED_TAGS = {"NOM", "VER", "ADJ", "ADV", "INT", "PRP", "KON"}

STOP_LEMMAS = {
    "de", "du", "des", "le", "la", "les", "un", "une", "au", "aux",
    "et", "ou", "où", "en", "à", "a", "y", "ne", "se", "ce", "ci", "là",
    "je", "tu", "il", "elle", "on", "nous", "vous", "ils", "elles",
    "me", "te", "lui", "leur", "moi", "toi", "soi", "eux",
    "mon", "ton", "son", "ma", "ta", "sa", "mes", "tes", "ses", "nos", "vos", "leurs",
    "que", "qui", "quoi", "dont", "si", "ni", "car", "or",
    "être", "avoir", "faire", "aller", "dire", "pouvoir", "savoir", "voir", "venir",
    "plus", "très", "bien", "mal", "pas", "non", "oui", "tout", "tous", "toute",
    "dans", "sur", "sous", "avec", "sans", "pour", "par", "vers", "chez", "entre",
    "mais", "donc", "comme", "quand", "aussi", "ainsi", "alors", "après", "avant",
    "monsieur", "madame", "mademoiselle", "france", "paris", "français", "française",
    "euro", "euros", "janvier", "février", "mars", "avril", "mai", "juin",
    "juillet", "août", "septembre", "octobre", "novembre", "décembre",
    "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche",
    "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix",
    "cent", "mille", "million", "milliard", "premier", "première", "second", "deuxième",
    "troisième", "dernier", "dernière", "autre", "même", "tel", "telle", "quel", "quelle",
    "chaque", "quelque", "plusieurs", "certain", "certaine", "aucun", "aucune",
}

POS_MAP = {
    "NOM": {"vi": "Danh từ", "en": "Noun"},
    "VER": {"vi": "Động từ", "en": "Verb"},
    "ADJ": {"vi": "Tính từ", "en": "Adjective"},
    "ADV": {"vi": "Trạng từ", "en": "Adverb"},
    "INT": {"vi": "Thán từ", "en": "Interjection"},
    "PRP": {"vi": "Giới từ", "en": "Preposition"},
    "KON": {"vi": "Liên từ", "en": "Conjunction"},
}

FAMILIER_TAGS = {
    "informal", "colloquial", "slang", "familiar", "vulgar", "humorous",
    "familier", "argot", "populaire", "thân mật", "lóng", "thông tục", "khẩu ngữ"
}
SOUTENU_TAGS = {
    "formal", "literary", "elevated", "poetic", "archaic", "dated", "learned",
    "soutenu", "littéraire", "didactique", "văn học", "trang trọng", "cổ", "văn chương", "học thuật"
}

VI_SUBSECTION_NAMES = {
    "pron", "noun", "verb", "tr-verb", "intr-verb", "refl-verb", "adj", "adv",
    "prep", "prp", "conj", "con", "int", "interj", "art", "pro", "pronoun",
    "num", "ref", "syn", "ant", "drv", "rel", "etym", "forms", "alt", "note",
    "notes", "usage", "trans", "idioms", "expr", "loc", "abr", "acr", "hom",
    "par", "see", "cf", "quote", "quotes", "desc", "anag", "hyper", "hypo",
    "mero", "holo", "coord", "part", "prefix", "suffix", "affix", "det",
    "phr", "phrase", "prov", "aux-verb", "prop"
}

WORD_RE = re.compile(r"^[a-zàâäçéèêëîïôöùûüÿœæ]+(?:-[a-zàâäçéèêëîïôöùûüÿœæ]+)?$")


def http_get(url: str, timeout: int = 20, retries: int = 3) -> str:
    last_err = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read().decode("utf-8", errors="replace")
        except Exception as e:
            last_err = e
            time.sleep(0.5 * (attempt + 1))
    raise last_err


def load_flelex(cache_dir: str) -> list[dict]:
    os.makedirs(cache_dir, exist_ok=True)
    cache_path = os.path.join(cache_dir, "FleLex_TT_Beacco.tsv")
    if os.path.exists(cache_path):
        with open(cache_path, encoding="utf-8") as f:
            raw = f.read()
    else:
        print(f"Downloading FLELex / Beacco from {FLELEX_URL} ...", flush=True)
        raw = http_get(FLELEX_URL)
        with open(cache_path, "w", encoding="utf-8") as f:
            f.write(raw)
    return list(csv.DictReader(io.StringIO(raw), delimiter="\t"))


def extract_curated_words(data_js_path: str) -> set[str]:
    if not os.path.exists(data_js_path):
        return set()
    with open(data_js_path, encoding="utf-8") as f:
        txt = f.read()
    m = re.search(r"const DICTIONARY = \[(.*?)\n\];", txt, re.S)
    if not m:
        return set()
    curated = set()
    for match in re.finditer(r"id:\s*'[^']+',\s*fr:\s*'([^']+)'", m.group(1)):
        w = match.group(1).strip().lower()
        curated.add(w)
        w_bare = re.sub(r"^(?:se |s'|s’|le |la |les |l'|l’|un |une )", "", w)
        curated.add(w_bare)
    return curated


def fetch_wiktionary_batch(host: str, titles: list[str], cache_dir: str | None = None) -> dict[str, str]:
    """Fetch raw wikitext for up to 50 titles per MediaWiki API request, with disk cache."""
    cache_file = os.path.join(cache_dir, f"{host}_pages.json") if cache_dir else None
    results = {}
    if cache_file and os.path.exists(cache_file):
        with open(cache_file, encoding="utf-8") as f:
            results = json.load(f)

    missing = [t for t in titles if t not in results]
    if missing:
        chunk_size = 50
        for i in range(0, len(missing), chunk_size):
            chunk = missing[i : i + chunk_size]
            q = urllib.parse.quote("|".join(chunk))
            url = (
                f"https://{host}/w/api.php?action=query&titles={q}"
                f"&prop=revisions&rvprop=content&rvslots=main&redirects=1&format=json"
            )
            try:
                data = json.loads(http_get(url))
                pages = data.get("query", {}).get("pages", {})
                found_titles = set()
                for p in pages.values():
                    title = p.get("title")
                    revs = p.get("revisions")
                    if title and revs:
                        txt = revs[0].get("slots", {}).get("main", {}).get("*", "")
                        if txt:
                            results[title] = txt
                            found_titles.add(title)
                for w in chunk:
                    if w not in found_titles and w not in results:
                        results[w] = ""
            except Exception as e:
                print(f"  [warn] {host} batch {i} failed: {e}", file=sys.stderr, flush=True)
            time.sleep(0.08)

        if cache_file:
            os.makedirs(cache_dir, exist_ok=True)
            with open(cache_file, "w", encoding="utf-8") as f:
                json.dump(results, f, ensure_ascii=False)

    return results


def strip_nested_templates(text: str) -> str:
    def repl_simple(m):
        parts = m.group(1).split("|")
        name = parts[0].strip().lower()
        if name in {"gloss", "gl", "qualifier", "qual", "q", "qf", "i"} and len(parts) >= 2:
            val = parts[1].strip()
            return f"({val})" if val else ""
        if name in {"term", "nhãn"} and len(parts) >= 2:
            val = parts[1].strip()
            return f"({val})" if val else ""
        if name in {"l", "link", "m", "mention", "w"}:
            non_kv = [p.strip() for p in parts[1:] if "=" not in p and p.strip()]
            if len(non_kv) >= 3:
                return non_kv[2]
            if len(non_kv) >= 2:
                return non_kv[1]
            if len(non_kv) == 1:
                return non_kv[0]
            return ""
        if name in {"ng", "non-gloss", "non-gloss definition", "n-g"} and len(parts) >= 2:
            return parts[1].strip()
        if name in {"syn", "synonyms", "ant", "antonyms", "lb", "label", "tlb", "cx", "context"}:
            return ""
        return ""

    prev = None
    cur = text
    for _ in range(6):
        if cur == prev:
            break
        prev = cur
        cur = re.sub(r"\{\{([^{}]+)\}\}", repl_simple, cur)
    return cur


def clean_wiki_text(text: str) -> str:
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)
    text = re.sub(r"<ref[^>]*>.*?</ref>", "", text, flags=re.S)
    text = re.sub(r"<ref[^/>]*/>", "", text)
    text = re.sub(r"<[^>]+>", "", text)
    text = strip_nested_templates(text)
    text = re.sub(r"\[\[[^|\]]+\|([^\]]+)\]\]", r"\1", text)
    text = re.sub(r"\[\[([^\]]+)\]\]", r"\1", text)
    text = text.replace("'''", "").replace("''", "")
    text = re.sub(r"\(\s*\)", "", text)
    text = re.sub(r"\s+([,;:.!?])", r"\1", text)
    text = re.sub(r"\s{2,}", " ", text).strip()
    text = text.strip(" ;:,.-—–")
    return text


def is_inflection_only_line(raw_line: str) -> bool:
    low = raw_line.lower()
    bad_markers = [
        "inflection of|", "plural of|", "feminine of|", "feminine singular of|",
        "feminine plural of|", "masculine plural of|", "past participle of|",
        "present participle of|", "conjugation of|", "alternative form of|",
        "alternative spelling of|", "archaic form of|", "obsolete form of|",
        "misspelling of|", "form of|", "third-person singular of|",
        "số nhiều của", "giống cái của", "phân từ quá khứ của", "chia động từ",
        "dạng số nhiều", "dạng giống cái", "dạng chia"
    ]
    return any(b in low for b in bad_markers)


def extract_vi_french_section(wikitext: str) -> str:
    """Extract only the French section ({{-fra-}} or == Tiếng Pháp ==) from vi.wiktionary."""
    m = re.search(r"(?:\{\{-fra-\}\}|==\s*Tiếng Pháp\s*==)", wikitext, re.I)
    if not m:
        return ""
    rest = wikitext[m.end():]
    lines = rest.splitlines()
    out = []
    for line in lines:
        s = line.strip()
        # Stop at next language header == Something == (level 2)
        if re.match(r"^==[^=].*==$", s) and "tiếng pháp" not in s.lower():
            break
        # Stop at another {{-lang-}} template that is not a subsection name
        lm = re.match(r"^\{\{-([a-z0-9-]+)-\}\}", s, re.I)
        if lm:
            code = lm.group(1).lower()
            if code != "fra" and code not in VI_SUBSECTION_NAMES and re.match(r"^[a-z]{2,3}$", code):
                break
        if s.startswith("[[Thể loại:") or s.startswith("[[Category:"):
            continue
        out.append(line)
    return "\n".join(out)


def parse_vi_wiktionary(wikitext: str) -> dict:
    res = {"senses": [], "ipa": "", "example": None, "register": None, "gender": None, "has_fvdp": False}
    if not wikitext:
        return res

    sec = extract_vi_french_section(wikitext)
    if not sec:
        return res

    res["has_fvdp"] = "{{R:FVDP}}" in sec or "FVDP" in sec

    gm = re.search(r"\{\{(?:g-old|fr-noun)\|([mf])(?:\||\}\})", sec)
    if gm:
        res["gender"] = gm.group(1)

    ipa_m = re.search(r"\{\{IPA-old\|([^}|]+)", sec)
    if not ipa_m:
        ipa_m = re.search(r"\{\{IPA4\|fr\|([^}|]+)", sec)
    if ipa_m:
        ipa = ipa_m.group(1).strip()
        if ipa and not ipa.startswith("/") and not ipa.startswith("["):
            ipa = f"/{ipa}/"
        res["ipa"] = ipa

    for line in sec.splitlines():
        s = line.strip()
        if s.startswith("#") and not s.startswith("#:") and not s.startswith("##") and not s.startswith("#*"):
            raw = s[1:].strip()
            if not raw or is_inflection_only_line(raw):
                continue
            # Only set register from the primary (first) sense
            if len(res["senses"]) == 0:
                low = raw.lower()
                for tag in FAMILIER_TAGS:
                    if tag in low:
                        res["register"] = "familier"
                        break
                if not res["register"]:
                    for tag in SOUTENU_TAGS:
                        if tag in low:
                            res["register"] = "soutenu"
                            break
            cleaned = clean_wiki_text(raw)
            if len(cleaned) >= 2 and "{" not in cleaned and "}" not in cleaned and "[" not in cleaned:
                if len(cleaned) > 125:
                    cut = cleaned[:125].rsplit(";", 1)[0]
                    if len(cut) < 35:
                        cut = cleaned[:125].rsplit(",", 1)[0]
                    cleaned = cut.strip(" ;,.")
                if cleaned and cleaned not in res["senses"]:
                    res["senses"].append(cleaned)
        elif s.startswith("#:") and res["example"] is None:
            ex_m = re.match(r"#:\s*'{2,5}(.+?)'{2,5}\s*[—–-]\s*(.+)$", s)
            if ex_m:
                fr_ex = clean_wiki_text(ex_m.group(1))
                vi_ex = clean_wiki_text(ex_m.group(2))
                if (
                    10 <= len(fr_ex) <= 115
                    and 5 <= len(vi_ex) <= 125
                    and " " in fr_ex
                    and "{" not in fr_ex
                    and "{" not in vi_ex
                ):
                    if fr_ex[0].islower():
                        fr_ex = fr_ex[0].upper() + fr_ex[1:]
                    if vi_ex[0].islower():
                        vi_ex = vi_ex[0].upper() + vi_ex[1:]
                    res["example"] = {"fr": fr_ex, "vi": vi_ex}
        if len(res["senses"]) >= 3 and res["example"] is not None:
            break
    return res


def parse_en_wiktionary(wikitext: str) -> dict:
    res = {"senses": [], "gender": None, "register": None, "example": None}
    if not wikitext:
        return res

    m = re.search(r"==\s*French\s*==(.*?)(?:\n==[^=]|\Z)", wikitext, re.S)
    if not m:
        return res
    sec = m.group(1)

    gm = re.search(r"\{\{fr-noun\|([mf])(?:\||\}\})", sec)
    if gm:
        res["gender"] = gm.group(1)

    pos_headers = {"noun", "verb", "adjective", "adverb", "interjection", "preposition", "conjunction"}
    in_pos = False
    for line in sec.splitlines():
        s = line.strip()
        hm = re.match(r"^===+\s*([^=]+?)\s*===+$", s)
        if hm:
            hname = hm.group(1).strip().lower()
            in_pos = hname in pos_headers
            continue
        if not in_pos:
            continue

        if s.startswith("#") and not s.startswith("#:") and not s.startswith("##") and not s.startswith("#*"):
            raw = s[1:].strip()
            if not raw or is_inflection_only_line(raw):
                continue
            if len(res["senses"]) == 0:
                for lbm in re.finditer(r"\{\{(?:lb|label)\|fr\|([^}]+)\}\}", raw, re.I):
                    labels = {x.strip().lower() for x in lbm.group(1).split("|")}
                    if labels & FAMILIER_TAGS:
                        res["register"] = "familier"
                    elif labels & SOUTENU_TAGS and not res["register"]:
                        res["register"] = "soutenu"
            cleaned = clean_wiki_text(raw)
            if len(cleaned) >= 2 and "{" not in cleaned and "}" not in cleaned and "[" not in cleaned:
                if len(cleaned) > 125:
                    cut = cleaned[:125].rsplit(";", 1)[0]
                    if len(cut) < 35:
                        cut = cleaned[:125].rsplit(",", 1)[0]
                    cleaned = cut.strip(" ;,.")
                if cleaned and cleaned not in res["senses"]:
                    res["senses"].append(cleaned)
        elif s.startswith("#:") and res["example"] is None:
            ux = re.search(r"\{\{ux\|fr\|([^|}]+)\|([^|}]+)", s)
            if ux:
                fr_ex = clean_wiki_text(ux.group(1))
                en_ex = clean_wiki_text(ux.group(2))
                if (
                    10 <= len(fr_ex) <= 115
                    and 5 <= len(en_ex) <= 125
                    and " " in fr_ex
                    and "=" not in fr_ex
                    and "=" not in en_ex
                ):
                    res["example"] = {"fr": fr_ex, "en": en_ex}
        if len(res["senses"]) >= 3 and res["example"] is not None:
            break
    return res


def parse_fr_wiktionary(wikitext: str, word: str = "") -> dict:
    res = {"ipa": "", "register": None}
    if not wikitext:
        return res
    m = re.search(r"\{\{langue\|fr\}\}(.*?)(?:\n==\s*\{\{langue\||\Z)", wikitext, re.S)
    sec = m.group(1) if m else wikitext

    def valid_ipa(val: str) -> bool:
        v = val.strip()
        return bool(v) and not v.startswith("-") and not v.endswith("-") and "ˈ" not in v

    pron_pat = r"\{\{(?:pron|pron-rimes)\|([^|}]+)(?:\|[^|}]+)*\|fr(?:\||\})"

    # 1. Prefer headword line: '''word''' ... {{pron|...|fr}}
    ipa_val = ""
    if word:
        hm = re.search(rf"'''{re.escape(word)}'''[^\n]*" + pron_pat, sec, re.I)
        if hm and valid_ipa(hm.group(1)):
            ipa_val = hm.group(1).strip()

    # 2. Fallback to === {{S|prononciation}} === section
    if not ipa_val:
        pm_sec = re.search(r"\{\{S\|prononciation\}\}(.*?)(?:\n===|\Z)", sec, re.S | re.I)
        if pm_sec:
            for cand in re.findall(pron_pat, pm_sec.group(1)):
                if valid_ipa(cand):
                    ipa_val = cand.strip()
                    break

    # 3. Last fallback: any non-affix {{pron|...|fr}}
    if not ipa_val:
        for cand in re.findall(pron_pat, sec):
            if valid_ipa(cand):
                ipa_val = cand.strip()
                break

    if ipa_val:
        res["ipa"] = f"/{ipa_val}/"

    # Check only first definition line for register
    for line in sec.splitlines():
        s = line.strip()
        if s.startswith("#") and not s.startswith("#:") and not s.startswith("#*"):
            low = s.lower()
            if "{{familier|fr" in low or "{{argot|fr" in low or "{{populaire|fr" in low:
                res["register"] = "familier"
            elif "{{soutenu|fr" in low or "{{littéraire|fr" in low:
                res["register"] = "soutenu"
            break
    return res


def make_slug(word: str, level: str) -> str:
    slug = urllib.parse.quote(word.lower(), safe="").replace("%", "")
    return f"flelex-{level.lower()}-{slug}"


def build(target_imported: int, repo_dir: str, cache_dir: str):
    curated = extract_curated_words(os.path.join(repo_dir, "data.js"))
    print(f"Found {len(curated)} existing curated forms in data.js (will skip duplicates).", flush=True)

    rows = load_flelex(cache_dir)
    print(f"Loaded {len(rows)} FLELex / Beacco entries.", flush=True)

    best_by_word = {}
    for r in rows:
        w = r["word"].strip().lower()
        tag = r["tag"].strip()
        lv = r["level"].strip()
        if lv not in LEVELS or tag not in ALLOWED_TAGS:
            continue
        if len(w) < 2 or not WORD_RE.match(w):
            continue
        if w in curated or w in STOP_LEMMAS:
            continue
        try:
            freq = float(r.get("freq_total") or 0.0)
        except ValueError:
            freq = 0.0
        if freq <= 0:
            continue
        prev = best_by_word.get(w)
        if prev is None or freq > prev["freq"]:
            best_by_word[w] = {"word": w, "tag": tag, "level": lv, "freq": freq}

    by_level = {lv: [] for lv in LEVELS}
    for item in best_by_word.values():
        by_level[item["level"]].append(item)
    for lv in LEVELS:
        by_level[lv].sort(key=lambda x: x["freq"], reverse=True)
        print(f"  Candidates {lv}: {len(by_level[lv])}", flush=True)

    base_q = target_imported // len(LEVELS)
    rem = target_imported % len(LEVELS)
    quotas = {lv: base_q + (1 if idx < rem else 0) for idx, lv in enumerate(LEVELS)}
    print("Per-level import quotas:", quotas, flush=True)

    pool = []
    for lv in LEVELS:
        take = min(len(by_level[lv]), max(quotas[lv] * 2 + 40, 150))
        pool.extend(by_level[lv][:take])

    all_words = [x["word"] for x in pool]
    print(f"Fetching Wiktionary metadata for {len(all_words)} candidate lemmas...", flush=True)

    vi_pages = fetch_wiktionary_batch("vi.wiktionary.org", all_words, cache_dir)
    print(f"  vi.wiktionary.org cached/fetched: {sum(1 for w in all_words if vi_pages.get(w))}", flush=True)
    en_pages = fetch_wiktionary_batch("en.wiktionary.org", all_words, cache_dir)
    print(f"  en.wiktionary.org cached/fetched: {sum(1 for w in all_words if en_pages.get(w))}", flush=True)
    fr_pages = fetch_wiktionary_batch("fr.wiktionary.org", all_words, cache_dir)
    print(f"  fr.wiktionary.org cached/fetched: {sum(1 for w in all_words if fr_pages.get(w))}", flush=True)

    out_dir = os.path.join(repo_dir, "data")
    os.makedirs(out_dir, exist_ok=True)

    manifest_counts = {}
    total_written = 0
    reg_counts = {"familier": 0, "courant": 0, "soutenu": 0}
    with_examples = 0

    for lv in LEVELS:
        selected = []
        candidates = [x for x in pool if x["level"] == lv]
        for cand in candidates:
            if len(selected) >= quotas[lv]:
                break
            w = cand["word"]
            vi_p = parse_vi_wiktionary(vi_pages.get(w, ""))
            en_p = parse_en_wiktionary(en_pages.get(w, ""))
            fr_p = parse_fr_wiktionary(fr_pages.get(w, ""), w)

            if not vi_p["senses"] or not en_p["senses"]:
                continue

            ipa = fr_p["ipa"] or vi_p["ipa"] or ""
            if not ipa:
                continue

            register = en_p["register"] or fr_p["register"] or vi_p["register"] or "courant"
            reg_counts[register] += 1

            gender = en_p["gender"] or vi_p["gender"]
            pos_base = POS_MAP.get(cand["tag"], {"vi": "Từ vựng", "en": "Word"})
            pos = dict(pos_base)
            if cand["tag"] == "NOM" and gender in {"m", "f"}:
                if gender == "m":
                    pos = {"vi": "Danh từ (giống đực)", "en": "Noun (m.)"}
                else:
                    pos = {"vi": "Danh từ (giống cái)", "en": "Noun (f.)"}

            example = None
            if vi_p["example"]:
                example = {
                    "fr": vi_p["example"]["fr"],
                    "vi": vi_p["example"]["vi"],
                    "en": "",
                }
            elif en_p["example"]:
                example = {
                    "fr": en_p["example"]["fr"],
                    "vi": "",
                    "en": en_p["example"]["en"],
                }
            if example:
                with_examples += 1

            w_enc = urllib.parse.quote(w)
            entry = {
                "id": make_slug(w, lv),
                "fr": w,
                "ipa": ipa,
                "level": lv,
                "register": register,
                "pos": pos,
                "vi": vi_p["senses"][0],
                "en": en_p["senses"][0],
                "sensesVi": vi_p["senses"][:3],
                "sensesEn": en_p["senses"][:3],
                "freq": round(cand["freq"], 2),
                "curated": False,
                "source": {
                    "cefr": "FLELex / Beacco (UCLouvain)",
                    "dictVi": "Wiktionary (vi)" + (" · FVDP" if vi_p["has_fvdp"] else ""),
                    "dictEn": "Wiktionary (en)",
                    "ipa": "Wiktionary (fr)" if fr_p["ipa"] else "Wiktionary (vi)",
                    "license": "CC BY-SA 4.0",
                    "viUrl": f"https://vi.wiktionary.org/wiki/{w_enc}#Tiếng_Pháp",
                    "enUrl": f"https://en.wiktionary.org/wiki/{w_enc}#French",
                },
            }
            if example:
                entry["example"] = example
            selected.append(entry)

        out_path = os.path.join(out_dir, f"dict-{lv}.json")
        payload = {
            "level": lv,
            "count": len(selected),
            "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
            "sources": {
                "cefr": "FLELex / Beacco (CENTAL, UCLouvain)",
                "definitions": "Wiktionary (vi.wiktionary.org, en.wiktionary.org, fr.wiktionary.org)",
                "license": "CC BY-SA 4.0 (Wiktionary) & research/teaching use (FLELex)",
            },
            "entries": selected,
        }
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(payload, f, ensure_ascii=False, separators=(",", ":"))
        manifest_counts[lv] = len(selected)
        total_written += len(selected)
        print(f"  Wrote {out_path}: {len(selected)} entries ({os.path.getsize(out_path)//1024} KB)", flush=True)

    manifest = {
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "totalImported": total_written,
        "byLevel": manifest_counts,
        "registers": reg_counts,
        "withExamples": with_examples,
        "citations": [
            {
                "name": "FLELex / Beacco (UCLouvain)",
                "url": "https://cental.uclouvain.be/cefrlex/flelex/",
                "citation": "François, T., Gala, N., Watrin, P. & Fairon, C. (2014). FLELex: a graded lexical resource for French foreign learners. LREC 2014. / Pintard, A. & François, T. (2020). READI Workshop, pp. 85–92.",
                "license": "Free for research & teaching (attribution required)",
            },
            {
                "name": "Wiktionary (vi, en, fr)",
                "url": "https://vi.wiktionary.org/",
                "citation": "Wiktionary contributors (vi.wiktionary.org, en.wiktionary.org, fr.wiktionary.org). Vietnamese French entries incorporate data from the Free Vietnamese Dictionary Project (Hồ Ngọc Đức).",
                "license": "CC BY-SA 4.0",
            },
        ],
    }
    manifest_path = os.path.join(out_dir, "dict-manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, ensure_ascii=False, indent=2)

    print(f"\nDone! Total imported entries: {total_written} (+ 72 curated = {total_written + 72} total)", flush=True)
    print(f"Registers: {reg_counts} | With examples: {with_examples}", flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--target-imported", type=int, default=428, help="Number of imported words (default 428 + 72 curated = 500)")
    parser.add_argument("--repo-dir", default=os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    parser.add_argument("--cache-dir", default="/tmp/atelier_dict_cache")
    args = parser.parse_args()
    build(args.target_imported, args.repo_dir, args.cache_dir)


if __name__ == "__main__":
    main()
