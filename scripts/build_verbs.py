#!/usr/bin/env python3
"""
Atelier Français — French Verbs & Conjugation Builder

Builds data/verbs.json containing:
  1. 30 essential curated CEFR A1 French verbs (with VI/EN learner tips & examples)
  2. ~40 additional CEFR A2–C1 French verbs selected from FLELex / Beacco (UCLouvain)

All conjugation tables (7 tenses × all subject pronouns + IPA), auxiliaries, and
verb groups are pulled directly from fr.wiktionary.org (Conjugaison:français/{verb}),
combined with VI/EN meanings from vi.wiktionary.org & en.wiktionary.org (CC BY-SA 4.0).

Zero third-party dependencies (Python 3 standard library only).
"""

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
from html.parser import HTMLParser

# Prefer IPv4 in container environments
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

USER_AGENT = "AtelierFrancaisVerbBuilder/1.0 (https://github.com/KhangOnDaWeb/atelier-francais; educational)"
FLELEX_URL = "https://cental.uclouvain.be/cefrlex/static/resources/fr/FleLex_TT_Beacco.tsv"

# 30 essential CEFR A1 French verbs with curated learner notes & examples
CURATED_A1_VERBS = [
    ("être", "là, ở, thì (động từ to be)", "to be",
     "Động từ quan trọng nhất tiếng Pháp, vừa mang nghĩa 'là/ở' vừa làm trợ động từ ở Passé composé cho nhóm động từ di chuyển & phản thân.",
     "The most essential French verb; serves both as 'to be' and as auxiliary in Passé composé for motion & reflexive verbs.",
     "Je suis étudiant à Hanoï et nous sommes très heureux.", "Tôi là sinh viên ở Hà Nội và chúng tôi rất vui.", "I am a student in Hanoi and we are very happy."),
    ("avoir", "có", "to have",
     "Dùng để chỉ sự sở hữu, nói tuổi (J’ai 20 ans), cảm giác (avoir faim/soif) và làm trợ động từ chính cho Passé composé.",
     "Expresses possession, age (J’ai 20 ans), states (avoir faim/soif), and serves as the primary Passé composé auxiliary.",
     "J’ai un cours de français aujourd’hui.", "Hôm nay tôi có một tiết học tiếng Pháp.", "I have a French class today."),
    ("faire", "làm, thực hiện", "to do, to make",
     "Động từ đa năng: dùng cho thời tiết (Il fait beau), thể thao (faire du sport), hoạt động hằng ngày. Chú ý 'vous faites' (không phải faisez!).",
     "Highly versatile: weather (Il fait beau), sports (faire du sport), daily tasks. Watch irregular 'vous faites'!",
     "Qu’est-ce que vous faites ce week-end ?", "Cuối tuần này bạn làm gì?", "What are you doing this weekend?"),
    ("aller", "đi", "to go",
     "Kết thúc bằng -er nhưng thuộc Nhóm 3 bất quy tắc! Dùng với động từ nguyên thể để tạo Tương lai gần (Je vais manger) và chia với trợ động từ 'être'.",
     "Ends in -er yet is irregular (Group 3)! Forms near future (Je vais manger) and uses 'être' in Passé composé.",
     "Nous allons au café après le travail.", "Chúng tôi đi quán cà phê sau giờ làm.", "We are going to the café after work."),
    ("pouvoir", "có thể", "to be able to, can",
     "Động từ khuyết thiếu đứng trước động từ nguyên thể. Trong câu hỏi lịch sự trang trọng, 'je peux' đổi thành 'puis-je'.",
     "Modal verb followed by an infinitive. In formal questions, 'je peux' inverts to 'puis-je'.",
     "Pouvez-vous répéter plus lentement, s’il vous plaît ?", "Bạn có thể nhắc lại chậm hơn được không?", "Could you repeat more slowly, please?"),
    ("vouloir", "muốn", "to want",
     "Ở thì Hiện tại ('je veux') khá trực diện; khi gọi món hay nhờ vả nên dùng Conditionnel ('je voudrais') cho lịch sự.",
     "Present 'je veux' can sound blunt; use Conditionnel 'je voudrais' when ordering or making polite requests.",
     "Je voudrais un croissant et un café au lait.", "Tôi muốn một bánh sừng bò và một ly cà phê sữa.", "I would like a croissant and a café au lait."),
    ("devoir", "phải, cần phải; nợ", "must, to have to; to owe",
     "Diễn tả nghĩa vụ hoặc sự suy đoán. Ở Conditionnel ('je devrais') mang nghĩa 'nên' (should).",
     "Expresses obligation or probability. In Conditionnel ('je devrais'), it means 'should'.",
     "Je dois finir mes devoirs avant demain.", "Tôi phải làm xong bài tập trước ngày mai.", "I have to finish my homework before tomorrow."),
    ("savoir", "biết (kiến thức, kỹ năng)", "to know (facts, how to)",
     "Dùng cho thông tin/sự việc hoặc kỹ năng (savoir nager = biết bơi); khác với 'connaître' (quen biết người/nơi chốn).",
     "Used for facts or skills (savoir nager = know how to swim), distinct from 'connaître' (familiarity with people/places).",
     "Tu sais parler français et anglais ?", "Bạn biết nói tiếng Pháp và tiếng Anh không?", "Do you know how to speak French and English?"),
    ("venir", "đến, tới", "to come",
     "Chia Passé composé với trợ động từ 'être'. Cấu trúc 'venir de + nguyên thể' diễn tả hành động vừa mới xảy ra (Je viens d’arriver).",
     "Takes 'être' in Passé composé. 'Venir de + infinitive' expresses the recent past ('just did').",
     "Ils viennent de Paris pour les vacances.", "Họ từ Paris đến cho kỳ nghỉ.", "They are coming from Paris for the holidays."),
    ("dire", "nói, kể, bảo", "to say, to tell",
     "Chú ý dạng bất quy tắc ở ngôi 'vous' thì Hiện tại: 'vous dites' (không phải disez!).",
     "Watch the irregular 'vous' form in the present tense: 'vous dites' (never disez!).",
     "Comment dit-on ce mot en français ?", "Từ này trong tiếng Pháp nói thế nào?", "How do you say this word in French?"),
    ("voir", "thấy, nhìn thấy, gặp", "to see",
     "Phân biệt với 'regarder' (chủ động xem/ngắm): 'voir' là thị giác tự nhiên nhìn thấy hoặc hẹn gặp ai đó.",
     "Distinct from 'regarder' (actively watching): 'voir' means perceiving visually or meeting someone.",
     "Je vois mes amis français ce soir.", "Tối nay tôi gặp mấy người bạn Pháp.", "I am seeing my French friends tonight."),
    ("prendre", "lấy, cầm, bắt (xe), dùng (bữa)", "to take, to have (food/drink)",
     "Dùng cực nhiều trong đời sống: prendre le métro (đi tàu điện), prendre un café (uống cà phê), prendre son temps.",
     "Essential everyday verb: prendre le métro (take the subway), prendre un café (have coffee), prendre son temps.",
     "Nous prenons le bus pour aller à l’école.", "Chúng tôi đi xe buýt để đến trường.", "We take the bus to go to school."),
    ("parler", "nói, nói chuyện", "to speak, to talk",
     "Động từ mẫu mực của Nhóm 1 (-er). Nắm vững đuôi -e, -es, -e, -ons, -ez, -ent là chia được hàng nghìn động từ -er khác!",
     "Model Group 1 (-er) verb. Master endings -e, -es, -e, -ons, -ez, -ent to conjugate thousands of French verbs!",
     "Elle parle couramment trois langues.", "Cô ấy nói trôi chảy ba ngôn ngữ.", "She speaks three languages fluently."),
    ("aimer", "thích, yêu", "to like, to love",
     "Nhóm 1 (-er) chuẩn, bắt đầu bằng nguyên âm nên 'je' rút gọn thành 'j’aime'. Thêm 'bien' (j’aime bien) để diễn đạt 'thích' (không phải yêu).",
     "Regular Group 1 verb with vowel elision ('j’aime'). Add 'bien' ('j’aime bien') to soften 'love' into 'like'.",
     "J’aime beaucoup la cuisine française.", "Tôi rất thích ẩm thực Pháp.", "I really like French cuisine."),
    ("habiter", "sống, cư trú", "to live, to reside",
     "Chữ 'h' câm nên 'je' luôn rút gọn thành 'j’habite'. Thường đi với 'à' (thành phố) hoặc 'en/au' (quốc gia).",
     "Mute 'h' causes elision ('j’habite'). Pairs with 'à' (cities) or 'en/au' (countries).",
     "J’habite à Hô-Chi-Minh-Ville depuis deux ans.", "Tôi sống ở TP.HCM được hai năm rồi.", "I have been living in Ho Chi Minh City for two years."),
    ("travailler", "làm việc, học tập chăm chỉ", "to work",
     "Động từ Nhóm 1 (-er) đều đặn. Trong tiếng Pháp học đường, 'travailler' còn có nghĩa là học bài / ôn bài.",
     "Regular Group 1 (-er) verb. In school contexts, 'travailler' also means studying or doing coursework.",
     "Vous travaillez dans quelle entreprise ?", "Bạn làm việc ở công ty nào?", "Which company do you work at?"),
    ("étudier", "học, nghiên cứu", "to study",
     "Nhóm 1 (-er). Chú ý ở Imparfait và Subjonctif ngôi nous/vous có hai chữ i liền nhau: 'nous étudiions', 'vous étudiiez'.",
     "Group 1 (-er). Note the double 'i' in Imparfait & Subjonctif for nous/vous: 'nous étudiions', 'vous étudiiez'.",
     "J’étudie le français tous les matins.", "Tôi học tiếng Pháp vào mỗi buổi sáng.", "I study French every morning."),
    ("manger", "ăn", "to eat",
     "Động từ đuôi -ger thuộc Nhóm 1: giữ thêm chữ 'e' trước đuôi -ons và -a để giữ âm /ʒ/ mềm: 'nous mangeons', 'je mangeais'.",
     "Group 1 -ger verb: keeps an extra 'e' before -ons/-a to preserve soft /ʒ/: 'nous mangeons', 'je mangeais'.",
     "Nous mangeons ensemble à midi.", "Chúng tôi ăn trưa cùng nhau vào buổi trưa.", "We eat together at noon."),
    ("boire", "uống", "to drink",
     "Nhóm 3 bất quy tắc: gốc chuyển từ 'boi-' (je bois) sang 'buv-' (nous buvons, vous buvez) và 'boiv-' (ils boivent).",
     "Irregular Group 3: stem shifts between 'boi-' (je bois), 'buv-' (nous buvons), and 'boiv-' (ils boivent).",
     "Tu bois du thé ou du café le matin ?", "Buổi sáng bạn uống trà hay cà phê?", "Do you drink tea or coffee in the morning?"),
    ("écouter", "lắng nghe, nghe", "to listen to",
     "Nhóm 1 (-er) có tân ngữ trực tiếp (không cần giới từ 'à': écouter de la musique = nghe nhạc). Khác với 'entendre' (nghe thấy thụ động).",
     "Regular Group 1 taking a direct object (no 'to': écouter de la musique). Distinct from passive 'entendre' (to hear).",
     "J’écoute un podcast en français chaque soir.", "Mỗi tối tôi nghe một podcast tiếng Pháp.", "I listen to a French podcast every evening."),
    ("regarder", "xem, nhìn, ngắm", "to watch, to look at",
     "Nhóm 1 (-er), đi trực tiếp với tân ngữ (không cần 'at': regarder un film = xem phim).",
     "Regular Group 1 taking a direct object (no preposition: regarder un film = watch a movie).",
     "Ils regardent un film français avec des sous-titres.", "Họ đang xem một bộ phim Pháp có phụ đề.", "They are watching a French film with subtitles."),
    ("lire", "đọc", "to read",
     "Nhóm 3 bất quy tắc: số ít 'je lis, tu lis, il lit', số nhiều thêm âm /z/ 'nous lisons, vous lisez, ils lisent'; phân từ quá khứ 'lu'.",
     "Irregular Group 3: singular 'lis/lit', plural adds -s- ('lisons/lisez/lisent'); past participle 'lu'.",
     "Je lis un article très intéressant.", "Tôi đang đọc một bài báo rất thú vị.", "I am reading a very interesting article."),
    ("écrire", "viết", "to write",
     "Nhóm 3 bất quy tắc: số nhiều thêm 'v' ('nous écrivons, vous écrivez, ils écrivent'); phân từ quá khứ 'écrit'.",
     "Irregular Group 3: plural adds 'v' ('nous écrivons, vous écrivez, ils écrivent'); past participle 'écrit'.",
     "J’écris un message à mon professeur.", "Tôi viết một tin nhắn cho thầy giáo của mình.", "I am writing a message to my teacher."),
    ("dormir", "ngủ", "to sleep",
     "Nhóm 3 (đuôi -ir nhưng không chia như finir): bỏ chữ 'm' ở số ít ('je dors, tu dors, il dort') và giữ 'm' ở số nhiều ('nous dormons').",
     "Group 3 (-ir without -iss-): drops 'm' in singular ('je dors, tu dors, il dort') and keeps it in plural ('nous dormons').",
     "Il dort huit heures par nuit.", "Anh ấy ngủ tám tiếng mỗi đêm.", "He sleeps eight hours a night."),
    ("partir", "rời đi, khởi hành", "to leave, to depart",
     "Nhóm 3, chia Passé composé với 'être' (Je suis parti(e)). Bỏ chữ 't' ở số ít Hiện tại ('je pars') và giữ ở số nhiều ('nous partons').",
     "Group 3 taking 'être' in Passé composé (Je suis parti(e)). Drops 't' in singular present ('je pars').",
     "Le train part à huit heures précises.", "Chuyến tàu khởi hành đúng tám giờ.", "The train leaves at eight o'clock sharp."),
    ("sortir", "ra ngoài, đi chơi; lấy ra", "to go out; to take out",
     "Khi mang nghĩa 'ra ngoài' (nội động từ), chia Passé composé với 'être' (Je suis sorti). Khi có tân ngữ trực tiếp ('sortir le chien'), dùng 'avoir'.",
     "Uses 'être' when intransitive ('go out': Je suis sorti), and 'avoir' when transitive ('take out').",
     "On sort dîner au restaurant samedi soir ?", "Tối thứ Bảy tụi mình ra ngoài ăn nhà hàng nhé?", "Shall we go out for dinner on Saturday night?"),
    ("mettre", "đặt, để; mặc (quần áo)", "to put, to place; to wear/put on",
     "Nhóm 3 rất hay dùng: mettre la table (dọn bàn), mettre un manteau (mặc áo khoác), mettre du temps (mất thời gian). Phân từ quá khứ 'mis'.",
     "Very common Group 3: mettre la table (set the table), mettre un manteau (put on a coat). Past participle 'mis'.",
     "Je mets mon manteau parce qu’il fait froid.", "Tôi mặc áo khoác vào vì trời lạnh.", "I put on my coat because it is cold."),
    ("donner", "cho, tặng, đưa", "to give",
     "Động từ Nhóm 1 (-er) chuẩn, cấu trúc phổ biến 'donner quelque chose à quelqu’un' (đưa cái gì cho ai).",
     "Regular Group 1 (-er), commonly used as 'donner quelque chose à quelqu’un' (give something to someone).",
     "Tu peux me donner ton numéro de téléphone ?", "Bạn có thể cho mình số điện thoại của bạn không?", "Can you give me your phone number?"),
    ("comprendre", "hiểu", "to understand",
     "Chia y hệt động từ 'prendre' (je comprends, nous comprenons, ils comprennent; phân từ quá khứ 'compris').",
     "Conjugated identically to 'prendre' (je comprends, nous comprenons, ils comprennent; past participle 'compris').",
     "Je comprends mieux la grammaire maintenant.", "Bây giờ tôi hiểu ngữ pháp rõ hơn rồi.", "I understand the grammar better now."),
    ("finir", "kết thúc, hoàn thành", "to finish, to end",
     "Động từ mẫu mực của Nhóm 2 (-ir có thêm '-iss-' ở số nhiều: 'nous finissons, vous finissez, ils finissent').",
     "Model Group 2 (-ir) verb inserting '-iss-' in plural forms: 'nous finissons, vous finissez, ils finissent'.",
     "Nous finissons le cours à dix-sept heures.", "Chúng tôi kết thúc buổi học lúc 17 giờ.", "We finish class at 5 PM."),
]

# Extra A2–C1 candidate verbs (reputable FLELex-graded verbs)
EXTRA_VERB_LIST = [
    # A2
    "acheter", "appeler", "arriver", "attendre", "chercher", "choisir",
    "commencer", "connaître", "croire", "demander", "descendre", "devenir",
    "entendre", "entrer", "essayer", "fermer", "jouer", "laisser",
    "monter", "ouvrir", "payer", "penser", "perdre", "porter",
    "préférer", "recevoir", "répondre", "rester", "réussir", "revenir",
    # B1 / B2 / C1
    "sentir", "servir", "suivre", "tenir", "tomber", "trouver",
    "vendre", "vivre", "voyager", "réfléchir", "rendre", "envoyer",
    "courir", "offrir", "souhaiter", "craindre", "convaincre", "résoudre",
    "entreprendre", "acquérir"
]


class ConjugationTableParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.events = []
        self.in_h = False
        self.h_buf = []
        self.stack = []

    def handle_starttag(self, tag, attrs):
        if tag in ("h2", "h3", "h4"):
            self.in_h = True
            self.h_buf = []
        elif tag == "table":
            self.stack.append({"rows": [], "cur_row": None, "cur_cell": None})
        elif self.stack and tag == "tr":
            self.stack[-1]["cur_row"] = []
        elif self.stack and tag in ("td", "th") and self.stack[-1]["cur_row"] is not None:
            self.stack[-1]["cur_cell"] = []

    def handle_endtag(self, tag):
        if tag in ("h2", "h3", "h4") and self.in_h:
            self.in_h = False
            self.events.append(("h", "".join(self.h_buf).strip()))
        elif self.stack and tag in ("td", "th") and self.stack[-1]["cur_cell"] is not None:
            txt = re.sub(r"\s+", " ", "".join(self.stack[-1]["cur_cell"]).replace("\xa0", " ")).strip()
            self.stack[-1]["cur_row"].append(txt)
            self.stack[-1]["cur_cell"] = None
        elif self.stack and tag == "tr" and self.stack[-1]["cur_row"] is not None:
            if any(self.stack[-1]["cur_row"]):
                self.stack[-1]["rows"].append(self.stack[-1]["cur_row"])
            self.stack[-1]["cur_row"] = None
        elif tag == "table" and self.stack:
            t = self.stack.pop()
            self.events.append(("table", t["rows"]))

    def handle_data(self, data):
        if self.in_h:
            self.h_buf.append(data)
        if self.stack and self.stack[-1]["cur_cell"] is not None:
            self.stack[-1]["cur_cell"].append(data)


def http_get(url: str, timeout: int = 20, retries: int = 3) -> str:
    last_err = None
    for attempt in range(retries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read().decode("utf-8", errors="replace")
        except Exception as e:
            last_err = e
            time.sleep(0.4 * (attempt + 1))
    raise last_err


def clean_ipa_str(parts: list[str]) -> str:
    raw = " ".join(p for p in parts if p).strip()
    raw = raw.replace("\\", "").strip()
    raw = re.sub(r"\s+", " ", raw)
    raw = re.sub(r"‿\s+", "‿", raw)
    return f"/{raw}/" if raw else ""


def join_pron_form(pron: str, form: str) -> str:
    pron = pron.strip()
    form = form.strip()
    if not pron:
        return form
    if pron.endswith("’") or pron.endswith("'"):
        return f"{pron}{form}"
    return f"{pron} {form}"


def split_compound_subject(subj_aux: str, participle: str):
    """Split 'j’ai' + 'mangé' -> ('j’', 'ai mangé', 'j’ai mangé') or 'il/elle/on est' + 'allé' -> ('il/elle/on', 'est allé', ...)."""
    s = subj_aux.strip()
    part = participle.strip()
    for pat in [
        r"^(qu’il/elle/on|qu’ils/elles|que j’|que je|que tu|que nous|que vous)\s+(.+)$",
        r"^(il/elle/on|ils/elles|nous|vous|tu|je)\s+(.+)$",
        r"^(j’|j')(.+)$",
    ]:
        m = re.match(pat, s, re.I)
        if m:
            pron = m.group(1).strip()
            aux_form = m.group(2).strip()
            form = f"{aux_form} {part}".strip()
            return pron, form, join_pron_form(pron, form)
    return "", f"{s} {part}".strip(), f"{s} {part}".strip()


def normalize_tense_rows(rows: list[list[str]], is_compound: bool = False, is_imperative: bool = False) -> list[dict]:
    out = []
    imp_labels = ["(tu)", "(nous)", "(vous)"]
    for idx, row in enumerate(rows):
        if len(row) < 2:
            continue
        if is_imperative:
            form = row[1].strip() if row[0] == "" else row[0].strip()
            ipa = clean_ipa_str(row[2:] if row[0] == "" else row[1:])
            if not form or form == "—":
                continue
            out.append({
                "pron": imp_labels[idx] if idx < len(imp_labels) else "",
                "form": form,
                "full": form,
                "ipa": ipa,
            })
        elif is_compound:
            pron, form, full = split_compound_subject(row[0], row[1])
            ipa = clean_ipa_str(row[2:])
            out.append({"pron": pron, "form": form, "full": full, "ipa": ipa})
        else:
            pron = row[0].strip()
            form = row[1].strip()
            ipa = clean_ipa_str(row[2:])
            out.append({
                "pron": pron,
                "form": form,
                "full": join_pron_form(pron, form),
                "ipa": ipa,
            })
    return out


def fetch_conjugation_from_fr_wikt(verb: str, cache_dir: str) -> dict | None:
    os.makedirs(cache_dir, exist_ok=True)
    safe_name = urllib.parse.quote(verb, safe="")
    cache_path = os.path.join(cache_dir, f"conj_{safe_name}.html")
    if os.path.exists(cache_path):
        with open(cache_path, encoding="utf-8") as f:
            html = f.read()
    else:
        page = urllib.parse.quote(f"Conjugaison:français/{verb}")
        url = f"https://fr.wiktionary.org/w/api.php?action=parse&page={page}&prop=text&redirects=1&format=json"
        data = json.loads(http_get(url))
        if "error" in data or "parse" not in data:
            return None
        html = data["parse"]["text"]["*"]
        with open(cache_path, "w", encoding="utf-8") as f:
            f.write(html)
        time.sleep(0.08)

    # Detect verb group from intro text
    intro_plain = re.sub(r"<[^>]+>", " ", html[:3500]).lower()
    if "premier groupe" in intro_plain or "1er groupe" in intro_plain:
        group = 1
    elif "deuxième groupe" in intro_plain or "2e groupe" in intro_plain:
        group = 2
    else:
        group = 3

    parser = ConjugationTableParser()
    parser.feed(html)

    mood = ""
    seen_moods = set()
    raw_tenses = {}
    impersonal = None
    for kind, val in parser.events:
        if kind == "h":
            if val in ("Modes impersonnels", "Indicatif", "Subjonctif", "Conditionnel", "Impératif"):
                if val in seen_moods:
                    break
                mood = val
                seen_moods.add(val)
        elif kind == "table" and mood and val:
            header = val[0][0] if val[0] else ""
            key = f"{mood}::{header}"
            if key in (
                "Indicatif::Présent",
                "Indicatif::Passé composé",
                "Indicatif::Imparfait",
                "Indicatif::Futur simple",
                "Conditionnel::Présent",
                "Subjonctif::Présent",
                "Impératif::Présent",
            ):
                if key not in raw_tenses:
                    raw_tenses[key] = val[1:]
            elif mood == "Modes impersonnels" and impersonal is None and any(r and "Infinitif" in r[0] for r in val):
                impersonal = val

    if "Indicatif::Présent" not in raw_tenses:
        return None

    # Extract infinitive IPA, auxiliary (avoir/être), and past participle from impersonal table
    inf_ipa = ""
    aux = "avoir"
    past_participle = ""
    if impersonal:
        for row in impersonal:
            if row and "Infinitif" in row[0] and len(row) >= 6:
                inf_ipa = clean_ipa_str([row[3]])
                aux_cell = row[4].strip().lower()
                if "être" in aux_cell:
                    aux = "être"
                past_participle = row[5].strip()
                break

    tenses = {
        "present": normalize_tense_rows(raw_tenses.get("Indicatif::Présent", []), False, False),
        "passe_compose": normalize_tense_rows(raw_tenses.get("Indicatif::Passé composé", []), True, False),
        "imparfait": normalize_tense_rows(raw_tenses.get("Indicatif::Imparfait", []), False, False),
        "futur_simple": normalize_tense_rows(raw_tenses.get("Indicatif::Futur simple", []), False, False),
        "conditionnel": normalize_tense_rows(raw_tenses.get("Conditionnel::Présent", []), False, False),
        "subjonctif": normalize_tense_rows(raw_tenses.get("Subjonctif::Présent", []), False, False),
        "imperatif": normalize_tense_rows(raw_tenses.get("Impératif::Présent", []), False, True),
    }

    if len(tenses["present"]) < 6:
        return None

    return {
        "group": group,
        "aux": aux,
        "pastParticiple": past_participle,
        "ipa": inf_ipa,
        "tenses": tenses,
    }


def load_flelex_verbs(cache_dir: str) -> dict[str, dict]:
    cache_path = os.path.join(cache_dir, "FleLex_TT_Beacco.tsv")
    if os.path.exists(cache_path):
        with open(cache_path, encoding="utf-8") as f:
            raw = f.read()
    else:
        os.makedirs(cache_dir, exist_ok=True)
        raw = http_get(FLELEX_URL)
        with open(cache_path, "w", encoding="utf-8") as f:
            f.write(raw)
    out = {}
    for r in csv.DictReader(io.StringIO(raw), delimiter="\t"):
        if r.get("tag") != "VER":
            continue
        w = r["word"].strip().lower()
        try:
            freq = float(r.get("freq_total") or 0.0)
        except ValueError:
            freq = 0.0
        if w not in out or freq > out[w]["freq"]:
            out[w] = {"level": r.get("level", "A2").strip(), "freq": round(freq, 2)}
    return out


def build(repo_dir: str, cache_dir: str):
    # Reuse Wiktionary meaning parser from build_dictionary.py
    sys.path.insert(0, os.path.join(repo_dir, "scripts"))
    import build_dictionary as bd

    flelex_verbs = load_flelex_verbs(cache_dir)
    print(f"Loaded {len(flelex_verbs)} VER entries from FLELex / Beacco.", flush=True)

    curated_set = {v[0] for v in CURATED_A1_VERBS}
    extra_verbs = [v for v in EXTRA_VERB_LIST if v not in curated_set]

    # Batch fetch vi & en meanings for extra verbs
    print(f"Fetching VI & EN Wiktionary glosses for {len(extra_verbs)} extra verbs...", flush=True)
    vi_pages = bd.fetch_wiktionary_batch("vi.wiktionary.org", extra_verbs, cache_dir)
    en_pages = bd.fetch_wiktionary_batch("en.wiktionary.org", extra_verbs, cache_dir)

    verbs_out = []

    print(f"Pulling 30 curated A1 verb conjugations from fr.wiktionary.org...", flush=True)
    for (verb, vi, en, note_vi, note_en, ex_fr, ex_vi, ex_en) in CURATED_A1_VERBS:
        conj = fetch_conjugation_from_fr_wikt(verb, cache_dir)
        if not conj:
            print(f"  [ERROR] Failed to parse curated A1 verb: {verb}", file=sys.stderr, flush=True)
            continue
        fl = flelex_verbs.get(verb, {"level": "A1", "freq": 0})
        enc = urllib.parse.quote(verb)
        verbs_out.append({
            "id": f"verb-{verb}",
            "infinitive": verb,
            "ipa": conj["ipa"],
            "level": "A1",
            "group": conj["group"],
            "aux": conj["aux"],
            "pastParticiple": conj["pastParticiple"],
            "vi": vi,
            "en": en,
            "note": {"vi": note_vi, "en": note_en},
            "example": {"fr": ex_fr, "vi": ex_vi, "en": ex_en},
            "freq": fl["freq"],
            "curatedA1": True,
            "tenses": conj["tenses"],
            "source": {
                "conj": "Wiktionary (fr — Conjugaison)",
                "cefr": "CEFR A1 Core · FLELex (UCLouvain)",
                "license": "CC BY-SA 4.0",
                "conjUrl": f"https://fr.wiktionary.org/wiki/Conjugaison:fran%C3%A7ais/{enc}",
                "viUrl": f"https://vi.wiktionary.org/wiki/{enc}#Tiếng_Pháp",
                "enUrl": f"https://en.wiktionary.org/wiki/{enc}#French",
            },
        })

    print(f"Pulling {len(extra_verbs)} extra A2–C1 verb conjugations from fr.wiktionary.org...", flush=True)
    for verb in extra_verbs:
        conj = fetch_conjugation_from_fr_wikt(verb, cache_dir)
        if not conj:
            print(f"  [warn] skipping {verb}: no conjugation table", file=sys.stderr, flush=True)
            continue
        vi_p = bd.parse_vi_wiktionary(vi_pages.get(verb, ""))
        en_p = bd.parse_en_wiktionary(en_pages.get(verb, ""))
        if not vi_p["senses"] or not en_p["senses"]:
            print(f"  [warn] skipping {verb}: missing VI/EN gloss", file=sys.stderr, flush=True)
            continue
        fl = flelex_verbs.get(verb, {"level": "A2", "freq": 0})
        lv = fl["level"] if fl["level"] in ("A1", "A2", "B1", "B2", "C1", "C2") else "A2"
        enc = urllib.parse.quote(verb)
        entry = {
            "id": f"verb-{verb}",
            "infinitive": verb,
            "ipa": conj["ipa"],
            "level": lv,
            "group": conj["group"],
            "aux": conj["aux"],
            "pastParticiple": conj["pastParticiple"],
            "vi": vi_p["senses"][0],
            "en": en_p["senses"][0],
            "freq": fl["freq"],
            "curatedA1": False,
            "tenses": conj["tenses"],
            "source": {
                "conj": "Wiktionary (fr — Conjugaison)",
                "cefr": "FLELex / Beacco (UCLouvain)",
                "dictVi": "Wiktionary (vi)" + (" · FVDP" if vi_p["has_fvdp"] else ""),
                "dictEn": "Wiktionary (en)",
                "license": "CC BY-SA 4.0",
                "conjUrl": f"https://fr.wiktionary.org/wiki/Conjugaison:fran%C3%A7ais/{enc}",
                "viUrl": f"https://vi.wiktionary.org/wiki/{enc}#Tiếng_Pháp",
                "enUrl": f"https://en.wiktionary.org/wiki/{enc}#French",
            },
        }
        if vi_p["example"]:
            entry["example"] = {"fr": vi_p["example"]["fr"], "vi": vi_p["example"]["vi"], "en": ""}
        elif en_p["example"]:
            entry["example"] = {"fr": en_p["example"]["fr"], "vi": "", "en": en_p["example"]["en"]}
        verbs_out.append(entry)

    out_dir = os.path.join(repo_dir, "data")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "verbs.json")
    payload = {
        "generatedAt": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "count": len(verbs_out),
        "curatedA1Count": sum(1 for v in verbs_out if v["curatedA1"]),
        "sources": {
            "conjugation": "Wiktionary français (fr.wiktionary.org — Conjugaison:français/*)",
            "definitions": "Wiktionary (vi.wiktionary.org & en.wiktionary.org)",
            "cefr": "FLELex / Beacco (CENTAL, UCLouvain)",
            "license": "CC BY-SA 4.0",
        },
        "verbs": verbs_out,
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, separators=(",", ":"))

    a1_c = sum(1 for v in verbs_out if v["curatedA1"])
    ext_c = len(verbs_out) - a1_c
    print(f"\nWrote {out_path}: {len(verbs_out)} verbs ({a1_c} curated A1 + {ext_c} extra) — {os.path.getsize(out_path)//1024} KB", flush=True)


if __name__ == "__main__":
    repo = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    build(repo, "/tmp/atelier_dict_cache")
