// Atelier Français — Curated Linguistic Dataset (VI / EN / FR)
// Covers CEFR A1–C2 Dictionary, Register Comparisons, Lesson Sentences,
// Grammar Patterns, Communication Scenarios, and Mini-Game Prompts.

const I18N = {
  vi: {
    brandSub: 'Học tiếng Pháp theo ngữ cảnh & cấp độ CEFR',
    navTranslator: 'Dịch & Phân tích',
    navDictionary: 'Từ điển A1–C2',
    navVerbs: 'Động từ & Chia thì',
    navScenarios: 'Đối đáp',
    navPractice: 'Ôn tập',
    streakLabel: 'Chuỗi ngày',
    daysUnit: 'ngày',
    dailyGoal: 'Mục tiêu hôm nay',
    savedWords: 'Từ đã lưu',
    heroTitle: 'Dịch thuật, hiểu sâu ngữ pháp và làm chủ cấp độ tiếng Pháp',
    heroSubtitle: 'Chuyển đổi linh hoạt giữa Tiếng Việt, Tiếng Anh và Tiếng Pháp — phân tích ngữ cảnh từng từ, cấu trúc câu và cách đối đáp tự nhiên từ A1 đến C2.',
    // Translator
    transTitle: 'Dịch trên màn hình & Phân tích ngữ cảnh',
    sourceLabel: 'Ngôn ngữ nguồn',
    targetLabel: 'Ngôn ngữ đích',
    langVi: 'Tiếng Việt',
    langEn: 'Tiếng Anh',
    langFr: 'Tiếng Pháp',
    swapLang: 'Đổi chiều',
    inputPlaceholderFr: 'Nhập câu tiếng Pháp để dịch và phân tích ngữ cảnh, cấu trúc ngữ pháp...',
    inputPlaceholderVi: 'Nhập câu tiếng Việt để dịch sang tiếng Pháp và xem cấu trúc câu...',
    inputPlaceholderEn: 'Nhập câu tiếng Anh để dịch sang tiếng Pháp và xem phân tích ngữ pháp...',
    translateBtn: 'Dịch & Phân tích',
    clearBtn: 'Xóa',
    listenFr: 'Nghe phát âm',
    slowSpeed: 'Chậm 0.75×',
    normalSpeed: 'Chuẩn 1×',
    copyBtn: 'Sao chép',
    copied: 'Đã sao chép',
    onlineAssistLabel: 'Hỗ trợ dịch trực tuyến cho câu tự do',
    onlineAssistHint: 'Dùng từ điển & bộ phân tích ngữ pháp tích hợp; bật thêm nếu trình duyệt cho phép gọi API dịch câu dài tự do.',
    sampleLessons: 'Câu mẫu theo bài học',
    topicAll: 'Tất cả',
    topicGreeting: 'Giao tiếp',
    topicCafe: 'Đời sống',
    topicStudy: 'Học tập',
    topicWork: 'Công việc',
    topicDebate: 'Tranh luận',
    resultTranslation: 'Bản dịch',
    otherLangTranslation: 'Bản dịch song song',
    wordContextTitle: 'Ngữ cảnh từng từ trong câu (Nhấp vào từ tiếng Pháp để xem chi tiết)',
    clickWordHint: 'Chọn một từ tiếng Pháp ở trên để xem từ loại, chia động từ và sắc thái trong câu.',
    lemmaLabel: 'Từ gốc',
    posLabel: 'Từ loại',
    grammarFormLabel: 'Hình thái / Chia',
    meaningInContext: 'Nghĩa trong câu này',
    contextNuance: 'Ngữ cảnh sử dụng',
    saveToDeck: 'Lưu vào Flashcard',
    savedInDeck: 'Đã lưu vào Flashcard',
    viewInDict: 'Xem trong Từ điển',
    grammarStructureTitle: 'Cấu trúc ngữ pháp của câu',
    grammarFormula: 'Công thức cấu trúc',
    grammarExplanation: 'Giải thích ngữ pháp',
    grammarTip: 'Lưu ý quan trọng cho người học',
    naturalResponsesTitle: 'Cách đáp lại người Pháp trong tình huống này',
    detectedStructures: 'Cấu trúc ngữ pháp nhận diện được',
    customTranslationNotice: 'Phân tích tự động từ kho ngữ pháp & từ vựng tích hợp.',
    onlineTranslationBadge: 'Dịch tự do trực tuyến + Phân tích ngữ pháp tích hợp',
    // Dictionary
    dictTitle: 'Từ điển tiếng Pháp theo chuẩn quốc tế CEFR (A1 – C2)',
    dictSubtitle: 'Phân biệt rõ trình độ ngôn ngữ, sắc thái giao tiếp (Thân mật · Tiêu chuẩn · Trang trọng) và cách phản hồi tự nhiên.',
    searchPlaceholder: 'Tìm từ tiếng Pháp, nghĩa tiếng Việt, tiếng Anh hoặc chủ đề...',
    levelAll: 'Tất cả cấp độ',
    registerAll: 'Mọi sắc thái',
    regFamilier: 'Thân mật (Familier)',
    regCourant: 'Tiêu chuẩn (Courant)',
    regSoutenu: 'Trang trọng (Soutenu)',
    regFamilierShort: 'Thân mật',
    regCourantShort: 'Tiêu chuẩn',
    regSoutenuShort: 'Trang trọng',
    showingCount: 'Hiển thị',
    wordsUnit: 'từ',
    onlySaved: 'Chỉ từ đã lưu',
    selectWordPrompt: 'Chọn một từ để xem so sánh cấp độ diễn đạt và cách đối đáp.',
    registerLadderTitle: 'So sánh cấp độ ngôn ngữ (Cùng ý nghĩa)',
    exampleSentence: 'Câu ví dụ',
    howToRespond: 'Cách đối đáp với người Pháp',
    frenchSays: 'Người Pháp nói',
    replyCasual: 'Đáp thân mật (bạn bè)',
    replyFormal: 'Đáp lịch sự / trang trọng',
    analyzeThisSentence: 'Phân tích câu này',
    noResults: 'Không tìm thấy từ nào phù hợp. Hãy thử đổi bộ lọc hoặc từ khóa.',
    // Scenarios
    scenariosTitle: 'Cẩm nang Cấp độ Ngôn ngữ & Cách Đối đáp Người Pháp',
    scenariosSubtitle: 'Cùng một tình huống giao tiếp, người Pháp nói rất khác nhau tùy mối quan hệ và trình độ. So sánh trực quan từ A1–A2 đến C1–C2.',
    scenarioCompareLabel: 'Các cách diễn đạt theo cấp độ',
    scenarioReplyLabel: 'Gợi ý đáp lại tự nhiên',
    tryInTranslator: 'Đưa vào trình phân tích',
    // Practice & Games
    practiceTitle: 'Ôn tập hằng ngày & Trò chơi tiếng Pháp',
    practiceSubtitle: 'Duy trì thói quen mỗi ngày với Flashcard lặp lại ngắt quãng và các mini-game củng cố ngữ pháp, từ vựng và phản xạ giao tiếp.',
    tabFlashcards: 'Thẻ Flashcard',
    tabBuilder: 'Ghép câu ngữ pháp',
    tabQuiz: 'Thử thách Đối đáp',
    tabMatch: 'Nối cặp siêu tốc',
    deckFilter: 'Bộ thẻ ôn tập',
    deckDue: 'Cần ôn hôm nay',
    deckSaved: 'Từ đã lưu của tôi',
    deckAll: 'Toàn bộ A1–C2',
    flipHint: 'Nhấp vào thẻ hoặc nhấn phím Space để lật xem nghĩa & ngữ cảnh',
    showHint: 'Gợi ý ví dụ',
    rateAgain: 'Quên rồi',
    rateHard: 'Hơi khó',
    rateGood: 'Nhớ rõ',
    rateEasy: 'Quá dễ',
    cardsReviewed: 'Đã ôn hôm nay',
    cardsMastered: 'Đã thuộc',
    deckEmptySaved: 'Bạn chưa lưu từ nào. Hãy nhấn "Lưu vào Flashcard" trong Từ điển hoặc Trình dịch để tạo bộ thẻ riêng!',
    builderPrompt: 'Sắp xếp các mảnh từ tiếng Pháp để tạo thành câu đúng ngữ pháp:',
    builderCheck: 'Kiểm tra câu',
    builderReset: 'Xếp lại',
    builderNext: 'Câu tiếp theo',
    builderCorrect: 'Chính xác! Câu tiếng Pháp hoàn chỉnh:',
    builderWrong: 'Chưa đúng thứ tự hoặc cấu trúc. Hãy thử lại hoặc xem gợi ý nhé!',
    builderHintBtn: 'Xem gợi ý cấu trúc',
    quizSituation: 'Tình huống giao tiếp',
    quizTargetReg: 'Yêu cầu sắc thái',
    quizQuestion: 'Bạn nên đáp lại như thế nào cho tự nhiên và đúng cấp độ?',
    quizNext: 'Tình huống tiếp theo',
    quizScore: 'Điểm phiên này',
    quizCorrectMsg: 'Tuyệt vời! Phản hồi rất tự nhiên và đúng sắc thái.',
    quizWrongMsg: 'Chưa thật phù hợp với ngữ cảnh này. Hãy xem giải thích bên dưới:',
    matchTitle: 'Nối cặp từ tiếng Pháp với nghĩa tương ứng trước khi hết giờ',
    matchStart: 'Bắt đầu vòng mới',
    matchRestart: 'Chơi lại',
    matchTime: 'Thời gian',
    matchCombo: 'Combo',
    matchBest: 'Kỷ lục',
    matchDone: 'Hoàn thành xuất sắc!',
    matchTimeUp: 'Hết giờ rồi! Thử lại để phá kỷ lục nhé.',
    xpEarned: '+{xp} XP',
    activity7Days: 'Hoạt động 7 ngày qua',
    backToList: '← Quay lại danh sách',
    pageTitle: 'Atelier Français — Dịch Việt/Anh–Pháp, Phân tích Ngữ pháp & Từ điển CEFR A1–C2',
    onlyCurated: '★ Tuyển chọn (72)',
    badgeCurated: 'Tuyển chọn',
    badgeImported: 'FLELex · Wiktionary',
    loadingDict: 'Đang tải dữ liệu từ điển chuẩn CEFR...',
    loadMoreWords: 'Xem thêm ({n} từ nữa)',
    allSensesTitle: 'Các nét nghĩa chính',
    sourceAttributionTitle: 'Nguồn dữ liệu & Trích dẫn',
    cefrLevelSource: 'Cấp độ CEFR',
    definitionSource: 'Định nghĩa',
    ipaSource: 'Phiên âm IPA',
    licenseLabel: 'Giấy phép',
    corpusFreqLabel: 'Tần suất FLELex',
    curatedSourceNote: 'Mục từ biên soạn bởi Atelier Français — bao gồm bảng so sánh sắc thái & gợi ý đối đáp.',
    openOnViWikt: 'vi.wiktionary.org ↗',
    openOnEnWikt: 'en.wiktionary.org ↗',
    liveLookupBtn: 'Tra « {q} » trực tuyến trên Wiktionary',
    liveLookupHint: 'Không thấy từ bạn cần trong bộ 500 từ có sẵn? Tra trực tiếp trên Wiktionary tiếng Việt & tiếng Anh.',
    liveLookupLoading: 'Đang tra « {q} » trên Wiktionary...',
    liveLookupBadge: 'Tra trực tuyến · Wiktionary',
    liveLookupNotFound: 'Không tìm thấy mục từ tiếng Pháp « {q} » trên Wiktionary. Hãy kiểm tra chính tả hoặc thử dạng từ gốc (ví dụ: manger, maison).',
    liveLookupError: 'Không thể kết nối tới Wiktionary (hãy kiểm tra kết nối mạng).',
    liveViSection: 'Nghĩa tiếng Việt (vi.wiktionary.org)',
    liveEnSection: 'Nghĩa tiếng Anh (en.wiktionary.org)',
    liveNoViFallback: 'Chưa có mục tiếng Pháp trên vi.wiktionary.org — hiển thị nghĩa tiếng Anh từ en.wiktionary.org.',
    footerCreditsBtn: 'Nguồn dữ liệu & Giấy phép (FLELex · Wiktionary)',
    footerTagline: 'Atelier Français · Học tiếng Pháp VI/EN ↔ FR',
    creditsModalTitle: 'Nguồn dữ liệu & Giấy phép',
    closeBtn: 'Đóng',
    fileProtocolNotice: 'Bạn đang mở trực tiếp qua file:// nên trình duyệt chặn tải tệp JSON mở rộng (hiện hiển thị 72 từ Tuyển chọn). Mở bản web hoặc chạy server cục bộ để dùng đủ 500 từ.',
    navAriaLabel: 'Điều hướng chính',
    langAriaLabel: 'Ngôn ngữ giao diện',
    themeToggleTitle: 'Đổi chế độ Sáng / Tối',
    // Verbs & Conjugation
    verbsTitle: 'Động từ tiếng Pháp & Chia thì theo chủ ngữ',
    verbsSubtitle: 'Làm chủ 30 động từ A1 cốt lõi cùng kho động từ mở rộng từ Wiktionary & FLELex. Xem bảng chia đủ 6 ngôi chủ ngữ, tự đánh giá mức độ nắm vững và kéo thêm động từ mới vào kho của bạn.',
    verbsModeExplore: '📖 Bảng chia động từ',
    verbsModeDrill: '✍️ Luyện chia & Đánh giá',
    verbSearchPlaceholder: 'Tìm động từ (vd: aller, ăn, dormir) hoặc gõ động từ mới để kéo từ Wiktionary...',
    verbPullBtn: '🌐 Kéo từ Wiktionary',
    verbPulling: 'Đang kéo bảng chia động từ « {v} » từ Wiktionary...',
    verbPullNotFound: 'Không tìm thấy bảng chia động từ tiếng Pháp « {v} » trên fr.wiktionary.org. Hãy nhập dạng nguyên thể (ví dụ: chanter, courir, sourire).',
    verbPullError: 'Không thể kết nối tới Wiktionary. Vui lòng kiểm tra mạng và thử lại.',
    verbAddToLibrary: '+ Thêm vào kho động từ',
    verbAddedToLibrary: '✓ Đã thêm « {v} » vào kho động từ!',
    verbAlreadyInLibrary: 'Đã có trong kho',
    verbRemoveCustom: 'Xóa khỏi kho tùy chỉnh',
    verbRemovedToast: 'Đã xóa « {v} » khỏi kho tùy chỉnh.',
    verbCustomNote: 'Động từ bạn kéo từ Wiktionary được lưu vào bộ nhớ trình duyệt (localStorage) để học và luyện tập lâu dài trên thiết bị này.',
    verbScopeAll: 'Tất cả',
    verbScopeA1: '⭐ 30 động từ A1',
    verbScopeExtra: 'Mở rộng (A2–C1)',
    verbScopeCustom: '✦ Đã thêm',
    verbGroupAll: 'Mọi nhóm',
    verbGroup1: 'Nhóm 1 (-er)',
    verbGroup2: 'Nhóm 2 (-ir)',
    verbGroup3: 'Nhóm 3 (Bất quy tắc)',
    verbAuxLabel: 'Trợ động từ',
    verbPpLabel: 'Phân từ quá khứ',
    verbCompareAllTenses: 'So sánh tất cả các thì',
    verbSingleTenseMode: 'Xem từng thì chi tiết',
    verbMasteryTitle: 'Đánh giá mức độ nắm vững động từ này',
    verbMasteryAll: 'Mọi mức độ',
    verbMastery0: 'Chưa học',
    verbMastery1: 'Mới làm quen',
    verbMastery2: 'Đang nhớ',
    verbMastery3: 'Thành thạo',
    verbMasteryUpdated: 'Đã cập nhật mức độ: {level}',
    verbDrillThisBtn: '✍️ Kiểm tra chia động từ này →',
    verbStatLibrary: 'Kho động từ',
    verbStatA1Progress: 'Tiến độ 30 động từ A1',
    verbStatMastered: 'Đã thành thạo',
    verbStatLearning: 'Đang học / Đang nhớ',
    verbDrillPoolLabel: 'Nguồn động từ luyện tập',
    verbDrillPoolA1: '30 động từ A1 cốt lõi',
    verbDrillPoolAll: 'Toàn bộ kho động từ',
    verbDrillPoolUnmastered: 'Động từ chưa thành thạo',
    verbDrillPoolCustom: 'Động từ bạn đã thêm',
    verbDrillSingleVerb: 'Riêng động từ: {v}',
    verbDrillStyleChoice: 'Trắc nghiệm (4 đáp án)',
    verbDrillStyleType: 'Tự gõ đáp án',
    verbDrillTensesLabel: 'Chọn các thì muốn luyện',
    verbDrillStart: 'Bắt đầu bài luyện mới',
    verbDrillCheck: 'Kiểm tra',
    verbDrillNext: 'Câu tiếp theo →',
    verbDrillPlaceholder: 'Gõ dạng động từ đã chia (vd: vais, ai mangé)...',
    verbDrillCorrect: 'Chính xác!',
    verbDrillWrong: 'Chưa đúng — Đáp án đúng là:',
    verbDrillFinishedTitle: 'Hoàn thành bài kiểm tra chia động từ!',
    verbDrillScoreSummary: 'Bạn trả lời đúng {ok} / {total} câu ({pct}%).',
    verbDrillSuggestMastery: 'Mức độ đánh giá gợi ý cho « {v} »:',
    verbDrillApplyMastery: 'Áp dụng mức độ này',
    verbDrillEmptyPool: 'Chưa có động từ nào trong nhóm này (hãy kéo thêm động từ từ Wiktionary hoặc đổi bộ lọc).',
    verbOpenConjWikt: 'Bảng chia fr.wiktionary.org ↗',
    verbUnits: 'động từ',
    tenseLabels: {
      present: 'Présent (Hiện tại)',
      passe_compose: 'Passé composé (Quá khứ kép)',
      imparfait: 'Imparfait (Quá khứ)',
      futur_simple: 'Futur simple (Tương lai)',
      conditionnel: 'Conditionnel (Điều kiện)',
      subjonctif: 'Subjonctif (Giả định)',
      imperatif: 'Impératif (Mệnh lệnh)'
    },
    cefrDesc: {
      A1: 'Sơ cấp — Giao tiếp thiết yếu hằng ngày',
      A2: 'Cơ bản — Diễn đạt thói quen & nhu cầu quen thuộc',
      B1: 'Trung cấp — Độc lập xử lý tình huống đời sống & công việc',
      B2: 'Trên trung cấp — Lập luận rõ ràng, sắc thái tự nhiên',
      C1: 'Cao cấp — Diễn đạt tinh tế, học thuật & chuyên sâu',
      C2: 'Thành thạo — Làm chủ ngôn ngữ sắc bén như người bản xứ'
    }
  },
  en: {
    brandSub: 'Contextual French Learning & CEFR Mastery',
    navTranslator: 'Translate',
    navDictionary: 'Dictionary',
    navVerbs: 'Verbs',
    navScenarios: 'Registers',
    navPractice: 'Practice',
    streakLabel: 'Daily Streak',
    daysUnit: 'days',
    dailyGoal: 'Today’s Goal',
    savedWords: 'Saved Words',
    heroTitle: 'Translate, unpack French grammar, and master speech levels',
    heroSubtitle: 'Seamlessly translate between Vietnamese, English, and French — inspect word-by-word context, sentence structure, and natural French replies from A1 to C2.',
    // Translator
    transTitle: 'On-Screen Translation & Sentence Context Analyzer',
    sourceLabel: 'Source language',
    targetLabel: 'Target language',
    langVi: 'Vietnamese',
    langEn: 'English',
    langFr: 'French',
    swapLang: 'Swap',
    inputPlaceholderFr: 'Enter a French sentence to translate and analyze word context & grammar structure...',
    inputPlaceholderVi: 'Enter Vietnamese text to translate into French and inspect its grammar...',
    inputPlaceholderEn: 'Enter English text to translate into French and inspect its grammar...',
    translateBtn: 'Translate & Analyze',
    clearBtn: 'Clear',
    listenFr: 'Listen',
    slowSpeed: 'Slow 0.75×',
    normalSpeed: 'Normal 1×',
    copyBtn: 'Copy',
    copied: 'Copied',
    onlineAssistLabel: 'Online assist for free-form sentences',
    onlineAssistHint: 'Uses built-in dictionary & grammar analyzer; enable to also query live translation API when network allows.',
    sampleLessons: 'Lesson Sample Sentences',
    topicAll: 'All',
    topicGreeting: 'Conversation',
    topicCafe: 'Daily Life',
    topicStudy: 'Study',
    topicWork: 'Work',
    topicDebate: 'Discussion',
    resultTranslation: 'Translation',
    otherLangTranslation: 'Parallel Translation',
    wordContextTitle: 'Word-by-Word Context in French (Click any French word to inspect)',
    clickWordHint: 'Click a French word above to inspect its lemma, part of speech, conjugation, and contextual nuance.',
    lemmaLabel: 'Lemma',
    posLabel: 'Part of speech',
    grammarFormLabel: 'Form / Inflection',
    meaningInContext: 'Meaning in this sentence',
    contextNuance: 'Usage & nuance',
    saveToDeck: 'Save to Flashcards',
    savedInDeck: 'Saved in Flashcards',
    viewInDict: 'Open in Dictionary',
    grammarStructureTitle: 'Sentence Grammar Structure',
    grammarFormula: 'Structural Formula',
    grammarExplanation: 'Grammar Breakdown',
    grammarTip: 'Key Learner Tip',
    naturalResponsesTitle: 'How to Respond to French Speakers Here',
    detectedStructures: 'Detected Grammar Structures',
    customTranslationNotice: 'Analyzed using built-in French grammar engine & lexicon.',
    onlineTranslationBadge: 'Online free-text translation + Built-in grammar analysis',
    // Dictionary
    dictTitle: 'International CEFR French Dictionary (A1 – C2)',
    dictSubtitle: 'Distinguish proficiency tiers, speech registers (Casual · Standard · Formal), and natural responses to French speakers.',
    searchPlaceholder: 'Search French word, English or Vietnamese meaning, or topic...',
    levelAll: 'All Levels',
    registerAll: 'All Registers',
    regFamilier: 'Casual (Familier)',
    regCourant: 'Standard (Courant)',
    regSoutenu: 'Formal (Soutenu)',
    regFamilierShort: 'Casual',
    regCourantShort: 'Standard',
    regSoutenuShort: 'Formal',
    showingCount: 'Showing',
    wordsUnit: 'words',
    onlySaved: 'Saved only',
    selectWordPrompt: 'Select a word to compare speech registers and see how to respond.',
    registerLadderTitle: 'Speech Register Comparison (Same Idea)',
    exampleSentence: 'Example Sentence',
    howToRespond: 'How to Respond to French Speakers',
    frenchSays: 'French speaker says',
    replyCasual: 'Casual reply (friends)',
    replyFormal: 'Polite / formal reply',
    analyzeThisSentence: 'Analyze this sentence',
    noResults: 'No matching words found. Try adjusting your level, register, or search term.',
    // Scenarios
    scenariosTitle: 'French Speech Levels & Response Guide',
    scenariosSubtitle: 'In the exact same situation, French phrasing shifts sharply by relationship and proficiency. Compare A1–A2 through C1–C2 side by side.',
    scenarioCompareLabel: 'Expressions across levels & registers',
    scenarioReplyLabel: 'Natural ways to respond',
    tryInTranslator: 'Open in Analyzer',
    // Practice & Games
    practiceTitle: 'Daily French Review & Mini-Games',
    practiceSubtitle: 'Build a daily habit with spaced-repetition flashcards and interactive mini-games for grammar, vocabulary, and conversational register.',
    tabFlashcards: 'Flashcards',
    tabBuilder: 'Sentence Builder',
    tabQuiz: 'Response Challenge',
    tabMatch: 'Speed Match',
    deckFilter: 'Study Deck',
    deckDue: 'Due Today',
    deckSaved: 'My Saved Words',
    deckAll: 'All A1–C2',
    flipHint: 'Click card or press Space to flip for meaning & context',
    showHint: 'Context Hint',
    rateAgain: 'Again',
    rateHard: 'Hard',
    rateGood: 'Good',
    rateEasy: 'Easy',
    cardsReviewed: 'Reviewed Today',
    cardsMastered: 'Mastered',
    deckEmptySaved: 'No saved words yet. Click "Save to Flashcards" in the Dictionary or Translator to build your personal deck!',
    builderPrompt: 'Arrange the French tiles to build a grammatically accurate sentence:',
    builderCheck: 'Check Sentence',
    builderReset: 'Reset',
    builderNext: 'Next Sentence',
    builderCorrect: 'Spot on! Complete French sentence:',
    builderWrong: 'Not quite the right order yet. Try again or check the structure hint!',
    builderHintBtn: 'Structure Hint',
    quizSituation: 'Situation',
    quizTargetReg: 'Target Register',
    quizQuestion: 'Which French response fits this situation most naturally?',
    quizNext: 'Next Scenario',
    quizScore: 'Session Score',
    quizCorrectMsg: 'Excellent! Natural phrasing for this social register.',
    quizWrongMsg: 'Slightly off for this register. See the breakdown below:',
    matchTitle: 'Pair French words with their meanings before time runs out',
    matchStart: 'Start New Round',
    matchRestart: 'Play Again',
    matchTime: 'Time',
    matchCombo: 'Combo',
    matchBest: 'Best',
    matchDone: 'Round Cleared!',
    matchTimeUp: 'Time’s up! Try again to beat your record.',
    xpEarned: '+{xp} XP',
    activity7Days: 'Last 7 Days',
    backToList: '← Back to list',
    pageTitle: 'Atelier Français — VI/EN–FR Translation, Grammar Analysis & CEFR A1–C2 Dictionary',
    onlyCurated: '★ Featured (72)',
    badgeCurated: 'Featured',
    badgeImported: 'FLELex · Wiktionary',
    loadingDict: 'Loading CEFR dictionary data...',
    loadMoreWords: 'Show more ({n} remaining)',
    allSensesTitle: 'Main senses',
    sourceAttributionTitle: 'Source & Attribution',
    cefrLevelSource: 'CEFR Level',
    definitionSource: 'Definitions',
    ipaSource: 'IPA',
    licenseLabel: 'License',
    corpusFreqLabel: 'FLELex frequency',
    curatedSourceNote: 'Hand-curated by Atelier Français — includes register ladder & French response guide.',
    openOnViWikt: 'vi.wiktionary.org ↗',
    openOnEnWikt: 'en.wiktionary.org ↗',
    liveLookupBtn: 'Look up “{q}” live on Wiktionary',
    liveLookupHint: 'Word not in the 500 local entries? Look it up live on Vietnamese & English Wiktionary.',
    liveLookupLoading: 'Looking up “{q}” on Wiktionary...',
    liveLookupBadge: 'Live Lookup · Wiktionary',
    liveLookupNotFound: 'No French entry found for “{q}” on Wiktionary. Check spelling or try the base lemma (e.g., manger, maison).',
    liveLookupError: 'Could not reach Wiktionary (please check your network connection).',
    liveViSection: 'Vietnamese definitions (vi.wiktionary.org)',
    liveEnSection: 'English definitions (en.wiktionary.org)',
    liveNoViFallback: 'No French entry on vi.wiktionary.org — showing English definitions from en.wiktionary.org.',
    footerCreditsBtn: 'Data Sources & Licenses (FLELex · Wiktionary)',
    footerTagline: 'Atelier Français · Contextual French Learning',
    creditsModalTitle: 'Data Sources & Licenses',
    closeBtn: 'Close',
    fileProtocolNotice: 'Opened directly via file://, so the browser blocks local JSON files (showing 72 Featured entries). Open the GitHub Pages site or run a local server for all 500 words.',
    navAriaLabel: 'Main navigation',
    langAriaLabel: 'Interface language',
    themeToggleTitle: 'Toggle Light / Dark theme',
    // Verbs & Conjugation
    verbsTitle: 'French Verbs & Subject-Tense Conjugation',
    verbsSubtitle: 'Master 30 core A1 French verbs plus expanded open-source verbs from Wiktionary & FLELex. Inspect all 6 subject forms, track your mastery level, and pull new verbs straight into your library.',
    verbsModeExplore: '📖 Conjugation Tables',
    verbsModeDrill: '✍️ Practice & Evaluate',
    verbSearchPlaceholder: 'Search verbs (e.g., aller, eat, dormir) or type a new verb to pull from Wiktionary...',
    verbPullBtn: '🌐 Pull from Wiktionary',
    verbPulling: 'Pulling conjugation table for “{v}” from Wiktionary...',
    verbPullNotFound: 'No French conjugation table found for “{v}” on fr.wiktionary.org. Please enter an infinitive (e.g., chanter, courir, sourire).',
    verbPullError: 'Could not reach Wiktionary. Please check your network connection and try again.',
    verbAddToLibrary: '+ Add to Verb Library',
    verbAddedToLibrary: '✓ Added “{v}” to your verb library!',
    verbAlreadyInLibrary: 'Already in library',
    verbRemoveCustom: 'Remove from custom verbs',
    verbRemovedToast: 'Removed “{v}” from custom verbs.',
    verbCustomNote: 'Verbs pulled from Wiktionary are saved to your browser storage (localStorage) for ongoing review and conjugation drills on this device.',
    verbScopeAll: 'All',
    verbScopeA1: '⭐ 30 Core A1',
    verbScopeExtra: 'Extended (A2–C1)',
    verbScopeCustom: '✦ Added',
    verbGroupAll: 'All Groups',
    verbGroup1: 'Group 1 (-er)',
    verbGroup2: 'Group 2 (-ir)',
    verbGroup3: 'Group 3 (Irregular)',
    verbAuxLabel: 'Auxiliary',
    verbPpLabel: 'Past participle',
    verbCompareAllTenses: 'Compare all tenses',
    verbSingleTenseMode: 'Single-tense detail',
    verbMasteryTitle: 'Evaluate your mastery of this verb',
    verbMasteryAll: 'All levels',
    verbMastery0: 'Not started',
    verbMastery1: 'Learning',
    verbMastery2: 'Familiar',
    verbMastery3: 'Mastered',
    verbMasteryUpdated: 'Updated mastery: {level}',
    verbDrillThisBtn: '✍️ Quiz this verb now →',
    verbStatLibrary: 'Verb Library',
    verbStatA1Progress: '30 Core A1 Progress',
    verbStatMastered: 'Mastered',
    verbStatLearning: 'Learning / Familiar',
    verbDrillPoolLabel: 'Verb pool',
    verbDrillPoolA1: '30 Core A1 verbs',
    verbDrillPoolAll: 'Entire verb library',
    verbDrillPoolUnmastered: 'Not yet mastered',
    verbDrillPoolCustom: 'Your added verbs',
    verbDrillSingleVerb: 'Focused verb: {v}',
    verbDrillStyleChoice: 'Multiple choice (4 options)',
    verbDrillStyleType: 'Type the answer',
    verbDrillTensesLabel: 'Tenses to practice',
    verbDrillStart: 'Start New Drill',
    verbDrillCheck: 'Check',
    verbDrillNext: 'Next Question →',
    verbDrillPlaceholder: 'Type conjugated form (e.g., vais, ai mangé)...',
    verbDrillCorrect: 'Correct!',
    verbDrillWrong: 'Not quite — Correct form:',
    verbDrillFinishedTitle: 'Conjugation Check Complete!',
    verbDrillScoreSummary: 'You scored {ok} / {total} ({pct}%).',
    verbDrillSuggestMastery: 'Suggested mastery level for “{v}”:',
    verbDrillApplyMastery: 'Apply this rating',
    verbDrillEmptyPool: 'No verbs match this pool yet (pull a new verb from Wiktionary or pick another pool).',
    verbOpenConjWikt: 'fr.wiktionary.org Conjugation ↗',
    verbUnits: 'verbs',
    tenseLabels: {
      present: 'Présent (Present)',
      passe_compose: 'Passé composé (Past)',
      imparfait: 'Imparfait (Imperfect)',
      futur_simple: 'Futur simple (Future)',
      conditionnel: 'Conditionnel (Conditional)',
      subjonctif: 'Subjonctif (Subjunctive)',
      imperatif: 'Impératif (Imperative)'
    },
    cefrDesc: {
      A1: 'Beginner — Everyday essential phrases',
      A2: 'Elementary — Routine tasks & familiar exchanges',
      B1: 'Intermediate — Independent daily & work communication',
      B2: 'Upper Intermediate — Clear argumentation & natural nuance',
      C1: 'Advanced — Nuanced, academic & professional fluency',
      C2: 'Mastery — Effortless precision across all registers'
    }
  }
};

// 72 Curated CEFR Dictionary Entries (12 per level A1 -> C2)
const DICTIONARY = [
  // ==================== A1 ====================
  {
    id: 'bonjour',
    fr: 'bonjour',
    ipa: '/bɔ̃.ʒuʁ/',
    pos: { vi: 'Thán từ / Danh từ (m)', en: 'Interjection / Noun (m)' },
    level: 'A1',
    register: 'courant',
    category: 'greeting',
    vi: 'Xin chào (ban ngày)',
    en: 'Hello / Good morning / Good afternoon',
    contextNote: {
      vi: 'Cực kỳ quan trọng trong văn hóa Pháp: luôn nói "Bonjour" trước khi hỏi đường, mua hàng hay vào cửa tiệm. Từ khoảng 18h trở đi chuyển sang "Bonsoir".',
      en: 'Essential in French etiquette: always say "Bonjour" before asking a question or entering a shop. Switch to "Bonsoir" around 6 PM.'
    },
    registerCompare: { familier: 'Salut ! / Coucou !', courant: 'Bonjour !', soutenu: 'Bonjour Madame / Monsieur.' },
    example: {
      fr: 'Bonjour Madame, je voudrais une baguette s’il vous plaît.',
      vi: 'Chào bà, tôi muốn mua một ổ bánh mì baguette ạ.',
      en: 'Hello Madam, I would like a baguette please.'
    },
    response: {
      promptFr: 'Bonjour ! Comment allez-vous aujourd’hui ?',
      promptVi: 'Xin chào! Hôm nay bạn thế nào?',
      promptEn: 'Hello! How are you today?',
      replyCasualFr: 'Salut ! Ça va bien, et toi ?',
      replyCasualVi: 'Chào cậu! Mình ổn, còn cậu?',
      replyFormalFr: 'Bonjour ! Je vais très bien, merci. Et vous ?',
      replyFormalVi: 'Xin chào! Tôi rất khỏe, cảm ơn. Còn ngài/bạn thì sao?'
    }
  },
  {
    id: 'sil-vous-plait',
    fr: 's’il vous plaît',
    ipa: '/sil vu plɛ/',
    pos: { vi: 'Cụm lịch sự', en: 'Polite phrase' },
    level: 'A1',
    register: 'courant',
    category: 'politeness',
    vi: 'Làm ơn / Xin vui lòng (lịch sự)',
    en: 'Please (formal / plural)',
    contextNote: {
      vi: 'Nghĩa đen là "nếu điều đó làm ngài hài lòng". Với bạn bè thân thiết dùng "s’il te plaît" (viết tắt trong tin nhắn: stp).',
      en: 'Literally "if it pleases you". With close friends or children, use "s’il te plaît" (often texted as "stp").'
    },
    registerCompare: { familier: 'S’il te plaît (stp)', courant: 'S’il vous plaît', soutenu: 'Je vous saurais gré de...' },
    example: {
      fr: 'L’addition, s’il vous plaît.',
      vi: 'Cho tôi xin hóa đơn tính tiền nhé.',
      en: 'The bill, please.'
    },
    response: {
      promptFr: 'Vous voulez un café ? — Oui, s’il vous plaît.',
      promptVi: 'Bạn muốn dùng cà phê không? — Có, làm ơn.',
      promptEn: 'Would you like a coffee? — Yes, please.',
      replyCasualFr: 'Bien sûr, tiens !',
      replyCasualVi: 'Chắc chắn rồi, của cậu đây!',
      replyFormalFr: 'Tout de suite, je vous apporte cela.',
      replyFormalVi: 'Có ngay đây ạ, tôi sẽ mang ra ngay.'
    }
  },
  {
    id: 'merci',
    fr: 'merci',
    ipa: '/mɛʁ.si/',
    pos: { vi: 'Thán từ / Danh từ (m)', en: 'Interjection / Noun (m)' },
    level: 'A1',
    register: 'courant',
    category: 'politeness',
    vi: 'Cảm ơn',
    en: 'Thank you',
    contextNote: {
      vi: 'Dùng "Merci beaucoup" để nhấn mạnh. Lưu ý: khi người Pháp mời gì đó mà bạn nói "Merci" không thôi (không kèm "Oui") đôi khi có thể hiểu là từ chối lịch sự — hãy nói rõ "Oui, merci" hoặc "Non, merci".',
      en: 'Use "Merci beaucoup" for emphasis. Careful: saying bare "Merci" to an offer can mean "No thank you" — clarify with "Oui, merci" or "Non, merci".'
    },
    registerCompare: { familier: 'Merci bien ! / C’est cool !', courant: 'Merci beaucoup !', soutenu: 'Je vous remercie infiniment.' },
    example: {
      fr: 'Merci beaucoup pour votre aide précieuse.',
      vi: 'Cảm ơn rất nhiều vì sự giúp đỡ quý báu của bạn.',
      en: 'Thank you very much for your valuable help.'
    },
    response: {
      promptFr: 'Merci beaucoup pour ton conseil !',
      promptVi: 'Cảm ơn nhiều vì lời khuyên của cậu!',
      promptEn: 'Thanks a lot for your advice!',
      replyCasualFr: 'De rien ! / Pas de souci !',
      replyCasualVi: 'Không có gì đâu! / Đừng khách sáo!',
      replyFormalFr: 'Je vous en prie, c’est avec plaisir.',
      replyFormalVi: 'Không có chi ạ, rất hân hạnh.'
    }
  },
  {
    id: 'excusez-moi',
    fr: 'excusez-moi',
    ipa: '/ɛk.sky.ze mwa/',
    pos: { vi: 'Cụm lịch sự', en: 'Polite phrase' },
    level: 'A1',
    register: 'courant',
    category: 'politeness',
    vi: 'Xin lỗi (làm phiền / nhờ chú ý)',
    en: 'Excuse me / Sorry',
    contextNote: {
      vi: 'Dùng để thu hút sự chú ý lịch sự (hỏi đường, gọi phục vụ) hoặc xin lỗi nhẹ. Để xin lỗi sâu hơn vì lỗi sai, dùng "Je suis désolé(e)".',
      en: 'Used to politely get attention (asking directions, calling a waiter) or for minor apologies. For deeper regret, use "Je suis désolé(e)".'
    },
    registerCompare: { familier: 'Pardon ! / Désolé !', courant: 'Excusez-moi.', soutenu: 'Je vous prie de bien vouloir m’excuser.' },
    example: {
      fr: 'Excusez-moi, où se trouve la station de métro ?',
      vi: 'Xin lỗi cho hỏi, ga tàu điện ngầm ở đâu vậy ạ?',
      en: 'Excuse me, where is the metro station?'
    },
    response: {
      promptFr: 'Excusez-moi, je suis un peu en retard.',
      promptVi: 'Xin lỗi, tôi đến hơi muộn một chút.',
      promptEn: 'Excuse me, I am a little late.',
      replyCasualFr: 'T’inquiète, pas de problème !',
      replyCasualVi: 'Đừng lo, không sao đâu!',
      replyFormalFr: 'Ce n’est rien, je vous en prie, asseyez-vous.',
      replyFormalVi: 'Không sao đâu ạ, mời bạn ngồi.'
    }
  },
  {
    id: 'comprendre',
    fr: 'comprendre',
    ipa: '/kɔ̃.pʁɑ̃dʁ/',
    pos: { vi: 'Động từ (nhóm 3)', en: 'Verb (3rd group)' },
    level: 'A1',
    register: 'courant',
    category: 'study',
    vi: 'Hiểu, bao gồm',
    en: 'To understand; to include',
    contextNote: {
      vi: 'Chia giống động từ "prendre": je comprends, nous comprenons, ils comprennent. Quá khứ phân từ: compris.',
      en: 'Conjugated like "prendre": je comprends, nous comprenons, ils comprennent. Past participle: compris.'
    },
    registerCompare: { familier: 'Piger / Capter', courant: 'Comprendre', soutenu: 'Saisir / Appréhender' },
    example: {
      fr: 'Je ne comprends pas ce mot dans cette phrase.',
      vi: 'Tôi không hiểu từ này trong câu này.',
      en: 'I do not understand this word in this sentence.'
    },
    response: {
      promptFr: 'Tu comprends la règle de grammaire ?',
      promptVi: 'Cậu có hiểu quy tắc ngữ pháp này không?',
      promptEn: 'Do you understand the grammar rule?',
      replyCasualFr: 'Oui, j’ai pigé ! / Pas trop, tu peux répéter ?',
      replyCasualVi: 'Ừ, mình hiểu rồi! / Chưa rõ lắm, cậu nói lại được không?',
      replyFormalFr: 'Oui, c’est très clair. / Pourriez-vous réexpliquer ce point ?',
      replyFormalVi: 'Vâng, rất rõ rồi ạ. / Thầy/bạn có thể giải thích lại điểm này không?'
    }
  },
  {
    id: 'vouloir',
    fr: 'vouloir',
    ipa: '/vu.lwaʁ/',
    pos: { vi: 'Động từ khuyết thiếu', en: 'Modal verb' },
    level: 'A1',
    register: 'courant',
    category: 'daily',
    vi: 'Muốn',
    en: 'To want',
    contextNote: {
      vi: 'Khi gọi món hoặc nhờ vả, KHÔNG nên nói "Je veux" (nghe hơi cộc lốc). Hãy dùng thể điều kiện "Je voudrais" (Tôi muốn/xin...).',
      en: 'When ordering or requesting, avoid "Je veux" (sounds blunt). Use the conditional "Je voudrais" (I would like).'
    },
    registerCompare: { familier: 'Je veux bien / J’ai envie de', courant: 'Je voudrais', soutenu: 'Je souhaiterais / Je désirerais' },
    example: {
      fr: 'Je voudrais apprendre à parler français couramment.',
      vi: 'Tôi muốn học nói tiếng Pháp thật trôi chảy.',
      en: 'I would like to learn to speak French fluently.'
    },
    response: {
      promptFr: 'Qu’est-ce que vous voulez boire ?',
      promptVi: 'Bạn muốn uống gì?',
      promptEn: 'What would you like to drink?',
      replyCasualFr: 'Je veux bien un jus d’orange !',
      replyCasualVi: 'Cho mình một ly nước cam nhé!',
      replyFormalFr: 'Je voudrais un thé vert, s’il vous plaît.',
      replyFormalVi: 'Cho tôi xin một tách trà xanh nhé.'
    }
  },
  {
    id: 'habiter',
    fr: 'habiter',
    ipa: '/a.bi.te/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'A1',
    register: 'courant',
    category: 'daily',
    vi: 'Sống, cư trú tại',
    en: 'To live (in a place)',
    contextNote: {
      vi: 'Dùng "habiter à + thành phố" (J’habite à Hanoï / à Paris), "habiter en + nước giống cái" (en France), "habiter au + nước giống đực" (au Vietnam). Chữ "h" câm nên nối âm: j’habite.',
      en: 'Use "habiter à + city" (à Paris), "en + feminine country" (en France), "au + masculine country" (au Vietnam). Mute "h" triggers elision: j’habite.'
    },
    registerCompare: { familier: 'Crécher', courant: 'Habiter / Vivre', soutenu: 'Résider / Demeurer' },
    example: {
      fr: 'J’habite au Vietnam mais j’étudie le français.',
      vi: 'Tôi sống ở Việt Nam nhưng tôi đang học tiếng Pháp.',
      en: 'I live in Vietnam, and I study French.'
    },
    response: {
      promptFr: 'Tu habites où en ce moment ?',
      promptVi: 'Hiện tại cậu sống ở đâu?',
      promptEn: 'Where do you live right now?',
      replyCasualFr: 'J’habite dans le centre-ville, pas loin de la fac.',
      replyCasualVi: 'Mình sống ở trung tâm, không xa trường đại học.',
      replyFormalFr: 'Je réside actuellement à Hô Chi Minh-Ville.',
      replyFormalVi: 'Hiện tại tôi đang cư trú tại TP. Hồ Chí Minh.'
    }
  },
  {
    id: 'parler',
    fr: 'parler',
    ipa: '/paʁ.le/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'A1',
    register: 'courant',
    category: 'study',
    vi: 'Nói chuyện, nói (một ngôn ngữ)',
    en: 'To speak, to talk',
    contextNote: {
      vi: 'Đi với ngôn ngữ thường bỏ mạo từ: "Je parle français" (Tôi nói tiếng Pháp). Nói với ai: "parler à quelqu’un"; nói về điều gì: "parler de quelque chose".',
      en: 'Usually drops the article before languages: "Je parle français". Speak to someone: "parler à"; talk about something: "parler de".'
    },
    registerCompare: { familier: 'Bavarder / Causer / Papoter', courant: 'Parler / Discuter', soutenu: 'S’entretenir / Converser' },
    example: {
      fr: 'Elle parle trois langues : vietnamien, anglais et français.',
      vi: 'Cô ấy nói được ba thứ tiếng: tiếng Việt, tiếng Anh và tiếng Pháp.',
      en: 'She speaks three languages: Vietnamese, English, and French.'
    },
    response: {
      promptFr: 'Est-ce que vous parlez français ?',
      promptVi: 'Bạn có nói được tiếng Pháp không?',
      promptEn: 'Do you speak French?',
      replyCasualFr: 'Un petit peu, j’apprends encore !',
      replyCasualVi: 'Một chút thôi, mình vẫn đang học!',
      replyFormalFr: 'Oui, je me débrouille, mais pourriez-vous parler un peu plus lentement ?',
      replyFormalVi: 'Có, tôi giao tiếp được, nhưng bạn có thể nói chậm lại một chút không?'
    }
  },
  {
    id: 'beaucoup',
    fr: 'beaucoup',
    ipa: '/bo.ku/',
    pos: { vi: 'Trạng từ', en: 'Adverb' },
    level: 'A1',
    register: 'courant',
    category: 'daily',
    vi: 'Nhiều, rất nhiều',
    en: 'A lot, much, many',
    contextNote: {
      vi: 'Khi đi với danh từ luôn là "beaucoup DE" (không bao giờ dùng "beaucoup des" trừ trường hợp xác định cụ thể). Ví dụ: "beaucoup de temps", "beaucoup d’amis". Không bao giờ nói "très beaucoup"!',
      en: 'Before nouns, always use "beaucoup DE" (never "beaucoup des" for general nouns): "beaucoup d’amis". Never say "très beaucoup"!'
    },
    registerCompare: { familier: 'Plein de / Grave', courant: 'Beaucoup de', soutenu: 'Abondamment / Maintes' },
    example: {
      fr: 'Il y a beaucoup de nouveaux mots dans cette leçon.',
      vi: 'Có rất nhiều từ mới trong bài học này.',
      en: 'There are many new words in this lesson.'
    },
    response: {
      promptFr: 'Tu aimes la cuisine française ?',
      promptVi: 'Cậu có thích ẩm thực Pháp không?',
      promptEn: 'Do you like French cuisine?',
      replyCasualFr: 'Oui, j’adore ça !',
      replyCasualVi: 'Có chứ, mình mê lắm!',
      replyFormalFr: 'Oui, je l’apprécie beaucoup, en particulier les pâtisseries.',
      replyFormalVi: 'Vâng, tôi rất thích, đặc biệt là các loại bánh ngọt.'
    }
  },
  {
    id: 'maintenant',
    fr: 'maintenant',
    ipa: '/mɛ̃t.nɑ̃/',
    pos: { vi: 'Trạng từ chỉ thời gian', en: 'Adverb of time' },
    level: 'A1',
    register: 'courant',
    category: 'daily',
    vi: 'Bây giờ, hiện tại',
    en: 'Now',
    contextNote: {
      vi: 'Âm "e" ở giữa thường được nuốt khi nói tự nhiên (/mɛ̃t.nɑ̃/). Dùng để chỉ thời điểm hiện tại ngay lúc nói.',
      en: 'The middle "e" is usually dropped in natural speech (/mɛ̃t.nɑ̃/). Points to the immediate present.'
    },
    registerCompare: { familier: 'Là, tout de suite', courant: 'Maintenant / En ce moment', soutenu: 'Désormais / À présent' },
    example: {
      fr: 'Maintenant, je révise mes cartes chaque matin.',
      vi: 'Bây giờ, tôi ôn lại thẻ từ vựng mỗi buổi sáng.',
      en: 'Now, I review my flashcards every morning.'
    },
    response: {
      promptFr: 'On commence la révision maintenant ?',
      promptVi: 'Chúng ta bắt đầu ôn bài bây giờ chứ?',
      promptEn: 'Shall we start reviewing now?',
      replyCasualFr: 'Ouais, c’est parti !',
      replyCasualVi: 'Ừ, bắt đầu thôi!',
      replyFormalFr: 'Oui, je suis prêt(e), commençons.',
      replyFormalVi: 'Vâng, tôi đã sẵn sàng, chúng ta bắt đầu nhé.'
    }
  },
  {
    id: 'aller',
    fr: 'aller',
    ipa: '/a.le/',
    pos: { vi: 'Động từ (bất quy tắc)', en: 'Irregular verb' },
    level: 'A1',
    register: 'courant',
    category: 'daily',
    vi: 'Đi; (dùng để hỏi thăm sức khỏe / tương lai gần)',
    en: 'To go; (used for health / near future)',
    contextNote: {
      vi: 'Ba công dụng sống còn: 1) Đi đâu đó (Je vais à l’école), 2) Hỏi sức khỏe (Comment ça va ? — Ça va bien), 3) Tương lai gần: aller + động từ nguyên mẫu (Je vais étudier = Tôi sắp học).',
      en: 'Three core uses: 1) Movement (Je vais à Paris), 2) Health (Comment allez-vous ?), 3) Near future: aller + infinitive (Je vais réviser).'
    },
    registerCompare: { familier: 'Filer / Bouger', courant: 'Aller', soutenu: 'Se rendre à' },
    example: {
      fr: 'Ce soir, je vais pratiquer le français pendant vingt minutes.',
      vi: 'Tối nay, tôi sẽ luyện tiếng Pháp trong hai mươi phút.',
      en: 'Tonight, I am going to practice French for twenty minutes.'
    },
    response: {
      promptFr: 'Ça va ? Tu vas où après le cours ?',
      promptVi: 'Ổn không? Sau giờ học cậu đi đâu?',
      promptEn: 'How’s it going? Where are you going after class?',
      replyCasualFr: 'Ça va super ! Je vais à la bibliothèque.',
      replyCasualVi: 'Ổn lắm! Mình qua thư viện.',
      replyFormalFr: 'Je vais bien, merci. Je me rends à une réunion.',
      replyFormalVi: 'Tôi khỏe, cảm ơn. Tôi sẽ đến một cuộc họp.'
    }
  },
  {
    id: 'avec',
    fr: 'avec',
    ipa: '/a.vɛk/',
    pos: { vi: 'Giới từ', en: 'Preposition' },
    level: 'A1',
    register: 'courant',
    category: 'daily',
    vi: 'Với, cùng với',
    en: 'With',
    contextNote: {
      vi: 'Đi với đại từ nhấn mạnh (moi, toi, lui, elle, nous, vous, eux, elles): "avec moi", "avec eux". Trong khẩu ngữ thân mật đôi khi đặt cuối câu ("Tu viens avec ?").',
      en: 'Takes stressed pronouns (moi, toi, lui, elle...): "avec toi". In casual speech, speakers sometimes end a question with bare "avec" ("Tu viens avec ?").'
    },
    registerCompare: { familier: 'Avec (cuối câu: Tu viens avec ?)', courant: 'Avec + danh từ/đại từ', soutenu: 'En compagnie de / Munie de' },
    example: {
      fr: 'Je bois mon café avec un peu de lait.',
      vi: 'Tôi uống cà phê với một chút sữa.',
      en: 'I drink my coffee with a little milk.'
    },
    response: {
      promptFr: 'Tu veux déjeuner avec nous à midi ?',
      promptVi: 'Trưa nay cậu muốn ăn trưa cùng tụi mình không?',
      promptEn: 'Do you want to have lunch with us at noon?',
      replyCasualFr: 'Avec plaisir ! On se retrouve où ?',
      replyCasualVi: 'Rất sẵn lòng! Mình gặp nhau ở đâu?',
      replyFormalFr: 'Volontiers, merci beaucoup pour votre invitation.',
      replyFormalVi: 'Rất vui lòng ạ, cảm ơn lời mời của bạn.'
    }
  },

  // ==================== A2 ====================
  {
    id: 'bosser',
    fr: 'bosser',
    ipa: '/bɔ.se/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'A2',
    register: 'familier',
    category: 'work',
    vi: 'Làm việc / cày bài (thân mật)',
    en: 'To work / to study hard (casual)',
    contextNote: {
      vi: 'Rất phổ biến trong giao tiếp hằng ngày giữa sinh viên và đồng nghiệp thân thiết ("Je dois bosser mon français"). Tránh dùng trong thư xin việc hay phỏng vấn trang trọng.',
      en: 'Extremely common among students and coworkers ("Je dois bosser mon examen"). Avoid in cover letters or formal interviews.'
    },
    registerCompare: { familier: 'Bosser / Taffer', courant: 'Travailler / Étudier', soutenu: 'Œuvrer / Exercer une activité' },
    example: {
      fr: 'J’ai beaucoup bossé cette semaine pour préparer l’examen.',
      vi: 'Tuần này mình đã cày bài rất nhiều để chuẩn bị cho kỳ thi.',
      en: 'I worked really hard this week to prepare for the exam.'
    },
    response: {
      promptFr: 'Tu fais quoi ce week-end ? Tu bosses ?',
      promptVi: 'Cuối tuần này cậu làm gì? Có phải làm việc/học không?',
      promptEn: 'What are you up to this weekend? Working?',
      replyCasualFr: 'Ouais, je bosse samedi matin, mais dimanche je suis libre !',
      replyCasualVi: 'Ừ, sáng thứ Bảy mình bận làm, nhưng Chủ Nhật rảnh nè!',
      replyFormalFr: 'Je dois travailler samedi matin, mais je serai disponible dimanche.',
      replyFormalVi: 'Tôi cần làm việc sáng thứ Bảy, nhưng Chủ Nhật tôi sẽ rảnh.'
    }
  },
  {
    id: 'ca-marche',
    fr: 'ça marche',
    ipa: '/sa maʁʃ/',
    pos: { vi: 'Thành ngữ giao tiếp', en: 'Conversational phrase' },
    level: 'A2',
    register: 'familier',
    category: 'greeting',
    vi: 'Được đó / Ok chốt nhé!',
    en: 'Sounds good / Deal / That works!',
    contextNote: {
      vi: 'Một trong những câu người Pháp nói nhiều nhất hằng ngày để đồng ý với một đề xuất hoặc lịch hẹn. Lịch sự hơn dùng "D’accord" hoặc "Très bien".',
      en: 'One of the most frequent everyday French expressions to agree to a plan. For formal contexts, prefer "Très bien" or "C’est entendu".'
    },
    registerCompare: { familier: 'Ça marche ! / Ça roule !', courant: 'D’accord ! / Très bien !', soutenu: 'C’est entendu. / Je vous confirme mon accord.' },
    example: {
      fr: 'On se retrouve à 15 heures devant la gare ? — Ça marche !',
      vi: 'Mình gặp nhau lúc 3 giờ chiều trước nhà ga nhé? — Ok chốt luôn!',
      en: 'Shall we meet at 3 PM in front of the station? — Sounds good!'
    },
    response: {
      promptFr: 'Je t’envoie les notes du cours ce soir, ça te va ?',
      promptVi: 'Tối nay mình gửi cậu ghi chú bài học nhé, được không?',
      promptEn: 'I’ll send you the class notes tonight, does that work?',
      replyCasualFr: 'Ça marche, merci t’es top !',
      replyCasualVi: 'Ok luôn, cảm ơn cậu đỉnh quá!',
      replyFormalFr: 'Très bien, je vous remercie d’avance.',
      replyFormalVi: 'Rất tốt ạ, xin cảm ơn bạn trước.'
    }
  },
  {
    id: 'sympa',
    fr: 'sympa',
    ipa: '/sɛ̃.pa/',
    pos: { vi: 'Tính từ (bất biến giống)', en: 'Adjective (invariable gender)' },
    level: 'A2',
    register: 'familier',
    category: 'daily',
    vi: 'Thân thiện, dễ thương, thú vị',
    en: 'Nice, friendly, cool',
    contextNote: {
      vi: 'Viết tắt tự nhiên của "sympathique". Dùng cho cả người ("un prof sympa") lẫn nơi chốn/hoạt động ("un café sympa").',
      en: 'Everyday shortening of "sympathique". Works for both people ("une collègue sympa") and places/plans ("un resto sympa").'
    },
    registerCompare: { familier: 'Sympa / Cool / Chouette', courant: 'Sympathique / Agréable', soutenu: 'Bienveillant / Affable / Plaisant' },
    example: {
      fr: 'Mes voisins français sont vraiment très sympas.',
      vi: 'Hàng xóm người Pháp của tôi thật sự rất thân thiện.',
      en: 'My French neighbors are really very friendly.'
    },
    response: {
      promptFr: 'Je t’ai rapporté un croissant !',
      promptVi: 'Mình mua cho cậu một cái bánh sừng bò nè!',
      promptEn: 'I brought you back a croissant!',
      replyCasualFr: 'Oh, c’est super sympa ! Merci !',
      replyCasualVi: 'Ôi, cậu dễ thương quá! Cảm ơn nhé!',
      replyFormalFr: 'C’est très aimable à vous, je vous remercie.',
      replyFormalVi: 'Bạn thật chu đáo quá, tôi xin cảm ơn.'
    }
  },
  {
    id: 'desole',
    fr: 'désolé(e)',
    ipa: '/de.zɔ.le/',
    pos: { vi: 'Tính từ', en: 'Adjective' },
    level: 'A2',
    register: 'courant',
    category: 'politeness',
    vi: 'Xin lỗi, rất tiếc',
    en: 'Sorry, regretful',
    contextNote: {
      vi: 'Nữ nói viết thêm "e" ("Je suis désolée", phát âm không đổi). Dùng khi bày tỏ sự tiếc nuối thật lòng hoặc từ chối lời mời lịch sự.',
      en: 'Add "-e" for feminine agreement ("Je suis désolée", same pronunciation). Used for sincere apologies or polite refusals.'
    },
    registerCompare: { familier: 'Désolé ! / Oups, pardon !', courant: 'Je suis vraiment désolé(e).', soutenu: 'Je vous présente toutes mes excuses.' },
    example: {
      fr: 'Je suis désolée, je ne peux pas venir à la fête ce soir.',
      vi: 'Tôi rất tiếc, tối nay tôi không thể đến bữa tiệc được.',
      en: 'I am sorry, I cannot come to the party tonight.'
    },
    response: {
      promptFr: 'Désolé, j’ai oublié ton livre à la maison.',
      promptVi: 'Xin lỗi, mình để quên sách của cậu ở nhà rồi.',
      promptEn: 'Sorry, I forgot your book at home.',
      replyCasualFr: 'Pas grave, tu me le rendras la prochaine fois !',
      replyCasualVi: 'Không sao đâu, lần sau đưa lại cũng được!',
      replyFormalFr: 'Ne vous inquiétez pas, il n’y a aucune urgence.',
      replyFormalVi: 'Bạn đừng bận tâm, không có gì gấp cả.'
    }
  },
  {
    id: 'avoir-besoin-de',
    fr: 'avoir besoin de',
    ipa: '/a.vwaʁ bə.zwɛ̃ də/',
    pos: { vi: 'Cụm động từ', en: 'Verb phrase' },
    level: 'A2',
    register: 'courant',
    category: 'daily',
    vi: 'Cần (cái gì / làm gì)',
    en: 'To need (something / to do)',
    contextNote: {
      vi: 'Luôn chia động từ "avoir" (không dùng "être"!) và đi kèm giới từ "de" (+ danh từ hoặc động từ nguyên mẫu): "J’ai besoin d’aide", "J’ai besoin de dormir".',
      en: 'Always uses "avoir" (never "être"!) followed by "de" (+ noun or infinitive): "J’ai besoin d’aide", "J’ai besoin de pratiquer".'
    },
    registerCompare: { familier: 'Il me faut...', courant: 'Avoir besoin de', soutenu: 'Nécessiter / Requérir' },
    example: {
      fr: 'J’ai besoin de pratiquer l’oral tous les jours.',
      vi: 'Tôi cần luyện nói mỗi ngày.',
      en: 'I need to practice speaking every day.'
    },
    response: {
      promptFr: 'Est-ce que tu as besoin d’aide pour cet exercice ?',
      promptVi: 'Cậu có cần giúp làm bài tập này không?',
      promptEn: 'Do you need help with this exercise?',
      replyCasualFr: 'Oui, je veux bien un coup de main !',
      replyCasualVi: 'Có, giúp mình một tay với nhé!',
      replyFormalFr: 'Oui, volontiers, si cela ne vous dérange pas.',
      replyFormalVi: 'Vâng, rất sẵn lòng nếu không làm phiền bạn.'
    }
  },
  {
    id: 'pouvoir',
    fr: 'pouvoir',
    ipa: '/pu.vwaʁ/',
    pos: { vi: 'Động từ khuyết thiếu', en: 'Modal verb' },
    level: 'A2',
    register: 'courant',
    category: 'politeness',
    vi: 'Có thể (khả năng / xin phép)',
    en: 'Can / to be able to / may',
    contextNote: {
      vi: 'Để nhờ vả lịch sự chuẩn Pháp, hãy dùng thể điều kiện: "Pourriez-vous... ?" (Bạn có thể... được không?) hoặc "Est-ce que je pourrais... ?".',
      en: 'For polite French requests, use the conditional: "Pourriez-vous... ?" (Could you...?) or "Puis-je... ?" (May I...?, formal).'
    },
    registerCompare: { familier: 'Tu peux... ?', courant: 'Est-ce que vous pouvez... ?', soutenu: 'Pourriez-vous... ? / Puis-je... ?' },
    example: {
      fr: 'Pourriez-vous répéter cette phrase plus lentement ?',
      vi: 'Bạn có thể nhắc lại câu này chậm hơn một chút được không?',
      en: 'Could you repeat this sentence more slowly?'
    },
    response: {
      promptFr: 'Est-ce que je peux ouvrir la fenêtre ?',
      promptVi: 'Tôi có thể mở cửa sổ không?',
      promptEn: 'May I open the window?',
      replyCasualFr: 'Vas-y, fais comme chez toi !',
      replyCasualVi: 'Cứ tự nhiên đi!',
      replyFormalFr: 'Je vous en prie, faites donc.',
      replyFormalVi: 'Xin mời bạn cứ tự nhiên ạ.'
    }
  },
  {
    id: 'bientot',
    fr: 'bientôt',
    ipa: '/bjɛ̃.to/',
    pos: { vi: 'Trạng từ', en: 'Adverb' },
    level: 'A2',
    register: 'courant',
    category: 'greeting',
    vi: 'Sớm, chẳng bao lâu nữa',
    en: 'Soon',
    contextNote: {
      vi: 'Cụm chào tạm biệt chuẩn mực và ấm áp nhất: "À bientôt !" (Hẹn sớm gặp lại!). Chữ "t" ở cuối là âm câm.',
      en: 'Key warm farewell phrase: "À bientôt !" (See you soon!). The final "t" is silent.'
    },
    registerCompare: { familier: 'À plus ! / À tout à l’heure !', courant: 'À bientôt !', soutenu: 'Au plaisir de vous revoir prochainement.' },
    example: {
      fr: 'Je vais bientôt passer l’examen DELF A2.',
      vi: 'Tôi sắp thi chứng chỉ DELF A2 rồi.',
      en: 'I will soon take the DELF A2 exam.'
    },
    response: {
      promptFr: 'Bonne soirée et à bientôt !',
      promptVi: 'Chúc buổi tối vui vẻ và hẹn sớm gặp lại!',
      promptEn: 'Have a good evening and see you soon!',
      replyCasualFr: 'À plus, rentre bien !',
      replyCasualVi: 'Gặp lại sau nhé, về cẩn thận nha!',
      replyFormalFr: 'Merci, excellente soirée à vous également. À bientôt !',
      replyFormalVi: 'Cảm ơn, chúc bạn buổi tối tốt lành. Hẹn sớm gặp lại!'
    }
  },
  {
    id: 'peut-etre',
    fr: 'peut-être',
    ipa: '/pø.tɛtʁ/',
    pos: { vi: 'Trạng từ', en: 'Adverb' },
    level: 'A2',
    register: 'courant',
    category: 'daily',
    vi: 'Có lẽ, có thể',
    en: 'Maybe, perhaps',
    contextNote: {
      vi: 'Khi mở đầu câu bằng "Peut-être que..." đi với thì trần thuật (indicatif): "Peut-être qu’il viendra". Nếu không có "que" trong văn viết trang trọng sẽ đảo chủ ngữ: "Peut-être viendra-t-il".',
      en: 'Use "Peut-être que + indicative" in everyday speech. In formal writing without "que", invert subject and verb: "Peut-être viendra-t-il".'
    },
    registerCompare: { familier: 'Sûrement / On verra', courant: 'Peut-être', soutenu: 'Éventuellement / Il se peut que (+ subj.)' },
    example: {
      fr: 'Peut-être que nous irons au cinéma demain soir.',
      vi: 'Có lẽ tối mai chúng tôi sẽ đi xem phim.',
      en: 'Maybe we will go to the cinema tomorrow evening.'
    },
    response: {
      promptFr: 'Tu viens avec nous ce soir ?',
      promptVi: 'Tối nay cậu đi cùng tụi mình không?',
      promptEn: 'Are you coming with us tonight?',
      replyCasualFr: 'Peut-être, je te redis tout à l’heure !',
      replyCasualVi: 'Có thể nhé, lát nữa mình nhắn lại!',
      replyFormalFr: 'C’est possible, je vous confirmerai cela cet après-midi.',
      replyFormalVi: 'Có khả năng ạ, chiều nay tôi sẽ xác nhận lại với bạn.'
    }
  },
  {
    id: 'se-sentir',
    fr: 'se sentir',
    ipa: '/sə sɑ̃.tiʁ/',
    pos: { vi: 'Động từ phản thân', en: 'Reflexive verb' },
    level: 'A2',
    register: 'courant',
    category: 'daily',
    vi: 'Cảm thấy (bản thân)',
    en: 'To feel (physically/emotionally)',
    contextNote: {
      vi: 'Khác với "sentir" (ngửi thấy mùi). "Se sentir" đi với trạng từ ("bien/mal") hoặc tính từ ("fatigué, à l’aise"): "Je me sens plus à l’aise en français."',
      en: 'Distinct from "sentir" (to smell). "Se sentir" takes adverbs ("bien/mal") or adjectives ("confiant, fatigué").'
    },
    registerCompare: { familier: 'Être au top / Être crevé', courant: 'Se sentir bien / fatigué', soutenu: 'Éprouver un sentiment de...' },
    example: {
      fr: 'Après un mois de révision, je me sens plus confiant.',
      vi: 'Sau một tháng ôn tập, tôi cảm thấy tự tin hơn.',
      en: 'After a month of review, I feel more confident.'
    },
    response: {
      promptFr: 'Tu te sens comment avant ton oral ?',
      promptVi: 'Cậu cảm thấy thế nào trước bài thi nói?',
      promptEn: 'How are you feeling before your speaking test?',
      replyCasualFr: 'Un peu stressé, mais ça va le faire !',
      replyCasualVi: 'Hơi căng thẳng chút, nhưng rồi sẽ ổn thôi!',
      replyFormalFr: 'Je me sens assez serein, je me suis bien préparé.',
      replyFormalVi: 'Tôi cảm thấy khá bình tĩnh, tôi đã chuẩn bị kỹ rồi.'
    }
  },
  {
    id: 'prendre',
    fr: 'prendre',
    ipa: '/pʁɑ̃dʁ/',
    pos: { vi: 'Động từ (nhóm 3)', en: 'Verb (3rd group)' },
    level: 'A2',
    register: 'courant',
    category: 'daily',
    vi: 'Lấy, dùng (đồ ăn/uống), đi (phương tiện)',
    en: 'To take, to have (food/drink)',
    contextNote: {
      vi: 'Trong quán ăn Pháp, người ta dùng "prendre" thay vì "manger/boire": "Je vais prendre un café" (Cho tôi gọi một ly cà phê). Cũng dùng cho phương tiện: "prendre le métro".',
      en: 'At cafés and restaurants, French uses "prendre" rather than "manger/boire": "Je prends un espresso". Also for transit: "prendre le bus".'
    },
    registerCompare: { familier: 'Choper / Prendre un truc', courant: 'Prendre un café / le train', soutenu: 'Consommer / Emprunter (les transports)' },
    example: {
      fr: 'Je vais prendre une salade et une carafe d’eau, s’il vous plaît.',
      vi: 'Cho tôi gọi một phần salad và một bình nước lọc nhé.',
      en: 'I will have a salad and a pitcher of water, please.'
    },
    response: {
      promptFr: 'Vous avez choisi ? Qu’est-ce que vous prenez ?',
      promptVi: 'Quý khách chọn được chưa ạ? Quý khách dùng gì?',
      promptEn: 'Have you decided? What will you have?',
      replyCasualFr: 'Je vais prendre le plat du jour !',
      replyCasualVi: 'Cho mình món đặc biệt hôm nay nhé!',
      replyFormalFr: 'Je prendrai le menu entrée-plat, s’il vous plaît.',
      replyFormalVi: 'Cho tôi gọi thực đơn khai vị và món chính nhé.'
    }
  },
  {
    id: 'souvent',
    fr: 'souvent',
    ipa: '/su.vɑ̃/',
    pos: { vi: 'Trạng từ tần suất', en: 'Adverb of frequency' },
    level: 'A2',
    register: 'courant',
    category: 'daily',
    vi: 'Thường xuyên',
    en: 'Often',
    contextNote: {
      vi: 'Đặt ngay sau động từ chia ở thì đơn ("Je lis souvent"), hoặc giữa trợ động từ và quá khứ phân từ ở Passé composé ("J’ai souvent entendu ce mot").',
      en: 'Placed right after a simple verb ("Je lis souvent") or between auxiliary and past participle ("J’ai souvent vu ça").'
    },
    registerCompare: { familier: 'Tout le temps / Plein de fois', courant: 'Souvent', soutenu: 'Fréquemment / Maintes fois' },
    example: {
      fr: 'Les Français utilisent souvent des expressions familières à l’oral.',
      vi: 'Người Pháp thường xuyên dùng các cụm từ thân mật khi nói.',
      en: 'French people often use casual expressions in spoken language.'
    },
    response: {
      promptFr: 'Tu viens souvent dans ce café ?',
      promptVi: 'Cậu có hay đến quán cà phê này không?',
      promptEn: 'Do you come to this café often?',
      replyCasualFr: 'Ouais, presque tous les matins !',
      replyCasualVi: 'Ừ, gần như sáng nào cũng ghé!',
      replyFormalFr: 'Oui, j’y viens assez fréquemment pour travailler.',
      replyFormalVi: 'Vâng, tôi khá thường xuyên đến đây làm việc.'
    }
  },
  {
    id: 'devoir',
    fr: 'devoir',
    ipa: '/də.vwaʁ/',
    pos: { vi: 'Động từ / Danh từ (m)', en: 'Verb / Noun (m)' },
    level: 'A2',
    register: 'courant',
    category: 'study',
    vi: 'Phải, nên; bài tập về nhà (les devoirs)',
    en: 'Must, have to; should (cond.); homework (pl.)',
    contextNote: {
      vi: 'Ở thì hiện tại mang nghĩa bắt buộc ("Je dois partir" = Tôi phải đi). Ở thì điều kiện ("Tu devrais...") mang nghĩa khuyên nhủ nhẹ nhàng ("Cậu nên...").',
      en: 'Present tense expresses obligation ("Je dois finir"). Conditional ("Vous devriez...") expresses polite advice ("You should...").'
    },
    registerCompare: { familier: 'Il faut que je...', courant: 'Je dois / Je devrais', soutenu: 'Il me convient de / Je suis tenu de' },
    example: {
      fr: 'Tu devrais écouter des podcasts en français chaque matin.',
      vi: 'Cậu nên nghe podcast tiếng Pháp mỗi buổi sáng.',
      en: 'You should listen to French podcasts every morning.'
    },
    response: {
      promptFr: 'Je dois rendre ce devoir demain, je suis en retard !',
      promptVi: 'Ngày mai mình phải nộp bài tập này rồi, trễ mất!',
      promptEn: 'I have to turn in this assignment tomorrow, I’m behind!',
      replyCasualFr: 'Courage ! Tu devrais commencer par le plan.',
      replyCasualVi: 'Cố lên! Cậu nên bắt đầu từ dàn ý trước.',
      replyFormalFr: 'Vous devriez peut-être demander un délai supplémentaire au professeur.',
      replyFormalVi: 'Có lẽ bạn nên xin giảng viên gia hạn thêm thời gian.'
    }
  },

  // ==================== B1 ====================
  {
    id: 'piger',
    fr: 'piger',
    ipa: '/pi.ʒe/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'B1',
    register: 'familier',
    category: 'study',
    vi: 'Hiểu ra, nắm bắt được (khẩu ngữ)',
    en: 'To get it, to catch on (colloquial)',
    contextNote: {
      vi: 'Rất hay gặp trong phim ảnh và hội thoại bạn bè ("J’ai rien pigé !" = Mình chẳng hiểu mô tê gì cả!). Giúp bạn phân biệt ngay sắc thái nói tự nhiên so với "comprendre".',
      en: 'Very common in movies and casual conversation ("J’ai rien pigé !" = I didn’t get a thing!). Great for spotting colloquial vs. standard speech.'
    },
    registerCompare: { familier: 'Piger / Capter', courant: 'Comprendre', soutenu: 'Saisir / Assimiler / Appréhender' },
    example: {
      fr: 'Attends, j’ai pas bien pigé la différence entre « tu » et « vous ».',
      vi: 'Khoan đã, mình chưa hiểu rõ lắm sự khác nhau giữa "tu" và "vous".',
      en: 'Wait, I didn’t quite get the difference between "tu" and "vous".'
    },
    response: {
      promptFr: 'T’as pigé ce qu’il voulait dire ?',
      promptVi: 'Cậu có hiểu ý anh ấy muốn nói gì không?',
      promptEn: 'Did you get what he meant?',
      replyCasualFr: 'Franchement, pas du tout !',
      replyCasualVi: 'Thật lòng là chẳng hiểu gì luôn!',
      replyFormalFr: 'Pour être honnête, son propos m’a semblé un peu confus.',
      replyFormalVi: 'Thành thật mà nói, tôi thấy ý của anh ấy hơi khó hiểu.'
    }
  },
  {
    id: 'du-coup',
    fr: 'du coup',
    ipa: '/dy ku/',
    pos: { vi: 'Từ nối khẩu ngữ', en: 'Conversational connector' },
    level: 'B1',
    register: 'familier',
    category: 'daily',
    vi: 'Thế là, thành ra, vậy nên (cực phổ biến khi nói)',
    en: 'So, as a result, therefore (spoken)',
    contextNote: {
      vi: 'Từ nối "quốc dân" trong tiếng Pháp hiện đại khi nói chuyện. Tuy nhiên, trong bài luận DELF B2/C1 hoặc văn bản trang trọng, hãy thay bằng "donc", "par conséquent" hoặc "ainsi".',
      en: 'Ubiquitous in modern spoken French. However, in DELF B2/C1 essays or formal emails, replace it with "donc", "par conséquent", or "de ce fait".'
    },
    registerCompare: { familier: 'Du coup', courant: 'Donc / Alors', soutenu: 'Par conséquent / De ce fait' },
    example: {
      fr: 'Il pleuvait fort, du coup on est restés étudier à la maison.',
      vi: 'Trời mưa to quá, thế là tụi mình ở nhà học luôn.',
      en: 'It was raining hard, so we stayed home to study.'
    },
    response: {
      promptFr: 'Le métro est en grève, du coup je vais arriver plus tard.',
      promptVi: 'Tàu điện ngầm đình công, thành ra mình sẽ đến muộn hơn.',
      promptEn: 'The metro is on strike, so I’m going to arrive later.',
      replyCasualFr: 'Pas de souci, prends ton temps !',
      replyCasualVi: 'Không sao đâu, cứ thong thả nhé!',
      replyFormalFr: 'Entendu, merci de m’avoir prévenu. Nous vous attendons.',
      replyFormalVi: 'Đã rõ, cảm ơn bạn đã báo trước. Chúng tôi sẽ chờ.'
    }
  },
  {
    id: 'bien-que',
    fr: 'bien que',
    ipa: '/bjɛ̃ kə/',
    pos: { vi: 'Liên từ phụ thuộc', en: 'Subordinating conjunction' },
    level: 'B1',
    register: 'courant',
    category: 'debate',
    vi: 'Mặc dù (+ Subjonctif)',
    en: 'Although, even though (+ Subjunctive)',
    contextNote: {
      vi: 'Quy tắc vàng: "bien que" LUÔN kéo theo thức Giả định (Subjonctif)! Ví dụ: "Bien qu’il soit difficile..." (không dùng "est").',
      en: 'Golden rule: "bien que" ALWAYS triggers the Subjunctive! E.g. "Bien que ce soit difficile..." (never "est").'
    },
    registerCompare: { familier: 'Même si (+ indicatif)', courant: 'Bien que (+ subjonctif)', soutenu: 'Quoique (+ subjonctif) / En dépit du fait que' },
    example: {
      fr: 'Bien que la grammaire soit exigeante, j’aime beaucoup le français.',
      vi: 'Mặc dù ngữ pháp khá chặt chẽ, tôi vẫn rất thích tiếng Pháp.',
      en: 'Although the grammar is demanding, I really like French.'
    },
    response: {
      promptFr: 'Tu continues le français bien que tu aies peu de temps ?',
      promptVi: 'Cậu vẫn học tiếng Pháp dù có ít thời gian sao?',
      promptEn: 'You keep studying French even though you have little time?',
      replyCasualFr: 'Oui, quinze minutes par jour, ça suffit déjà pour progresser !',
      replyCasualVi: 'Ừ, mỗi ngày 15 phút thôi cũng đủ tiến bộ rồi!',
      replyFormalFr: 'Tout à fait, la régularité compte davantage que la durée.',
      replyFormalVi: 'Đúng vậy, sự đều đặn quan trọng hơn thời lượng.'
    }
  },
  {
    id: 'malgre',
    fr: 'malgré',
    ipa: '/mal.ɡʁe/',
    pos: { vi: 'Giới từ', en: 'Preposition' },
    level: 'B1',
    register: 'courant',
    category: 'debate',
    vi: 'Bất chấp, mặc cho (+ danh từ)',
    en: 'Despite, in spite of (+ noun)',
    contextNote: {
      vi: 'KHÔNG BAO GIỜ viết "malgré que" trong tiếng Pháp chuẩn! "Malgré" chỉ đi với danh từ ("malgré la fatigue"). Nếu muốn đi với mệnh đề có động từ, dùng "bien que".',
      en: 'NEVER say "malgré que" in standard French! "Malgré" takes a noun ("malgré les difficultés"). Before a clause, use "bien que".'
    },
    registerCompare: { familier: 'Même avec...', courant: 'Malgré + danh từ', soutenu: 'En dépit de / Nonobstant' },
    example: {
      fr: 'Malgré son accent, tout le monde la comprend parfaitement.',
      vi: 'Bất chấp giọng vùng miền, mọi người đều hiểu cô ấy hoàn toàn.',
      en: 'Despite her accent, everyone understands her perfectly.'
    },
    response: {
      promptFr: 'Tu as réussi malgré le stress de l’examen ?',
      promptVi: 'Cậu đã vượt qua bất chấp áp lực phòng thi chứ?',
      promptEn: 'Did you pass despite the exam stress?',
      replyCasualFr: 'Oui, ouf ! J’ai eu chaud !',
      replyCasualVi: 'Có, hú vía! Suýt chút nữa thì toang!',
      replyFormalFr: 'Oui, heureusement, ma préparation a porté ses fruits.',
      replyFormalVi: 'Vâng, may mắn là quá trình chuẩn bị đã mang lại kết quả.'
    }
  },
  {
    id: 'se-rendre-compte',
    fr: 'se rendre compte (de)',
    ipa: '/sə ʁɑ̃dʁ kɔ̃t/',
    pos: { vi: 'Cụm động từ phản thân', en: 'Reflexive verb phrase' },
    level: 'B1',
    register: 'courant',
    category: 'debate',
    vi: 'Nhận ra rằng',
    en: 'To realize (that / something)',
    contextNote: {
      vi: 'Lưu ý: "réaliser" theo nghĩa "nhận ra" bị ảnh hưởng tiếng Anh; người Pháp thích dùng "se rendre compte de/que" hơn! Ví dụ: "Je me suis rendu compte que..." (lưu ý "rendu" không hợp giống số).',
      en: 'More idiomatic than anglicized "réaliser". Note past participle agreement: "Elle s’est rendu compte" (invariable "rendu"!).'
    },
    registerCompare: { familier: 'Tilter / Capte que', courant: 'Se rendre compte que', soutenu: 'Prendre conscience de / Mesurer l’ampleur de' },
    example: {
      fr: 'Je me suis rendu compte que le contexte change tout.',
      vi: 'Tôi nhận ra rằng ngữ cảnh làm thay đổi tất cả.',
      en: 'I realized that context changes everything.'
    },
    response: {
      promptFr: 'Tu te rends compte des progrès que tu as faits ?',
      promptVi: 'Cậu có nhận ra mình đã tiến bộ nhiều thế nào không?',
      promptEn: 'Do you realize how much progress you’ve made?',
      replyCasualFr: 'Merci ! C’est vrai que je comprends beaucoup mieux maintenant.',
      replyCasualVi: 'Cảm ơn nhé! Đúng là giờ mình nghe hiểu tốt hơn hẳn.',
      replyFormalFr: 'C’est très encourageant de vous l’entendre dire, merci.',
      replyFormalVi: 'Nghe bạn nói vậy thật sự rất khích lệ, cảm ơn bạn.'
    }
  },
  {
    id: 'dailleurs',
    fr: 'd’ailleurs',
    ipa: '/da.jœʁ/',
    pos: { vi: 'Trạng từ liên kết', en: 'Linking adverb' },
    level: 'B1',
    register: 'courant',
    category: 'debate',
    vi: 'Nhân tiện, vả lại, hơn nữa',
    en: 'By the way, moreover, besides',
    contextNote: {
      vi: 'Cực hữu ích để thêm một ý bổ sung tự nhiên trong khi nói chuyện hoặc chuyển chủ đề mềm mại ("À propos / D’ailleurs").',
      en: 'Super useful for adding a supporting point smoothly or transitioning to a related topic.'
    },
    registerCompare: { familier: 'Au fait / Et puis', courant: 'D’ailleurs', soutenu: 'En outre / De surcroît' },
    example: {
      fr: 'Ce dictionnaire est clair ; d’ailleurs, il indique aussi les registres.',
      vi: 'Cuốn từ điển này rất rõ ràng; vả lại nó còn ghi chú cả cấp độ ngôn ngữ nữa.',
      en: 'This dictionary is clear; besides, it also indicates speech registers.'
    },
    response: {
      promptFr: 'D’ailleurs, tu as déjà visité la France ?',
      promptVi: 'Nhân tiện, cậu đã từng đến thăm nước Pháp chưa?',
      promptEn: 'By the way, have you ever visited France?',
      replyCasualFr: 'Pas encore, mais j’en rêve !',
      replyCasualVi: 'Chưa đâu, nhưng mình mơ ước lắm!',
      replyFormalFr: 'Pas encore, mais j’envisage d’y effectuer un séjour l’an prochain.',
      replyFormalVi: 'Chưa ạ, nhưng tôi dự định sang năm sẽ có một chuyến đi tới đó.'
    }
  },
  {
    id: 'quand-meme',
    fr: 'quand même',
    ipa: '/kɑ̃ mɛm/',
    pos: { vi: 'Cụm trạng từ', en: 'Adverbial phrase' },
    level: 'B1',
    register: 'courant',
    category: 'daily',
    vi: 'Dù sao đi nữa, vẫn cứ; (ngạc nhiên) thật đấy chứ!',
    en: 'Still, anyway, all the same; really!',
    contextNote: {
      vi: 'Hai sắc thái tinh tế: 1) Nhượng bộ ("Il pleut, mais je sors quand même" = Trời mưa nhưng tôi vẫn ra ngoài), 2) Nhấn mạnh cảm ơn/ngạc nhiên ("Merci quand même !" = Dù sao cũng cảm ơn nhé!).',
      en: 'Two key nuances: 1) Concession ("Je viens quand même" = I’m coming anyway), 2) Emphasis/gratitude ("Merci quand même !").'
    },
    registerCompare: { familier: 'Quand même !', courant: 'Tout de même', soutenu: 'Néanmoins / Malgré tout' },
    example: {
      fr: 'Je ne sais pas répondre, mais merci quand même de demander.',
      vi: 'Tôi không biết câu trả lời, nhưng dù sao cũng cảm ơn bạn đã hỏi.',
      en: 'I don’t know the answer, but thanks anyway for asking.'
    },
    response: {
      promptFr: 'Désolé, je n’ai pas pu trouver le livre pour toi.',
      promptVi: 'Xin lỗi nhé, mình không tìm được cuốn sách đó cho cậu.',
      promptEn: 'Sorry, I couldn’t find the book for you.',
      replyCasualFr: 'C’est pas grave, merci quand même d’avoir cherché !',
      replyCasualVi: 'Không sao đâu, dù sao cũng cảm ơn cậu đã tìm giúp!',
      replyFormalFr: 'Je vous remercie tout de même pour votre démarche.',
      replyFormalVi: 'Dù sao tôi cũng rất cảm ơn sự nhiệt tình của bạn.'
    }
  },
  {
    id: 'avoir-envie-de',
    fr: 'avoir envie de',
    ipa: '/a.vwaʁ ɑ̃.vi də/',
    pos: { vi: 'Cụm động từ', en: 'Verb phrase' },
    level: 'B1',
    register: 'courant',
    category: 'daily',
    vi: 'Thèm, có hứng muốn làm gì',
    en: 'To feel like, to want to',
    contextNote: {
      vi: 'Mềm mại và tự nhiên hơn nhiều so với "vouloir" khi nói về sở thích tức thời: "J’ai envie de voyager" (Tôi đang muốn đi du lịch).',
      en: 'Warmer and more natural than "vouloir" for desires and moods: "J’ai envie d’un café".'
    },
    registerCompare: { familier: 'Ça me dit bien de...', courant: 'Avoir envie de', soutenu: 'Désirer / Aspirer à' },
    example: {
      fr: 'Ce soir, j’ai envie de regarder un film français sans sous-titres.',
      vi: 'Tối nay mình có hứng xem một bộ phim Pháp không phụ đề.',
      en: 'Tonight, I feel like watching a French movie without subtitles.'
    },
    response: {
      promptFr: 'Tu as envie de faire quoi après le cours ?',
      promptVi: 'Sau giờ học cậu muốn làm gì?',
      promptEn: 'What do you feel like doing after class?',
      replyCasualFr: 'J’ai bien envie d’aller prendre un verre !',
      replyCasualVi: 'Mình đang thèm đi uống một ly gì đó!',
      replyFormalFr: 'Je souhaiterais simplement rentrer me reposer, merci.',
      replyFormalVi: 'Tôi chỉ muốn về nghỉ ngơi thôi, cảm ơn bạn.'
    }
  },
  {
    id: 'reussir',
    fr: 'réussir (à)',
    ipa: '/ʁe.y.siʁ/',
    pos: { vi: 'Động từ (nhóm 2)', en: 'Verb (2nd group)' },
    level: 'B1',
    register: 'courant',
    category: 'study',
    vi: 'Thành công, thi đỗ, làm được',
    en: 'To succeed (in), to pass (an exam)',
    contextNote: {
      vi: 'Đi trực tiếp với kỳ thi ("réussir un examen" — không cần "à"), nhưng đi với động từ phải có "à": "réussir à comprendre".',
      en: 'Direct object for exams ("réussir un examen"), but uses "à" before an infinitive ("réussir à parler").'
    },
    registerCompare: { familier: 'Gérer / Assurer', courant: 'Réussir à', soutenu: 'Parvenir à / Aboutir à' },
    example: {
      fr: 'Avec de la pratique quotidienne, tu réussiras à parler avec aisance.',
      vi: 'Với việc luyện tập mỗi ngày, bạn sẽ nói được một cách tự nhiên.',
      en: 'With daily practice, you will succeed in speaking effortlessly.'
    },
    response: {
      promptFr: 'Bonne nouvelle, j’ai réussi mon DELF B1 !',
      promptVi: 'Tin vui nè, mình thi đỗ DELF B1 rồi!',
      promptEn: 'Good news, I passed my DELF B1!',
      replyCasualFr: 'Bravo ! Trop fort(e), ça se fête !',
      replyCasualVi: 'Giỏi quá! Đỉnh thật sự, phải ăn mừng thôi!',
      replyFormalFr: 'Toutes mes félicitations pour cette belle réussite !',
      replyFormalVi: 'Xin gửi lời chúc mừng nồng nhiệt nhất tới thành công này của bạn!'
    }
  },
  {
    id: 'ameliorer',
    fr: 'améliorer',
    ipa: '/a.me.ljɔ.ʁe/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'B1',
    register: 'courant',
    category: 'study',
    vi: 'Cải thiện, nâng cao',
    en: 'To improve',
    contextNote: {
      vi: 'Dạng ngoại động từ ("améliorer sa prononciation") và phản thân ("s’améliorer" = tự tiến bộ hơn).',
      en: 'Transitive ("améliorer son niveau") or reflexive ("s’améliorer" = to get better).'
    },
    registerCompare: { familier: 'Booster / Gérer mieux', courant: 'Améliorer', soutenu: 'Perfectionner / Optimiser' },
    example: {
      fr: 'Je lis des articles courts pour améliorer mon vocabulaire.',
      vi: 'Tôi đọc các bài báo ngắn để cải thiện vốn từ vựng của mình.',
      en: 'I read short articles to improve my vocabulary.'
    },
    response: {
      promptFr: 'Comment puis-je améliorer ma compréhension orale ?',
      promptVi: 'Làm sao để tôi cải thiện kỹ năng nghe hiểu?',
      promptEn: 'How can I improve my listening comprehension?',
      replyCasualFr: 'Écoute des vidéos en français sur des sujets que tu kiffes !',
      replyCasualVi: 'Nghe mấy video tiếng Pháp về chủ đề cậu mê ấy!',
      replyFormalFr: 'Je vous conseille d’écouter quotidiennement la radio francophone.',
      replyFormalVi: 'Tôi khuyên bạn nên nghe đài tiếng Pháp mỗi ngày.'
    }
  },
  {
    id: 'en-fait',
    fr: 'en fait',
    ipa: '/ɑ̃ fɛt/',
    pos: { vi: 'Cụm trạng từ', en: 'Adverbial phrase' },
    level: 'B1',
    register: 'courant',
    category: 'debate',
    vi: 'Thực ra thì, thực tế là',
    en: 'Actually, in fact',
    contextNote: {
      vi: 'Chữ "t" ở cuối thường được phát âm rõ (/ɑ̃ fɛt/). Dùng để đính chính nhẹ nhàng hoặc giải thích sự thật đằng sau.',
      en: 'Final "t" is usually pronounced (/ɑ̃ fɛt/). Great for gently clarifying or correcting an assumption.'
    },
    registerCompare: { familier: 'En vrai', courant: 'En fait', soutenu: 'En réalité / À vrai dire' },
    example: {
      fr: 'Je pensais que c’était difficile, mais en fait c’est très logique.',
      vi: 'Tôi cứ tưởng nó khó lắm, nhưng thực ra lại rất logic.',
      en: 'I thought it was difficult, but actually it is very logical.'
    },
    response: {
      promptFr: 'Tu viens de France ? — En fait, je suis vietnamien(ne) !',
      promptVi: 'Bạn đến từ Pháp à? — Thực ra tôi là người Việt Nam!',
      promptEn: 'Are you from France? — Actually, I’m Vietnamese!',
      replyCasualFr: 'Ah oui ? Ton français est impressionnant !',
      replyCasualVi: 'Ồ vậy á? Tiếng Pháp của cậu ấn tượng ghê!',
      replyFormalFr: 'Vraiment ? Vous maîtrisez remarquablement bien la langue.',
      replyFormalVi: 'Thật vậy sao? Bạn làm chủ ngôn ngữ này thật đáng nể.'
    }
  },
  {
    id: 'shabituer',
    fr: 's’habituer à',
    ipa: '/sa.bi.tɥe a/',
    pos: { vi: 'Động từ phản thân', en: 'Reflexive verb' },
    level: 'B1',
    register: 'courant',
    category: 'daily',
    vi: 'Làm quen dần với',
    en: 'To get used to',
    contextNote: {
      vi: 'Luôn đi kèm giới từ "à" (+ danh từ hoặc động từ nguyên mẫu). Khi thay thế cụm "à + vật", dùng đại từ "y": "Je m’y habitue" (Tôi đang quen dần với nó).',
      en: 'Always takes "à" (+ noun or infinitive). Replaces "à + thing" with pronoun "y": "Je m’y habitue".'
    },
    registerCompare: { familier: 'Se faire à', courant: 'S’habituer à', soutenu: 'S’accoutumer à / S’acclimater à' },
    example: {
      fr: 'On s’habitue vite au rythme rapide des conversations françaises.',
      vi: 'Người ta sẽ nhanh chóng quen với nhịp độ nhanh của hội thoại tiếng Pháp.',
      en: 'You quickly get used to the fast pace of French conversations.'
    },
    response: {
      promptFr: 'Tu t’habitues bien à la vie ici ?',
      promptVi: 'Cậu đang quen dần với cuộc sống ở đây chứ?',
      promptEn: 'Are you getting used to life here?',
      replyCasualFr: 'Oui, carrément ! Au début c’était bizarre, mais maintenant j’adore.',
      replyCasualVi: 'Quá ổn luôn! Ban đầu hơi lạ, giờ thì thích mê.',
      replyFormalFr: 'Oui, petit à petit, je m’y adapte très bien, merci.',
      replyFormalVi: 'Vâng, từng chút một tôi đang thích nghi rất tốt, cảm ơn bạn.'
    }
  },

  // ==================== B2 ====================
  {
    id: 'envisager',
    fr: 'envisager',
    ipa: '/ɑ̃.vi.za.ʒe/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'B2',
    register: 'courant',
    category: 'work',
    vi: 'Cân nhắc, dự tính, xem xét khả năng',
    en: 'To consider, to plan, to envision',
    contextNote: {
      vi: 'Rất đắt giá ở trình độ B2 thay cho "penser à". Đi với "de + nguyên mẫu" ("J’envisage de partir") hoặc danh từ ("envisager une solution").',
      en: 'High-value B2 upgrade over "penser à". Takes "de + infinitive" ("J’envisage d’étudier à Lyon") or a direct noun.'
    },
    registerCompare: { familier: 'Penser à / Voir pour', courant: 'Envisager de', soutenu: 'Projeter de / Se proposer de' },
    example: {
      fr: 'J’envisage de passer le DELF B2 l’année prochaine.',
      vi: 'Tôi đang dự tính thi chứng chỉ DELF B2 vào năm tới.',
      en: 'I am considering taking the DELF B2 next year.'
    },
    response: {
      promptFr: 'Qu’envisagez-vous de faire après vos études ?',
      promptVi: 'Bạn dự định làm gì sau khi tốt nghiệp?',
      promptEn: 'What do you plan to do after your studies?',
      replyCasualFr: 'Je pense peut-être bosser un an en France.',
      replyCasualVi: 'Mình tính có thể qua Pháp làm một năm.',
      replyFormalFr: 'J’envisage d’intégrer une entreprise francophone à l’international.',
      replyFormalVi: 'Tôi đang cân nhắc gia nhập một doanh nghiệp Pháp ngữ quốc tế.'
    }
  },
  {
    id: 'nuancer',
    fr: 'nuancer',
    ipa: '/nɥɑ̃.se/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'B2',
    register: 'soutenu',
    category: 'debate',
    vi: 'Làm rõ sắc thái, tránh nói tuyệt đối hóa',
    en: 'To qualify, to add nuance to',
    contextNote: {
      vi: 'Tinh thần tranh luận kiểu Pháp rất đề cao việc "nuancer son propos" — không khẳng định trắng đen cực đoan mà nhìn đa chiều.',
      en: 'French debate culture prizes "nuancer son propos" — avoiding black-and-white claims in favor of balanced views.'
    },
    registerCompare: { familier: 'Modérer un peu', courant: 'Nuancer (un avis)', soutenu: 'Tempérer / Relativiser un propos' },
    example: {
      fr: 'Il convient de nuancer cette affirmation selon le contexte culturel.',
      vi: 'Cần nhìn nhận sắc thái của nhận định này tùy theo bối cảnh văn hóa.',
      en: 'We should qualify this statement depending on the cultural context.'
    },
    response: {
      promptFr: 'Vous pensez donc que le télétravail est toujours meilleur ?',
      promptVi: 'Vậy bạn cho rằng làm việc từ xa lúc nào cũng tốt hơn sao?',
      promptEn: 'So you think remote work is always better?',
      replyCasualFr: 'Pas tout à fait, ça dépend vraiment du métier !',
      replyCasualVi: 'Không hẳn vậy, còn tùy vào từng công việc nữa!',
      replyFormalFr: 'Je voudrais nuancer mon propos : cela comporte aussi des limites.',
      replyFormalVi: 'Tôi muốn làm rõ thêm sắc thái ý mình: điều này cũng có những giới hạn.'
    }
  },
  {
    id: 'neanmoins',
    fr: 'néanmoins',
    ipa: '/ne.ɑ̃.mwɛ̃/',
    pos: { vi: 'Trạng từ liên kết', en: 'Conjunctive adverb' },
    level: 'B2',
    register: 'soutenu',
    category: 'debate',
    vi: 'Tuy nhiên, dẫu vậy',
    en: 'Nevertheless, nonetheless',
    contextNote: {
      vi: 'Từ nối nhượng bộ thanh lịch cho bài nói & viết B2–C1, thay thế tuyệt vời cho việc lặp lại chữ "mais" quá nhiều lần.',
      en: 'Elegant concessive connector for B2–C1 essays and presentations, avoiding repetitive "mais".'
    },
    registerCompare: { familier: 'Mais bon / Par contre', courant: 'Cependant / Pourtant', soutenu: 'Néanmoins / Toutefois' },
    example: {
      fr: 'Le sujet est complexe ; néanmoins, votre explication reste très accessible.',
      vi: 'Chủ đề khá phức tạp; tuy nhiên lời giải thích của bạn vẫn rất dễ tiếp cận.',
      en: 'The topic is complex; nevertheless, your explanation remains very accessible.'
    },
    response: {
      promptFr: 'Ce projet demande beaucoup d’efforts, n’est-ce pas ?',
      promptVi: 'Dự án này đòi hỏi rất nhiều công sức đúng không?',
      promptEn: 'This project requires a lot of effort, doesn’t it?',
      replyCasualFr: 'Oui c’est sûr, mais ça vaut vraiment le coup !',
      replyCasualVi: 'Chắc chắn rồi, nhưng thật sự rất đáng công!',
      replyFormalFr: 'Certes, mais les bénéfices à long terme restent néanmoins considérables.',
      replyFormalVi: 'Đúng vậy, tuy nhiên lợi ích dài hạn vẫn vô cùng đáng kể.'
    }
  },
  {
    id: 'faire-preuve-de',
    fr: 'faire preuve de',
    ipa: '/fɛʁ pʁœv də/',
    pos: { vi: 'Cụm động từ', en: 'Verb phrase' },
    level: 'B2',
    register: 'soutenu',
    category: 'work',
    vi: 'Thể hiện, chứng tỏ (phẩm chất)',
    en: 'To demonstrate, to show (a quality)',
    contextNote: {
      vi: 'Cụm từ vàng trong phỏng vấn và viết luận B2: "faire preuve de patience / rigueur / créativité" (không dùng mạo từ trước danh từ không xác định!).',
      en: 'Gold-standard phrase for interviews and B2 writing: "faire preuve de patience / rigueur" (omit the article before the abstract noun!).'
    },
    registerCompare: { familier: 'Être patient / Montrer que', courant: 'Montrer de la patience', soutenu: 'Faire preuve de patience' },
    example: {
      fr: 'Pour maîtriser une langue, il faut faire preuve de persévérance.',
      vi: 'Để làm chủ một ngôn ngữ, cần phải thể hiện sự kiên trì.',
      en: 'To master a language, one must show perseverance.'
    },
    response: {
      promptFr: 'Quelle est votre principale qualité dans le travail en équipe ?',
      promptVi: 'Phẩm chất nổi bật nhất của bạn khi làm việc nhóm là gì?',
      promptEn: 'What is your main strength in teamwork?',
      replyCasualFr: 'Je m’adapte facilement et j’écoute les autres.',
      replyCasualVi: 'Mình thích nghi nhanh và biết lắng nghe mọi người.',
      replyFormalFr: 'Je m’efforce de faire preuve d’écoute et de diplomatie.',
      replyFormalVi: 'Tôi luôn nỗ lực thể hiện sự lắng nghe và khéo léo trong giao tiếp.'
    }
  },
  {
    id: 'davantage',
    fr: 'davantage',
    ipa: '/da.vɑ̃.taʒ/',
    pos: { vi: 'Trạng từ', en: 'Adverb' },
    level: 'B2',
    register: 'soutenu',
    category: 'debate',
    vi: 'Nhiều hơn nữa (trang trọng hơn "plus")',
    en: 'More, further (more formal than "plus")',
    contextNote: {
      vi: 'Thường đặt ở cuối câu hoặc đi với "de + danh từ" ("davantage de détails"). Lưu ý: KHÔNG dùng "davantage" trước tính từ (vẫn dùng "plus grand", không dùng "davantage grand").',
      en: 'Usually ends a clause or takes "de + noun" ("davantage de temps"). Never precedes an adjective (still "plus grand").'
    },
    registerCompare: { familier: 'Encore plus', courant: 'Plus (de)', soutenu: 'Davantage (de)' },
    example: {
      fr: 'Pourriez-vous m’en dire davantage sur ce programme d’échange ?',
      vi: 'Bạn có thể cho tôi biết thêm chi tiết về chương trình trao đổi này không?',
      en: 'Could you tell me more about this exchange program?'
    },
    response: {
      promptFr: 'Souhaitez-vous que j’approfondisse ce point ?',
      promptVi: 'Bạn có muốn tôi đi sâu hơn vào điểm này không?',
      promptEn: 'Would you like me to go deeper into this point?',
      replyCasualFr: 'Oui carrément, dis-m’en plus !',
      replyCasualVi: 'Có chứ, kể thêm cho mình nghe đi!',
      replyFormalFr: 'Volontiers, j’aimerais en savoir davantage à ce sujet.',
      replyFormalVi: 'Rất sẵn lòng, tôi muốn tìm hiểu sâu hơn về vấn đề này.'
    }
  },
  {
    id: 'remettre-en-question',
    fr: 'remettre en question',
    ipa: '/ʁə.mɛtʁ ɑ̃ kɛs.tjɔ̃/',
    pos: { vi: 'Cụm động từ', en: 'Verb phrase' },
    level: 'B2',
    register: 'courant',
    category: 'debate',
    vi: 'Đặt dấu hỏi, chất vấn lại, nhìn nhận lại',
    en: 'To question, to challenge, to reconsider',
    contextNote: {
      vi: 'Cũng hay dùng ở dạng phản thân "se remettre en question" (tự nhìn nhận lại bản thân — một phẩm chất được đánh giá cao tại Pháp).',
      en: 'Often reflexive: "se remettre en question" (to self-reflect / question one’s own assumptions).'
    },
    registerCompare: { familier: 'Douter de', courant: 'Remettre en question', soutenu: 'Contester / Interroger le bien-fondé de' },
    example: {
      fr: 'Cette étude remet en question nos méthodes d’apprentissage habituelles.',
      vi: 'Nghiên cứu này đặt lại vấn đề về các phương pháp học quen thuộc của chúng ta.',
      en: 'This study challenges our usual learning methods.'
    },
    response: {
      promptFr: 'Pensez-vous qu’il faille changer notre approche ?',
      promptVi: 'Bạn có nghĩ ta cần thay đổi cách tiếp cận không?',
      promptEn: 'Do you think we need to change our approach?',
      replyCasualFr: 'Ouais, ça ne fait pas de mal de tester autre chose.',
      replyCasualVi: 'Ừ, thử cách khác cũng chẳng hại gì đâu.',
      replyFormalFr: 'Il est parfois sain de remettre en question nos habitudes.',
      replyFormalVi: 'Đôi khi việc nhìn nhận lại thói quen cũ là điều rất lành mạnh.'
    }
  },
  {
    id: 'tenir-compte-de',
    fr: 'tenir compte de',
    ipa: '/tə.niʁ kɔ̃t də/',
    pos: { vi: 'Cụm động từ', en: 'Verb phrase' },
    level: 'B2',
    register: 'courant',
    category: 'work',
    vi: 'Tính đến, cân nhắc tới',
    en: 'To take into account',
    contextNote: {
      vi: 'Đồng nghĩa với "prendre en compte". Khi thay thế bằng đại từ, dùng "en": "J’en tiens compte" (Tôi có tính đến điều đó).',
      en: 'Close synonym of "prendre en compte". With pronoun: "J’en tiens compte" (I take it into account).'
    },
    registerCompare: { familier: 'Faire gaffe à', courant: 'Prendre en compte / Tenir compte de', soutenu: 'Intégrer dans sa réflexion / Prendre en considération' },
    example: {
      fr: 'Il faut toujours tenir compte de l’interlocuteur avant de choisir le registre.',
      vi: 'Ta luôn phải cân nhắc người đối thoại trước khi chọn cấp độ ngôn ngữ.',
      en: 'One must always take the interlocutor into account before choosing the register.'
    },
    response: {
      promptFr: 'Avez-vous remarqué la différence entre « tu » et « vous » en entreprise ?',
      promptVi: 'Bạn có để ý sự khác biệt giữa "tu" và "vous" trong công ty không?',
      promptEn: 'Have you noticed the difference between "tu" and "vous" at work?',
      replyCasualFr: 'Oui, je fais toujours attention au début !',
      replyCasualVi: 'Có chứ, lúc mới vào mình luôn để ý kỹ!',
      replyFormalFr: 'Tout à fait, j’en tiens systématiquement compte dès le premier échange.',
      replyFormalVi: 'Hoàn toàn đúng, tôi luôn lưu tâm điều đó ngay từ cuộc trao đổi đầu tiên.'
    }
  },
  {
    id: 'aboutir',
    fr: 'aboutir à',
    ipa: '/a.bu.tiʁ a/',
    pos: { vi: 'Động từ (nhóm 2)', en: 'Verb (2nd group)' },
    level: 'B2',
    register: 'soutenu',
    category: 'work',
    vi: 'Dẫn tới kết quả, đi đến đích',
    en: 'To lead to, to result in, to succeed',
    contextNote: {
      vi: 'Dùng nhiều trong kinh doanh, đàm phán và học thuật: "aboutir à un accord" (đi đến một thỏa thuận), "le projet a abouti" (dự án đã thành công).',
      en: 'Frequent in business and academic contexts: "aboutir à un compromis" (reach a compromise).'
    },
    registerCompare: { familier: 'Finir par / Donner', courant: 'Mener à / Conduire à', soutenu: 'Aboutir à / Déboucher sur' },
    example: {
      fr: 'Nos discussions ont finalement abouti à un compromis équilibré.',
      vi: 'Các cuộc thảo luận của chúng tôi cuối cùng đã đi đến một thỏa hiệp cân bằng.',
      en: 'Our discussions finally led to a balanced compromise.'
    },
    response: {
      promptFr: 'La réunion d’hier a-t-elle permis de trouver une solution ?',
      promptVi: 'Cuộc họp hôm qua đã tìm ra giải pháp chưa?',
      promptEn: 'Did yesterday’s meeting produce a solution?',
      replyCasualFr: 'Oui, on a fini par tomber d’accord !',
      replyCasualVi: 'Rồi, cuối cùng tụi mình cũng thống nhất được!',
      replyFormalFr: 'Oui, nos échanges ont abouti à un plan d’action concret.',
      replyFormalVi: 'Vâng, các trao đổi của chúng tôi đã đi đến một kế hoạch hành động cụ thể.'
    }
  },
  {
    id: 'afin-de',
    fr: 'afin de / afin que',
    ipa: '/a.fɛ̃ də/',
    pos: { vi: 'Giới từ / Liên từ mục đích', en: 'Purpose preposition / conjunction' },
    level: 'B2',
    register: 'soutenu',
    category: 'study',
    vi: 'Nhằm mục đích, để',
    en: 'In order to / so that',
    contextNote: {
      vi: 'Cùng chủ ngữ dùng "afin de + nguyên mẫu". Khác chủ ngữ dùng "afin que + Subjonctif"! Nâng cấp ngay lập tức từ "pour".',
      en: 'Same subject: "afin de + infinitive". Different subjects: "afin que + Subjunctive"! Immediate formal upgrade over "pour".'
    },
    registerCompare: { familier: 'Pour', courant: 'Pour / Afin de', soutenu: 'Dans le but de / En vue de' },
    example: {
      fr: 'Je note chaque expression en contexte afin de mieux la retenir.',
      vi: 'Tôi ghi chú mỗi cụm từ theo ngữ cảnh nhằm ghi nhớ tốt hơn.',
      en: 'I note each expression in context in order to remember it better.'
    },
    response: {
      promptFr: 'Pourquoi tenez-vous un carnet de vocabulaire ?',
      promptVi: 'Tại sao bạn lại giữ một cuốn sổ tay từ vựng?',
      promptEn: 'Why do you keep a vocabulary notebook?',
      replyCasualFr: 'Pour ne pas oublier les nouveaux mots que j’entends.',
      replyCasualVi: 'Để không quên mấy từ mới mình nghe được ấy mà.',
      replyFormalFr: 'Afin de consolider mes acquis et de varier mes formulations.',
      replyFormalVi: 'Nhằm củng cố kiến thức đã học và đa dạng hóa cách diễn đạt.'
    }
  },
  {
    id: 'mettre-en-valeur',
    fr: 'mettre en valeur',
    ipa: '/mɛtʁ ɑ̃ va.lœʁ/',
    pos: { vi: 'Cụm động từ', en: 'Verb phrase' },
    level: 'B2',
    register: 'courant',
    category: 'work',
    vi: 'Làm nổi bật, tôn vinh giá trị',
    en: 'To highlight, to showcase',
    contextNote: {
      vi: 'Dùng cực kỳ tự nhiên khi nói về CV, thuyết trình, văn hóa hay ẩm thực: "mettre en valeur ses compétences".',
      en: 'Natural for CVs, presentations, culture, or cuisine: "mettre en valeur son expérience".'
    },
    registerCompare: { familier: 'Montrer / Mettre en avant', courant: 'Mettre en valeur', soutenu: 'Valoriser / Sublimer' },
    example: {
      fr: 'Cet exemple met bien en valeur la nuance entre deux synonymes.',
      vi: 'Ví dụ này làm nổi bật rất rõ sắc thái giữa hai từ đồng nghĩa.',
      en: 'This example nicely highlights the nuance between two synonyms.'
    },
    response: {
      promptFr: 'Comment présenter cette expérience dans mon CV ?',
      promptVi: 'Nên trình bày kinh nghiệm này trong CV thế nào nhỉ?',
      promptEn: 'How should I present this experience on my CV?',
      replyCasualFr: 'Mets surtout en avant les résultats concrets !',
      replyCasualVi: 'Cứ nhấn mạnh vào mấy kết quả cụ thể ấy!',
      replyFormalFr: 'Je vous suggère de mettre en valeur les compétences transférables.',
      replyFormalVi: 'Tôi gợi ý bạn nên làm nổi bật các kỹ năng có thể áp dụng linh hoạt.'
    }
  },
  {
    id: 'a-vrai-dire',
    fr: 'à vrai dire',
    ipa: '/a vʁɛ diʁ/',
    pos: { vi: 'Cụm trạng từ', en: 'Adverbial phrase' },
    level: 'B2',
    register: 'courant',
    category: 'debate',
    vi: 'Nói thật lòng mà nói, thú thực là',
    en: 'To tell the truth, strictly speaking',
    contextNote: {
      vi: 'Cách mở lời lịch sự và tinh tế để bày tỏ ý kiến hơi trái ngược hoặc thừa nhận điều gì đó mà không gây sỗ sàng.',
      en: 'Polite, refined way to introduce a candid opinion or gentle disagreement without sounding abrupt.'
    },
    registerCompare: { familier: 'Franchement / Pour tout te dire', courant: 'À vrai dire / Honnêtement', soutenu: 'À dire vrai / En toute franchise' },
    example: {
      fr: 'À vrai dire, je préfère apprendre par le dialogue plutôt que par cœur.',
      vi: 'Thú thực là tôi thích học qua hội thoại hơn là học vẹt.',
      en: 'To tell the truth, I prefer learning through dialogue rather than rote memorization.'
    },
    response: {
      promptFr: 'Ce film vous a plu ?',
      promptVi: 'Bạn có thích bộ phim này không?',
      promptEn: 'Did you enjoy this movie?',
      replyCasualFr: 'Franchement, bof, j’ai trouvé ça un peu long.',
      replyCasualVi: 'Thật lòng thì bình thường thôi, mình thấy hơi dài.',
      replyFormalFr: 'À vrai dire, le scénario m’a semblé un peu lent, malgré de beaux décors.',
      replyFormalVi: 'Thú thực là tôi thấy kịch bản hơi chậm, dù bối cảnh rất đẹp.'
    }
  },
  {
    id: 'au-fur-et-a-mesure',
    fr: 'au fur et à mesure',
    ipa: '/o fyʁ e a mə.zyʁ/',
    pos: { vi: 'Cụm trạng từ', en: 'Adverbial phrase' },
    level: 'B2',
    register: 'courant',
    category: 'study',
    vi: 'Dần dần, từng bước theo tiến trình',
    en: 'Gradually, progressively, as one goes along',
    contextNote: {
      vi: 'Diễn tả hai quá trình tiến triển song song: "au fur et à mesure de + danh từ" hoặc "au fur et à mesure que + mệnh đề".',
      en: 'Describes parallel progression: "au fur et à mesure de vos progrès" or "au fur et à mesure que vous pratiquez".'
    },
    registerCompare: { familier: 'Petit à petit', courant: 'Au fur et à mesure', soutenu: 'Progressivement / Graduellement' },
    example: {
      fr: 'Les structures complexes deviennent intuitives au fur et à mesure de la pratique.',
      vi: 'Các cấu trúc phức tạp sẽ trở nên tự nhiên dần theo quá trình luyện tập.',
      en: 'Complex structures become intuitive as you practice.'
    },
    response: {
      promptFr: 'Comment avez-vous mémorisé toutes les conjugaisons ?',
      promptVi: 'Bạn đã nhớ hết các cách chia động từ bằng cách nào?',
      promptEn: 'How did you memorize all the conjugations?',
      replyCasualFr: 'Petit à petit, à force de lire et de parler !',
      replyCasualVi: 'Dần dần thôi, cứ đọc và nói mãi rồi thành quen!',
      replyFormalFr: 'Cela s’est fait au fur et à mesure, grâce à une exposition régulière.',
      replyFormalVi: 'Mọi thứ đến dần dần nhờ việc tiếp xúc thường xuyên với ngôn ngữ.'
    }
  },

  // ==================== C1 ====================
  {
    id: 'apprehender',
    fr: 'appréhender',
    ipa: '/a.pʁe.ɑ̃.de/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'C1',
    register: 'soutenu',
    category: 'debate',
    vi: '1) Nắm bắt, lĩnh hội toàn diện; 2) Lo ngại điều sắp tới',
    en: '1) To grasp/comprehend fully; 2) To dread/fear',
    contextNote: {
      vi: 'Cẩn thận hai nghĩa hoàn toàn khác nhau tùy ngữ cảnh! "Appréhender une notion" = hiểu thấu một khái niệm; "J’appréhende l’entretien" = Tôi hơi lo lắng về buổi phỏng vấn.',
      en: 'Watch its two distinct contextual meanings! "Appréhender un concept" = grasp intellectually; "J’appréhende l’examen" = I feel anxious about the exam.'
    },
    registerCompare: { familier: 'Piger / Stresser pour', courant: 'Comprendre / Craindre', soutenu: 'Appréhender' },
    example: {
      fr: 'Ce manuel aide à appréhender les subtilités du discours académique.',
      vi: 'Tài liệu này giúp lĩnh hội những tinh tế của ngôn ngữ học thuật.',
      en: 'This handbook helps grasp the subtleties of academic discourse.'
    },
    response: {
      promptFr: 'Comment abordez-vous votre présentation devant le jury ?',
      promptVi: 'Bạn đang cảm thấy thế nào trước buổi thuyết trình trước hội đồng?',
      promptEn: 'How are you approaching your presentation before the panel?',
      replyCasualFr: 'Je stresse un peu, mais j’ai bien révisé !',
      replyCasualVi: 'Mình hơi run một chút, nhưng đã ôn kỹ lắm rồi!',
      replyFormalFr: 'J’appréhende légèrement les questions imprévues, tout en restant confiant.',
      replyFormalVi: 'Tôi có đôi chút lo ngại các câu hỏi bất ngờ, nhưng vẫn giữ sự tự tin.'
    }
  },
  {
    id: 'susciter',
    fr: 'susciter',
    ipa: '/sy.si.te/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'C1',
    register: 'soutenu',
    category: 'debate',
    vi: 'Khơi gợi, làm dấy lên (sự quan tâm, tranh luận, cảm xúc)',
    en: 'To spark, to arouse, to provoke (interest, debate)',
    contextNote: {
      vi: 'Động từ học thuật chuẩn C1: "susciter l’intérêt" (khơi gợi hứng thú), "susciter un vif débat" (làm dấy lên tranh luận sôi nổi).',
      en: 'Quintessential C1 verb: "susciter l’enthousiasme", "susciter des interrogations" (raise questions).'
    },
    registerCompare: { familier: 'Créer / Donner envie', courant: 'Provoquer / Éveiller', soutenu: 'Susciter / Engendrer' },
    example: {
      fr: 'Cette proposition a suscité un vif intérêt parmi les participants.',
      vi: 'Đề xuất này đã khơi gợi sự quan tâm sôi nổi trong số những người tham dự.',
      en: 'This proposal sparked keen interest among participants.'
    },
    response: {
      promptFr: 'Votre article a suscité beaucoup de réactions positives !',
      promptVi: 'Bài viết của bạn đã tạo ra rất nhiều phản hồi tích cực!',
      promptEn: 'Your article sparked many positive reactions!',
      replyCasualFr: 'Génial, ça me fait trop plaisir !',
      replyCasualVi: 'Tuyệt vời, mình vui quá đi mất!',
      replyFormalFr: 'Je suis ravi(e) qu’il ait pu susciter une réflexion constructive.',
      replyFormalVi: 'Tôi rất vui vì bài viết đã khơi gợi được những suy ngẫm mang tính xây dựng.'
    }
  },
  {
    id: 'savere',
    fr: 's’avérer',
    ipa: '/sa.ve.ʁe/',
    pos: { vi: 'Động từ phản thân', en: 'Reflexive verb' },
    level: 'C1',
    register: 'soutenu',
    category: 'debate',
    vi: 'Hóa ra là, chứng tỏ là',
    en: 'To turn out to be, to prove to be',
    contextNote: {
      vi: 'KHÔNG nói "s’avérer vrai" (vì bản thân "avérer" đã có gốc từ "vrai" — tránh lặp nghĩa!). Dùng trực tiếp với tính từ: "s’avérer efficace / indispensable".',
      en: 'Avoid saying "s’avérer vrai" (pleonasm, since it derives from "vrai"). Pair directly with adjectives: "s’avérer utile / décisif".'
    },
    registerCompare: { familier: 'Être finalement', courant: 'Se révéler', soutenu: 'S’avérer' },
    example: {
      fr: 'La répétition espacée s’avère particulièrement efficace pour la mémoire.',
      vi: 'Phương pháp lặp lại ngắt quãng chứng tỏ đặc biệt hiệu quả cho trí nhớ.',
      en: 'Spaced repetition proves to be particularly effective for memory.'
    },
    response: {
      promptFr: 'Finalement, cette méthode a-t-elle fonctionné pour vous ?',
      promptVi: 'Cuối cùng phương pháp này có hiệu quả với bạn không?',
      promptEn: 'Ultimately, did this method work for you?',
      replyCasualFr: 'Oui, ça a carrément bien marché !',
      replyCasualVi: 'Có chứ, hiệu quả cực kỳ luôn!',
      replyFormalFr: 'En effet, elle s’est avérée bien plus fructueuse que prévu.',
      replyFormalVi: 'Đúng vậy, nó tỏ ra hiệu quả vượt xa mong đợi.'
    }
  },
  {
    id: 'avoir-beau',
    fr: 'avoir beau (+ inf.)',
    ipa: '/a.vwaʁ bo/',
    pos: { vi: 'Cụm nhượng bộ đặc biệt', en: 'Concessive idiom' },
    level: 'C1',
    register: 'courant',
    category: 'debate',
    vi: 'Dù có cố... đến mấy đi nữa (vẫn không...)',
    en: 'No matter how much one tries / Even though...',
    contextNote: {
      vi: 'Thành ngữ tinh túy của tiếng Pháp! "beau" LUÔN bất biến (không đổi thành "belle/beaux"). Cấu trúc: [Sujet + avoir chia + beau + Infinitif], [mệnh đề kết quả trái ngược].',
      en: 'Idiomatic French gem! "beau" is ALWAYS invariable. Pattern: [Subject + avoir + beau + Infinitive], [contrasting outcome].'
    },
    registerCompare: { familier: 'Même si j’essaie...', courant: 'Avoir beau + nguyên mẫu', soutenu: 'En vain / Quoique l’on fasse' },
    example: {
      fr: 'J’ai beau relire ce texte, une nuance m’échappe encore.',
      vi: 'Dù tôi có đọc đi đọc lại đoạn văn này đến mấy, vẫn còn một sắc thái tôi chưa nắm hết.',
      en: 'No matter how many times I reread this text, one nuance still escapes me.'
    },
    response: {
      promptFr: 'Tu n’arrives toujours pas à prononcer le « r » français ?',
      promptVi: 'Cậu vẫn chưa phát âm được chữ "r" tiếng Pháp à?',
      promptEn: 'Still struggling to pronounce the French "r"?',
      replyCasualFr: 'J’ai beau m’entraîner, ça bloque encore un peu !',
      replyCasualVi: 'Dù mình tập mãi mà cổ họng vẫn hơi cứng!',
      replyFormalFr: 'J’ai beau m’exercer régulièrement, l’articulation demeure délicate.',
      replyFormalVi: 'Dù tôi luyện tập đều đặn, cách phát âm vẫn còn khá tinh tế khó nhằn.'
    }
  },
  {
    id: 'toutefois',
    fr: 'toutefois',
    ipa: '/tut.fwa/',
    pos: { vi: 'Trạng từ liên kết', en: 'Conjunctive adverb' },
    level: 'C1',
    register: 'soutenu',
    category: 'debate',
    vi: 'Tuy nhiên, dẫu sao đi nữa (nhấn mạnh ngoại lệ)',
    en: 'However, yet (introducing a reservation)',
    contextNote: {
      vi: 'Rất hay dùng trong văn phong báo chí, học thuật và diễn thuyết để đưa ra một giới hạn hay điều kiện bảo lưu nhẹ nhàng.',
      en: 'Favored in journalism, essays, and formal speeches to introduce a measured caveat or exception.'
    },
    registerCompare: { familier: 'Mais attention', courant: 'Cependant', soutenu: 'Toutefois / Néanmoins' },
    example: {
      fr: 'Cette règle est générale ; il existe toutefois quelques exceptions notables.',
      vi: 'Quy tắc này mang tính phổ quát; tuy nhiên vẫn tồn tại vài ngoại lệ đáng chú ý.',
      en: 'This rule is general; however, there are a few notable exceptions.'
    },
    response: {
      promptFr: 'Peut-on utiliser cette expression dans un courriel professionnel ?',
      promptVi: 'Có thể dùng cụm này trong email công việc không?',
      promptEn: 'Can we use this phrase in a professional email?',
      replyCasualFr: 'Oui, mais plutôt avec des collègues que tu connais bien.',
      replyCasualVi: 'Được, nhưng hợp hơn với đồng nghiệp cậu quen thân rồi.',
      replyFormalFr: 'Oui, il convient toutefois d’adapter le ton à votre destinataire.',
      replyFormalVi: 'Được ạ, tuy nhiên vẫn nên điều chỉnh giọng điệu cho phù hợp với người nhận.'
    }
  },
  {
    id: 'en-depit-de',
    fr: 'en dépit de',
    ipa: '/ɑ̃ de.pi də/',
    pos: { vi: 'Cụm giới từ', en: 'Prepositional phrase' },
    level: 'C1',
    register: 'soutenu',
    category: 'debate',
    vi: 'Mặc cho, bất chấp (trang trọng hơn "malgré")',
    en: 'In spite of, despite (formal)',
    contextNote: {
      vi: 'Đi với danh từ ("en dépit des obstacles"). Mang sắc thái trang trọng và nhấn mạnh sự kiên định vượt qua trở ngại.',
      en: 'Followed by a noun ("en dépit des contraintes"). Elevated alternative to "malgré".'
    },
    registerCompare: { familier: 'Malgré', courant: 'Malgré', soutenu: 'En dépit de / Nonobstant' },
    example: {
      fr: 'En dépit d’un emploi du temps chargé, elle maintient sa pratique quotidienne.',
      vi: 'Mặc cho lịch trình bận rộn, cô ấy vẫn duy trì việc luyện tập hằng ngày.',
      en: 'In spite of a busy schedule, she maintains her daily practice.'
    },
    response: {
      promptFr: 'Avez-vous pu finaliser le dossier avant la date limite ?',
      promptVi: 'Bạn đã hoàn tất hồ sơ trước hạn chót chưa?',
      promptEn: 'Were you able to finalize the file before the deadline?',
      replyCasualFr: 'Oui, c’était juste mais c’est bon !',
      replyCasualVi: 'Xong rồi, hơi sát nút nhưng kịp!',
      replyFormalFr: 'Oui, nous l’avons transmis à temps en dépit de quelques imprévus.',
      replyFormalVi: 'Vâng, chúng tôi đã gửi đúng hạn mặc cho vài tình huống phát sinh.'
    }
  },
  {
    id: 'preconiser',
    fr: 'préconiser',
    ipa: '/pʁe.kɔ.ni.ze/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'C1',
    register: 'soutenu',
    category: 'work',
    vi: 'Khuyến nghị, đề xuất giải pháp chuyên môn',
    en: 'To recommend, to advocate (formally)',
    contextNote: {
      vi: 'Trang trọng hơn "conseiller" và "recommander". Rất chuẩn trong báo cáo, tư vấn, tranh luận C1 ("Les experts préconisent...").',
      en: 'More formal and authoritative than "conseiller". Standard in reports, consulting, and C1 essays.'
    },
    registerCompare: { familier: 'Conseiller / Dire de', courant: 'Recommander', soutenu: 'Préconiser' },
    example: {
      fr: 'Les linguistes préconisent une immersion régulière dès le niveau débutant.',
      vi: 'Các nhà ngôn ngữ học khuyến nghị nên đắm mình vào ngôn ngữ đều đặn ngay từ trình độ sơ cấp.',
      en: 'Linguists advocate regular immersion right from the beginner level.'
    },
    response: {
      promptFr: 'Quelle stratégie préconisez-vous pour préparer le DALF C1 ?',
      promptVi: 'Bạn khuyến nghị chiến lược nào để luyện thi DALF C1?',
      promptEn: 'What strategy do you recommend for preparing for the DALF C1?',
      replyCasualFr: 'Lis beaucoup la presse et entraîne-toi à résumer !',
      replyCasualVi: 'Đọc báo nhiều vào và tập tóm tắt ý nhé!',
      replyFormalFr: 'Je préconise une lecture analytique de la presse et des exposés structurés.',
      replyFormalVi: 'Tôi khuyến nghị đọc phân tích báo chí và luyện thuyết trình theo cấu trúc.'
    }
  },
  {
    id: 'incontournable',
    fr: 'incontournable',
    ipa: '/ɛ̃.kɔ̃.tuʁ.nabl/',
    pos: { vi: 'Tính từ', en: 'Adjective' },
    level: 'C1',
    register: 'courant',
    category: 'debate',
    vi: 'Không thể bỏ qua, thiết yếu, không thể tránh khỏi',
    en: 'Unmissable, essential, unavoidable',
    contextNote: {
      vi: 'Từ cực kỳ đặc trưng trong tiếng Pháp hiện đại (cả báo chí, văn hóa lẫn học thuật): "une étape incontournable", "un classique incontournable".',
      en: 'Signature French word across culture, media, and academia: "un acteur incontournable", "un lieu incontournable".'
    },
    registerCompare: { familier: 'À ne pas rater / Obligé', courant: 'Essentiel / Indispensable', soutenu: 'Incontournable / Inéluctable' },
    example: {
      fr: 'La maîtrise des registres de langue est une étape incontournable au niveau C1.',
      vi: 'Làm chủ các cấp độ ngôn ngữ là một bước không thể bỏ qua ở trình độ C1.',
      en: 'Mastering speech registers is an essential step at the C1 level.'
    },
    response: {
      promptFr: 'Qu’est-ce qui est incontournable à visiter à Paris ?',
      promptVi: 'Ở Paris có địa điểm nào nhất định không thể bỏ qua?',
      promptEn: 'What is unmissable to visit in Paris?',
      replyCasualFr: 'Le Louvre et une balade au bord de la Seine, obligé !',
      replyCasualVi: 'Bảo tàng Louvre với dạo bờ sông Seine, chắc chắn phải đi!',
      replyFormalFr: 'Outre les grands musées, le quartier du Marais demeure incontournable.',
      replyFormalVi: 'Ngoài các bảo tàng lớn, khu phố Le Marais vẫn là điểm đến không thể bỏ qua.'
    }
  },
  {
    id: 'demblee',
    fr: 'd’emblée',
    ipa: '/dɑ̃.ble/',
    pos: { vi: 'Trạng từ', en: 'Adverb' },
    level: 'C1',
    register: 'soutenu',
    category: 'debate',
    vi: 'Ngay từ đầu, lập tức không do dự',
    en: 'Right away, from the outset, straight off',
    contextNote: {
      vi: 'Thay thế sắc sảo cho "dès le début" hay "tout de suite": "Clarifions d’emblée cet aspect" (Hãy làm rõ khía cạnh này ngay từ đầu).',
      en: 'Crisp upgrade over "dès le début": "Précisons d’emblée que..." (Let us clarify from the outset that...).'
    },
    registerCompare: { familier: 'Direct / Dès le départ', courant: 'Dès le début', soutenu: 'D’emblée' },
    example: {
      fr: 'Son aisance à l’oral m’a frappé d’emblée.',
      vi: 'Sự tự tin lưu loát khi nói của anh ấy gây ấn tượng với tôi ngay từ đầu.',
      en: 'His spoken ease struck me right from the outset.'
    },
    response: {
      promptFr: 'Avez-vous aimé ce roman dès les premières pages ?',
      promptVi: 'Bạn có thích cuốn tiểu thuyết này ngay từ những trang đầu không?',
      promptEn: 'Did you like this novel from the very first pages?',
      replyCasualFr: 'Oui, j’ai accroché direct !',
      replyCasualVi: 'Có, bị cuốn ngay lập tức luôn!',
      replyFormalFr: 'Oui, le style de l’auteur m’a séduit(e) d’emblée.',
      replyFormalVi: 'Vâng, văn phong của tác giả đã chinh phục tôi ngay từ đầu.'
    }
  },
  {
    id: 'oeuvrer',
    fr: 'œuvrer (pour / à)',
    ipa: '/œ.vʁe/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'C1',
    register: 'soutenu',
    category: 'work',
    vi: 'Cống hiến, chung tay nỗ lực vì mục tiêu lớn',
    en: 'To work towards, to strive for (a noble cause)',
    contextNote: {
      vi: 'Không dùng cho việc lặt vặt hằng ngày! Chỉ dùng cho mục tiêu tập thể, xã hội, ngoại giao hoặc văn hóa ("œuvrer pour la paix / l’éducation").',
      en: 'Never used for mundane chores! Reserved for meaningful, collective, or institutional goals ("œuvrer en faveur de la culture").'
    },
    registerCompare: { familier: 'Bosser pour', courant: 'Travailler pour', soutenu: 'Œuvrer en faveur de' },
    example: {
      fr: 'Cette association œuvre activement pour le dialogue culturel franco-vietnamien.',
      vi: 'Hiệp hội này tích cực đóng góp cho đối thoại văn hóa Pháp – Việt.',
      en: 'This association actively works for Franco-Vietnamese cultural dialogue.'
    },
    response: {
      promptFr: 'Quelle est la mission principale de votre organisation ?',
      promptVi: 'Sứ mệnh chính của tổ chức bạn là gì?',
      promptEn: 'What is your organization’s main mission?',
      replyCasualFr: 'On aide les étudiants à découvrir la culture francophone.',
      replyCasualVi: 'Tụi mình giúp sinh viên khám phá văn hóa Pháp ngữ.',
      replyFormalFr: 'Nous œuvrons quotidiennement à renforcer les échanges universitaires.',
      replyFormalVi: 'Chúng tôi hằng ngày nỗ lực thúc đẩy các hoạt động trao đổi đại học.'
    }
  },
  {
    id: 'etre-en-mesure-de',
    fr: 'être en mesure de',
    ipa: '/ɛtʁ ɑ̃ mə.zyʁ də/',
    pos: { vi: 'Cụm động từ', en: 'Verb phrase' },
    level: 'C1',
    register: 'soutenu',
    category: 'work',
    vi: 'Có đủ năng lực / điều kiện để làm gì',
    en: 'To be in a position to, to be able to',
    contextNote: {
      vi: 'Cách diễn đạt cực kỳ lịch sự và chuyên nghiệp khi từ chối hoặc xác nhận khả năng đáp ứng trong công việc: "Je ne suis pas en mesure de confirmer cela."',
      en: 'Polished professional phrase for confirming or politely declining capability: "Nous serons en mesure de répondre demain."'
    },
    registerCompare: { familier: 'Pouvoir / Gérer', courant: 'Être capable de', soutenu: 'Être en mesure de / Être à même de' },
    example: {
      fr: 'D’ici six mois, vous serez en mesure de suivre une conférence en français.',
      vi: 'Trong vòng sáu tháng tới, bạn sẽ đủ khả năng theo dõi một hội thảo bằng tiếng Pháp.',
      en: 'Within six months, you will be in a position to follow a conference in French.'
    },
    response: {
      promptFr: 'Pouvez-vous nous communiquer le budget définitif aujourd’hui ?',
      promptVi: 'Hôm nay bạn có thể gửi ngân sách cuối cùng cho chúng tôi không?',
      promptEn: 'Can you share the final budget with us today?',
      replyCasualFr: 'Pas aujourd’hui, je n’ai pas encore tous les chiffres.',
      replyCasualVi: 'Hôm nay chưa được, mình chưa có đủ số liệu.',
      replyFormalFr: 'Je ne suis malheureusement pas encore en mesure de vous le confirmer.',
      replyFormalVi: 'Rất tiếc hiện tôi chưa đủ cơ sở để xác nhận điều đó với bạn.'
    }
  },
  {
    id: 'a-linstar-de',
    fr: 'à l’instar de',
    ipa: '/a lɛ̃s.taʁ də/',
    pos: { vi: 'Cụm giới từ', en: 'Prepositional phrase' },
    level: 'C1',
    register: 'soutenu',
    category: 'debate',
    vi: 'Giống như, theo tấm gương / mô hình của',
    en: 'Like, following the example of',
    contextNote: {
      vi: 'Cấp độ trang trọng của "comme" khi so sánh hai hiện tượng, quốc gia hoặc nhân vật mang tính điển hình.',
      en: 'Elevated alternative to "comme" when drawing a parallel with a notable model or precedent.'
    },
    registerCompare: { familier: 'Comme', courant: 'Tout comme', soutenu: 'À l’instar de' },
    example: {
      fr: 'À l’instar de la musique, une langue s’apprend par l’oreille et le rythme.',
      vi: 'Cũng giống như âm nhạc, một ngôn ngữ được học qua đôi tai và nhịp điệu.',
      en: 'Just like music, a language is learned through the ear and rhythm.'
    },
    response: {
      promptFr: 'Cette initiative s’inspire-t-elle d’autres pays ?',
      promptVi: 'Sáng kiến này có lấy cảm hứng từ các quốc gia khác không?',
      promptEn: 'Does this initiative draw inspiration from other countries?',
      replyCasualFr: 'Oui, c’est un peu comme ce qu’ils font au Canada.',
      replyCasualVi: 'Ừ, hơi giống cách họ làm ở Canada ấy.',
      replyFormalFr: 'Exactement, à l’instar du modèle québécois, nous privilégions la pratique.',
      replyFormalVi: 'Chính xác, tương tự mô hình tại Québec, chúng tôi ưu tiên thực hành.'
    }
  },

  // ==================== C2 ====================
  {
    id: 'nonobstant',
    fr: 'nonobstant',
    ipa: '/nɔ.nɔp.stɑ̃/',
    pos: { vi: 'Giới từ (văn chương / pháp lý)', en: 'Preposition (literary / legal)' },
    level: 'C2',
    register: 'soutenu',
    category: 'debate',
    vi: 'Mặc nhiên bất chấp, không kể đến',
    en: 'Notwithstanding',
    contextNote: {
      vi: 'Rất trang trọng, dùng trong văn bản pháp lý, ngoại giao, nghị luận sắc bén C2. Không dùng trong đối thoại đời thường kẻo tạo cảm giác hài hước kiểu cổ điển!',
      en: 'Very formal; used in legal, diplomatic, or high-register essays. Avoid in casual chat unless being deliberately playful!'
    },
    registerCompare: { familier: 'Même avec', courant: 'Malgré', soutenu: 'En dépit de / Nonobstant' },
    example: {
      fr: 'Nonobstant les réserves exprimées, la réforme a été adoptée.',
      vi: 'Bất chấp những ý kiến bảo lưu đã nêu, cuộc cải cách vẫn được thông qua.',
      en: 'Notwithstanding the reservations expressed, the reform was adopted.'
    },
    response: {
      promptFr: 'Le projet continue-t-il malgré les contraintes budgétaires ?',
      promptVi: 'Dự án vẫn tiếp tục bất chấp hạn chế ngân sách chứ?',
      promptEn: 'Is the project continuing despite budget constraints?',
      replyCasualFr: 'Oui, on continue quand même !',
      replyCasualVi: 'Vâng, tụi mình vẫn làm tiếp!',
      replyFormalFr: 'En effet, nonobstant ces contraintes, le calendrier demeure inchangé.',
      replyFormalVi: 'Đúng vậy, bất chấp những ràng buộc này, tiến độ vẫn giữ nguyên.'
    }
  },
  {
    id: 'quand-bien-meme',
    fr: 'quand bien même (+ cond.)',
    ipa: '/kɑ̃ bjɛ̃ mɛm/',
    pos: { vi: 'Liên từ giả định mạnh', en: 'Strong concessive conjunction' },
    level: 'C2',
    register: 'soutenu',
    category: 'debate',
    vi: 'Ngay cả khi, dẫu cho có... đi nữa',
    en: 'Even if, even though (+ conditional)',
    contextNote: {
      vi: 'Cấu trúc đỉnh cao C2: luôn đi kèm thể Điều kiện (Conditionnel présent hoặc passé)! Ví dụ: "Quand bien même il refuserait..."',
      en: 'Signature C2 structure: ALWAYS paired with the Conditional! E.g. "Quand bien même cela prendrait des années..."'
    },
    registerCompare: { familier: 'Même si (+ indicatif)', courant: 'Même si', soutenu: 'Quand bien même (+ conditionnel)' },
    example: {
      fr: 'Quand bien même la tâche semblerait ardue, le résultat en vaut la peine.',
      vi: 'Dẫu cho nhiệm vụ có vẻ gian nan đến đâu, kết quả vẫn hoàn toàn xứng đáng.',
      en: 'Even if the task should seem arduous, the outcome is worth it.'
    },
    response: {
      promptFr: 'Et si la traduction automatique remplaçait tout un jour ?',
      promptVi: 'Nếu một ngày dịch tự động thay thế mọi thứ thì sao?',
      promptEn: 'What if machine translation replaced everything one day?',
      replyCasualFr: 'Même si c’est super fort, ça ne remplace pas une vraie discussion !',
      replyCasualVi: 'Dù nó giỏi lắm cũng không thay được cảm giác trò chuyện thật đâu!',
      replyFormalFr: 'Quand bien même les outils atteindraient la perfection, la nuance humaine resterait irremplaçable.',
      replyFormalVi: 'Dẫu công cụ có đạt tới độ hoàn hảo, sắc thái nhân văn vẫn không thể thay thế.'
    }
  },
  {
    id: 'il-va-sans-dire',
    fr: 'il va sans dire (que)',
    ipa: '/il va sɑ̃ diʁ/',
    pos: { vi: 'Cụm thành ngữ trang trọng', en: 'Formal idiom' },
    level: 'C2',
    register: 'soutenu',
    category: 'debate',
    vi: 'Không cần phải nói cũng rõ, điều hiển nhiên là',
    en: 'It goes without saying (that)',
    contextNote: {
      vi: 'Tạo phong thái điềm tĩnh, chắc chắn và đầy thuyết phục trong hùng biện hoặc phản biện học thuật.',
      en: 'Projects calm authority and rhetorical polish in debates, essays, or formal speeches.'
    },
    registerCompare: { familier: 'C’est évident / Logique !', courant: 'Bien entendu', soutenu: 'Il va sans dire que' },
    example: {
      fr: 'Il va sans dire que la politesse ouvre bien des portes en France.',
      vi: 'Không cần phải nói cũng rõ rằng phép lịch sự mở ra rất nhiều cánh cửa tại Pháp.',
      en: 'It goes without saying that politeness opens many doors in France.'
    },
    response: {
      promptFr: 'Pensez-vous que la culture compte autant que la grammaire ?',
      promptVi: 'Bạn có cho rằng văn hóa quan trọng ngang với ngữ pháp không?',
      promptEn: 'Do you think culture matters as much as grammar?',
      replyCasualFr: 'Carrément ! L’un ne va pas sans l’autre.',
      replyCasualVi: 'Chắc chắn rồi! Hai cái không tách rời nhau được.',
      replyFormalFr: 'Il va sans dire que langue et culture sont indissociables.',
      replyFormalVi: 'Điều hiển nhiên là ngôn ngữ và văn hóa không thể tách rời.'
    }
  },
  {
    id: 'abonder-dans-le-sens',
    fr: 'abonder dans le sens de',
    ipa: '/a.bɔ̃.de dɑ̃ lə sɑ̃s də/',
    pos: { vi: 'Thành ngữ tranh luận', en: 'Debate idiom' },
    level: 'C2',
    register: 'soutenu',
    category: 'debate',
    vi: 'Hoàn toàn đồng tình và củng cố thêm quan điểm của ai',
    en: 'To fully concur with / reinforce someone’s view',
    contextNote: {
      vi: 'Cách bày tỏ sự đồng thuận cực kỳ tinh tế ở trình độ C2, lịch thiệp hơn nhiều so với "Je suis d’accord".',
      en: 'Highly refined C2 way to express full agreement and build upon a speaker’s argument.'
    },
    registerCompare: { familier: 'Grave d’accord ! / Pareil !', courant: 'Je suis tout à fait d’accord', soutenu: 'J’abonde entièrement dans votre sens' },
    example: {
      fr: 'J’abonde dans votre sens : l’immersion accélère considérablement l’apprentissage.',
      vi: 'Tôi hoàn toàn đồng tình với quan điểm của bạn: việc đắm mình trong ngôn ngữ đẩy nhanh tốc độ học lên đáng kể.',
      en: 'I fully concur with you: immersion accelerates learning considerably.'
    },
    response: {
      promptFr: 'À mon avis, il vaut mieux pratiquer dix minutes par jour que deux heures par mois.',
      promptVi: 'Theo tôi, luyện 10 phút mỗi ngày tốt hơn là 2 tiếng mỗi tháng.',
      promptEn: 'In my view, practicing ten minutes a day beats two hours a month.',
      replyCasualFr: 'Tellement vrai ! Je suis 100 % d’accord.',
      replyCasualVi: 'Quá chuẩn luôn! Mình đồng ý 100%.',
      replyFormalFr: 'J’abonde dans votre sens ; la constance l’emporte toujours.',
      replyFormalVi: 'Tôi hoàn toàn tán thành với bạn; sự bền bỉ luôn thắng thế.'
    }
  },
  {
    id: 'de-surcroit',
    fr: 'de surcroît',
    ipa: '/də syʁ.kʁwa/',
    pos: { vi: 'Cụm trạng từ liên kết', en: 'Formal linking adverb' },
    level: 'C2',
    register: 'soutenu',
    category: 'debate',
    vi: 'Hơn thế nữa, thêm vào đó (bổ sung luận điểm mạnh)',
    en: 'Moreover, furthermore, in addition',
    contextNote: {
      vi: 'Dùng khi thêm một lợi thế hoặc yếu tố tăng nặng làm luận điểm thêm sắc bén. Chữ "t" cuối là âm câm.',
      en: 'Adds a decisive extra argument or detail. The final "t" is silent.'
    },
    registerCompare: { familier: 'En plus', courant: 'De plus / Par ailleurs', soutenu: 'En outre / De surcroît' },
    example: {
      fr: 'Cet outil est gratuit et, de surcroît, utilisable hors ligne.',
      vi: 'Công cụ này miễn phí và hơn thế nữa còn có thể sử dụng ngoại tuyến.',
      en: 'This tool is free and, furthermore, usable offline.'
    },
    response: {
      promptFr: 'Pourquoi avoir choisi cette université ?',
      promptVi: 'Tại sao bạn lại chọn trường đại học này?',
      promptEn: 'Why did you choose this university?',
      replyCasualFr: 'Le programme est génial, et en plus la ville est super sympa !',
      replyCasualVi: 'Chương trình học xịn mà thành phố lại siêu dễ thương nữa!',
      replyFormalFr: 'Le cursus est reconnu et offre, de surcroît, un excellent encadrement.',
      replyFormalVi: 'Chương trình đào tạo có uy tín và thêm vào đó còn có sự hướng dẫn xuất sắc.'
    }
  },
  {
    id: 'elucider',
    fr: 'élucider',
    ipa: '/e.ly.si.de/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'C2',
    register: 'soutenu',
    category: 'study',
    vi: 'Làm sáng tỏ, giải mã điều khúc mắc',
    en: 'To elucidate, to clarify, to solve (a mystery)',
    contextNote: {
      vi: 'Dùng cho các vấn đề phức tạp, bí ẩn hoặc điểm ngữ pháp tinh vi cần phân tích cặn kẽ.',
      en: 'Used for complex problems, mysteries, or subtle linguistic points that need thorough untangling.'
    },
    registerCompare: { familier: 'Trouver le truc', courant: 'Éclaircir / Expliquer', soutenu: 'Élúcider / Tirer au clair' },
    example: {
      fr: 'L’analyse grammaticale permet d’élucider le rôle exact de chaque pronom.',
      vi: 'Phân tích ngữ pháp giúp làm sáng tỏ vai trò chính xác của từng đại từ.',
      en: 'Grammatical analysis makes it possible to elucidate the exact role of each pronoun.'
    },
    response: {
      promptFr: 'Avez-vous enfin compris pourquoi on utilise le subjonctif ici ?',
      promptVi: 'Cuối cùng bạn đã hiểu vì sao chỗ này dùng Subjonctif chưa?',
      promptEn: 'Have you finally understood why the subjunctive is used here?',
      replyCasualFr: 'Oui, c’est bon, j’ai enfin capté !',
      replyCasualVi: 'Rồi nè, cuối cùng mình cũng thông não rồi!',
      replyFormalFr: 'Oui, votre explication a permis d’élucider cette subtilité.',
      replyFormalVi: 'Vâng, lời giải thích của bạn đã giúp làm sáng tỏ sự tinh tế này.'
    }
  },
  {
    id: 'se-prevaloir-de',
    fr: 'se prévaloir de',
    ipa: '/sə pʁe.va.lwaʁ də/',
    pos: { vi: 'Động từ phản thân trang trọng', en: 'Formal reflexive verb' },
    level: 'C2',
    register: 'soutenu',
    category: 'work',
    vi: 'Viện dẫn (lợi thế, kinh nghiệm, quyền lợi) để tạo uy tín',
    en: 'To invoke, to boast of, to claim credit for',
    contextNote: {
      vi: 'Chia gần giống "valoir", nhưng ở Subjonctif là "que je me prévale". Hay xuất hiện trong văn phong chuyên nghiệp, báo chí và pháp lý.',
      en: 'Conjugated like "valoir" (subjunctive: "prévale"). Common in formal writing, journalism, and legal discourse.'
    },
    registerCompare: { familier: 'Se vanter de', courant: 'S’appuyer sur / Mettre en avant', soutenu: 'Se prévaloir de' },
    example: {
      fr: 'Peu d’apprenants peuvent se prévaloir d’une telle aisance dès la première année.',
      vi: 'Ít người học nào có thể tự hào sở hữu sự lưu loát như vậy ngay từ năm đầu tiên.',
      en: 'Few learners can boast of such fluency in their very first year.'
    },
    response: {
      promptFr: 'Avez-vous déjà encadré une équipe internationale ?',
      promptVi: 'Bạn đã từng dẫn dắt một đội ngũ quốc tế chưa?',
      promptEn: 'Have you ever led an international team?',
      replyCasualFr: 'Oui, j’ai déjà géré un petit groupe pendant deux ans.',
      replyCasualVi: 'Rồi, mình từng phụ trách một nhóm nhỏ suốt hai năm.',
      replyFormalFr: 'Je peux en effet me prévaloir d’une expérience de deux ans dans ce domaine.',
      replyFormalVi: 'Tôi thực sự có thể tự tin viện dẫn hai năm kinh nghiệm trong lĩnh vực này.'
    }
  },
  {
    id: 'circonscrire',
    fr: 'circonscrire',
    ipa: '/siʁ.kɔ̃s.kʁiʁ/',
    pos: { vi: 'Động từ (nhóm 3)', en: 'Verb (3rd group)' },
    level: 'C2',
    register: 'soutenu',
    category: 'study',
    vi: 'Khoanh vùng, giới hạn phạm vi rõ ràng',
    en: 'To circumscribe, to narrow down, to contain',
    contextNote: {
      vi: 'Chia như động từ "écrire". Rất hay trong nghiên cứu, phân tích vấn đề ("circonscrire le sujet" = khoanh vùng đề tài).',
      en: 'Conjugated like "écrire". Polished choice in research and analysis ("circonscrire un problème").'
    },
    registerCompare: { familier: 'Limiter / Rester sur', courant: 'Délimiter / Préciser', soutenu: 'Circonscrire' },
    example: {
      fr: 'Avant de débattre, il importe de bien circonscrire le sujet.',
      vi: 'Trước khi tranh luận, điều quan trọng là phải khoanh vùng rõ chủ đề.',
      en: 'Before debating, it is important to clearly narrow down the topic.'
    },
    response: {
      promptFr: 'Ce thème est très vaste pour un exposé de dix minutes.',
      promptVi: 'Chủ đề này khá rộng cho một bài thuyết trình mười phút.',
      promptEn: 'This theme is quite broad for a ten-minute presentation.',
      replyCasualFr: 'Tu as raison, je vais me concentrer sur un seul exemple.',
      replyCasualVi: 'Cậu nói đúng, mình sẽ tập trung vào một ví dụ thôi.',
      replyFormalFr: 'Tout à fait, je vais circonscrire mon analyse à deux axes précis.',
      replyFormalVi: 'Hoàn toàn đồng ý, tôi sẽ giới hạn phần phân tích vào hai trục cụ thể.'
    }
  },
  {
    id: 'a-fortiori',
    fr: 'à fortiori',
    ipa: '/a fɔʁ.sjɔ.ʁi/',
    pos: { vi: 'Cụm trạng từ logic', en: 'Logical adverbial phrase' },
    level: 'C2',
    register: 'soutenu',
    category: 'debate',
    vi: 'Huống hồ là, càng đúng hơn nữa đối với',
    en: 'All the more so, even more',
    contextNote: {
      vi: 'Gốc Latinh rất được ưa chuộng trong lập luận kiểu Pháp (cũng hay viết không dấu "a fortiori"). Dùng để đẩy lập luận lên mức thuyết phục cao hơn.',
      en: 'Latin borrowing prized in French argumentation (also written "a fortiori"). Escalates a logical point.'
    },
    registerCompare: { familier: 'Encore plus quand...', courant: 'D’autant plus que', soutenu: 'À fortiori' },
    example: {
      fr: 'Le contexte aide déjà à lire, et à fortiori à traduire fidèlement.',
      vi: 'Ngữ cảnh vốn đã giúp ích cho việc đọc, huống hồ là để dịch cho chuẩn xác.',
      en: 'Context already helps with reading, and all the more so with accurate translation.'
    },
    response: {
      promptFr: 'Est-ce utile d’apprendre les niveaux de langue pour voyager ?',
      promptVi: 'Học các cấp độ ngôn ngữ có hữu ích khi đi du lịch không?',
      promptEn: 'Is learning speech registers useful for traveling?',
      replyCasualFr: 'Oui, et encore plus si tu comptes y travailler !',
      replyCasualVi: 'Có chứ, nhất là nếu cậu định sang đó làm việc!',
      replyFormalFr: 'Assurément, et à fortiori dans un cadre professionnel ou universitaire.',
      replyFormalVi: 'Chắc chắn rồi, và càng thiết yếu hơn trong môi trường công sở hay đại học.'
    }
  },
  {
    id: 'etre-a-meme-de',
    fr: 'être à même de',
    ipa: '/ɛtʁ a mɛm də/',
    pos: { vi: 'Cụm động từ', en: 'Verb phrase' },
    level: 'C2',
    register: 'soutenu',
    category: 'work',
    vi: 'Đủ tầm, đủ khả năng thực hiện trọn vẹn',
    en: 'To be capable of, to be well placed to',
    contextNote: {
      vi: 'Tinh tế và văn vẻ hơn cả "être en mesure de", nhấn mạnh năng lực nội tại và sự phù hợp.',
      en: 'Even more refined than "être en mesure de", stressing genuine readiness and competence.'
    },
    registerCompare: { familier: 'Savoir faire', courant: 'Être capable de', soutenu: 'Être à même de' },
    example: {
      fr: 'Un locuteur de niveau C2 est à même de saisir l’ironie la plus subtile.',
      vi: 'Người nói trình độ C2 đủ khả năng nắm bắt cả sự châm biếm tinh vi nhất.',
      en: 'A C2 speaker is able to grasp even the subtlest irony.'
    },
    response: {
      promptFr: 'Pensez-vous pouvoir animer la conférence en français ?',
      promptVi: 'Bạn có nghĩ mình có thể điều phối buổi hội thảo bằng tiếng Pháp không?',
      promptEn: 'Do you think you can moderate the conference in French?',
      replyCasualFr: 'Oui, je me sens carrément prêt !',
      replyCasualVi: 'Có, mình thấy sẵn sàng hoàn toàn rồi!',
      replyFormalFr: 'Je me estime tout à fait à même d’assurer cette modération.',
      replyFormalVi: 'Tôi tin mình hoàn toàn đủ khả năng đảm nhận vai trò điều phối này.'
    }
  },
  {
    id: 'demeler',
    fr: 'démêler',
    ipa: '/de.mɛ.le/',
    pos: { vi: 'Động từ (nhóm 1)', en: 'Verb (1st group)' },
    level: 'C2',
    register: 'soutenu',
    category: 'debate',
    vi: 'Gỡ rối, phân tách rạch ròi (đúng/sai, thật/giả)',
    en: 'To untangle, to sort out (fact from fiction)',
    contextNote: {
      vi: 'Nghĩa đen là chải gỡ tóc rối; nghĩa bóng C2 rất sống động: "démêler le vrai du faux" (phân định thật giả).',
      en: 'Literally "to detangle (hair)"; figuratively a vivid C2 verb: "démêler le vrai du faux" (separate fact from fiction).'
    },
    registerCompare: { familier: 'Faire le tri', courant: 'Distinguer / Clarifier', soutenu: 'Démêler / Discerner' },
    example: {
      fr: 'Il n’est pas toujours aisé de démêler les faux amis entre l’anglais et le français.',
      vi: 'Không phải lúc nào cũng dễ phân tách rạch ròi các "từ đồng dạng khác nghĩa" giữa tiếng Anh và tiếng Pháp.',
      en: 'It is not always easy to untangle false friends between English and French.'
    },
    response: {
      promptFr: 'Le mot « actuellement » veut-il dire « actually » ?',
      promptVi: 'Từ "actuellement" có nghĩa là "actually" trong tiếng Anh không?',
      promptEn: 'Does "actuellement" mean "actually" in English?',
      replyCasualFr: 'Non, piège classique ! Ça veut dire « en ce moment ».',
      replyCasualVi: 'Không đâu, bẫy kinh điển đó! Nó có nghĩa là "hiện tại".',
      replyFormalFr: 'Précisément non ; il convient de démêler ce faux ami : il signifie « à présent ».',
      replyFormalVi: 'Chính xác là không; cần làm rõ từ dễ gây nhầm này: nó mang nghĩa "hiện nay".'
    }
  },
  {
    id: 'paradoxalement',
    fr: 'paradoxalement',
    ipa: '/pa.ʁa.dɔk.sal.mɑ̃/',
    pos: { vi: 'Trạng từ', en: 'Adverb' },
    level: 'C2',
    register: 'soutenu',
    category: 'debate',
    vi: 'Một cách nghịch lý là',
    en: 'Paradoxically',
    contextNote: {
      vi: 'Từ mở câu xuất sắc để tạo bước ngoặt tư duy sắc bén trong lập luận học thuật hoặc nhận xét tinh tế.',
      en: 'Excellent sentence opener to introduce a surprising twist or counterintuitive insight.'
    },
    registerCompare: { familier: 'Bizarrement', courant: 'Étonnamment', soutenu: 'Paradoxalement' },
    example: {
      fr: 'Paradoxalement, parler plus lentement rend souvent le discours plus élégant.',
      vi: 'Một cách nghịch lý, nói chậm hơn lại thường khiến lời nói trở nên thanh lịch hơn.',
      en: 'Paradoxically, speaking more slowly often makes speech sound more elegant.'
    },
    response: {
      promptFr: 'Avez-vous remarqué qu’on retient mieux en faisant des erreurs ?',
      promptVi: 'Bạn có nhận thấy ta nhớ lâu hơn khi mắc lỗi không?',
      promptEn: 'Have you noticed we remember better by making mistakes?',
      replyCasualFr: 'Oui c’est trop bizarre, mais c’est vrai !',
      replyCasualVi: 'Ừ lạ ghê, nhưng đúng thật!',
      replyFormalFr: 'Paradoxalement, l’erreur constitue l’un des meilleurs moteurs de mémorisation.',
      replyFormalVi: 'Một cách nghịch lý, sai lầm lại chính là một trong những động lực ghi nhớ tốt nhất.'
    }
  }
];

// Curated Lesson Sentences with full word-by-word context, grammar formula, and natural replies
const LESSON_SENTENCES = [
  {
    id: 's-cafe-a1',
    topic: 'cafe',
    level: 'A1',
    register: 'courant',
    fr: 'Bonjour Madame, je voudrais un café au lait, s’il vous plaît.',
    vi: 'Chào bà, cho tôi xin một ly cà phê sữa nhé.',
    en: 'Hello Madam, I would like a coffee with milk, please.',
    formula: [
      { role: 'Chào mở lời / Greeting', text: 'Bonjour Madame,' },
      { role: 'Chủ ngữ / Subject', text: 'je' },
      { role: 'Động từ điều kiện / Cond. verb', text: 'voudrais' },
      { role: 'Tân ngữ / Direct Object', text: 'un café au lait,' },
      { role: 'Lịch sự / Politeness', text: 's’il vous plaît.' }
    ],
    grammar: {
      titleVi: 'Thể Điều kiện lịch sự (Conditionnel de politesse) & Mạo từ rút gọn',
      titleEn: 'Polite Conditional & Contracted Preposition (au)',
      explanationVi: 'Trong tiếng Pháp, khi gọi món hay yêu cầu điều gì, người ta chia động từ "vouloir" ở Conditionnel présent → "je voudrais" (thay vì "je veux") để thể hiện sự lịch sự. Cụm "au lait" là rút gọn bắt buộc của "à + le lait" (cà phê pha với sữa).',
      explanationEn: 'In French, ordering politely uses the present conditional of "vouloir" → "je voudrais" (never blunt "je veux"). "au lait" is the mandatory contraction of "à + le lait" (describing an ingredient/flavor).',
      tipVi: 'Mẹo văn hóa: Ở Pháp, luôn bắt đầu bằng "Bonjour" trước khi gọi món — bỏ qua lời chào bị xem là thiếu lịch sự!',
      tipEn: 'Culture tip: In France, always open with "Bonjour" before ordering — skipping it is considered impolite!'
    },
    words: [
      { token: 'Bonjour', lemma: 'bonjour', posVi: 'Thán từ', posEn: 'Interjection', grammarForm: 'Bất biến / Invariable', meaningVi: 'Xin chào (ban ngày)', meaningEn: 'Hello (daytime)', contextVi: 'Lời chào bắt buộc mở đầu mọi giao tiếp ban ngày tại Pháp.', contextEn: 'Mandatory daytime greeting in French etiquette.', level: 'A1', dictId: 'bonjour' },
      { token: 'Madame', lemma: 'madame', posVi: 'Danh từ (f)', posEn: 'Noun (f)', grammarForm: 'Số ít, giống cái', meaningVi: 'Bà / Quý cô', meaningEn: 'Madam / Ma’am', contextVi: 'Cách xưng hô lịch sự với phụ nữ trưởng thành (hiện nay dùng thay cho "Mademoiselle").', contextEn: 'Polite title for adult women (now preferred over "Mademoiselle").', level: 'A1' },
      { token: 'je', lemma: 'je', posVi: 'Đại từ nhân xưng', posEn: 'Subject pronoun', grammarForm: 'Ngôi 1 số ít', meaningVi: 'Tôi', meaningEn: 'I', contextVi: 'Chủ ngữ thực hiện hành động; viết thành "j’" trước nguyên âm/h câm.', contextEn: '1st-person singular subject; becomes "j’" before vowels/mute h.', level: 'A1' },
      { token: 'voudrais', lemma: 'vouloir', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Conditionnel présent (je)', meaningVi: 'Muốn / xin (lịch sự)', meaningEn: 'Would like', contextVi: 'Dạng lịch sự chuẩn mực thay cho "je veux" khi gọi món hoặc nhờ vả.', contextEn: 'Polite standard form replacing "je veux" for orders and requests.', level: 'A1', dictId: 'vouloir' },
      { token: 'un', lemma: 'un', posVi: 'Mạo từ bất định', posEn: 'Indefinite article', grammarForm: 'Giống đực số ít (m. sg.)', meaningVi: 'Một', meaningEn: 'A / an', contextVi: 'Đi với danh từ đếm được giống đực "café".', contextEn: 'Precedes masculine singular countable noun "café".', level: 'A1' },
      { token: 'café', lemma: 'café', posVi: 'Danh từ (m)', posEn: 'Noun (m)', grammarForm: 'Giống đực số ít', meaningVi: 'Cà phê', meaningEn: 'Coffee', contextVi: 'Ở Pháp, gọi "un café" thường sẽ được phục vụ một ly espresso nhỏ.', contextEn: 'In France, bare "un café" typically means an espresso.', level: 'A1' },
      { token: 'au', lemma: 'à + le', posVi: 'Giới từ rút gọn', posEn: 'Contracted article', grammarForm: 'à + le (m. sg.)', meaningVi: 'với (thành phần)', meaningEn: 'with (flavor/ingredient)', contextVi: 'Rút gọn bắt buộc của "à + le" dùng để chỉ hương vị/thành phần món ăn.', contextEn: 'Mandatory contraction of "à + le", marking flavor or ingredient.', level: 'A1' },
      { token: 'lait', lemma: 'lait', posVi: 'Danh từ (m)', posEn: 'Noun (m)', grammarForm: 'Giống đực số ít', meaningVi: 'Sữa', meaningEn: 'Milk', contextVi: 'Danh từ giống đực nên "à + le lait" → "au lait". Chữ "t" cuối câm.', contextEn: 'Masculine noun ("le lait"), so "à + le" → "au". Silent final "t".', level: 'A1' },
      { token: 's’il vous plaît', lemma: 's’il vous plaît', posVi: 'Cụm lịch sự', posEn: 'Polite phrase', grammarForm: 'Cố định (ngôi vous)', meaningVi: 'Làm ơn / xin vui lòng', meaningEn: 'Please', contextVi: 'Chốt câu lịch sự với người lạ hoặc nhân viên phục vụ.', contextEn: 'Standard polite closer with strangers or service staff.', level: 'A1', dictId: 'sil-vous-plait' }
    ],
    responses: [
      { register: 'courant', fr: 'Bonjour ! Très bien, un café au lait. Ce sera tout ?', vi: 'Xin chào! Vâng, một cà phê sữa. Bạn dùng thêm gì nữa không?', en: 'Hello! Very well, one coffee with milk. Will that be all?' },
      { register: 'familier', fr: 'Salut ! Ça marche, je te prépare ça tout de suite.', vi: 'Chào nhé! Ok luôn, mình pha cho bạn ngay đây.', en: 'Hi! Sure thing, I’ll make that for you right away.' }
    ]
  },
  {
    id: 's-study-a1',
    topic: 'study',
    level: 'A1',
    register: 'courant',
    fr: 'Je ne comprends pas ce mot, pouvez-vous le répéter lentement ?',
    vi: 'Tôi không hiểu từ này, bạn có thể nhắc lại chậm hơn không?',
    en: 'I do not understand this word, can you repeat it slowly?',
    formula: [
      { role: 'Chủ ngữ', text: 'Je' },
      { role: 'Phủ định / Negation', text: 'ne ... pas' },
      { role: 'Động từ', text: 'comprends' },
      { role: 'Tân ngữ chỉ định', text: 'ce mot,' },
      { role: 'Đảo ngữ câu hỏi', text: 'pouvez-vous' },
      { role: 'Đại từ COD + Nguyên mẫu', text: 'le répéter lentement ?' }
    ],
    grammar: {
      titleVi: 'Phủ định "ne ... pas" & Vị trí đại từ tân ngữ trực tiếp (COD)',
      titleEn: 'Negation "ne ... pas" & Direct Object Pronoun Placement',
      explanationVi: 'Phủ định chuẩn kẹp hai bên động từ được chia: "ne + động từ + pas". Ở vế sau, "le" thay thế cho "ce mot" (giống đực) và đứng NGAY TRƯỚC động từ nguyên mẫu "répéter" — không đứng sau như tiếng Anh hay tiếng Việt!',
      explanationEn: 'Standard negation wraps around the conjugated verb: "ne + verb + pas". In the second clause, "le" replaces masculine "ce mot" and sits RIGHT BEFORE the infinitive "répéter" (unlike English "repeat it").',
      tipVi: 'Khi nói nhanh thân mật, người Pháp hay lược "ne" ("Je comprends pas"), nhưng trong bài học & viết luôn giữ đủ "ne ... pas".',
      tipEn: 'In casual speech, French speakers often drop "ne" ("Je comprends pas"), but always keep both "ne ... pas" in lessons and writing.'
    },
    words: [
      { token: 'Je', lemma: 'je', posVi: 'Đại từ chủ ngữ', posEn: 'Subject pronoun', grammarForm: 'Ngôi 1 số ít', meaningVi: 'Tôi', meaningEn: 'I', contextVi: 'Chủ ngữ của câu phủ định.', contextEn: 'Subject of the negative clause.', level: 'A1' },
      { token: 'ne', lemma: 'ne ... pas', posVi: 'Trợ từ phủ định', posEn: 'Negation particle', grammarForm: 'Phần 1 của phủ định', meaningVi: 'không (đi cặp với pas)', meaningEn: 'not (part 1)', contextVi: 'Đứng trước động từ chia; rút gọn thành "n’" trước nguyên âm.', contextEn: 'Precedes conjugated verb; becomes "n’" before vowels.', level: 'A1' },
      { token: 'comprends', lemma: 'comprendre', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Présent de l’indicatif (je)', meaningVi: 'hiểu', meaningEn: 'understand', contextVi: 'Động từ nhóm 3 bất quy tắc (nhóm prendre). Chữ "ds" cuối câm.', contextEn: 'Irregular 3rd-group verb. Final "ds" is silent.', level: 'A1', dictId: 'comprendre' },
      { token: 'pas', lemma: 'ne ... pas', posVi: 'Trạng từ phủ định', posEn: 'Negation adverb', grammarForm: 'Phần 2 của phủ định', meaningVi: 'không', meaningEn: 'not (part 2)', contextVi: 'Đứng ngay sau động từ chia ở thì đơn.', contextEn: 'Follows the conjugated verb in simple tenses.', level: 'A1' },
      { token: 'ce', lemma: 'ce / cet / cette / ces', posVi: 'Tính từ chỉ định', posEn: 'Demonstrative adj.', grammarForm: 'Giống đực số ít', meaningVi: 'này', meaningEn: 'this', contextVi: 'Dùng "ce" trước danh từ giống đực bắt đầu bằng phụ âm ("ce mot").', contextEn: 'Used before masculine singular nouns starting with a consonant.', level: 'A1' },
      { token: 'mot', lemma: 'mot', posVi: 'Danh từ (m)', posEn: 'Noun (m)', grammarForm: 'Giống đực số ít', meaningVi: 'từ (vựng)', meaningEn: 'word', contextVi: 'Chữ "t" cuối câm (/mo/).', contextEn: 'Final "t" is silent (/mo/).', level: 'A1' },
      { token: 'pouvez-vous', lemma: 'pouvoir', posVi: 'Động từ + Đại từ đảo', posEn: 'Inverted verb + pronoun', grammarForm: 'Présent (vous) — Câu hỏi trang trọng', meaningVi: 'bạn có thể... không?', meaningEn: 'can you...?', contextVi: 'Đảo động từ lên trước chủ ngữ nối bằng gạch ngang để đặt câu hỏi lịch sự.', contextEn: 'Verb-subject inversion with hyphen forms a polite question.', level: 'A2', dictId: 'pouvoir' },
      { token: 'le', lemma: 'le (COD)', posVi: 'Đại từ tân ngữ trực tiếp', posEn: 'Direct object pronoun', grammarForm: 'Thay cho "ce mot" (m. sg.)', meaningVi: 'nó (từ đó)', meaningEn: 'it', contextVi: 'Đặt trước động từ nguyên mẫu "répéter" để tránh lặp lại "ce mot".', contextEn: 'Placed before infinitive "répéter" to avoid repeating "ce mot".', level: 'A2' },
      { token: 'répéter', lemma: 'répéter', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Infinitif (nguyên mẫu)', meaningVi: 'nhắc lại, lặp lại', meaningEn: 'repeat', contextVi: 'Giữ nguyên mẫu vì đứng sau động từ khuyết thiếu "pouvoir".', contextEn: 'Stays infinitive after modal verb "pouvoir".', level: 'A1' },
      { token: 'lentement', lemma: 'lentement', posVi: 'Trạng từ', posEn: 'Adverb', grammarForm: 'Từ tính từ "lente" + -ment', meaningVi: 'một cách chậm rãi', meaningEn: 'slowly', contextVi: 'Trạng từ cách thức bổ nghĩa cho "répéter".', contextEn: 'Manner adverb modifying "répéter".', level: 'A1' }
    ],
    responses: [
      { register: 'courant', fr: 'Bien sûr ! Je vais le répéter plus doucement et vous l’écrire.', vi: 'Chắc chắn rồi! Tôi sẽ nhắc lại chậm hơn và viết ra cho bạn.', en: 'Of course! I will repeat it more slowly and write it down for you.' },
      { register: 'familier', fr: 'Pas de souci ! Écoute bien, je le redis lentement.', vi: 'Không sao đâu! Nghe kỹ nhé, mình nói lại chậm nè.', en: 'No worries! Listen closely, I’ll say it again slowly.' }
    ]
  },
  {
    id: 's-daily-a2',
    topic: 'cafe',
    level: 'A2',
    register: 'familier',
    fr: 'Hier soir, je suis allé au restaurant avec mes amis et nous avons très bien mangé.',
    vi: 'Tối hôm qua tôi đã đi nhà hàng cùng bạn bè và chúng tôi đã ăn rất ngon.',
    en: 'Last night, I went to the restaurant with my friends and we ate really well.',
    formula: [
      { role: 'Thời gian', text: 'Hier soir,' },
      { role: 'Passé composé (với être)', text: 'je suis allé' },
      { role: 'Nơi chốn + Cùng ai', text: 'au restaurant avec mes amis' },
      { role: 'Passé composé (với avoir)', text: 'et nous avons très bien mangé.' }
    ],
    grammar: {
      titleVi: 'Thì Quá khứ kép (Passé composé): Phân biệt trợ động từ ÊTRE và AVOIR',
      titleEn: 'Passé Composé: Choosing between ÊTRE and AVOIR',
      explanationVi: 'Câu này minh họa cả hai trợ động từ trong Passé composé! Động từ chuyển động "aller" thuộc nhóm 14 động từ đi với "être" ("je suis allé" — nếu chủ ngữ là nữ phải viết "allée"). Động từ thường "manger" đi với "avoir" ("nous avons mangé").',
      explanationEn: 'This sentence contrasts both auxiliaries! Movement verb "aller" takes "être" ("je suis allé", feminine "allée"). Regular transitive verb "manger" takes "avoir" ("nous avons mangé").',
      tipVi: 'Vị trí trạng từ ngắn như "bien", "très bien", "beaucoup": đặt GIỮA trợ động từ và quá khứ phân từ ("avons très bien mangé").',
      tipEn: 'Short adverbs like "bien", "très bien", "beaucoup" sit BETWEEN the auxiliary and past participle ("avons très bien mangé").'
    },
    words: [
      { token: 'Hier soir', lemma: 'hier soir', posVi: 'Cụm trạng từ thời gian', posEn: 'Time adverbial', grammarForm: 'Dấu hiệu quá khứ', meaningVi: 'Tối hôm qua', meaningEn: 'Last night', contextVi: 'Xác định thời điểm hoàn tất trong quá khứ → dùng Passé composé.', contextEn: 'Pins a completed past moment → triggers Passé composé.', level: 'A1' },
      { token: 'suis allé', lemma: 'aller', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Passé composé (être + allé)', meaningVi: 'đã đi', meaningEn: 'went', contextVi: 'Động từ chuyển động dùng trợ động từ "être"; hợp giống số với chủ ngữ.', contextEn: 'Movement verb taking "être"; agrees in gender/number with subject.', level: 'A2', dictId: 'aller' },
      { token: 'au restaurant', lemma: 'restaurant', posVi: 'Giới từ + Danh từ (m)', posEn: 'Prep. + Noun (m)', grammarForm: 'à + le = au', meaningVi: 'đến nhà hàng', meaningEn: 'to the restaurant', contextVi: 'Chỉ đích đến với danh từ giống đực số ít.', contextEn: 'Destination with masculine singular noun.', level: 'A1' },
      { token: 'avec', lemma: 'avec', posVi: 'Giới từ', posEn: 'Preposition', grammarForm: 'Bất biến', meaningVi: 'cùng với', meaningEn: 'with', contextVi: 'Chỉ sự đồng hành.', contextEn: 'Indicates accompaniment.', level: 'A1', dictId: 'avec' },
      { token: 'mes amis', lemma: 'ami', posVi: 'Sở hữu + Danh từ (m. pl.)', posEn: 'Poss. + Noun (m. pl.)', grammarForm: 'Số nhiều (nối âm /me.za.mi/)', meaningVi: 'những người bạn của tôi', meaningEn: 'my friends', contextVi: 'Đọc nối âm chữ "s" thành /z/: "mes_amis".', contextEn: 'Mandatory liaison /z/: "mes_amis".', level: 'A1' },
      { token: 'avons', lemma: 'avoir', posVi: 'Trợ động từ', posEn: 'Auxiliary verb', grammarForm: 'Présent (nous)', meaningVi: '(trợ từ thì quá khứ)', meaningEn: '(past tense auxiliary)', contextVi: 'Kết hợp với "mangé" tạo thành thì Passé composé.', contextEn: 'Pairs with "mangé" to form Passé composé.', level: 'A1' },
      { token: 'très bien', lemma: 'très bien', posVi: 'Cụm trạng từ', posEn: 'Adverb phrase', grammarForm: 'Bổ nghĩa động từ', meaningVi: 'rất ngon / rất tốt', meaningEn: 'really well', contextVi: 'Đặt giữa trợ động từ và phân từ quá khứ.', contextEn: 'Placed between auxiliary and past participle.', level: 'A1' },
      { token: 'mangé', lemma: 'manger', posVi: 'Quá khứ phân từ', posEn: 'Past participle', grammarForm: 'Participe passé (nhóm -er → -é)', meaningVi: 'ăn', meaningEn: 'ate / eaten', contextVi: 'Không hợp giống số vì đi với trợ động từ "avoir" không có COD đứng trước.', contextEn: 'No agreement with "avoir" when no direct object precedes.', level: 'A1' }
    ],
    responses: [
      { register: 'familier', fr: 'Super ! C’était quel resto ? Vous avez pris quoi ?', vi: 'Tuyệt thế! Nhà hàng nào vậy? Tụi cậu gọi món gì?', en: 'Awesome! Which restaurant was it? What did you order?' },
      { register: 'courant', fr: 'Quelle bonne soirée ! Me recommanderiez-vous ce restaurant ?', vi: 'Buổi tối tuyệt quá! Bạn có gợi ý nhà hàng này cho tôi không?', en: 'What a lovely evening! Would you recommend this restaurant?' }
    ]
  },
  {
    id: 's-study-b1',
    topic: 'study',
    level: 'B1',
    register: 'courant',
    fr: 'Bien que le français soit parfois difficile, je me rends compte que je progresse chaque semaine.',
    vi: 'Mặc dù tiếng Pháp đôi khi khó, tôi nhận ra rằng mình đang tiến bộ mỗi tuần.',
    en: 'Although French is sometimes difficult, I realize that I am making progress every week.',
    formula: [
      { role: 'Nhượng bộ + Subjonctif', text: 'Bien que le français soit parfois difficile,' },
      { role: 'Động từ phản thân', text: 'je me rends compte' },
      { role: 'Mệnh đề phụ (Indicatif)', text: 'que je progresse chaque semaine.' }
    ],
    grammar: {
      titleVi: 'Thức Giả định (Subjonctif présent) sau "Bien que" vs. Trần thuật (Indicatif)',
      titleEn: 'Present Subjunctive after "Bien que" vs. Indicative',
      explanationVi: 'Liên từ nhượng bộ "bien que" BẮT BUỘC chia động từ ở Subjonctif présent: động từ "être" biến thành "soit" (không phải "est"). Ngược lại, "se rendre compte que" diễn tả sự thật hiển nhiên nên vế sau dùng Indicatif ("je progresse").',
      explanationEn: 'Concessive "bien que" ALWAYS demands the Subjunctive ("être" → "soit"). By contrast, "se rendre compte que" states a realized fact, so the second clause stays in the Indicative ("je progresse").',
      tipVi: 'So sánh: "Bien que + Subjonctif" (B1–B2) đồng nghĩa với "Même si + Indicatif" (A2–B1).',
      tipEn: 'Compare: "Bien que + Subjunctive" (B1–B2) vs. "Même si + Indicative" (A2–B1).'
    },
    words: [
      { token: 'Bien que', lemma: 'bien que', posVi: 'Liên từ phụ thuộc', posEn: 'Conjunction', grammarForm: 'Luôn + Subjonctif', meaningVi: 'Mặc dù', meaningEn: 'Although', contextVi: 'Tạo sắc thái nhượng bộ chuẩn B1/B2.', contextEn: 'Introduces a B1/B2 concessive clause.', level: 'B1', dictId: 'bien-que' },
      { token: 'le français', lemma: 'français', posVi: 'Mạo từ + Danh từ (m)', posEn: 'Article + Noun (m)', grammarForm: 'Giống đực số ít', meaningVi: 'tiếng Pháp', meaningEn: 'French (language)', contextVi: 'Tên ngôn ngữ trong tiếng Pháp viết thường (không viết hoa) và mang giống đực.', contextEn: 'Language names are lowercase and masculine in French.', level: 'A1' },
      { token: 'soit', lemma: 'être', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Subjonctif présent (il/elle)', meaningVi: 'là / thì', meaningEn: 'is (subjunctive)', contextVi: 'Dạng Subjonctif bất quy tắc của "être" do đứng sau "bien que".', contextEn: 'Irregular subjunctive of "être", triggered by "bien que".', level: 'B1' },
      { token: 'parfois', lemma: 'parfois', posVi: 'Trạng từ', posEn: 'Adverb', grammarForm: 'Tần suất', meaningVi: 'đôi khi, thỉnh thoảng', meaningEn: 'sometimes', contextVi: 'Nhẹ nhàng và thanh lịch hơn "quelquefois".', contextEn: 'Natural, slightly crisper synonym of "quelquefois".', level: 'A2' },
      { token: 'me rends compte', lemma: 'se rendre compte', posVi: 'Cụm động từ phản thân', posEn: 'Reflexive verb phrase', grammarForm: 'Présent (je)', meaningVi: 'nhận ra', meaningEn: 'realize', contextVi: 'Tự nhiên hơn nhiều so với "je réalise".', contextEn: 'More idiomatic French than "je réalise".', level: 'B1', dictId: 'se-rendre-compte' },
      { token: 'progresse', lemma: 'progresser', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Présent de l’indicatif (je)', meaningVi: 'tiến bộ', meaningEn: 'make progress', contextVi: 'Dùng Indicatif vì nêu nhận thức chắc chắn.', contextEn: 'Uses Indicative for a factual realization.', level: 'B1' },
      { token: 'chaque semaine', lemma: 'chaque + semaine', posVi: 'Tính từ + Danh từ (f)', posEn: 'Determiner + Noun (f)', grammarForm: 'Luôn số ít', meaningVi: 'mỗi tuần', meaningEn: 'every week', contextVi: '"Chaque" luôn đi với danh từ số ít (tương đương "toutes les semaines").', contextEn: '"Chaque" always takes a singular noun.', level: 'A2' }
    ],
    responses: [
      { register: 'familier', fr: 'C’est génial ! Continue comme ça, ça va venir vite !', vi: 'Tuyệt vời! Cứ thế phát huy nhé, sẽ tiến bộ nhanh lắm!', en: 'That’s awesome! Keep it up, it’ll click fast!' },
      { register: 'courant', fr: 'Bravo pour votre régularité ! C’est la clé pour progresser durablement.', vi: 'Chúc mừng sự đều đặn của bạn! Đó chính là chìa khóa để tiến bộ bền vững.', en: 'Well done on your consistency! That is the key to lasting progress.' }
    ]
  },
  {
    id: 's-work-b2',
    topic: 'work',
    level: 'B2',
    register: 'soutenu',
    fr: 'Si j’avais davantage de temps libre, j’envisagerais de préparer le DELF B2 dès cet automne.',
    vi: 'Nếu tôi có nhiều thời gian rảnh hơn, tôi sẽ cân nhắc ôn thi DELF B2 ngay mùa thu này.',
    en: 'If I had more free time, I would consider preparing for the DELF B2 as early as this autumn.',
    formula: [
      { role: 'Điều kiện giả định (Si + Imparfait)', text: 'Si j’avais davantage de temps libre,' },
      { role: 'Kết quả (Conditionnel présent)', text: 'j’envisagerais de préparer' },
      { role: 'Mục tiêu + Thời điểm', text: 'le DELF B2 dès cet automne.' }
    ],
    grammar: {
      titleVi: 'Câu điều kiện loại 2 (Hypothèse sur le présent): Si + Imparfait → Conditionnel présent',
      titleEn: 'Type 2 Conditional: Si + Imperfect → Present Conditional',
      explanationVi: 'Để diễn tả giả thiết không có thật ở hiện tại, tiếng Pháp dùng công thức bất di bất dịch: "Si + Imparfait" (avais) kéo theo "Conditionnel présent" (envisagerais). TUYỆT ĐỐI không dùng Conditionnel ngay sau chữ "Si"!',
      explanationEn: 'For unreal present hypotheses, French follows a strict pair: "Si + Imparfait" (avais) → "Conditionnel présent" (envisagerais). NEVER put the conditional right after "Si"!',
      tipVi: 'Từ "davantage de" là nâng cấp B2 tuyệt đẹp cho "plus de", và "dès" nhấn mạnh mốc thời gian sớm ("ngay từ...").',
      tipEn: '"davantage de" is a crisp B2 upgrade over "plus de", and "dès" emphasizes earliness ("as early as").'
    },
    words: [
      { token: 'Si', lemma: 'si', posVi: 'Liên từ điều kiện', posEn: 'Conditional conj.', grammarForm: 'Chỉ rút gọn trước il/ils ("s’il")', meaningVi: 'Nếu', meaningEn: 'If', contextVi: 'Lưu ý: "si" KHÔNG rút gọn trước "je", "elle" hay "on" (vẫn viết "si j’avais").', contextEn: 'Note: "si" only elides before "il/ils" ("s’il"), never before "je/elle".', level: 'A2' },
      { token: 'avais', lemma: 'avoir', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Imparfait (je)', meaningVi: 'có (giả định)', meaningEn: 'had', contextVi: 'Chia ở Imparfait sau "si" để tạo giả thiết.', contextEn: 'Imperfect tense after "si" creates a hypothetical.', level: 'A2' },
      { token: 'davantage de', lemma: 'davantage', posVi: 'Trạng từ + Giới từ', posEn: 'Adverb + Prep.', grammarForm: 'Trang trọng hơn "plus de"', meaningVi: 'nhiều ... hơn', meaningEn: 'more (formal)', contextVi: 'Nâng cấp sắc thái B2–C1 thay cho "plus de".', contextEn: 'B2–C1 register upgrade over "plus de".', level: 'B2', dictId: 'davantage' },
      { token: 'envisagerais', lemma: 'envisager', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Conditionnel présent (je)', meaningVi: 'sẽ cân nhắc / dự tính', meaningEn: 'would consider', contextVi: 'Thể hiện kết quả giả định và thái độ thận trọng, chuyên nghiệp.', contextEn: 'Expresses hypothetical outcome with thoughtful nuance.', level: 'B2', dictId: 'envisager' },
      { token: 'dès', lemma: 'dès', posVi: 'Giới từ thời gian', posEn: 'Time preposition', grammarForm: 'Có dấu huyền (phân biệt với "des")', meaningVi: 'ngay từ', meaningEn: 'as early as / starting from', contextVi: 'Nhấn mạnh sự sớm sủa của mốc thời gian.', contextEn: 'Highlights how early a point in time is.', level: 'B1' },
      { token: 'cet automne', lemma: 'automne', posVi: 'Chỉ định + Danh từ (m)', posEn: 'Dem. + Noun (m)', grammarForm: 'cet + danh từ đực nguyên âm', meaningVi: 'mùa thu này', meaningEn: 'this autumn', contextVi: 'Dùng "cet" thay vì "ce" vì "automne" giống đực bắt đầu bằng nguyên âm. Chữ "m" câm (/o.tɔn/).', contextEn: 'Uses "cet" before vowel-initial masculine noun. Silent "m" (/o.tɔn/).', level: 'A2' }
    ],
    responses: [
      { register: 'courant', fr: 'Même avec vingt minutes par jour, c’est tout à fait réalisable !', vi: 'Ngay cả với 20 phút mỗi ngày thì điều đó vẫn hoàn toàn khả thi!', en: 'Even with twenty minutes a day, it is completely achievable!' },
      { register: 'soutenu', fr: 'Je vous encourage vivement à tenter l’expérience ; votre base semble déjà solide.', vi: 'Tôi rất khuyến khích bạn thử sức; nền tảng của bạn trông đã khá vững rồi.', en: 'I strongly encourage you to try; your foundation already seems solid.' }
    ]
  },
  {
    id: 's-debate-c1',
    topic: 'debate',
    level: 'C1',
    register: 'soutenu',
    fr: 'En dépit des progrès de la traduction automatique, il va sans dire que la maîtrise des nuances demeure incontournable.',
    vi: 'Mặc cho những tiến bộ của dịch tự động, điều hiển nhiên là việc làm chủ các sắc thái ngôn ngữ vẫn không thể thay thế.',
    en: 'Despite advances in machine translation, it goes without saying that mastering nuance remains essential.',
    formula: [
      { role: 'Nhượng bộ trang trọng', text: 'En dépit des progrès de la traduction automatique,' },
      { role: 'Cụm khẳng định C2', text: 'il va sans dire que' },
      { role: 'Chủ ngữ danh hóa', text: 'la maîtrise des nuances' },
      { role: 'Động từ liên kết + Tính từ C1', text: 'demeure incontournable.' }
    ],
    grammar: {
      titleVi: 'Phong cách học thuật C1–C2: Danh hóa (Nominalisation) & Động từ "demeurer"',
      titleEn: 'C1–C2 Academic Style: Nominalization & Literary Copula "demeurer"',
      explanationVi: 'Thay vì nói "quand on maîtrise les nuances" (nhiều mệnh đề rườm rà), tiếng Pháp trình độ cao ưa dùng danh hóa ("la maîtrise des nuances") kết hợp động từ nối trang trọng "demeurer" (thay cho "rester") để câu cô đọng và sắc bén.',
      explanationEn: 'Instead of wordy clauses ("quand on maîtrise..."), high-level French prefers nominalization ("la maîtrise des nuances") paired with elevated linking verb "demeurer" (instead of "rester") for crisp authority.',
      tipVi: 'Thử thay "demeure" bằng "reste" và "en dépit de" bằng "malgré" — bạn sẽ thấy ngay cách câu dịch chuyển từ C1 xuống B1!',
      tipEn: 'Try swapping "demeure" → "reste" and "en dépit de" → "malgré" — you immediately feel the shift from C1 down to B1!'
    },
    words: [
      { token: 'En dépit des', lemma: 'en dépit de', posVi: 'Cụm giới từ', posEn: 'Prep. phrase', grammarForm: 'en dépit de + les = des', meaningVi: 'Mặc cho những...', meaningEn: 'In spite of the...', contextVi: 'Nâng cấp trang trọng của "malgré".', contextEn: 'Formal upgrade of "malgré".', level: 'C1', dictId: 'en-depit-de' },
      { token: 'progrès', lemma: 'progrès', posVi: 'Danh từ (m)', posEn: 'Noun (m)', grammarForm: 'Số ít và số nhiều viết giống nhau', meaningVi: 'những tiến bộ', meaningEn: 'advances / progress', contextVi: 'Luôn có chữ "s" cuối dù ở số ít hay số nhiều.', contextEn: 'Always spelled with final "s" in both singular and plural.', level: 'B1' },
      { token: 'il va sans dire que', lemma: 'il va sans dire', posVi: 'Cụm thành ngữ', posEn: 'Formal idiom', grammarForm: 'Ngôi vô nhân xưng (il)', meaningVi: 'điều hiển nhiên là', meaningEn: 'it goes without saying that', contextVi: 'Tạo giọng điệu thuyết phục, điềm tĩnh trong tranh luận.', contextEn: 'Creates authoritative rhetorical polish.', level: 'C2', dictId: 'il-va-sans-dire' },
      { token: 'maîtrise', lemma: 'maîtrise', posVi: 'Danh từ (f)', posEn: 'Noun (f)', grammarForm: 'Danh hóa của "maîtriser"', meaningVi: 'sự làm chủ, thông thạo', meaningEn: 'mastery', contextVi: 'Cách viết cô đọng đặc trưng của trình độ C1–C2.', contextEn: 'Concise nominalization typical of C1–C2 prose.', level: 'B2' },
      { token: 'demeure', lemma: 'demeurer', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Présent (elle)', meaningVi: 'vẫn luôn là', meaningEn: 'remains (formal)', contextVi: 'Trang trọng hơn "reste" trong văn nghị luận.', contextEn: 'Formal alternative to "reste" in essays.', level: 'C1' },
      { token: 'incontournable', lemma: 'incontournable', posVi: 'Tính từ', posEn: 'Adjective', grammarForm: 'Giống đực/cái như nhau', meaningVi: 'không thể bỏ qua / thiết yếu', meaningEn: 'essential / unmissable', contextVi: 'Nhấn mạnh tầm quan trọng không thể thay thế.', contextEn: 'Emphasizes indispensable importance.', level: 'C1', dictId: 'incontournable' }
    ],
    responses: [
      { register: 'soutenu', fr: 'J’abonde entièrement dans votre sens : seul l’humain perçoit pleinement le registre culturel.', vi: 'Tôi hoàn toàn đồng tình với quan điểm của bạn: chỉ con người mới cảm nhận trọn vẹn sắc thái văn hóa.', en: 'I fully concur with you: only humans fully perceive cultural register.' },
      { register: 'courant', fr: 'Je suis tout à fait d’accord, un logiciel ne remplace pas la sensibilité humaine.', vi: 'Tôi hoàn toàn đồng ý, phần mềm không thay thế được sự tinh tế của con người.', en: 'I completely agree, software cannot replace human sensitivity.' }
    ]
  },
  {
    id: 's-greeting-b1',
    topic: 'greeting',
    level: 'B1',
    register: 'familier',
    fr: 'Ça te dit qu’on révise ensemble ce soir ? Il paraît que l’examen approche !',
    vi: 'Cậu có hứng tối nay tụi mình ôn bài chung không? Nghe nói kỳ thi sắp tới rồi đó!',
    en: 'Do you feel like reviewing together tonight? Apparently the exam is coming up!',
    formula: [
      { role: 'Lời rủ thân mật', text: 'Ça te dit' },
      { role: 'qu’on + Subjonctif/Présent', text: 'qu’on révise ensemble ce soir ?' },
      { role: 'Tin nghe nói (vô nhân xưng)', text: 'Il paraît que l’examen approche !' }
    ],
    grammar: {
      titleVi: 'Lời mời tự nhiên "Ça te dit de/que..." & Đại từ "on" (= chúng ta)',
      titleEn: 'Natural Invitations "Ça te dit..." & Conversational "on" (= we)',
      explanationVi: 'Người Pháp hầu như luôn dùng "Ça te dit de + nguyên mẫu" hoặc "Ça te dit qu’on + Subjonctif" khi rủ bạn bè. Trong giao tiếp nói, "on" (chia ngôi 3 số ít) thay thế tới 90% cho "nous"!',
      explanationEn: 'French speakers almost always invite friends using "Ça te dit de + inf." or "Ça te dit qu’on + subj.". In spoken French, "on" (3rd-person singular) replaces "nous" about 90% of the time!',
      tipVi: 'Với người lớn tuổi hoặc sếp, đổi thành: "Cela vous dirait-il de..." hoặc "Souhaiteriez-vous...".',
      tipEn: 'With seniors or colleagues you use "vous" with, upgrade to: "Cela vous dirait-il de..."'
    },
    words: [
      { token: 'Ça te dit', lemma: 'ça te dit', posVi: 'Cụm thành ngữ', posEn: 'Idiom', grammarForm: 'Thân mật (ngôi tu)', meaningVi: 'Cậu có hứng không?', meaningEn: 'Are you up for / Do you feel like?', contextVi: 'Cách rủ rê tự nhiên nhất của người Pháp trẻ.', contextEn: 'Most natural casual French invitation opener.', level: 'B1' },
      { token: 'qu’on', lemma: 'que + on', posVi: 'Liên từ + Đại từ', posEn: 'Conj. + Pronoun', grammarForm: 'on = nous (khẩu ngữ)', meaningVi: 'rằng chúng mình', meaningEn: 'that we', contextVi: '"on" chia như "il/elle" nhưng mang nghĩa "chúng ta".', contextEn: '"on" conjugates like "il/elle" while meaning "we".', level: 'A2' },
      { token: 'révise', lemma: 'réviser', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Subjonctif présent (on)', meaningVi: 'ôn tập', meaningEn: 'review / study', contextVi: 'Động từ nhóm 1 có dạng Subjonctif trùng với Présent ở ngôi số ít.', contextEn: '1st-group singular subjunctive matches present tense.', level: 'A2' },
      { token: 'ensemble', lemma: 'ensemble', posVi: 'Trạng từ', posEn: 'Adverb', grammarForm: 'Bất biến', meaningVi: 'cùng nhau', meaningEn: 'together', contextVi: 'Cũng là danh từ (un ensemble = bộ, tập hợp).', contextEn: 'Also a noun (a set / ensemble).', level: 'A1' },
      { token: 'Il paraît que', lemma: 'il paraît que', posVi: 'Cụm vô nhân xưng', posEn: 'Impersonal phrase', grammarForm: '+ Indicatif', meaningVi: 'Nghe nói rằng', meaningEn: 'Apparently / I heard that', contextVi: 'Dùng rất phổ biến khi kể lại thông tin nghe được mà chưa kiểm chứng 100%.', contextEn: 'Very common for reporting hearsay.', level: 'B1' }
    ],
    responses: [
      { register: 'familier', fr: 'Carrément ! Ça marche, on se retrouve à 19h ?', vi: 'Quá được luôn! Chốt nhé, 7h tối gặp nhau nha?', en: 'Totally! Deal, shall we meet at 7 PM?' },
      { register: 'courant', fr: 'Avec grand plaisir, merci de proposer !', vi: 'Rất sẵn lòng, cảm ơn cậu đã rủ nhé!', en: 'With great pleasure, thanks for suggesting!' }
    ]
  },
  {
    id: 's-debate-c2',
    topic: 'debate',
    level: 'C2',
    register: 'soutenu',
    fr: 'Quand bien même nous maîtriserions toutes les règles, seule la pratique vivante permet d’appréhender l’esprit d’une langue.',
    vi: 'Ngay cả khi chúng ta có thông thạo mọi quy tắc đi nữa, chỉ có thực hành sống động mới giúp lĩnh hội được tinh thần của một ngôn ngữ.',
    en: 'Even if we mastered every single rule, only living practice allows us to grasp the spirit of a language.',
    formula: [
      { role: 'Giả định mạnh (C2 + Conditionnel)', text: 'Quand bien même nous maîtriserions toutes les règles,' },
      { role: 'Nhấn mạnh chủ ngữ', text: 'seule la pratique vivante' },
      { role: 'Động từ + Nguyên mẫu C1', text: 'permet d’appréhender l’esprit d’une langue.' }
    ],
    grammar: {
      titleVi: 'Cấu trúc nhượng bộ bậc cao: "Quand bien même + Conditionnel" & Tính từ "seul" đặt trước danh từ',
      titleEn: 'High-Level Concession: "Quand bien même + Conditional" & Pre-posed "seul"',
      explanationVi: '"Quand bien même" là cấp độ văn chương/hùng biện cao nhất của "même si", luôn đòi hỏi thể Conditionnel ("maîtriserions"). Tính từ "seule" đặt TRƯỚC danh từ ("seule la pratique") mang nghĩa "duy nhất / chỉ có", khác với đặt sau ("une femme seule" = một người phụ nữ cô đơn)!',
      explanationEn: '"Quand bien même" is the highest rhetorical tier of "même si", always requiring the Conditional ("maîtriserions"). Placing "seule" BEFORE the noun means "only", whereas after the noun it means "alone/lonely"!',
      tipVi: 'Để ý vị trí tính từ trong tiếng Pháp — đôi khi đổi vị trí làm đổi hẳn nghĩa ("un grand homme" = vĩ nhân vs. "un homme grand" = người đàn ông cao)!',
      tipEn: 'Watch French adjective placement — position can transform meaning ("seule la pratique" = only practice vs. "la pratique seule" = practice alone)!'
    },
    words: [
      { token: 'Quand bien même', lemma: 'quand bien même', posVi: 'Liên từ nhượng bộ', posEn: 'Concessive conj.', grammarForm: 'Luôn + Conditionnel', meaningVi: 'Ngay cả khi / Dẫu cho', meaningEn: 'Even if', contextVi: 'Tạo sắc thái lập luận đỉnh cao C2.', contextEn: 'Signals C2 rhetorical mastery.', level: 'C2', dictId: 'quand-bien-meme' },
      { token: 'maîtriserions', lemma: 'maîtriser', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Conditionnel présent (nous)', meaningVi: 'có thông thạo', meaningEn: 'would master', contextVi: 'Bắt buộc ở Conditionnel sau "quand bien même".', contextEn: 'Mandatory conditional after "quand bien même".', level: 'B2' },
      { token: 'seule', lemma: 'seul', posVi: 'Tính từ', posEn: 'Adjective', grammarForm: 'Giống cái số ít (hợp với "pratique")', meaningVi: 'duy nhất / chỉ có', meaningEn: 'only', contextVi: 'Đặt trước danh từ để nhấn mạnh yếu tố duy nhất.', contextEn: 'Pre-posed before noun to mean "only".', level: 'B2' },
      { token: 'permet de', lemma: 'permettre de', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Présent (elle)', meaningVi: 'cho phép / giúp có thể', meaningEn: 'enables / allows to', contextVi: 'Động từ học thuật ưa thích để nêu tác dụng tích cực.', contextEn: 'Go-to academic verb for stating benefits.', level: 'B1' },
      { token: 'appréhender', lemma: 'appréhender', posVi: 'Động từ', posEn: 'Verb', grammarForm: 'Infinitif', meaningVi: 'lĩnh hội sâu sắc', meaningEn: 'grasp fully', contextVi: 'Ở đây mang nghĩa trí tuệ (lĩnh hội), không phải nghĩa "lo ngại".', contextEn: 'Used in its intellectual sense (grasp), not "dread".', level: 'C1', dictId: 'apprehender' }
    ],
    responses: [
      { register: 'soutenu', fr: 'Vous résumez admirablement la philosophie de l’apprentissage linguistique.', vi: 'Bạn đã tóm lược một cách tuyệt vời triết lý của việc học ngoại ngữ.', en: 'You summarize the philosophy of language learning admirably.' },
      { register: 'courant', fr: 'C’est tellement vrai : il faut oser parler tous les jours !', vi: 'Đúng quá luôn: phải dám mở miệng nói mỗi ngày!', en: 'That is so true: you have to dare to speak every day!' }
    ]
  }
];

// Register & Response Scenarios Guide
const SCENARIOS = [
  {
    id: 'sc-greet',
    title: { vi: 'Chào hỏi & Hỏi thăm sức khỏe', en: 'Greeting & Checking In' },
    situation: {
      vi: 'Gặp lại bạn học, đồng nghiệp hoặc giảng viên người Pháp vào buổi sáng.',
      en: 'Meeting a French classmate, coworker, or professor in the morning.'
    },
    levels: [
      { register: 'familier', cefr: 'A1–A2', fr: 'Salut ! Ça va ? Quoi de neuf ?', vi: 'Chào cậu! Ổn không? Có gì mới không?', en: 'Hey! How’s it going? What’s new?' },
      { register: 'courant', cefr: 'A2–B1', fr: 'Bonjour ! Comment allez-vous aujourd’hui ?', vi: 'Xin chào! Hôm nay bạn thế nào?', en: 'Hello! How are you today?' },
      { register: 'soutenu', cefr: 'C1–C2', fr: 'Bonjour Madame, j’espère que vous vous portez bien.', vi: 'Chào bà, tôi hy vọng bà vẫn mạnh khỏe.', en: 'Good morning Madam, I trust you are keeping well.' }
    ],
    replies: [
      { register: 'familier', fr: 'Ça va super, merci ! Et toi, la forme ?', vi: 'Ổn lắm, cảm ơn nhé! Còn cậu vẫn khỏe chứ?', en: 'Doing great, thanks! And you, keeping well?' },
      { register: 'courant', fr: 'Je vais très bien, merci. Et vous-même ?', vi: 'Tôi rất khỏe, cảm ơn. Còn bạn thì sao?', en: 'I am very well, thank you. And yourself?' },
      { register: 'soutenu', fr: 'Je vous remercie, je me porte à merveille. Et de votre côté ?', vi: 'Xin cảm ơn, tôi rất khỏe. Còn phía ngài/bạn thì sao?', en: 'Thank you, I am doing splendidly. And on your side?' }
    ]
  },
  {
    id: 'sc-clarify',
    title: { vi: 'Khi nghe không rõ hoặc không hiểu', en: 'When You Don’t Understand' },
    situation: {
      vi: 'Người Pháp nói hơi nhanh và bạn cần họ nhắc lại hoặc giải thích thêm.',
      en: 'A French speaker talks fast and you need them to repeat or clarify.'
    },
    levels: [
      { register: 'familier', cefr: 'A1–B1', fr: 'Pardon ? J’ai pas trop pigé, tu peux redire ?', vi: 'Hả? Mình chưa hiểu rõ lắm, cậu nói lại được không?', en: 'Sorry? I didn’t quite get that, can you say it again?' },
      { register: 'courant', cefr: 'A2–B1', fr: 'Excusez-moi, pourriez-vous répéter plus lentement ?', vi: 'Xin lỗi, bạn có thể nhắc lại chậm hơn không?', en: 'Excuse me, could you repeat more slowly?' },
      { register: 'soutenu', cefr: 'C1–C2', fr: 'Je vous prie de m’excuser, pourriez-vous reformuler ce point ?', vi: 'Xin thứ lỗi, bạn có thể diễn đạt lại điểm này giúp tôi không?', en: 'My apologies, could you please rephrase that point?' }
    ],
    replies: [
      { register: 'familier', fr: 'Pas de souci ! En gros, je voulais dire que...', vi: 'Không sao đâu! Đại khái ý mình là...', en: 'No worries! Basically, I meant that...' },
      { register: 'courant', fr: 'Bien sûr, je vais l’expliquer autrement.', vi: 'Chắc chắn rồi, tôi sẽ giải thích theo cách khác.', en: 'Of course, I will explain it another way.' },
      { register: 'soutenu', fr: 'Avec plaisir, permettez-moi d’apporter une précision.', vi: 'Rất sẵn lòng, cho phép tôi làm rõ thêm chi tiết.', en: 'Gladly, allow me to clarify further.' }
    ]
  },
  {
    id: 'sc-request',
    title: { vi: 'Nhờ vả & Xin giúp đỡ lịch sự', en: 'Asking for Help Politely' },
    situation: {
      vi: 'Bạn cần nhờ ai đó kiểm tra giúp một câu tiếng Pháp hoặc chỉ dẫn.',
      en: 'You need someone to check a French sentence or help you with something.'
    },
    levels: [
      { register: 'familier', cefr: 'A2–B1', fr: 'Dis, tu peux me filer un coup de main deux secondes ?', vi: 'Này, cậu giúp mình một tay hai giây được không?', en: 'Hey, can you lend me a hand for two seconds?' },
      { register: 'courant', cefr: 'A2–B2', fr: 'Est-ce que vous pourriez m’aider, s’il vous plaît ?', vi: 'Làm ơn cho hỏi bạn có thể giúp tôi được không?', en: 'Could you please help me?' },
      { register: 'soutenu', cefr: 'C1–C2', fr: 'Auriez-vous l’amabilité de jeter un œil à ce document ?', vi: 'Bạn có thể vui lòng xem qua tài liệu này giúp tôi không?', en: 'Would you be so kind as to take a look at this document?' }
    ],
    replies: [
      { register: 'familier', fr: 'Ouais bien sûr, montre-moi !', vi: 'Ừ tất nhiên rồi, đưa mình xem nào!', en: 'Yeah sure, show me!' },
      { register: 'courant', fr: 'Volontiers, dites-moi ce dont vous avez besoin.', vi: 'Rất sẵn lòng, hãy cho tôi biết bạn cần gì nhé.', en: 'Gladly, tell me what you need.' },
      { register: 'soutenu', fr: 'Ce sera avec le plus grand plaisir, je vous en prie.', vi: 'Đó là niềm hân hạnh lớn của tôi, xin cứ tự nhiên.', en: 'It would be my utmost pleasure, please go ahead.' }
    ]
  },
  {
    id: 'sc-disagree',
    title: { vi: 'Phản đối khéo léo trong thảo luận', en: 'Disagreeing Tactfully' },
    situation: {
      vi: 'Bạn có góc nhìn khác với người đối thoại trong lớp học hoặc cuộc họp.',
      en: 'You hold a different viewpoint in class or a meeting.'
    },
    levels: [
      { register: 'familier', cefr: 'A2–B1', fr: 'Mouais, je ne suis pas trop convaincu(e) perso.', vi: 'Ờ thì, cá nhân mình thấy chưa thuyết phục lắm.', en: 'Hmm, personally I’m not too convinced.' },
      { register: 'courant', cefr: 'B1–B2', fr: 'Je comprends votre point de vue, mais je ne suis pas tout à fait d’accord.', vi: 'Tôi hiểu góc nhìn của bạn, nhưng tôi không hoàn toàn đồng ý.', en: 'I understand your point of view, but I don’t quite agree.' },
      { register: 'soutenu', cefr: 'C1–C2', fr: 'Permettez-moi de nuancer ce propos : un autre facteur mérite attention.', vi: 'Cho phép tôi bổ sung thêm sắc thái cho nhận định này: còn một yếu tố khác đáng lưu tâm.', en: 'Allow me to qualify that point: another factor deserves attention.' }
    ],
    replies: [
      { register: 'familier', fr: 'Ah bon ? Dis-moi comment tu vois ça !', vi: 'Ồ thế à? Kể mình nghe cậu nhìn vấn đề này thế nào!', en: 'Oh really? Tell me how you see it!' },
      { register: 'courant', fr: 'C’est intéressant, quel est votre argument principal ?', vi: 'Thú vị đấy, lập luận chính của bạn là gì?', en: 'That’s interesting, what is your main argument?' },
      { register: 'soutenu', fr: 'Votre réserve est légitime ; débattons-en volontiers.', vi: 'Sự bảo lưu của bạn rất có lý; ta hãy cùng thảo luận sâu hơn.', en: 'Your reservation is well-founded; let us gladly discuss it.' }
    ]
  },
  {
    id: 'sc-decline',
    title: { vi: 'Từ chối lời mời thật khéo léo', en: 'Declining an Invitation Gracefully' },
    situation: {
      vi: 'Ai đó mời bạn đi cà phê hoặc tham dự sự kiện nhưng bạn đã bận.',
      en: 'Someone invites you for coffee or an event, but you are busy.'
    },
    levels: [
      { register: 'familier', cefr: 'A2–B1', fr: 'Dommage, je ne peux pas ce soir, on remet ça très vite !', vi: 'Tiếc quá, tối nay mình không đi được, hẹn dịp khác thật sớm nhé!', en: 'Too bad, I can’t tonight, let’s reschedule soon!' },
      { register: 'courant', cefr: 'B1–B2', fr: 'Merci beaucoup pour votre invitation, mais je suis malheureusement pris(e).', vi: 'Cảm ơn lời mời của bạn rất nhiều, nhưng tiếc là tôi đã có việc bận.', en: 'Thank you very much for your invitation, but unfortunately I’m busy.' },
      { register: 'soutenu', cefr: 'C1–C2', fr: 'Je vous suis très reconnaissant(e) de cette invitation ; à mon grand regret, je dois décliner.', vi: 'Tôi vô cùng cảm kích trước lời mời này; rất lấy làm tiếc tôi đành phải từ chối.', en: 'I am deeply grateful for this invitation; to my great regret, I must decline.' }
    ],
    replies: [
      { register: 'familier', fr: 'T’inquiète, une prochaine fois sans problème !', vi: 'Đừng ngại, để lần tới nha không sao đâu!', en: 'No worries, another time for sure!' },
      { register: 'courant', fr: 'Ce n’est que partie remise ! À très bientôt.', vi: 'Chỉ là dời sang dịp khác thôi! Hẹn sớm gặp lại.', en: 'Rain check then! See you very soon.' },
      { register: 'soutenu', fr: 'Je comprends parfaitement ; nous aurons assurément d’autres occasions.', vi: 'Tôi hoàn toàn thông cảm; chắc chắn chúng ta sẽ còn nhiều dịp khác.', en: 'I completely understand; we will surely have other opportunities.' }
    ]
  },
  {
    id: 'sc-thanks',
    title: { vi: 'Cảm ơn & Đáp lại lời cảm ơn chuẩn Pháp', en: 'Thanking & Responding to Thanks' },
    situation: {
      vi: 'Đáp lại khi người Pháp cảm ơn bạn (đừng bao giờ im lặng hoặc chỉ cười!).',
      en: 'Responding when a French speaker thanks you (always reply verbally!).'
    },
    levels: [
      { register: 'familier', cefr: 'A1–B1', fr: 'Merci trop, t’assures !', vi: 'Cảm ơn nhiều nha, cậu đỉnh thật!', en: 'Thanks a ton, you rock!' },
      { register: 'courant', cefr: 'A1–B2', fr: 'Merci beaucoup pour votre aide !', vi: 'Cảm ơn rất nhiều vì sự giúp đỡ của bạn!', en: 'Thank you very much for your help!' },
      { register: 'soutenu', cefr: 'C1–C2', fr: 'Je vous remercie chaleureusement de votre précieux concours.', vi: 'Xin chân thành cảm ơn sự hỗ trợ quý báu của ngài/bạn.', en: 'I warmly thank you for your invaluable assistance.' }
    ],
    replies: [
      { register: 'familier', fr: 'De rien ! / Y’a pas de quoi !', vi: 'Không có gì đâu!', en: 'No problem! / Don’t mention it!' },
      { register: 'courant', fr: 'Je vous en prie, avec plaisir.', vi: 'Không có chi, rất sẵn lòng ạ.', en: 'You’re welcome, my pleasure.' },
      { register: 'soutenu', fr: 'Tout le plaisir est pour moi, c’était bien naturel.', vi: 'Niềm hân hạnh thuộc về tôi, đó là việc rất tự nhiên.', en: 'The pleasure is entirely mine, it was only natural.' }
    ]
  }
];

// Mini-Game 2: Sentence Builder Challenges (A1 -> C2)
const SENTENCE_BUILDER_DATA = [
  {
    level: 'A1',
    vi: 'Tôi muốn một tách trà, làm ơn.',
    en: 'I would like a cup of tea, please.',
    chunks: ['Je', 'voudrais', 'un thé,', 's’il vous plaît.'],
    hintVi: 'Chủ ngữ + Conditionnel lịch sự (voudrais) + Danh từ + Lịch sự.',
    hintEn: 'Subject + Polite conditional (voudrais) + Noun + Politeness.'
  },
  {
    level: 'A1',
    vi: 'Tôi không hiểu câu tiếng Pháp này.',
    en: 'I do not understand this French sentence.',
    chunks: ['Je', 'ne comprends pas', 'cette phrase', 'française.'],
    hintVi: 'Phủ định "ne ... pas" bao quanh động từ; tính từ quốc tịch đặt SAU danh từ.',
    hintEn: 'Negation wraps the verb; nationality adjectives go AFTER the noun.'
  },
  {
    level: 'A2',
    vi: 'Tối nay, tôi sẽ ôn tập từ vựng của mình.',
    en: 'Tonight, I am going to review my vocabulary.',
    chunks: ['Ce soir,', 'je vais', 'réviser', 'mon vocabulaire.'],
    hintVi: 'Tương lai gần (Futur proche) = aller chia ở hiện tại + động từ nguyên mẫu.',
    hintEn: 'Near future (Futur proche) = present tense "aller" + infinitive.'
  },
  {
    level: 'A2',
    vi: 'Bạn có thể nói chậm hơn một chút không?',
    en: 'Could you speak a little more slowly?',
    chunks: ['Pourriez-vous', 'parler', 'un peu', 'plus lentement ?'],
    hintVi: 'Câu hỏi lịch sự đảo ngữ: Pourriez-vous + nguyên mẫu + trạng từ so sánh.',
    hintEn: 'Polite inverted question: Pourriez-vous + infinitive + comparative adverb.'
  },
  {
    level: 'B1',
    vi: 'Mặc dù trời mưa, chúng tôi vẫn đi dạo.',
    en: 'Although it is raining, we are still going for a walk.',
    chunks: ['Bien qu’il', 'pleuve,', 'nous sortons', 'quand même.'],
    hintVi: '"Bien que" luôn đi với Subjonctif (pleuve); "quand même" chốt nghĩa nhượng bộ.',
    hintEn: '"Bien que" triggers Subjunctive (pleuve); "quand même" reinforces "still/anyway".'
  },
  {
    level: 'B1',
    vi: 'Tôi nhận ra rằng ngữ cảnh rất quan trọng.',
    en: 'I realize that context is very important.',
    chunks: ['Je me rends compte', 'que', 'le contexte', 'est très important.'],
    hintVi: 'Động từ phản thân "se rendre compte" + "que" + mệnh đề Indicatif.',
    hintEn: 'Reflexive phrase "se rendre compte" + "que" + Indicative clause.'
  },
  {
    level: 'B2',
    vi: 'Nếu tôi có nhiều thời gian hơn, tôi sẽ sống ở Lyon.',
    en: 'If I had more time, I would live in Lyon.',
    chunks: ['Si j’avais', 'davantage de temps,', 'j’habiterais', 'à Lyon.'],
    hintVi: 'Câu điều kiện loại 2: Si + Imparfait → Conditionnel présent.',
    hintEn: 'Type 2 conditional: Si + Imparfait → Conditionnel présent.'
  },
  {
    level: 'B2',
    vi: 'Để thành công, cần phải thể hiện sự kiên trì.',
    en: 'In order to succeed, one must show perseverance.',
    chunks: ['Afin de réussir,', 'il faut', 'faire preuve', 'de persévérance.'],
    hintVi: '"Afin de" + nguyên mẫu; "faire preuve de" không dùng mạo từ trước danh từ trừu tượng.',
    hintEn: '"Afin de" + infinitive; "faire preuve de" omits the article before abstract nouns.'
  },
  {
    level: 'C1',
    vi: 'Dù tôi có cố gắng đến mấy, từ này vẫn khó phát âm.',
    en: 'No matter how hard I try, this word remains hard to pronounce.',
    chunks: ['J’ai beau', 'essayer,', 'ce mot demeure', 'difficile à prononcer.'],
    hintVi: 'Cấu trúc "avoir beau + nguyên mẫu" diễn tả nỗ lực không đạt như ý.',
    hintEn: '"avoir beau + infinitive" expresses effort despite a contrasting result.'
  },
  {
    level: 'C2',
    vi: 'Tôi hoàn toàn đồng tình với quan điểm của bạn về vấn đề này.',
    en: 'I fully concur with your view on this matter.',
    chunks: ['J’abonde', 'dans votre sens', 'au sujet', 'de cette question.'],
    hintVi: 'Thành ngữ C2 "abonder dans le sens de quelqu’un" = hoàn toàn tán thành.',
    hintEn: 'C2 idiom "abonder dans le sens de qqn" = fully agree with someone.'
  }
];

// Mini-Game 3: Situational Register & Response Quiz
const RESPONSE_QUIZ_DATA = [
  {
    level: 'A1',
    targetReg: 'courant',
    situationVi: 'Bạn bước vào một tiệm bánh mì ở Paris lần đầu tiên để mua một chiếc bánh sừng bò.',
    situationEn: 'You walk into a Parisian bakery for the first time to buy a croissant.',
    promptFr: 'La boulangère vous sourit : « Bonjour ! »',
    options: [
      { fr: 'Je veux un croissant.', ok: false, noteVi: 'Thiếu lời chào "Bonjour" và dùng "Je veux" nghe hơi cộc lốc ở Pháp.', noteEn: 'Missing "Bonjour" and "Je veux" sounds too blunt in France.' },
      { fr: 'Bonjour Madame, je voudrais un croissant, s’il vous plaît.', ok: true, noteVi: 'Hoàn hảo! Có đủ "Bonjour", "je voudrais" (lịch sự) và "s’il vous plaît".', noteEn: 'Spot on! Includes "Bonjour", polite "je voudrais", and "s’il vous plaît".' },
      { fr: 'Salut ! File-moi un croissant !', ok: false, noteVi: 'Quá suồng sã (familier), chỉ nói đùa với bạn cực thân.', noteEn: 'Way too casual ("familier"), inappropriate with a shopkeeper.' }
    ]
  },
  {
    level: 'A2',
    targetReg: 'familier',
    situationVi: 'Người bạn Pháp cùng lớp nhắn tin rủ bạn đi uống cà phê sau giờ học: « Ça te dit un café après le cours ? »',
    situationEn: 'Your French classmate texts you: « Ça te dit un café après le cours ? »',
    promptFr: '« Ça te dit un café après le cours ? »',
    options: [
      { fr: 'Je vous saurais gré de bien vouloir m’attendre.', ok: false, noteVi: 'Quá trang trọng (soutenu/C2), nói với bạn cùng lớp sẽ nghe rất buồn cười!', noteEn: 'Way too formal (soutenu), would sound hilariously stiff with a classmate!' },
      { fr: 'Ça marche ! On se retrouve devant la fac ?', ok: true, noteVi: 'Chuẩn tự nhiên! "Ça marche" là cách đồng ý thân mật phổ biến nhất của người Pháp.', noteEn: 'Super natural! "Ça marche" is the go-to casual agreement in French.' },
      { fr: 'Nonobstant mon emploi du temps, j’accepte.', ok: false, noteVi: '"Nonobstant" là từ pháp lý/văn chương C2, không dùng khi nhắn tin bạn bè.', noteEn: '"Nonobstant" is legal/literary C2 French, not for casual texting.' }
    ]
  },
  {
    level: 'B1',
    targetReg: 'courant',
    situationVi: 'Bạn vừa giúp một người lớn tuổi xách đồ và họ nói: « Merci infiniment, c’est très gentil ! »',
    situationEn: 'You helped an older person carry bags and they say: « Merci infiniment, c’est très gentil ! »',
    promptFr: '« Merci infiniment, c’est très gentil ! »',
    options: [
      { fr: 'Je vous en prie, c’est avec plaisir !', ok: true, noteVi: 'Rất lịch sự và ấm áp! "Je vous en prie" là chuẩn mực khi dùng ngôi "vous".', noteEn: 'Warm and polite! "Je vous en prie" is the gold standard with "vous".' },
      { fr: 'Pas de souci mec !', ok: false, noteVi: '"mec" (ông bạn/gã kia) quá suồng sã với người lớn tuổi không quen biết.', noteEn: '"mec" (dude) is far too casual for an older stranger.' },
      { fr: 'Oui, merci.', ok: false, noteVi: 'Không đáp "merci" lại lời cảm ơn — dễ gây hiểu nhầm.', noteEn: 'You do not reply "merci" to thanks in French.' }
    ]
  },
  {
    level: 'B2',
    targetReg: 'soutenu',
    situationVi: 'Trong buổi phỏng vấn thực tập tại công ty Pháp, nhà tuyển dụng hỏi bạn có thấy điểm yếu trong kế hoạch không.',
    situationEn: 'During a French internship interview, the recruiter asks if you see a flaw in the plan.',
    promptFr: '« Pensez-vous que cette stratégie soit sans risque ? »',
    options: [
      { fr: 'Franchement c’est nul, ça ne marchera jamais.', ok: false, noteVi: 'Quá thẳng thừng và thiếu chuyên nghiệp.', noteEn: 'Way too blunt and unprofessional.' },
      { fr: 'Je voudrais nuancer : l’idée est solide, néanmoins le délai semble ambitieux.', ok: true, noteVi: 'Xuất sắc chuẩn B2–C1! Biết ghi nhận mặt tốt rồi dùng "nuancer" và "néanmoins".', noteEn: 'Excellent B2–C1 diplomacy! Acknowledges strengths then uses "nuancer" and "néanmoins".' },
      { fr: 'J’ai rien pigé à votre stratégie.', ok: false, noteVi: '"piger" là tiếng lóng thân mật, tuyệt đối tránh khi phỏng vấn.', noteEn: '"piger" is colloquial slang — avoid in interviews.' }
    ]
  },
  {
    level: 'C1',
    targetReg: 'soutenu',
    situationVi: 'Trong hội thảo đại học, một diễn giả vừa nêu luận điểm rất thuyết phục mà bạn hoàn toàn ủng hộ.',
    situationEn: 'At a university seminar, a speaker makes a compelling argument you strongly endorse.',
    promptFr: '« La maîtrise culturelle est indissociable de la langue. »',
    options: [
      { fr: 'J’abonde entièrement dans votre sens ; il va sans dire que le contexte prime.', ok: true, noteVi: 'Đỉnh cao C1–C2! Thành ngữ "abonder dans votre sens" thể hiện trình độ hùng biện xuất sắc.', noteEn: 'C1–C2 mastery! "abonder dans votre sens" shows polished academic eloquence.' },
      { fr: 'Grave, t’as trop raison !', ok: false, noteVi: 'Khẩu ngữ giới trẻ (familier) và dùng "tu" không phù hợp với diễn giả hội thảo.', noteEn: 'Youth slang using "tu" — inappropriate with a seminar speaker.' },
      { fr: 'Moi aussi oui.', ok: false, noteVi: 'Quá sơ sài ở trình độ thảo luận học thuật.', noteEn: 'Far too basic for an academic seminar.' }
    ]
  },
  {
    level: 'B1',
    targetReg: 'courant',
    situationVi: 'Giảng viên giải thích một điểm ngữ pháp khá nhanh và bạn chưa nắm kịp.',
    situationEn: 'Your teacher explains a grammar point quickly and you didn’t catch it.',
    promptFr: '« Est-ce que tout le monde a suivi la règle du subjonctif ? »',
    options: [
      { fr: 'Quoi ? J’ai rien capté.', ok: false, noteVi: '"Quoi ?" và "capté" hơi cộc lốc khi thưa với giảng viên.', noteEn: '"Quoi?" and "capté" sound too abrupt toward a teacher.' },
      { fr: 'Excusez-moi, pourriez-vous réexpliquer cet exemple un peu plus lentement ?', ok: true, noteVi: 'Chuẩn mực lịch sự, rõ ràng và tự tin!', noteEn: 'Polite, clear, and confident!' },
      { fr: 'Répète !', ok: false, noteVi: 'Mệnh lệnh cộc lốc ngôi "tu" — gây phản cảm.', noteEn: 'Blunt imperative with "tu" — sounds rude.' }
    ]
  },
  {
    level: 'B2',
    targetReg: 'courant',
    situationVi: 'Đồng nghiệp mời bạn dự tiệc tối nhưng bạn đã có hẹn gia đình.',
    situationEn: 'A coworker invites you to dinner, but you already have a family commitment.',
    promptFr: '« Vous vous joignez à nous pour le dîner vendredi soir ? »',
    options: [
      { fr: 'Non, je ne veux pas.', ok: false, noteVi: 'Quá lạnh lùng và thiếu khéo léo trong giao tiếp công sở.', noteEn: 'Too cold and blunt for workplace etiquette.' },
      { fr: 'Merci beaucoup pour l’invitation, mais je suis malheureusement déjà pris vendredi. Ce n’est que partie remise !', ok: true, noteVi: 'Rất khéo léo! Cảm ơn trước, nêu lý do ngắn gọn, và mở lời hẹn dịp sau ("partie remise").', noteEn: 'Very graceful! Thanks first, gives a polite reason, and leaves the door open ("partie remise").' },
      { fr: 'Bof, j’ai la flemme.', ok: false, noteVi: '"avoir la flemme" (lười) là tiếng lóng thân mật, không nói với đồng nghiệp dùng "vous".', noteEn: '"avoir la flemme" (can’t be bothered) is casual slang.' }
    ]
  },
  {
    level: 'C2',
    targetReg: 'soutenu',
    situationVi: 'Bạn cần trả lời khách hàng rằng hôm nay bạn chưa thể xác nhận con số cuối cùng.',
    situationEn: 'You need to tell a client you cannot confirm the final figure today.',
    promptFr: '« Pouvez-vous nous confirmer le tarif définitif dès ce matin ? »',
    options: [
      { fr: 'Je ne sais pas encore, attendez.', ok: false, noteVi: 'Thiếu sắc thái ngoại giao chuyên nghiệp.', noteEn: 'Lacks diplomatic professional phrasing.' },
      { fr: 'Je ne suis malheureusement pas encore en mesure de vous le confirmer ; je reviendrai vers vous dès demain.', ok: true, noteVi: 'Tuyệt vời! "être en mesure de" và "revenir vers vous" là chuẩn vàng công sở Pháp.', noteEn: 'Impeccable! "être en mesure de" and "revenir vers vous" are French business gold.' },
      { fr: 'Du coup on verra demain, pas de stress.', ok: false, noteVi: 'Quá suồng sã đối với khách hàng.', noteEn: 'Too casual for a client exchange.' }
    ]
  }
];
