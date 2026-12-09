// Atelier Français — On-Screen Translator, Word Context Inspector & French Grammar Analyzer
// Works 100% offline with built-in trilingual lexicon & rule-based French grammar parser,
// with optional online free-text assist when enabled in standard browsers.

const CORE_LEXICON = {
  // Pronouns
  'je': { lemma: 'je', posVi: 'Đại từ chủ ngữ', posEn: 'Subject pronoun', form: 'Ngôi 1 số ít', vi: 'tôi', en: 'I', noteVi: 'Đứng trước động từ; rút gọn thành "j’" trước nguyên âm/h câm.', noteEn: 'Subject pronoun; becomes "j’" before vowel or mute h.', level: 'A1' },
  'j’': { lemma: 'je', posVi: 'Đại từ chủ ngữ (rút gọn)', posEn: 'Elided subject pronoun', form: 'je trước nguyên âm', vi: 'tôi', en: 'I', noteVi: 'Rút gọn bắt buộc của "je" trước nguyên âm hoặc h câm.', noteEn: 'Mandatory elision of "je" before a vowel or mute h.', level: 'A1' },
  'tu': { lemma: 'tu', posVi: 'Đại từ chủ ngữ', posEn: 'Subject pronoun', form: 'Ngôi 2 số ít (thân mật)', vi: 'bạn / cậu', en: 'you (informal)', noteVi: 'Dùng với bạn bè, gia đình, trẻ em. KHÔNG dùng với người lạ lớn tuổi hay sếp mới quen.', noteEn: 'Used with friends, family, peers. Avoid with unfamiliar elders or formal superiors.', level: 'A1' },
  'il': { lemma: 'il', posVi: 'Đại từ chủ ngữ', posEn: 'Subject pronoun', form: 'Ngôi 3 số ít (đực / vô nhân xưng)', vi: 'anh ấy / nó / (trời)', en: 'he / it', noteVi: 'Cũng dùng cho cấu trúc vô nhân xưng: "il pleut", "il faut", "il y a".', noteEn: 'Also impersonal subject: "il faut", "il y a", "il pleut".', level: 'A1' },
  'elle': { lemma: 'elle', posVi: 'Đại từ chủ ngữ', posEn: 'Subject pronoun', form: 'Ngôi 3 số ít (cái)', vi: 'cô ấy / nó', en: 'she / it', noteVi: 'Thay thế cho người nữ hoặc danh từ giống cái số ít.', noteEn: 'Refers to a woman or feminine singular noun.', level: 'A1' },
  'on': { lemma: 'on', posVi: 'Đại từ chủ ngữ', posEn: 'Subject pronoun', form: 'Ngôi 3 số ít (= chúng ta / người ta)', vi: 'chúng ta / người ta', en: 'we / one', noteVi: 'Trong tiếng Pháp nói, "on" thay cho "nous" tới 90% thời gian nhưng luôn chia động từ ngôi 3 số ít!', noteEn: 'In spoken French, "on" replaces "nous" 90% of the time while taking 3rd-person singular verbs!', level: 'A1' },
  'nous': { lemma: 'nous', posVi: 'Đại từ chủ ngữ', posEn: 'Subject pronoun', form: 'Ngôi 1 số nhiều', vi: 'chúng tôi / chúng ta', en: 'we', noteVi: 'Trang trọng và chuẩn mực hơn "on" trong văn viết và giao tiếp lịch sự.', noteEn: 'Standard/formal "we" in writing and polite speech.', level: 'A1' },
  'vous': { lemma: 'vous', posVi: 'Đại từ chủ ngữ', posEn: 'Subject pronoun', form: 'Ngôi 2 lịch sự / số nhiều', vi: 'bạn (lịch sự) / quý vị / các bạn', en: 'you (polite / plural)', noteVi: 'Chìa khóa lịch sự ở Pháp (vouvoyer): luôn dùng "vous" khi chưa được đề nghị chuyển sang "tu".', noteEn: 'Key to French politeness (vouvoyer): default to "vous" until invited to use "tu".', level: 'A1' },
  'ils': { lemma: 'ils', posVi: 'Đại từ chủ ngữ', posEn: 'Subject pronoun', form: 'Ngôi 3 số nhiều (đực / hỗn hợp)', vi: 'họ / chúng', en: 'they (m. / mixed)', noteVi: 'Chữ "s" cuối câm trừ khi nối âm trước nguyên âm.', noteEn: 'Final "s" is silent except in liaison before vowels.', level: 'A1' },
  'elles': { lemma: 'elles', posVi: 'Đại từ chủ ngữ', posEn: 'Subject pronoun', form: 'Ngôi 3 số nhiều (cái)', vi: 'họ (nữ) / chúng', en: 'they (f.)', noteVi: 'Chỉ dùng khi toàn bộ nhóm đều là giống cái.', noteEn: 'Used only when the entire group is feminine.', level: 'A1' },
  'me': { lemma: 'me', posVi: 'Đại từ phản thân / tân ngữ', posEn: 'Object / reflexive pronoun', form: 'Ngôi 1 số ít', vi: 'tôi / tự mình', en: 'me / myself', noteVi: 'Đứng trước động từ ("Tu me comprends ?"). Rút gọn thành "m’" trước nguyên âm.', noteEn: 'Placed before verb ("Tu me comprends ?"). Elides to "m’".', level: 'A1' },
  'm’': { lemma: 'me', posVi: 'Đại từ tân ngữ (rút gọn)', posEn: 'Elided object pronoun', form: 'me trước nguyên âm', vi: 'tôi / cho tôi', en: 'me / myself', noteVi: 'Rút gọn của "me" trước nguyên âm hoặc h câm.', noteEn: 'Elided "me" before vowel/mute h.', level: 'A1' },
  'te': { lemma: 'te', posVi: 'Đại từ phản thân / tân ngữ', posEn: 'Object / reflexive pronoun', form: 'Ngôi 2 số ít', vi: 'bạn / tự bạn', en: 'you / yourself', noteVi: 'Đứng trước động từ ("Je te remercie").', noteEn: 'Placed before verb ("Je te comprends").', level: 'A1' },
  'se': { lemma: 'se', posVi: 'Đại từ phản thân', posEn: 'Reflexive pronoun', form: 'Ngôi 3', vi: 'tự (mình)', en: 'oneself / themselves', noteVi: 'Tạo động từ phản thân (se sentir, se rendre compte, s’habituer).', noteEn: 'Forms reflexive verbs (se sentir, s’habituer).', level: 'A2' },
  's’': { lemma: 'se / si', posVi: 'Đại từ phản thân / liên từ rút gọn', posEn: 'Elided reflexive / conj.', form: 'se/si trước nguyên âm', vi: 'tự / nếu (s’il)', en: 'oneself / if (s’il)', noteVi: 'Trong "s’il" là rút gọn của "si + il"; trước động từ là đại từ phản thân "se".', noteEn: '"si" in "s’il"; reflexive pronoun "se" before verbs.', level: 'A1' },
  'ça': { lemma: 'cela / ça', posVi: 'Đại từ chỉ định', posEn: 'Demonstrative pronoun', form: 'Khẩu ngữ (rút gọn của cela)', vi: 'điều đó / cái đó', en: 'that / it', noteVi: 'Cực phổ biến trong văn nói ("Ça va ?", "Ça marche !"). Trong văn viết trang trọng đổi sang "cela".', noteEn: 'Ubiquitous in speech ("Ça va ?"). Upgrade to "cela" in formal writing.', level: 'A1' },
  'cela': { lemma: 'cela', posVi: 'Đại từ chỉ định', posEn: 'Demonstrative pronoun', form: 'Tiêu chuẩn / Trang trọng', vi: 'điều đó', en: 'that (formal)', noteVi: 'Phiên bản lịch sự/học thuật của "ça".', noteEn: 'Standard/formal counterpart of "ça".', level: 'B1' },
  // Articles & Determiners
  'le': { lemma: 'le', posVi: 'Mạo từ xác định / Đại từ COD', posEn: 'Definite article / Direct obj.', form: 'Giống đực số ít', vi: '(xác định) / nó', en: 'the (m.) / him, it', noteVi: 'Trước danh từ là mạo từ ("le livre"); trước động từ là đại từ thay thế ("je le vois").', noteEn: 'Article before nouns; direct object pronoun before verbs.', level: 'A1' },
  'la': { lemma: 'la', posVi: 'Mạo từ xác định / Đại từ COD', posEn: 'Definite article / Direct obj.', form: 'Giống cái số ít', vi: '(xác định) / cô ấy, nó', en: 'the (f.) / her, it', noteVi: 'Đi với danh từ giống cái số ít ("la langue", "la France").', noteEn: 'Feminine singular definite article or direct object pronoun.', level: 'A1' },
  'l’': { lemma: 'le / la', posVi: 'Mạo từ xác định (rút gọn)', posEn: 'Elided definite article', form: 'le/la trước nguyên âm', vi: '(xác định)', en: 'the', noteVi: 'Rút gọn bắt buộc của "le" hoặc "la" trước nguyên âm hay h câm.', noteEn: 'Mandatory elision of "le/la" before vowel or mute h.', level: 'A1' },
  'les': { lemma: 'les', posVi: 'Mạo từ xác định / Đại từ COD', posEn: 'Plural article / Direct obj.', form: 'Số nhiều', vi: 'các / những / họ', en: 'the (pl.) / them', noteVi: 'Dùng cho danh từ số nhiều cả giống đực lẫn giống cái.', noteEn: 'Plural definite article for both genders.', level: 'A1' },
  'un': { lemma: 'un', posVi: 'Mạo từ bất định', posEn: 'Indefinite article', form: 'Giống đực số ít', vi: 'một', en: 'a / an / one (m.)', noteVi: 'Dùng trước danh từ đếm được giống đực số ít.', noteEn: 'Masculine singular indefinite article.', level: 'A1' },
  'une': { lemma: 'une', posVi: 'Mạo từ bất định', posEn: 'Indefinite article', form: 'Giống cái số ít', vi: 'một', en: 'a / an / one (f.)', noteVi: 'Dùng trước danh từ đếm được giống cái số ít.', noteEn: 'Feminine singular indefinite article.', level: 'A1' },
  'des': { lemma: 'des', posVi: 'Mạo từ bất định / Rút gọn de+les', posEn: 'Plural indefinite / de+les', form: 'Số nhiều', vi: 'những / vài / của các', en: 'some / of the (pl.)', noteVi: 'Mạo từ số nhiều ("des amis") hoặc rút gọn của "de + les". Lưu ý chuyển thành "de" trong câu phủ định!', noteEn: 'Plural "some" or contraction "de + les". Becomes "de" in negation!', level: 'A1' },
  'du': { lemma: 'du (de + le)', posVi: 'Mạo từ bộ phận / Rút gọn', posEn: 'Partitive / Contracted article', form: 'de + le (m. sg.)', vi: 'một ít / của', en: 'some / of the (m.)', noteVi: 'Chỉ lượng không đếm được giống đực ("du pain", "du café") hoặc "de + le".', noteEn: 'Partitive for masculine uncountable nouns ("du café") or "de + le".', level: 'A1' },
  'au': { lemma: 'au (à + le)', posVi: 'Giới từ rút gọn', posEn: 'Contracted preposition', form: 'à + le (m. sg.)', vi: 'ở / đến / với', en: 'to the / at the / with', noteVi: 'Rút gọn bắt buộc của "à + le" (KHÔNG bao giờ viết "à le"!).', noteEn: 'Mandatory contraction of "à + le" (never write "à le"!).', level: 'A1' },
  'aux': { lemma: 'aux (à + les)', posVi: 'Giới từ rút gọn', posEn: 'Contracted preposition', form: 'à + les (pl.)', vi: 'ở các / tới những', en: 'to the / at the (pl.)', noteVi: 'Rút gọn bắt buộc của "à + les".', noteEn: 'Mandatory contraction of "à + les".', level: 'A1' },
  'mon': { lemma: 'mon', posVi: 'Tính từ sở hữu', posEn: 'Possessive adjective', form: 'm. sg. (hoặc f. bắt đầu nguyên âm)', vi: 'của tôi', en: 'my', noteVi: 'Cũng dùng trước danh từ giống cái bắt đầu bằng nguyên âm ("mon amie", "mon école")!', noteEn: 'Also used before vowel-initial feminine nouns ("mon amie")!', level: 'A1' },
  'ma': { lemma: 'ma', posVi: 'Tính từ sở hữu', posEn: 'Possessive adjective', form: 'f. sg.', vi: 'của tôi', en: 'my (f.)', noteVi: 'Hợp giống với vật được sở hữu (không phải người sở hữu).', noteEn: 'Agrees with the possessed noun’s gender.', level: 'A1' },
  'mes': { lemma: 'mes', posVi: 'Tính từ sở hữu', posEn: 'Possessive adjective', form: 'Số nhiều', vi: 'của tôi (số nhiều)', en: 'my (pl.)', noteVi: 'Dùng cho danh từ số nhiều.', noteEn: 'Plural "my".', level: 'A1' },
  'ton': { lemma: 'ton', posVi: 'Tính từ sở hữu', posEn: 'Possessive adjective', form: 'm. sg.', vi: 'của cậu', en: 'your (informal)', noteVi: 'Sở hữu ngôi "tu".', noteEn: 'Informal possessive.', level: 'A1' },
  'ta': { lemma: 'ta', posVi: 'Tính từ sở hữu', posEn: 'Possessive adjective', form: 'f. sg.', vi: 'của cậu', en: 'your (f., informal)', noteVi: 'Sở hữu ngôi "tu" trước danh từ giống cái.', noteEn: 'Informal feminine possessive.', level: 'A1' },
  'votre': { lemma: 'votre', posVi: 'Tính từ sở hữu', posEn: 'Possessive adjective', form: 'Số ít (lịch sự)', vi: 'của bạn / quý vị', en: 'your (polite)', noteVi: 'Dùng cho cả giống đực và cái ở số ít.', noteEn: 'Polite singular possessive.', level: 'A1' },
  'notre': { lemma: 'notre', posVi: 'Tính từ sở hữu', posEn: 'Possessive adjective', form: 'Số ít', vi: 'của chúng tôi', en: 'our', noteVi: 'Số nhiều là "nos".', noteEn: 'Plural is "nos".', level: 'A1' },
  'ce': { lemma: 'ce', posVi: 'Tính từ / Đại từ chỉ định', posEn: 'Demonstrative', form: 'm. sg.', vi: 'này / điều này', en: 'this / that / it', noteVi: 'Trước danh từ đực phụ âm ("ce livre") hoặc trước "être" ("c’est").', noteEn: 'Before consonant-initial masc. noun or "être".', level: 'A1' },
  'c’': { lemma: 'ce', posVi: 'Đại từ chỉ định (rút gọn)', posEn: 'Elided demonstrative', form: 'ce trước "est"', vi: 'đó / đây', en: 'it / this', noteVi: 'Tạo cấu trúc cực phổ biến "c’est" (đây là / thật là).', noteEn: 'Forms ubiquitous "c’est" (it is / this is).', level: 'A1' },
  'cette': { lemma: 'cette', posVi: 'Tính từ chỉ định', posEn: 'Demonstrative adj.', form: 'f. sg.', vi: 'này', en: 'this / that (f.)', noteVi: 'Đi với danh từ giống cái số ít ("cette phrase").', noteEn: 'Feminine singular demonstrative.', level: 'A1' },
  'ces': { lemma: 'ces', posVi: 'Tính từ chỉ định', posEn: 'Demonstrative adj.', form: 'Số nhiều', vi: 'những ... này', en: 'these / those', noteVi: 'Dùng cho danh từ số nhiều.', noteEn: 'Plural demonstrative.', level: 'A1' },
  // Negation, Conjunctions, Prepositions
  'ne': { lemma: 'ne ... pas', posVi: 'Trợ từ phủ định', posEn: 'Negation particle', form: 'Phần 1 phủ định', vi: 'không', en: 'not', noteVi: 'Đi cặp với "pas", "jamais", "plus", "rien" bao quanh động từ chia.', noteEn: 'Pairs with "pas/jamais/plus/rien" around the conjugated verb.', level: 'A1' },
  'n’': { lemma: 'ne', posVi: 'Trợ từ phủ định (rút gọn)', posEn: 'Elided negation', form: 'ne trước nguyên âm', vi: 'không', en: 'not', noteVi: 'Rút gọn của "ne" trước nguyên âm/h câm ("je n’aime pas").', noteEn: 'Elided "ne" before vowel/mute h.', level: 'A1' },
  'pas': { lemma: 'ne ... pas', posVi: 'Trạng từ phủ định', posEn: 'Negation adverb', form: 'Phần 2 phủ định', vi: 'không', en: 'not', noteVi: 'Đứng ngay sau động từ chia; không thể thiếu trong phủ định chuẩn.', noteEn: 'Follows conjugated verb in negation.', level: 'A1' },
  'jamais': { lemma: 'ne ... jamais', posVi: 'Trạng từ phủ định', posEn: 'Negation adverb', form: 'Phủ định tuyệt đối', vi: 'không bao giờ', en: 'never', noteVi: 'Thay thế "pas" trong câu phủ định ("Je ne dis jamais ça").', noteEn: 'Replaces "pas" in negation.', level: 'A2' },
  'et': { lemma: 'et', posVi: 'Liên từ', posEn: 'Conjunction', form: 'Nối đẳng lập', vi: 'và', en: 'and', noteVi: 'Chữ "t" cuối LUÔN câm và không bao giờ nối âm!', noteEn: 'Final "t" is ALWAYS silent (no liaison ever!).', level: 'A1' },
  'mais': { lemma: 'mais', posVi: 'Liên từ', posEn: 'Conjunction', form: 'Đối lập', vi: 'nhưng', en: 'but', noteVi: 'Ở trình độ B2–C1 có thể thay đổi bằng "cependant", "néanmoins", "toutefois".', noteEn: 'At B2–C1, vary with "cependant", "néanmoins", "toutefois".', level: 'A1' },
  'ou': { lemma: 'ou', posVi: 'Liên từ', posEn: 'Conjunction', form: 'Lựa chọn', vi: 'hoặc', en: 'or', noteVi: 'Không dấu = "hoặc"; có dấu huyền "où" = "ở đâu / nơi mà".', noteEn: 'No accent = "or"; with accent "où" = "where".', level: 'A1' },
  'où': { lemma: 'où', posVi: 'Trạng từ nghi vấn / Đại từ quan hệ', posEn: 'Interrogative / Relative', form: 'Chỉ nơi chốn / thời gian', vi: 'ở đâu / nơi mà', en: 'where', noteVi: 'Dùng để hỏi địa điểm ("Où habitez-vous ?") hoặc nối mệnh đề ("le jour où").', noteEn: 'Asks location or links clauses of place/time.', level: 'A1' },
  'que': { lemma: 'que', posVi: 'Liên từ / Đại từ quan hệ', posEn: 'Conjunction / Relative pron.', form: 'Nối mệnh đề phụ', vi: 'rằng / mà / cái gì', en: 'that / whom / what', noteVi: 'Rút gọn thành "qu’" trước nguyên âm. Không bao giờ được lược bỏ "que" trong tiếng Pháp (khác với tiếng Anh)!', noteEn: 'Elides to "qu’". Unlike English "that", French "que" can NEVER be omitted!', level: 'A1' },
  'qu’': { lemma: 'que', posVi: 'Liên từ / Đại từ (rút gọn)', posEn: 'Elided "que"', form: 'que trước nguyên âm', vi: 'rằng / mà', en: 'that / what', noteVi: 'Rút gọn bắt buộc của "que".', noteEn: 'Mandatory elision of "que".', level: 'A1' },
  'qui': { lemma: 'qui', posVi: 'Đại từ quan hệ / nghi vấn', posEn: 'Relative / Interrogative pron.', form: 'Làm chủ ngữ mệnh đề phụ', vi: 'ai / người mà / cái mà', en: 'who / which (subject)', noteVi: 'Làm chủ ngữ của động từ theo sau và KHÔNG bao giờ rút gọn thành "qu’"!', noteEn: 'Subject of the following verb; NEVER elides to "qu’"!', level: 'A2' },
  'parce': { lemma: 'parce que', posVi: 'Liên từ nguyên nhân', posEn: 'Causal conjunction', form: 'parce que + mệnh đề', vi: 'bởi vì', en: 'because', noteVi: 'Trả lời cho câu hỏi "Pourquoi ?". Trong văn viết trang trọng có thể dùng "car" hoặc "puisque".', noteEn: 'Answers "Pourquoi ?". In formal writing, vary with "car" or "puisque".', level: 'A1' },
  'pour': { lemma: 'pour', posVi: 'Giới từ', posEn: 'Preposition', form: '+ Nguyên mẫu / Danh từ', vi: 'để / cho', en: 'for / in order to', noteVi: 'Đứng trước động từ nguyên mẫu chỉ mục đích ("pour apprendre"). Cấp B2 nâng lên "afin de".', noteEn: 'Expresses purpose before infinitives; B2 formal upgrade is "afin de".', level: 'A1' },
  'dans': { lemma: 'dans', posVi: 'Giới từ', posEn: 'Preposition', form: 'Nơi chốn / Thời gian tương lai', vi: 'trong / sau (bao lâu)', en: 'in / inside / in (time)', noteVi: 'Với thời gian tương lai: "dans dix minutes" = 10 phút nữa.', noteEn: 'With future time: "dans deux jours" = in two days.', level: 'A1' },
  'sur': { lemma: 'sur', posVi: 'Giới từ', posEn: 'Preposition', form: 'Vị trí / Chủ đề', vi: 'trên / về (chủ đề)', en: 'on / about', noteVi: 'Phân biệt với "sûr" (có dấu mũ = chắc chắn).', noteEn: 'Distinguish from "sûr" (with circumflex = sure).', level: 'A1' },
  'de': { lemma: 'de', posVi: 'Giới từ', posEn: 'Preposition', form: 'Sở hữu / Nguồn gốc / Sau phủ định', vi: 'của / từ / về', en: 'of / from / about', noteVi: 'Rút gọn thành "d’" trước nguyên âm; kết hợp "de + le = du", "de + les = des".', noteEn: 'Elides to "d’"; contracts with "le/les" → "du/des".', level: 'A1' },
  'd’': { lemma: 'de', posVi: 'Giới từ (rút gọn)', posEn: 'Elided preposition', form: 'de trước nguyên âm', vi: 'của / từ', en: 'of / from', noteVi: 'Rút gọn bắt buộc của "de".', noteEn: 'Mandatory elision of "de".', level: 'A1' },
  'à': { lemma: 'à', posVi: 'Giới từ', posEn: 'Preposition', form: 'Địa điểm / Đích đến / Thời điểm', vi: 'ở / đến / lúc', en: 'to / at / in', noteVi: 'Luôn có dấu huyền để phân biệt với động từ "a" (ngôi 3 của avoir).', noteEn: 'Grave accent distinguishes it from verb "a" (has).', level: 'A1' },
  'en': { lemma: 'en', posVi: 'Giới từ / Đại từ', posEn: 'Preposition / Pronoun', form: 'Trong / Bằng / Thay thế "de + vật"', vi: 'ở / bằng / về điều đó', en: 'in / by / of it', noteVi: 'Trước tên nước giống cái ("en France"), ngôn ngữ ("en français"), hoặc đại từ thay "de + danh từ" ("J’en veux").', noteEn: 'Used for languages ("en français"), feminine countries, or pronoun replacing "de + noun".', level: 'A1' },
  'très': { lemma: 'très', posVi: 'Trạng từ mức độ', posEn: 'Adverb of degree', form: '+ Tính từ / Trạng từ', vi: 'rất', en: 'very', noteVi: 'Nối âm /z/ trước nguyên âm ("très_intéressant"). Không đi với "beaucoup"!', noteEn: 'Liaison /z/ before vowels. Never combine with "beaucoup"!', level: 'A1' },
  'bien': { lemma: 'bien', posVi: 'Trạng từ', posEn: 'Adverb', form: 'Bổ nghĩa động từ', vi: 'tốt / giỏi / rất rõ', en: 'well / really', noteVi: 'Khác với tính từ "bon/bonne" (bổ nghĩa danh từ).', noteEn: 'Adverb modifying verbs (unlike adjective "bon/bonne").', level: 'A1' },
  'plus': { lemma: 'plus', posVi: 'Trạng từ so sánh', posEn: 'Comparative adverb', form: 'So sánh hơn / Phủ định', vi: 'hơn / không còn nữa (ne...plus)', en: 'more / no longer', noteVi: 'Trong "ne ... plus" có nghĩa là "không còn nữa". Cấp B2 nâng lên "davantage".', noteEn: 'Means "no longer" with "ne". B2 formal synonym: "davantage".', level: 'A1' },
  'aussi': { lemma: 'aussi', posVi: 'Trạng từ', posEn: 'Adverb', form: 'Bổ sung / So sánh ngang bằng', vi: 'cũng / ngang bằng', en: 'also / as ... as', noteVi: 'Đầu câu trong văn viết trang trọng mang nghĩa "vì vậy" (đảo chủ ngữ).', noteEn: 'Mid-sentence = "also"; sentence-initial formal = "therefore".', level: 'A1' },
  // Core Verbs & Conjugations
  'suis': { lemma: 'être', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (je)', vi: 'là / thì / ở', en: 'am', noteVi: 'Động từ nền tảng số 1; cũng làm trợ động từ Passé composé cho 14 động từ chuyển động & phản thân.', noteEn: 'Core verb "to be"; also Passé composé auxiliary for movement & reflexive verbs.', level: 'A1' },
  'es': { lemma: 'être', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (tu)', vi: 'là / thì', en: 'are (informal)', noteVi: 'Ngôi "tu" của être.', noteEn: '2nd-person singular of être.', level: 'A1' },
  'est': { lemma: 'être', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (il/elle/on)', vi: 'là / thì / ở', en: 'is', noteVi: 'Chữ "st" cuối câm (/ɛ/).', noteEn: 'Final "st" is silent (/ɛ/).', level: 'A1' },
  'sommes': { lemma: 'être', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (nous)', vi: 'là / thì', en: 'are (we)', noteVi: 'Ngôi "nous" của être.', noteEn: '1st-person plural of être.', level: 'A1' },
  'êtes': { lemma: 'être', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (vous)', vi: 'là / thì', en: 'are (polite/pl.)', noteVi: 'Nối âm /z/ sau "vous" ("vous_êtes").', noteEn: 'Mandatory liaison after "vous" ("vous_êtes").', level: 'A1' },
  'sont': { lemma: 'être', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (ils/elles)', vi: 'là / thì', en: 'are (they)', noteVi: 'Phân biệt với "son" (tính từ sở hữu).', noteEn: 'Distinct from possessive "son".', level: 'A1' },
  'ai': { lemma: 'avoir', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (je)', vi: 'có / (trợ động từ)', en: 'have', noteVi: 'Dùng cho sở hữu, tuổi tác ("J’ai 20 ans"), và làm trợ động từ Passé composé.', noteEn: 'Used for possession, age, and Passé composé auxiliary.', level: 'A1' },
  'as': { lemma: 'avoir', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (tu)', vi: 'có', en: 'have (tu)', noteVi: 'Ngôi "tu" của avoir.', noteEn: '2nd-person singular of avoir.', level: 'A1' },
  'a': { lemma: 'avoir', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (il/elle/on)', vi: 'có', en: 'has', noteVi: 'Không dấu huyền (phân biệt với giới từ "à").', noteEn: 'No accent (unlike preposition "à").', level: 'A1' },
  'avons': { lemma: 'avoir', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (nous)', vi: 'có', en: 'have (we)', noteVi: 'Nối âm sau "nous" ("nous_avons").', noteEn: 'Liaison after "nous".', level: 'A1' },
  'avez': { lemma: 'avoir', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (vous)', vi: 'có', en: 'have (vous)', noteVi: 'Nối âm sau "vous" ("vous_avez").', noteEn: 'Liaison after "vous".', level: 'A1' },
  'ont': { lemma: 'avoir', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (ils/elles)', vi: 'có', en: 'have (they)', noteVi: 'Phân biệt với đại từ "on".', noteEn: 'Distinct from pronoun "on".', level: 'A1' },
  'vais': { lemma: 'aller', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (je)', vi: 'đi / sắp (tương lai gần)', en: 'go / am going to', noteVi: 'Đi với nguyên mẫu tạo thì Futur proche ("Je vais étudier").', noteEn: 'Before an infinitive, forms near future ("Je vais réviser").', level: 'A1', dictId: 'aller' },
  'va': { lemma: 'aller', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (il/elle/on)', vi: 'đi / ổn (ça va)', en: 'goes / is going', noteVi: 'Trong "Ça va ?" dùng để hỏi thăm sức khỏe.', noteEn: 'In "Ça va ?" asks how someone is doing.', level: 'A1', dictId: 'aller' },
  'voudrais': { lemma: 'vouloir', posVi: 'Động từ', posEn: 'Verb', form: 'Conditionnel présent (je/tu)', vi: 'muốn (lịch sự)', en: 'would like', noteVi: 'Thể điều kiện lịch sự tiêu chuẩn khi nhờ vả hoặc gọi món.', noteEn: 'Standard polite conditional for requests and orders.', level: 'A1', dictId: 'vouloir' },
  'veux': { lemma: 'vouloir', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (je/tu)', vi: 'muốn', en: 'want', noteVi: 'Thân mật với bạn bè; tránh dùng để gọi món với người lạ (dùng "voudrais").', noteEn: 'Fine with friends; avoid when ordering (use "voudrais").', level: 'A1', dictId: 'vouloir' },
  'peux': { lemma: 'pouvoir', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (je/tu)', vi: 'có thể', en: 'can', noteVi: 'Dạng lịch sự hơn là "pourrais".', noteEn: 'Politer conditional form is "pourrais".', level: 'A1', dictId: 'pouvoir' },
  'pouvez': { lemma: 'pouvoir', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (vous)', vi: 'có thể', en: 'can (vous)', noteVi: 'Dùng cho câu hỏi lịch sự.', noteEn: 'Used in polite questions.', level: 'A1', dictId: 'pouvoir' },
  'pourriez': { lemma: 'pouvoir', posVi: 'Động từ', posEn: 'Verb', form: 'Conditionnel présent (vous)', vi: 'có thể ... được không (rất lịch sự)', en: 'could (polite)', noteVi: 'Cấp độ lịch sự vàng khi nhờ người Pháp giúp đỡ!', noteEn: 'Gold-standard politeness for asking French speakers for help!', level: 'A2', dictId: 'pouvoir' },
  'faut': { lemma: 'falloir', posVi: 'Động từ vô nhân xưng', posEn: 'Impersonal verb', form: 'il faut (Présent)', vi: 'cần phải', en: 'must / it is necessary', noteVi: 'Chỉ chia ở ngôi "il". Đi với nguyên mẫu ("Il faut étudier") hoặc "que + Subjonctif" ("Il faut que tu viennes").', noteEn: 'Only conjugates with "il". Takes infinitive or "que + Subjunctive".', level: 'A2' },
  'fais': { lemma: 'faire', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (je/tu)', vi: 'làm', en: 'do / make', noteVi: 'Động từ đa năng cực kỳ phổ biến trong nhiều thành ngữ (faire attention, faire preuve de).', noteEn: 'Versatile verb used in countless idioms.', level: 'A1' },
  'fait': { lemma: 'faire', posVi: 'Động từ / Quá khứ phân từ', posEn: 'Verb / Past participle', form: 'Présent (il) hoặc P.P.', vi: 'làm / đã làm', en: 'does / made', noteVi: 'Dùng cho thời tiết ("Il fait beau") và Passé composé ("J’ai fait").', noteEn: 'Used for weather ("Il fait chaud") and Passé composé.', level: 'A1' },
  'aime': { lemma: 'aimer', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (je/il/elle)', vi: 'thích / yêu', en: 'like / love', noteVi: 'Với người: "Je t’aime" = yêu; muốn nói "quý/thích" một người bạn phải nói "Je t’aime bien"!', noteEn: 'With people, bare "aimer" means romantic love; add "bien" for friendship!', level: 'A1' },
  'étudie': { lemma: 'étudier', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (je/il/elle)', vi: 'học / nghiên cứu', en: 'study', noteVi: 'Dùng cho môn học hoặc học thuật ("J’étudie le français").', noteEn: 'Used for academic subjects ("J’étudie le français").', level: 'A1' },
  'apprends': { lemma: 'apprendre', posVi: 'Động từ', posEn: 'Verb', form: 'Présent (je/tu)', vi: 'học / biết tin', en: 'learn', noteVi: 'Đi với nguyên mẫu phải có "à": "J’apprends à parler français".', noteEn: 'Takes "à" before infinitives: "apprendre à parler".', level: 'A1' },
  'français': { lemma: 'français', posVi: 'Danh từ (m) / Tính từ', posEn: 'Noun (m) / Adjective', form: 'Giống đực', vi: 'tiếng Pháp / thuộc về Pháp', en: 'French', noteVi: 'Khi chỉ ngôn ngữ luôn viết thường ("le français"); khi chỉ người Pháp viết hoa ("un Français").', noteEn: 'Lowercase for the language ("le français"); capitalized for a French person ("un Français").', level: 'A1' },
  'vietnamien': { lemma: 'vietnamien', posVi: 'Danh từ (m) / Tính từ', posEn: 'Noun (m) / Adjective', form: 'Giống đực', vi: 'tiếng Việt / người Việt', en: 'Vietnamese', noteVi: 'Giống cái: "vietnamienne".', noteEn: 'Feminine form: "vietnamienne".', level: 'A1' },
  'anglais': { lemma: 'anglais', posVi: 'Danh từ (m) / Tính từ', posEn: 'Noun (m) / Adjective', form: 'Giống đực', vi: 'tiếng Anh / thuộc về Anh', en: 'English', noteVi: 'Chữ "s" cuối câm trừ khi nối âm.', noteEn: 'Silent final "s" except in liaison.', level: 'A1' },
  'aujourd’hui': { lemma: 'aujourd’hui', posVi: 'Trạng từ thời gian', posEn: 'Time adverb', form: 'Bất biến', vi: 'hôm nay', en: 'today', noteVi: 'Gốc lịch sử rất thú vị: "au jour d’hui" (vào ngày hôm nay).', noteEn: 'Historic contraction meaning "on the day of today".', level: 'A1' },
  'demain': { lemma: 'demain', posVi: 'Trạng từ thời gian', posEn: 'Time adverb', form: 'Bất biến', vi: 'ngày mai', en: 'tomorrow', noteVi: 'Thường đi với Futur proche hoặc Futur simple.', noteEn: 'Pairs with Futur proche or Futur simple.', level: 'A1' },
  'hier': { lemma: 'hier', posVi: 'Trạng từ thời gian', posEn: 'Time adverb', form: 'Bất biến', vi: 'hôm qua', en: 'yesterday', noteVi: 'Dấu hiệu nhận biết thì quá khứ Passé composé.', noteEn: 'Clear marker for past tense (Passé composé).', level: 'A1' },
  'comment': { lemma: 'comment', posVi: 'Trạng từ nghi vấn', posEn: 'Interrogative adverb', form: 'Đặt câu hỏi cách thức', vi: 'như thế nào / làm sao', en: 'how', noteVi: 'Dùng trong "Comment allez-vous ?", "Comment dit-on... en français ?".', noteEn: 'Used in "Comment ça va ?", "Comment dit-on... ?".', level: 'A1' },
  'pourquoi': { lemma: 'pourquoi', posVi: 'Trạng từ nghi vấn', posEn: 'Interrogative adverb', form: 'Hỏi nguyên nhân', vi: 'tại sao', en: 'why', noteVi: 'Luôn đi đôi với câu trả lời "parce que".', noteEn: 'Answered with "parce que".', level: 'A1' },
  'temps': { lemma: 'temps', posVi: 'Danh từ (m)', posEn: 'Noun (m)', form: 'Số ít / nhiều giống nhau', vi: 'thời gian / thời tiết', en: 'time / weather', noteVi: 'Chữ "ps" cuối câm (/tɑ̃/). Hai nghĩa lớn: thời gian và thời tiết.', noteEn: 'Silent final "ps" (/tɑ̃/). Means both "time" and "weather".', level: 'A1' },
  'livre': { lemma: 'livre', posVi: 'Danh từ (m)', posEn: 'Noun (m)', form: 'Giống đực số ít', vi: 'cuốn sách', en: 'book', noteVi: 'Lưu ý thú vị: "un livre" (đực) = cuốn sách; "une livre" (cái) = nửa cân / bảng Anh!', noteEn: 'Fun gender twist: "un livre" = book, "une livre" = pound!', level: 'A1' },
  'ami': { lemma: 'ami', posVi: 'Danh từ (m)', posEn: 'Noun (m)', form: 'Giống đực số ít', vi: 'người bạn', en: 'friend', noteVi: 'Giống cái: "amie".', noteEn: 'Feminine: "amie".', level: 'A1' },
  'maison': { lemma: 'maison', posVi: 'Danh từ (f)', posEn: 'Noun (f)', form: 'Giống cái số ít', vi: 'ngôi nhà', en: 'house / home', noteVi: '"à la maison" = ở nhà.', noteEn: '"à la maison" = at home.', level: 'A1' },
  'école': { lemma: 'école', posVi: 'Danh từ (f)', posEn: 'Noun (f)', form: 'Giống cái số ít', vi: 'trường học', en: 'school', noteVi: 'Vì bắt đầu bằng nguyên âm nên dùng "l’école", "mon école".', noteEn: 'Vowel-initial feminine noun: "l’école", "mon école".', level: 'A1' },
  'travail': { lemma: 'travail', posVi: 'Danh từ (m)', posEn: 'Noun (m)', form: 'Số nhiều: travaux', vi: 'công việc', en: 'work / job', noteVi: 'Số nhiều bất quy tắc: "des travaux". Khẩu ngữ hay nói "le boulot".', noteEn: 'Irregular plural "travaux". Casual slang: "le boulot".', level: 'A1' },
  'phrase': { lemma: 'phrase', posVi: 'Danh từ (f)', posEn: 'Noun (f)', form: 'Giống cái số ít', vi: 'câu (văn)', en: 'sentence', noteVi: 'Cẩn thận "faux ami" với tiếng Anh: "phrase" trong tiếng Pháp là CẢ MỘT CÂU, không chỉ là cụm từ!', noteEn: 'Classic false friend: French "phrase" means a full SENTENCE!', level: 'A1' },
  'contexte': { lemma: 'contexte', posVi: 'Danh từ (m)', posEn: 'Noun (m)', form: 'Giống đực số ít', vi: 'ngữ cảnh, bối cảnh', en: 'context', noteVi: 'Danh từ giống đực ("le contexte", "dans ce contexte").', noteEn: 'Masculine noun ("le contexte").', level: 'B1' },
  'grammaire': { lemma: 'grammaire', posVi: 'Danh từ (f)', posEn: 'Noun (f)', form: 'Giống cái số ít', vi: 'ngữ pháp', en: 'grammar', noteVi: 'Danh từ giống cái ("la grammaire française").', noteEn: 'Feminine noun ("la grammaire").', level: 'A1' },
  'langue': { lemma: 'langue', posVi: 'Danh từ (f)', posEn: 'Noun (f)', form: 'Giống cái số ít', vi: 'ngôn ngữ / cái lưỡi', en: 'language / tongue', noteVi: '"une langue vivante" = sinh ngữ; "registre de langue" = cấp độ ngôn ngữ.', noteEn: '"registre de langue" = speech register.', level: 'A1' },
  'salut': { lemma: 'salut', posVi: 'Thán từ', posEn: 'Interjection', form: 'Thân mật (Familier)', vi: 'chào nhé / tạm biệt nhé', en: 'hi / bye (casual)', noteVi: 'Vừa dùng để chào gặp mặt vừa dùng để tạm biệt với bạn bè ngang hàng.', noteEn: 'Means both "hi" and "bye" with friends.', level: 'A1' },
  'bonsoir': { lemma: 'bonsoir', posVi: 'Thán từ', posEn: 'Interjection', form: 'Tiêu chuẩn (buổi tối)', vi: 'chào buổi tối', en: 'good evening', noteVi: 'Thay cho "Bonjour" từ khoảng 18h trở đi.', noteEn: 'Replaces "Bonjour" from around 6 PM onward.', level: 'A1' },
  'oui': { lemma: 'oui', posVi: 'Trạng từ khẳng định', posEn: 'Affirmative adverb', form: 'Tiêu chuẩn', vi: 'vâng / có', en: 'yes', noteVi: 'Để phản bác một câu hỏi phủ định ("Tu ne viens pas ?"), phải dùng "Si !" thay vì "Oui !".', noteEn: 'To contradict a negative question ("Tu ne viens pas ?"), use "Si !" instead of "Oui !".', level: 'A1' },
  'non': { lemma: 'non', posVi: 'Trạng từ phủ định', posEn: 'Negative adverb', form: 'Tiêu chuẩn', vi: 'không', en: 'no', noteVi: 'Khi từ chối lịch sự luôn kèm "merci": "Non, merci".', noteEn: 'Soften refusals with "Non, merci".', level: 'A1' },
  'bonjour': { lemma: 'bonjour', posVi: 'Thán từ', posEn: 'Interjection', form: 'Tiêu chuẩn', vi: 'xin chào', en: 'hello', noteVi: 'Lời chào lịch sự bắt buộc vào ban ngày tại Pháp.', noteEn: 'Essential polite daytime greeting in France.', level: 'A1', dictId: 'bonjour' },
  'merci': { lemma: 'merci', posVi: 'Thán từ', posEn: 'Interjection', form: 'Tiêu chuẩn', vi: 'cảm ơn', en: 'thank you', noteVi: 'Đáp lại bằng "De rien" (thân mật) hoặc "Je vous en prie" (lịch sự).', noteEn: 'Reply with "De rien" (casual) or "Je vous en prie" (formal).', level: 'A1', dictId: 'merci' },
  'beaucoup': { lemma: 'beaucoup', posVi: 'Trạng từ', posEn: 'Adverb', form: 'Bất biến', vi: 'nhiều, rất nhiều', en: 'a lot / very much', noteVi: 'Đi với danh từ luôn dùng "beaucoup de".', noteEn: 'Always "beaucoup de" before nouns.', level: 'A1', dictId: 'beaucoup' },
  'parce que': { lemma: 'parce que', posVi: 'Liên từ nguyên nhân', posEn: 'Causal conjunction', form: '+ mệnh đề', vi: 'bởi vì', en: 'because', noteVi: 'Trả lời cho câu hỏi "Pourquoi ?".', noteEn: 'Answers "Pourquoi ?".', level: 'A1' },
  'parce qu’il': { lemma: 'parce que + il', posVi: 'Liên từ + Chủ ngữ', posEn: 'Conj. + Subject', form: 'Rút gọn trước nguyên âm', vi: 'bởi vì anh ấy / trời', en: 'because he / it', noteVi: 'Rút gọn bắt buộc "que + il" → "qu’il".', noteEn: 'Mandatory elision "que + il" → "qu’il".', level: 'A1' },
  'parce qu’elle': { lemma: 'parce que + elle', posVi: 'Liên từ + Chủ ngữ', posEn: 'Conj. + Subject', form: 'Rút gọn trước nguyên âm', vi: 'bởi vì cô ấy', en: 'because she', noteVi: 'Rút gọn bắt buộc "que + elle" → "qu’elle".', noteEn: 'Mandatory elision "que + elle" → "qu’elle".', level: 'A1' },
  'est-ce que': { lemma: 'est-ce que', posVi: 'Cụm nghi vấn', posEn: 'Question marker', form: 'Câu hỏi tiêu chuẩn (Courant)', vi: 'có phải ... không', en: 'do / does / is (question)', noteVi: 'Đặt đầu câu khẳng định để biến thành câu hỏi tiêu chuẩn rất tự nhiên.', noteEn: 'Turns any statement into a standard polite yes/no question.', level: 'A1' },
  'il y a': { lemma: 'il y a', posVi: 'Cụm vô nhân xưng', posEn: 'Impersonal phrase', form: 'Hiện tại (bất biến số nhiều)', vi: 'có (tồn tại)', en: 'there is / there are', noteVi: 'Luôn giữ nguyên "il y a" cho cả số ít lẫn số nhiều! Trước mốc thời gian mang nghĩa "cách đây" ("il y a deux ans").', noteEn: 'Invariable for singular and plural! Before time expressions means "ago".', level: 'A1' },
  'il faut': { lemma: 'falloir', posVi: 'Cụm vô nhân xưng', posEn: 'Impersonal phrase', form: '+ nguyên mẫu / que + Subj.', vi: 'cần phải', en: 'it is necessary / must', noteVi: 'Đi với nguyên mẫu cho quy tắc chung, hoặc "que + Subjonctif" cho người cụ thể.', noteEn: 'Takes infinitive for general rules, or "que + Subjunctive" for specific subjects.', level: 'A2' },
  'allé': { lemma: 'aller', posVi: 'Quá khứ phân từ', posEn: 'Past participle', form: 'Participe passé (m. sg.)', vi: 'đã đi', en: 'gone / went', noteVi: 'Đi với trợ động từ "être" và hợp giống số với chủ ngữ ("elle est allée").', noteEn: 'Takes "être" and agrees with subject ("elle est allée").', level: 'A2', dictId: 'aller' },
  'allée': { lemma: 'aller', posVi: 'Quá khứ phân từ', posEn: 'Past participle', form: 'Participe passé (f. sg.)', vi: 'đã đi (nữ)', en: 'gone / went (f.)', noteVi: 'Hợp giống cái với chủ ngữ khi đi với "être".', noteEn: 'Feminine agreement with "être".', level: 'A2', dictId: 'aller' },
  'pleuvait': { lemma: 'pleuvoir', posVi: 'Động từ vô nhân xưng', posEn: 'Impersonal verb', form: 'Imparfait (il)', vi: 'đang mưa (quá khứ)', en: 'was raining', noteVi: 'Thì Imparfait diễn tả bối cảnh thời tiết trong quá khứ.', noteEn: 'Imparfait describes background weather in the past.', level: 'A2' }
};

// Bi-directional everyday phrase table for offline VI <-> FR and EN <-> FR
const PHRASE_TABLE = [
  { vi: 'xin chào', en: 'hello', fr: 'Bonjour !' },
  { vi: 'chào buổi sáng', en: 'good morning', fr: 'Bonjour !' },
  { vi: 'chào buổi tối', en: 'good evening', fr: 'Bonsoir !' },
  { vi: 'tạm biệt', en: 'goodbye', fr: 'Au revoir !' },
  { vi: 'hẹn sớm gặp lại', en: 'see you soon', fr: 'À bientôt !' },
  { vi: 'cảm ơn nhiều', en: 'thank you very much', fr: 'Merci beaucoup !' },
  { vi: 'cảm ơn', en: 'thank you', fr: 'Merci !' },
  { vi: 'không có gì', en: 'you are welcome', fr: 'Je vous en prie.' },
  { vi: 'làm ơn', en: 'please', fr: 's’il vous plaît' },
  { vi: 'xin lỗi', en: 'excuse me', fr: 'Excusez-moi.' },
  { vi: 'tôi rất tiếc', en: 'i am sorry', fr: 'Je suis désolé(e).' },
  { vi: 'bạn khỏe không', en: 'how are you', fr: 'Comment allez-vous ?' },
  { vi: 'tôi khỏe cảm ơn', en: 'i am fine thank you', fr: 'Je vais très bien, merci.' },
  { vi: 'tôi không hiểu', en: 'i do not understand', fr: 'Je ne comprends pas.' },
  { vi: 'bạn có thể nói chậm hơn không', en: 'could you speak more slowly', fr: 'Pourriez-vous parler plus lentement ?' },
  { vi: 'bạn có thể giúp tôi không', en: 'could you help me', fr: 'Pourriez-vous m’aider, s’il vous plaît ?' },
  { vi: 'tôi đang học tiếng pháp', en: 'i am learning french', fr: 'J’apprends le français.' },
  { vi: 'tôi muốn một ly cà phê', en: 'i would like a coffee', fr: 'Je voudrais un café, s’il vous plaît.' },
  { vi: 'tôi thích học tiếng pháp', en: 'i like learning french', fr: 'J’aime apprendre le français.' },
  { vi: 'tôi sống ở việt nam', en: 'i live in vietnam', fr: 'J’habite au Vietnam.' },
  { vi: 'tên tôi là', en: 'my name is', fr: 'Je m’appelle' },
  { vi: 'từ này nghĩa là gì', en: 'what does this word mean', fr: 'Que signifie ce mot ?' },
  { vi: 'nói thế nào bằng tiếng pháp', en: 'how do you say in french', fr: 'Comment dit-on cela en français ?' },
  { vi: 'được thôi chốt nhé', en: 'sounds good', fr: 'Ça marche !' },
  { vi: 'tôi hoàn toàn đồng ý', en: 'i completely agree', fr: 'Je suis tout à fait d’accord.' },
  { vi: 'tôi cần luyện nói mỗi ngày', en: 'i need to practice speaking every day', fr: 'J’ai besoin de pratiquer l’oral tous les jours.' },
  { vi: 'mặc dù tiếng pháp khó', en: 'although french is difficult', fr: 'Bien que le français soit difficile' },
  { vi: 'hôm nay trời đẹp', en: 'the weather is nice today', fr: 'Il fait beau aujourd’hui.' },
  { vi: 'cho tôi xin hóa đơn', en: 'the bill please', fr: 'L’addition, s’il vous plaît.' },
  { vi: 'ga tàu điện ngầm ở đâu', en: 'where is the metro station', fr: 'Où se trouve la station de métro ?' },
  { vi: 'chúc một ngày tốt lành', en: 'have a nice day', fr: 'Bonne journée !' },
  { vi: 'chúc ngủ ngon', en: 'good night', fr: 'Bonne nuit !' },
  { vi: 'chúc ngon miệng', en: 'enjoy your meal', fr: 'Bon appétit !' }
];

// Multi-word French expressions to keep together during tokenization
const MULTI_WORD_FR = [
  's’il vous plaît', "s'il vous plaît", 's’il te plaît', "s'il te plaît",
  'il va sans dire que', 'il va sans dire', 'quand bien même', 'au fur et à mesure',
  'se rendre compte', 'me rends compte', 'te rends compte', 'me suis rendu compte',
  'mettre en valeur', 'remettre en question', 'tenir compte de', 'faire preuve de',
  'être en mesure de', 'être à même de', 'abonder dans le sens', 'à l’instar de',
  'en dépit des', 'en dépit de', 'à vrai dire', 'de surcroît', 'à fortiori',
  'bien que', 'bien qu’il', 'bien qu’elle', 'bien qu’on', 'parce que', 'parce qu’il',
  'est-ce que', 'qu’est-ce que', 'il y a', 'il faut', 'il paraît que',
  'avoir besoin de', 'ai besoin de', 'avoir envie de', 'ai envie de', 'avoir beau', 'ai beau',
  'ça marche', 'ça te dit', 'ça va', 'du coup', 'quand même', 'en fait', 'd’ailleurs', 'd’emblée',
  'peut-être', 'excusez-moi', 'je vous en prie', 'de rien', 'très bien', 'hier soir', 'ce soir'
];

function normalizeText(str) {
  return (str || '')
    .toLowerCase()
    .replace(/['’`]/g, '’')
    .replace(/[.,!?;:«»"()]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeAsciiVi(str) {
  return normalizeText(str).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

// Build fast dictionary lookup index
function buildDictLookup() {
  const byFr = new Map();
  for (const item of DICTIONARY) {
    const key = normalizeText(item.fr.replace(/\(.*?\)/g, ''));
    byFr.set(key, item);
    // Also map first word if single-word verb/adj
    if (!key.includes(' ')) byFr.set(key, item);
  }
  return byFr;
}

const DICT_BY_FR = buildDictLookup();

// Tokenize a French sentence preserving multi-word idioms & elisions
function tokenizeFrench(sentence) {
  const cleaned = sentence.replace(/'/g, '’').trim();
  const tokens = [];
  let i = 0;
  const sortedMulti = [...MULTI_WORD_FR].sort((a, b) => b.length - a.length);

  while (i < cleaned.length) {
    // Skip whitespace & punctuation separators
    if (/[\s,;:.!?«»"()—–-]/.test(cleaned[i])) {
      i++;
      continue;
    }
    const rest = cleaned.slice(i);
    const restLower = rest.toLowerCase();

    // Check multi-word expression match at word boundary
    let matchedMulti = null;
    for (const phrase of sortedMulti) {
      if (restLower.startsWith(phrase)) {
        const afterChar = rest[phrase.length];
        if (!afterChar || /[\s,;:.!?«»"()—–-]/.test(afterChar)) {
          matchedMulti = rest.slice(0, phrase.length);
          break;
        }
      }
    }
    if (matchedMulti) {
      tokens.push(matchedMulti);
      i += matchedMulti.length;
      continue;
    }

    // Check French elision prefixes: j’, l’, d’, n’, qu’, s’, m’, t’, c’
    const elisionMatch = rest.match(/^(qu’|[jldnsmtc]’)/i);
    if (elisionMatch) {
      tokens.push(elisionMatch[0]);
      i += elisionMatch[0].length;
      continue;
    }

    // Standard French word (including internal hyphens like pouvez-vous, aujourd’hui)
    const wordMatch = rest.match(/^[A-Za-zÀ-ÖØ-öø-ÿœŒæÆ]+(?:[’-][A-Za-zÀ-ÖØ-öø-ÿœŒæÆ]+)*/);
    if (wordMatch) {
      tokens.push(wordMatch[0]);
      i += wordMatch[0].length;
    } else {
      i++;
    }
  }
  return tokens;
}

// Inspect a single French token in context
function inspectFrenchToken(token, fullSentenceLower) {
  const lower = token.toLowerCase().replace(/'/g, '’');

  // 1. Check curated DICTIONARY first
  const dictExact = DICT_BY_FR.get(lower);
  if (dictExact) {
    return {
      token,
      lemma: dictExact.fr,
      posVi: dictExact.pos.vi,
      posEn: dictExact.pos.en,
      grammarForm: `${dictExact.level} · ${dictExact.register}`,
      meaningVi: dictExact.vi,
      meaningEn: dictExact.en,
      contextVi: dictExact.contextNote.vi,
      contextEn: dictExact.contextNote.en,
      level: dictExact.level,
      dictId: dictExact.id
    };
  }

  // 2. Check CORE_LEXICON
  if (CORE_LEXICON[lower]) {
    const c = CORE_LEXICON[lower];
    return {
      token,
      lemma: c.lemma,
      posVi: c.posVi,
      posEn: c.posEn,
      grammarForm: c.form,
      meaningVi: c.vi,
      meaningEn: c.en,
      contextVi: c.noteVi,
      contextEn: c.noteEn,
      level: c.level,
      dictId: c.dictId || null
    };
  }

  // 3. Check partial match against DICTIONARY lemmas (conjugated verbs / plural nouns)
  for (const item of DICTIONARY) {
    const base = item.fr.toLowerCase().replace(/\(.*?\)/g, '').replace(/'/g, '’').trim();
    const stem = base.replace(/(er|ir|re|oir)$/, '');
    if (stem.length >= 4 && lower.startsWith(stem) && !base.includes(' ')) {
      let formGuess = 'Biến thể chia từ / Inflected form';
      if (/(ais|ait|ions|iez|aient)$/.test(lower)) formGuess = 'Imparfait / Conditionnel';
      else if (/(rai|ras|ra|rons|rez|ront)$/.test(lower)) formGuess = 'Futur simple';
      else if (/(é|ée|és|ées|i|ie|u|ue)$/.test(lower)) formGuess = 'Participe passé (Quá khứ phân từ)';
      else if (/(ons|ez|ent|es|e)$/.test(lower)) formGuess = 'Présent / Subjonctif';
      return {
        token,
        lemma: item.fr,
        posVi: item.pos.vi,
        posEn: item.pos.en,
        grammarForm: formGuess,
        meaningVi: item.vi,
        meaningEn: item.en,
        contextVi: item.contextNote.vi,
        contextEn: item.contextNote.en,
        level: item.level,
        dictId: item.id
      };
    }
  }

  // 4. Morphological suffix heuristics for unknown French words
  let posVi = 'Từ nội dung', posEn = 'Content word', form = 'Từ loại suy luận', noteVi = 'Từ tiếng Pháp trong câu — chú ý mạo từ hoặc trợ động từ đứng trước để xác định giống và thì.', noteEn = 'French word in context — check preceding article or auxiliary for gender/tense.', level = 'B1';
  if (/ment$/.test(lower) && lower.length > 5) {
    posVi = 'Trạng từ (-ment)'; posEn = 'Adverb (-ment)'; form = 'Trạng từ cách thức';
    noteVi = 'Đuôi "-ment" là dấu hiệu kinh điển của trạng từ cách thức tiếng Pháp (tương đương "-ly" trong tiếng Anh).';
    noteEn = 'The "-ment" suffix marks a French manner adverb (similar to English "-ly").';
  } else if (/(tion|sion|té|ance|ence)$/.test(lower)) {
    posVi = 'Danh từ (giống cái)'; posEn = 'Noun (feminine)'; form = 'Danh từ giống cái (f.)';
    noteVi = 'Các danh từ kết thúc bằng -tion, -sion, -té, -ance, -ence hầu hết mang giống cái (la / une).';
    noteEn = 'Nouns ending in -tion, -sion, -té, -ance, -ence are almost always feminine (la / une).';
  } else if (/(age|ment|isme|eau|oir)$/.test(lower)) {
    posVi = 'Danh từ (thường giống đực)'; posEn = 'Noun (usually masc.)'; form = 'Danh từ giống đực (m.)';
    noteVi = 'Các đuôi -isme, -eau, -oir, và đa số -age thường là danh từ giống đực (le / un).';
    noteEn = 'Endings -isme, -eau, -oir, and most -age nouns are masculine (le / un).';
  } else if (/(er|ir|re)$/.test(lower) && lower.length > 4) {
    posVi = 'Động từ nguyên mẫu'; posEn = 'Infinitive verb'; form = 'Infinitif';
    noteVi = 'Động từ chưa chia (nguyên mẫu), thường đứng sau giới từ (de, à, pour) hoặc động từ khuyết thiếu (vouloir, pouvoir, aller).';
    noteEn = 'Unconjugated infinitive, typically following prepositions (de, à, pour) or modal verbs.';
  } else if (/(rais|rait|rions|riez|raient)$/.test(lower)) {
    posVi = 'Động từ (Conditionnel)'; posEn = 'Verb (Conditional)'; form = 'Conditionnel présent';
    noteVi = 'Đuôi -rais/-rait/-riez cho thấy thể Điều kiện (lịch sự hoặc giả định).';
    noteEn = 'Ending -rais/-rait/-riez signals the Conditional mood (politeness or hypothesis).';
    level = 'B1';
  } else if (/(ais|ait|ions|iez|aient)$/.test(lower)) {
    posVi = 'Động từ (Imparfait)'; posEn = 'Verb (Imperfect)'; form = 'Imparfait';
    noteVi = 'Đuôi -ais/-ait/-aient là dấu hiệu của thì Imparfait (miêu tả bối cảnh, thói quen quá khứ hoặc sau "si").';
    noteEn = 'Ending -ais/-ait/-aient marks the Imparfait (background, past habits, or after "si").';
    level = 'A2';
  } else if (/é(e|s|es)?$/.test(lower) && /(ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont)\s/.test(fullSentenceLower)) {
    posVi = 'Quá khứ phân từ'; posEn = 'Past participle'; form = 'Participe passé (-er → -é)';
    noteVi = 'Kết hợp với trợ động từ avoir/être để tạo thì Passé composé.';
    noteEn = 'Combines with avoir/être to form the Passé composé.';
    level = 'A2';
  }

  return {
    token,
    lemma: lower,
    posVi,
    posEn,
    grammarForm: form,
    meaningVi: 'Xem bản dịch tổng thể của câu',
    meaningEn: 'See full sentence translation above',
    contextVi: noteVi,
    contextEn: noteEn,
    level,
    dictId: null
  };
}

// Detect French grammar structures automatically for ANY French sentence
function detectFrenchGrammar(frText) {
  const s = frText.replace(/'/g, '’');
  const sl = s.toLowerCase();
  const findings = [];
  const formula = [];

  // 1. Negation
  if (/\b(ne|n’)\b.*\b(pas|jamais|plus|rien|personne|aucun)\b/.test(sl)) {
    const negWord = sl.match(/\b(pas|jamais|plus|rien|personne)\b/)?.[0] || 'pas';
    findings.push({
      titleVi: `Cấu trúc Phủ định (ne ... ${negWord})`,
      titleEn: `Negation Structure (ne ... ${negWord})`,
      descVi: `Phủ định tiếng Pháp gồm hai thành phần "ne/n’" và "${negWord}" kẹp hai bên động từ được chia (hoặc trợ động từ ở thì kép).`,
      descEn: `French negation wraps "ne/n’" and "${negWord}" around the conjugated verb (or auxiliary in compound tenses).`
    });
    formula.push({ role: 'Phủ định / Negation', text: `ne + [Verbe] + ${negWord}` });
  }

  // 2. Polite Conditional
  if (/\b(voudrais|voudriez|pourrais|pourriez|aimerais|aimeriez|auriez|seriez|devrais|devriez)\b/.test(sl)) {
    findings.push({
      titleVi: 'Thể Điều kiện lịch sự / Giả định (Conditionnel présent)',
      titleEn: 'Polite / Hypothetical Conditional',
      descVi: 'Người Pháp dùng Conditionnel (voudrais, pourriez, aimerais...) để diễn đạt yêu cầu lịch sự, lời khuyên nhẹ nhàng hoặc giả thiết.',
      descEn: 'French uses the Conditional (voudrais, pourriez, aimerais...) for polite requests, gentle advice, or hypotheses.'
    });
    formula.push({ role: 'Conditionnel', text: '[Sujet] + [Verbe -rais/-riez]' });
  }

  // 3. Subjunctive triggers
  if (/\b(bien que|bien qu’|il faut que|il faut qu’|pour que|afin que|avant que|quoique|je veux que|je souhaite que)\b/.test(sl)) {
    findings.push({
      titleVi: 'Thức Giả định (Subjonctif)',
      titleEn: 'Subjunctive Mood Trigger',
      descVi: 'Câu chứa cụm liên từ/biểu đạt bắt buộc chia động từ vế phụ ở Subjonctif (thể hiện nhượng bộ, mục đích, mong muốn hay sự cần thiết).',
      descEn: 'Contains a trigger conjunction/expression requiring the Subjunctive mood (concession, purpose, necessity, or desire).'
    });
    formula.push({ role: 'Subjonctif', text: '[Trigger + que] + [Subjonctif]' });
  }

  // 4. Hypothetical Si clause
  if (/\b(si|s’il|s’ils)\b/.test(sl) && /(ais|ait|ions|iez|aient)\b/.test(sl)) {
    findings.push({
      titleVi: 'Câu điều kiện giả định (Si + Imparfait → Conditionnel)',
      titleEn: 'Hypothetical Si-Clause (Si + Imparfait → Conditional)',
      descVi: 'Mệnh đề sau "si" dùng thì Imparfait; mệnh đề chính dùng Conditionnel présent. Không bao giờ dùng Conditionnel ngay sau "si"!',
      descEn: 'The "si" clause takes Imparfait; the main clause takes Present Conditional. Never put Conditional right after "si"!'
    });
    formula.push({ role: 'Điều kiện / Conditional', text: 'Si + Imparfait → Conditionnel' });
  }

  // 5. Passé composé
  if (/\b(ai|as|a|avons|avez|ont|suis|es|est|sommes|êtes|sont)\s+(?:très\s+|bien\s+|beaucoup\s+|déjà\s+|souvent\s+|pas\s+)?[a-zà-ÿ]+(?:é|ée|és|ées|is|it|fait|dit|vu|pu|lu|compris|pris|appris|allé|allée|venu|venue|parti|partie|mangé|parlé|bossé|réussi)(?=\s|[.,!?;:]|$)/.test(sl)) {
    findings.push({
      titleVi: 'Thì Quá khứ kép (Passé composé)',
      titleEn: 'Compound Past Tense (Passé composé)',
      descVi: 'Diễn tả hành động đã xảy ra và hoàn tất trong quá khứ: [Trợ động từ avoir/être] + [Quá khứ phân từ]. Nhớ hợp giống số khi dùng "être"!',
      descEn: 'Expresses completed past actions: [avoir/être auxiliary] + [Past participle]. Remember gender/number agreement with "être"!'
    });
    formula.push({ role: 'Passé composé', text: '[avoir / être] + [Participe passé]' });
  }

  // 5b. Imparfait
  if (/(?:ais|ait|ions|iez|aient)(?=\s|[.,!?;:]|$)/.test(sl) && !/\b(voudrais|pourrais|aimerais|devrais|serais|aurais|pourriez|voudriez)\b/.test(sl)) {
    findings.push({
      titleVi: 'Thì Quá khứ chưa hoàn thành (Imparfait)',
      titleEn: 'Imperfect Past Tense (Imparfait)',
      descVi: 'Đuôi -ais/-ait/-ions/-iez/-aient diễn tả bối cảnh, thời tiết, trạng thái hoặc thói quen kéo dài trong quá khứ.',
      descEn: 'Endings -ais/-ait/-ions/-iez/-aient describe background scenes, weather, states, or past habits.'
    });
    formula.push({ role: 'Imparfait', text: '[Radical] + -ais / -ait / -aient' });
  }

  // 6. Futur proche
  if (/\b(vais|vas|va|allons|allez|vont)\s+[a-zà-ÿ]+(er|ir|re)\b/.test(sl)) {
    findings.push({
      titleVi: 'Thì Tương lai gần (Futur proche)',
      titleEn: 'Near Future Tense (Futur proche)',
      descVi: 'Công thức cực kỳ phổ biến trong giao tiếp: động từ "aller" chia ở hiện tại + động từ nguyên mẫu (diễn tả kế hoạch sắp làm).',
      descEn: 'Everyday future pattern: present-tense "aller" + infinitive (upcoming plans or intentions).'
    });
    formula.push({ role: 'Futur proche', text: '[aller (présent)] + [Infinitif]' });
  }

  // 7. Questions
  if (/\?/.test(s) || /\b(est-ce que|est-ce qu’|qu’est-ce que|pouvez-vous|pourriez-vous|avez-vous|comment|pourquoi|où)\b/.test(sl)) {
    const isInversion = /\b(pouvez-vous|pourriez-vous|avez-vous|êtes-vous|allez-vous|voulez-vous|pensez-vous|souhaitez-vous|envisagez-vous)\b/.test(sl);
    findings.push({
      titleVi: isInversion ? 'Câu hỏi đảo ngữ trang trọng (Inversion)' : 'Cấu trúc Câu hỏi tiếng Pháp',
      titleEn: isInversion ? 'Formal Inverted Question' : 'French Question Structure',
      descVi: isInversion
        ? 'Đảo động từ lên trước đại từ chủ ngữ nối bằng dấu gạch ngang thể hiện cấp độ lịch sự/trang trọng.'
        : 'Tiếng Pháp có 3 cấp độ đặt câu hỏi: lên giọng cuối câu (thân mật), dùng "Est-ce que" (tiêu chuẩn), hoặc đảo ngữ (trang trọng).',
      descEn: isInversion
        ? 'Inverting verb and subject pronoun with a hyphen signals polite or formal register.'
        : 'French has 3 question registers: rising intonation (casual), "Est-ce que" (standard), and subject-verb inversion (formal).'
    });
    formula.push({ role: 'Nghi vấn / Question', text: isInversion ? '[Verbe]-[Sujet] ?' : '[Mot interrogatif / Est-ce que] + [Phrase] ?' });
  }

  // 8. Reflexive verbs
  if (/\b(je me|je m’|tu te|tu t’|il se|elle se|on se|on s’|nous nous|vous vous|ils se|elles se)\b/.test(sl)) {
    findings.push({
      titleVi: 'Động từ phản thân (Verbe pronominal)',
      titleEn: 'Reflexive / Pronominal Verb',
      descVi: 'Chủ ngữ đi kèm đại từ phản thân tương ứng (je me, tu te, il se, nous nous, vous vous). Khi chia Passé composé, động từ phản thân LUÔN dùng trợ động từ "être"!',
      descEn: 'Paired with a matching reflexive pronoun (je me, tu te, on se...). In Passé composé, reflexive verbs ALWAYS take "être"!'
    });
    formula.push({ role: 'Phản thân / Reflexive', text: '[Sujet] + [me/te/se] + [Verbe]' });
  }

  // 9. Formal C1/C2 markers
  if (/\b(néanmoins|toutefois|en dépit de|nonobstant|quand bien même|il va sans dire|de surcroît|à fortiori|d’emblée|à l’instar de|abonder dans)\b/.test(sl)) {
    findings.push({
      titleVi: 'Cấp độ Ngôn ngữ Trang trọng / Học thuật (Soutenu · C1–C2)',
      titleEn: 'Elevated Academic / Formal Register (Soutenu · C1–C2)',
      descVi: 'Câu sử dụng từ nối hoặc cấu trúc đặc trưng của văn phong học thuật, ngoại giao và tranh luận bậc cao.',
      descEn: 'Uses connectors and idioms characteristic of formal, diplomatic, and C1–C2 academic discourse.'
    });
  }

  // 10. Casual Familier markers
  if (/\b(salut|ça marche|ça te dit|du coup|piger|pigé|bosser|bossé|sympa|t’inquiète|carrément|ouais|grave|bof)\b/.test(sl)) {
    findings.push({
      titleVi: 'Cấp độ Khẩu ngữ Thân mật (Familier)',
      titleEn: 'Conversational Casual Register (Familier)',
      descVi: 'Câu mang sắc thái tự nhiên dùng giữa bạn bè, sinh viên hoặc đồng nghiệp thân thiết. Tránh dùng trong thư tín trang trọng hay phỏng vấn.',
      descEn: 'Natural everyday phrasing used among friends and peers. Avoid in formal emails or interviews.'
    });
  }

  // Fallback general SVO structure
  if (findings.length === 0) {
    findings.push({
      titleVi: 'Cấu trúc câu trần thuật chuẩn tiếng Pháp (Sujet + Verbe + Complément)',
      titleEn: 'Standard French Declarative Structure (Subject + Verb + Complement)',
      descVi: 'Tiếng Pháp tuân theo trật tự cơ bản Chủ ngữ + Động từ chia theo ngôi + Tân ngữ/Bổ ngữ. Lưu ý tính từ đa số đứng SAU danh từ và hợp giống số với danh từ.',
      descEn: 'French follows Subject + Conjugated Verb + Object/Complement. Most adjectives follow the noun and agree in gender and number.'
    });
    formula.push({ role: 'Trần thuật / Declarative', text: '[Sujet] + [Verbe conjugué] + [Complément]' });
  }

  // Estimate register & CEFR
  let register = 'courant';
  if (/\b(néanmoins|toutefois|en dépit|nonobstant|quand bien même|il va sans dire|de surcroît|à fortiori|abonder|appréhender|œuvrer|préconiser|circonscrire|élucider|pourriez-vous|je vous prie)\b/.test(sl)) {
    register = 'soutenu';
  } else if (/\b(salut|ça marche|ça te dit|du coup|piger|pigé|bosser|bossé|sympa|ouais|t’as|j’ai pas|carrément)\b/.test(sl)) {
    register = 'familier';
  }

  let level = 'A2';
  if (/\b(nonobstant|quand bien même|il va sans dire|abonder|de surcroît|à fortiori|élucider|circonscrire|se prévaloir|démêler|paradoxalement)\b/.test(sl)) level = 'C2';
  else if (/\b(appréhender|susciter|s’avérer|avoir beau|toutefois|en dépit|préconiser|incontournable|d’emblée|œuvrer|être en mesure|à l’instar)\b/.test(sl)) level = 'C1';
  else if (/\b(envisager|nuancer|néanmoins|faire preuve|davantage|remettre en question|tenir compte|aboutir|afin de|mettre en valeur|à vrai dire|au fur et à mesure)\b/.test(sl)) level = 'B2';
  else if (/\b(bien que|malgré|se rendre compte|d’ailleurs|quand même|du coup|piger|réussir|améliorer|s’habituer|en fait)\b/.test(sl)) level = 'B1';
  else if (sl.split(/\s+/).length <= 7 && /\b(bonjour|merci|salut|je suis|je voudrais|j’habite|j’aime|parle)\b/.test(sl)) level = 'A1';

  // Generate context-aware natural French responses
  const responses = [];
  if (/\b(bonjour|bonsoir|salut)\b/.test(sl)) {
    responses.push({ register: 'courant', fr: 'Bonjour ! Ravi(e) de vous parler. Comment puis-je vous aider ?', vi: 'Xin chào! Rất vui được trò chuyện. Tôi có thể giúp gì cho bạn?', en: 'Hello! Pleased to speak with you. How can I help?' });
    responses.push({ register: 'familier', fr: 'Salut ! Ça va bien et toi ?', vi: 'Chào cậu! Mình ổn, còn cậu?', en: 'Hi! Doing well, and you?' });
  } else if (/\?/.test(s)) {
    responses.push({ register: 'courant', fr: 'Oui, bien sûr ! Avec plaisir.', vi: 'Vâng, tất nhiên rồi! Rất sẵn lòng.', en: 'Yes, of course! With pleasure.' });
    responses.push({ register: 'soutenu', fr: 'Volontiers, je vous réponds avec précision.', vi: 'Rất sẵn lòng, tôi xin giải đáp cụ thể cho bạn.', en: 'Gladly, let me answer that precisely.' });
  } else if (register === 'soutenu') {
    responses.push({ register: 'soutenu', fr: 'C’est une remarque particulièrement pertinente ; j’abonde dans votre sens.', vi: 'Đó là một nhận xét đặc biệt xác đáng; tôi hoàn toàn đồng tình với bạn.', en: 'That is a particularly pertinent remark; I fully concur.' });
    responses.push({ register: 'courant', fr: 'Je suis tout à fait d’accord avec votre point de vue.', vi: 'Tôi hoàn toàn đồng ý với góc nhìn của bạn.', en: 'I completely agree with your point of view.' });
  } else {
    responses.push({ register: 'familier', fr: 'Ah génial, merci de partager !', vi: 'Ồ tuyệt quá, cảm ơn cậu đã chia sẻ!', en: 'Oh awesome, thanks for sharing!' });
    responses.push({ register: 'courant', fr: 'C’est très clair, merci beaucoup !', vi: 'Rất rõ ràng rồi, cảm ơn bạn nhiều!', en: 'That is very clear, thank you very much!' });
  }

  return {
    level,
    register,
    formula,
    findings,
    responses
  };
}

// Offline translation helper between VI, EN, and FR
function offlineTranslate(text, srcLang, dstLang) {
  const norm = normalizeText(text);
  const normAscii = normalizeAsciiVi(text);

  // 1. Check LESSON_SENTENCES exact/close match
  for (const s of LESSON_SENTENCES) {
    if (normalizeText(s[srcLang]) === norm || normalizeAsciiVi(s[srcLang]) === normAscii) {
      return { curated: s, fr: s.fr, vi: s.vi, en: s.en, source: 'curated' };
    }
  }

  // 2. Check DICTIONARY entries & examples
  for (const d of DICTIONARY) {
    if (normalizeText(d[srcLang]) === norm || normalizeAsciiVi(d[srcLang]) === normAscii) {
      return { dictMatch: d, fr: d.fr, vi: d.vi, en: d.en, source: 'dictionary' };
    }
    if (normalizeText(d.example[srcLang]) === norm || normalizeAsciiVi(d.example[srcLang]) === normAscii) {
      return { fr: d.example.fr, vi: d.example.vi, en: d.example.en, source: 'dictionary_example' };
    }
  }

  // 3. Check SCENARIOS lines
  for (const sc of SCENARIOS) {
    for (const lv of [...sc.levels, ...sc.replies]) {
      if (normalizeText(lv[srcLang]) === norm || normalizeAsciiVi(lv[srcLang]) === normAscii) {
        return { fr: lv.fr, vi: lv.vi, en: lv.en, source: 'scenario' };
      }
    }
  }

  // 4. Check PHRASE_TABLE exact or substring phrase replacement
  for (const p of PHRASE_TABLE) {
    if (normalizeText(p[srcLang]) === norm || normalizeAsciiVi(p[srcLang]) === normAscii) {
      return { fr: p.fr, vi: p.vi, en: p.en, source: 'phrase' };
    }
  }

  // 5. Smart phrase + word composition fallback
  if (srcLang === 'fr') {
    const tokens = tokenizeFrench(text);
    const viParts = [];
    const enParts = [];
    const hasPas = tokens.some(t => ['pas', 'jamais', 'plus', 'rien'].includes(t.toLowerCase()));
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      const tl = tok.toLowerCase();
      if ((tl === 'ne' || tl === 'n’') && hasPas) continue;
      if (['l’', 'le', 'la', 'les'].includes(tl) && i + 1 < tokens.length) {
        enParts.push('the');
        continue;
      }
      const info = inspectFrenchToken(tok, norm);
      if (info.meaningVi && !info.meaningVi.startsWith('Xem bản dịch')) {
        const viClean = info.meaningVi.split(/[;/,]/)[0].replace(/\(.*?\)/g, '').trim();
        const enClean = info.meaningEn.split(/[;/,]/)[0].replace(/\(.*?\)/g, '').trim();
        if (viClean) viParts.push(viClean);
        if (enClean) enParts.push(enClean);
      } else {
        viParts.push(tok);
        enParts.push(tok);
      }
    }
    return {
      fr: text.trim(),
      vi: capitalizeFirst(viParts.join(' ')),
      en: capitalizeFirst(enParts.join(' ')),
      source: 'lexicon_gloss'
    };
  } else {
    // Source is VI or EN -> translate to FR via phrase & dictionary matching
    let working = text.trim();
    const matchedFrChunks = [];
    let matchedAny = false;

    // Sort phrases longest-first
    const sortedPhrases = [...PHRASE_TABLE].sort((a, b) => b[srcLang].length - a[srcLang].length);
    for (const p of sortedPhrases) {
      const key = normalizeText(p[srcLang]);
      if (norm.includes(key)) {
        matchedFrChunks.push(p.fr);
        matchedAny = true;
        break;
      }
    }

    if (!matchedAny) {
      // Search DICTIONARY & CORE_LEXICON reverse
      const words = norm.split(/\s+/);
      const out = [];
      for (const w of words) {
        let found = null;
        for (const d of DICTIONARY) {
          const dVal = normalizeText(d[srcLang]);
          if (dVal.split(/[,;/]/).some(part => part.trim() === w)) {
            found = d.fr;
            break;
          }
        }
        if (!found) {
          for (const [frKey, info] of Object.entries(CORE_LEXICON)) {
            const cVal = normalizeText(info[srcLang]);
            if (cVal.split(/[,;/]/).some(part => part.trim() === w)) {
              found = info.lemma;
              break;
            }
          }
        }
        if (found) {
          out.push(found);
          matchedAny = true;
        } else {
          out.push(w);
        }
      }
      const assembledFr = capitalizeFirst(out.join(' '));
      return {
        fr: assembledFr,
        vi: srcLang === 'vi' ? working : assembledFr,
        en: srcLang === 'en' ? working : assembledFr,
        source: matchedAny ? 'lexicon_gloss' : 'passthrough'
      };
    }

    const bestFr = matchedFrChunks[0];
    return {
      fr: bestFr,
      vi: srcLang === 'vi' ? working : bestFr,
      en: srcLang === 'en' ? working : bestFr,
      source: 'phrase_partial'
    };
  }
}

function capitalizeFirst(s) {
  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// Optional live translation API helper (silent graceful fallback if offline/CSP-blocked)
async function tryOnlineTranslate(text, src, dst) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3500);
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${src}|${dst}`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    if (data && data.responseData && data.responseData.translatedText && !data.responseData.translatedText.includes('MYMEMORY WARNING')) {
      return data.responseData.translatedText;
    }
    return null;
  } catch {
    clearTimeout(timer);
    return null;
  }
}

// Master Translation + Contextual & Grammar Analysis Pipeline
async function translateAndAnalyze(inputText, srcLang, dstLang, useOnline = false) {
  const trimmed = (inputText || '').trim();
  if (!trimmed) return null;

  const base = offlineTranslate(trimmed, srcLang, dstLang);

  // If curated full lesson sentence matched, return immediately with rich hand-authored data
  if (base.curated) {
    const s = base.curated;
    return {
      isCurated: true,
      isOnline: false,
      srcLang,
      dstLang,
      fr: s.fr,
      vi: s.vi,
      en: s.en,
      level: s.level,
      register: s.register,
      formula: s.formula,
      grammar: s.grammar,
      findings: [],
      words: s.words,
      responses: s.responses
    };
  }

  let frText = base.fr;
  let viText = base.vi;
  let enText = base.en;
  let isOnline = false;

  // If custom free text & online assist enabled, try live API cleanly
  if (useOnline && (base.source === 'lexicon_gloss' || base.source === 'passthrough' || base.source === 'phrase_partial')) {
    const primaryOnline = await tryOnlineTranslate(trimmed, srcLang, dstLang);
    if (primaryOnline) {
      isOnline = true;
      if (dstLang === 'fr') frText = primaryOnline;
      if (dstLang === 'vi') viText = primaryOnline;
      if (dstLang === 'en') enText = primaryOnline;
      // Also fetch parallel third language if helpful
      const thirdLang = ['fr', 'vi', 'en'].find(l => l !== srcLang && l !== dstLang);
      if (thirdLang) {
        const secondaryOnline = await tryOnlineTranslate(trimmed, srcLang, thirdLang);
        if (secondaryOnline) {
          if (thirdLang === 'fr') frText = secondaryOnline;
          if (thirdLang === 'vi') viText = secondaryOnline;
          if (thirdLang === 'en') enText = secondaryOnline;
        }
      }
    }
  }

  // Run full French Word Context & Grammar Analyzer on the French text
  const frTokens = tokenizeFrench(frText);
  const frLower = frText.toLowerCase().replace(/'/g, '’');
  const words = frTokens.map(tok => inspectFrenchToken(tok, frLower));
  const analysis = detectFrenchGrammar(frText);

  return {
    isCurated: false,
    isOnline,
    srcLang,
    dstLang,
    fr: frText,
    vi: viText,
    en: enText,
    level: analysis.level,
    register: analysis.register,
    formula: analysis.formula,
    grammar: null,
    findings: analysis.findings,
    words,
    responses: analysis.responses
  };
}
