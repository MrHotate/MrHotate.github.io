// ============================================================================
// 全データ(単一HTML版)
// ----------------------------------------------------------------------------
// このファイルは index.html から読み込まれます。
// 予定変更はすべてこのファイルの編集だけで完結します。
//
// 各セクションの見出しコメントを読んでから触ってください。
//
// なお、Vite 版(vite-app/)は同内容を .ts ファイルに分割した形で持っています。
// 内容を変更したら両方を合わせるか、片方の運用に絞ってください。
// ============================================================================

window.APP_DATA = {

  // ==========================================================================
  // アプリ全体の基本設定
  // ==========================================================================
  config: {
    // 'YYYY-MM-DD' を入れると、その日を「今日」とみなす(デバッグ用)。null で実今日。
    overrideToday: null,

    // A週(0週目)の起点となる月曜。ここを含む月曜週が A週。
    weekAAnchorDate: '2026-09-07',

    // フェーズ定義
    phases: [
      { id: 'phase1', label: 'フェーズⅠ 土台再構築', short: 'Ⅰ 土台再構築',
        from: '2026-09-01', to: '2026-10-31', implemented: true,
        tint: '#F5F1E8', tintDark: '#1A1F28' },
      { id: 'phase2', label: 'フェーズⅡ 二次実戦', short: 'Ⅱ 二次実戦',
        from: '2026-11-01', to: '2026-12-06', implemented: false,
        tint: '#EEF1F5', tintDark: '#181D26' },
      { id: 'phase3', label: 'フェーズⅢ 共テ全振り', short: 'Ⅲ 共テ全振り',
        from: '2026-12-07', to: '2027-01-16', implemented: false,
        tint: '#EEF3EE', tintDark: '#171D22' },
      { id: 'phase4', label: 'フェーズⅣ 二次直前', short: 'Ⅳ 二次直前',
        from: '2027-01-18', to: '2027-02-24', implemented: false,
        tint: '#F2EDEE', tintDark: '#1A181D' },
    ],

    // 特別日(模試・本番)。date: null は未確定(UI 非表示)。tentative: true で「(暫定)」表示。
    specialDays: [
      { date: '2026-11-03', kind: 'mock',    label: '一橋大入試オープン',     provider: '河合塾', reviewOnNextSunday: true },
      { date: '2026-11-29', kind: 'mock',    label: '一橋大本番レベル模試',   provider: '東進',   reviewOnNextSunday: true },
      { date: null,         kind: 'mock',    label: '全統プレ共通テスト',     provider: '河合塾', tentative: true, reviewOnNextSunday: true },
      { date: '2027-01-16', kind: 'kyotsu',  label: '共通テスト本番 1日目' },
      { date: '2027-01-17', kind: 'kyotsu',  label: '共通テスト本番 2日目' },
      { date: '2027-02-25', kind: 'nijishi', label: '二次試験 1日目' },
      { date: '2027-02-26', kind: 'nijishi', label: '二次試験 2日目' },
    ],

    kyotsuStart:  '2027-01-16',
    nijishiStart: '2027-02-25',
  },

  // ==========================================================================
  // 科目マスタ(色は低彩度で統一)
  // ==========================================================================
  subjects: {
    worldhistory: { id: 'worldhistory', label: '世界史', color: '#8A6A2E', colorDark: '#C9A76B', dot: '#B18A47', dotDark: '#C9A76B' },
    math:         { id: 'math',         label: '数学',   color: '#3E5C86', colorDark: '#8AA6CC', dot: '#4E77AA', dotDark: '#8AA6CC' },
    english:      { id: 'english',      label: '英語',   color: '#3F6E4E', colorDark: '#8CB39A', dot: '#548767', dotDark: '#8CB39A' },
    japanese:     { id: 'japanese',     label: '国語',   color: '#6A4E7A', colorDark: '#B39CC0', dot: '#856596', dotDark: '#B39CC0' },
    info1:        { id: 'info1',        label: '情報Ⅰ', color: '#2E6E76', colorDark: '#8FB8BD', dot: '#3F8891', dotDark: '#8FB8BD' },
    seikei:       { id: 'seikei',       label: '政経',   color: '#5A6470', colorDark: '#A2ACB8', dot: '#6E7885', dotDark: '#A2ACB8' },
    science:      { id: 'science',      label: '理科基礎', color: '#5A6470', colorDark: '#A2ACB8', dot: '#6E7885', dotDark: '#A2ACB8' },
    life:         { id: 'life',         label: '生活',   color: '#9AA0A6', colorDark: '#6B7280', dot: '#C4C7CC', dotDark: '#3F4550' },
  },

  // ==========================================================================
  // 教材マスタ
  // ==========================================================================
  materials: {
    hit20_english:       { title: '一橋大の英語 20カ年',          note: '大問構成の把握と時間配分の練習' },
    hit20_math:          { title: '一橋大の数学 20カ年',          note: '整数・確率・数列・微積・ベクトルが頻出' },
    hit20_worldhistory:  { title: '一橋大の世界史 20カ年',        note: '第1問(中世〜近世ヨーロッパ)最重要' },
    hit20_japanese:      { title: '一橋大の国語 20カ年',          note: '要約中心。近代文語文含む' },
    hit_aobon:           { title: '一橋大 青本',                  note: '過去問の詳しい解説' },
    chuo_akabon:         { title: '中央大 赤本' },
    waseda_akabon:       { title: '早稲田大 赤本' },
    focus_1a:            { title: 'FocusGold 1A',               note: '整数・確率を中心に。統計的推測は範囲外' },
    focus_2bc:           { title: 'FocusGold 2BC+ベクトル',      note: '数列・ベクトル・微積を中心に。複素数平面は範囲外' },
    teppeki:             { title: '鉄壁',                        note: '寝る前に1章。既習範囲の反復重視' },
    kadowaki_seigo:      { title: '門脇の英語 正誤問題' },
    speedmaster_wh:      { title: 'スピードマスター世界史+歴史総合', note: '全38テーマ。書き込みで空欄を埋める' },
    stepup_kobun:        { title: 'ステップアップノート30 古典文法' },
    tomii_kobun:         { title: '富井の古典文法',              note: '文法単元の解説パート' },
    watanabe_info:       { title: '渡辺の情報Ⅰ' },
    kamata_kagaku:       { title: '鎌田の化学基礎' },
    textbook_wh:         { title: '世界史 教科書',                note: '通史学習の主軸' },
    atlas_wh:            { title: '地図帳・年表' },
    cram_math:           { title: '塾 数学(応用)配布プリント' },
    cram_english:        { title: '塾 英語 過去問演習・宿題' },
    toshin_returned:     { title: '東進 添削返却答案',            note: '返却分析専用' },
    kyotsu_math_1a:      { title: '共通テスト数学 ⅠA(大問別・過去問)' },
    kyotsu_math_2bc:     { title: '共通テスト数学 ⅡBC(大問別・過去問)' },
    kyotsu_wh:           { title: '共通テスト世界史 過去問' },
    kyotsu_kobun_kanbun: { title: '共通テスト 古文・漢文 過去問' },
    gendaibun_pract:     { title: '現代文 演習教材',              note: '塾指定・週1本ペース' },
    anki_deck:           { title: 'Anki(自作デッキ)',           note: '世界史語句 / 英単語 / 誤答カード' },
    wh_ronjutsu_note:    { title: '世界史 論述ノート',            note: '因果関係を3行でまとめる用' },
    math_gotou_note:     { title: '数学 誤答ノート' },
  },

  // ==========================================================================
  // 「やり方」テキスト集
  // --------------------------------------------------------------------------
  // 見本(仕様書§6)3本 + 起草分。未確認ドラフトは差し替え可能。
  // ==========================================================================
  howtos: {

    // ---- 新規:朝Anki(月〜金 7:10-7:40 / 30分) -----------------------------
    morning_anki: {
      title: '朝Anki',
      subjectId: 'seikei',
      materialIds: ['anki_deck'],
      materialRange: '全デッキ・期限カード',
      steps: [
        { minutes: 25, text: '期限が来ているカードを教科を分けずに順に処理する' },
        { minutes: 3,  text: '3回連続で間違えたカードにはタグを付け、その場で覚え直そうとしない' },
        { minutes: 2,  text: '残ったカードの枚数を確認し、昼休みに回す分を把握する' },
      ],
      endCondition: '期限カードを処理し終えるか、30分が経過するかのいずれか早い方',
      avoid: [
        '新規カードの追加(追加は夜の処理枠で行う)',
        'タグを付けたカードをその場で調べ込む(朝の時間を溶かす)',
        '30分を超えて延長する',
      ],
    },

    // ---- 新規:世界史通史 短縮版(金 18:40-19:15 / 35分) --------------------
    wh_tsushi_short: {
      title: '世界史 通史(短縮)',
      subjectId: 'worldhistory',
      materialIds: ['speedmaster_wh', 'textbook_wh'],
      materialRange: 'その週の担当2テーマのうち片方(1テーマ)',
      steps: [
        { minutes: 15, text: 'スピマスを1テーマ、書き込みで埋める' },
        { minutes: 15, text: '教科書の同じ範囲を通読。空欄だった語を本文中で探す' },
        { minutes: 5,  text: '教科書にあってスピマスに無かった因果関係をノートに3行でまとめる' },
      ],
      endCondition: '1テーマ分の白紙再現が、見ずに8割書ける状態',
      avoid: [
        '2テーマに手を広げる(短縮枠。1テーマ厳守)',
        '地図帳・年表まで開く(月木の120分枠で扱う)',
      ],
    },

    // ---- 新規:古文文法セット(火・木 19:45-20:30 / 45分) -------------------
    kobun_set: {
      title: '古文文法(富井→ステップアップノート30)',
      subjectId: 'japanese',
      materialIds: ['tomii_kobun', 'stepup_kobun'],
      materialRange: '富井で該当単元 → ステップアップノート30 の同単元',
      steps: [
        { minutes: 15, text: '富井の該当単元の解説を音読。例文の逐語訳を白紙でやる' },
        { minutes: 25, text: 'ステップアップノート30 の同単元の設問を白紙で解く' },
        { minutes: 5,  text: '間違えた活用・意味識別を Anki に追加' },
      ],
      endCondition: '設問が全問正答し、詰まった活用が Anki に追加されている',
      avoid: [
        '解説を通読するだけで終わる(必ず例文の逐語訳を書く)',
        '解説を先に読んでから設問を解く(まず自力)',
      ],
    },

    // ---- 見本 3本(§6) ------------------------------------------------------
    wh_tsushi: {
      title: '世界史 通史', subjectId: 'worldhistory',
      materialIds: ['speedmaster_wh', 'textbook_wh', 'atlas_wh'],
      materialRange: 'その週に割り当てた2テーマ',
      steps: [
        { minutes: 35, text: 'スピマスを2テーマ、書き込みで埋める' },
        { minutes: 40, text: '教科書の同じ範囲を通読。スピマスで空欄だった語を本文中で探す' },
        { minutes: 20, text: '地図帳と年表で地理的位置と、並行する他地域の動きを確認' },
        { minutes: 25, text: '教科書にあってスピマスに無かった因果関係をノートに3行でまとめる' },
      ],
      endCondition: '2テーマ分の白紙再現が、見ずに8割書ける状態',
      avoid: [
        'スピマスを埋めるだけで終わる(単語暗記に落ちて論述で使えない)',
        '覚えていない箇所を飛ばして先に進む',
        '中世〜近世ヨーロッパを後回しにする(第1問対策で最大の伸びしろ)',
      ],
    },
    focus_tenkei: {
      title: 'FocusGold 典型演習', subjectId: 'math',
      materialIds: ['focus_1a', 'focus_2bc'],
      materialRange: '整数・確率・数列・ベクトルの4分野',
      steps: [
        { minutes: 5,  text: '対象は整数・確率・数列・ベクトルの4分野に限定' },
        { minutes: 20, text: '例題を見て、30秒で方針が立たない問題に付箋を貼る' },
        { minutes: 45, text: '付箋の問題だけを解く。解けたら解答と自分の解法を比較' },
        { minutes: 20, text: '解けなかった問題は解答を読み、翌週の同枠で白紙から再現' },
      ],
      endCondition: '付箋を貼った問題の8割を白紙再現できる',
      avoid: [
        '解ける問題を解いて満足する',
        '統計的推測・複素数平面に時間を使う(一橋の出題範囲外)',
      ],
    },
    henkyaku: {
      title: '返却分析', subjectId: 'seikei',
      materialIds: ['toshin_returned'],
      steps: [
        { minutes: 8,  text: '減点箇所を「知識の欠落 / 論理の飛躍 / 設問の読み違い / 時間不足」に分類' },
        { minutes: 5,  text: '分類ごとに件数を数え、手帳に書く' },
        { minutes: 4,  text: '最多の分類について、次回同じ失敗を防ぐ行動を1つだけ決める' },
        { minutes: 13, text: '減点された大問だけを白紙で再解答する' },
      ],
      endCondition: '減点分類の集計と、行動1つの言語化が済んでいる',
      avoid: [
        '模範解答を読んで納得して終わる',
        '全問を再解答する(時間対効果が低い)',
      ],
    },

    // ---- 起草分(未確認ドラフト・差し替え可) ----
    hit_math_kakomon: {
      title: '一橋数学 過去問', subjectId: 'math',
      materialIds: ['hit20_math', 'hit_aobon'],
      materialRange: '直近10年分から1年ずつ、大問セットで',
      steps: [
        { minutes: 5,  text: '年度を1つ選び、時間を測る準備。目標は120分中100分で通す' },
        { minutes: 95, text: '大問5問を通しで解く。手が止まったら5分だけ考えて次へ、を厳守' },
        { minutes: 15, text: '自己採点。完答/半答/白紙のいずれかに大問単位で分類' },
        { minutes: 5,  text: '半答・白紙の大問を後日の該当枠(火 18:45 / 木 18:45)へ回すことを決めるだけ。ここでは解かない' },
      ],
      endCondition: '通しで解き終え、大問ごとの完答/半答/白紙の分類が手帳に記録されている',
      avoid: [
        '時間内に終わらないからと延長する(時間感覚が壊れる)',
        '解けた問題の別解を追う(この枠は「時間内の判断力」の練習)',
        '過去5年など直近だけを繰り返す(頻出単元の偏りを見誤る)',
      ],
    },
    focus_120: {
      title: 'FocusGold 集中演習', subjectId: 'math',
      materialIds: ['focus_1a', 'focus_2bc'],
      materialRange: '前週の一橋過去問で白紙・半答だった大問と同分野の例題〜Step Up',
      steps: [
        { minutes: 10, text: '前週の一橋過去問の記録を見て、詰まった分野を1つに絞る' },
        { minutes: 70, text: 'その分野の例題を、解けそうなものは方針だけメモ→解けなさそうなものは解答をなぞる' },
        { minutes: 30, text: 'Step Up 問題を白紙で解く。ここが本命。詰まったら5分で解答を見る' },
        { minutes: 10, text: '再現できなかった問題番号を付箋で記録' },
      ],
      endCondition: '前週詰まった分野の Step Up が3問以上、白紙で解けている',
      avoid: [
        '複数分野に手を広げる(1枠1分野)',
        '例題を全問解こうとする(方針理解で通過してよい)',
      ],
    },
    info_intro: {
      title: '情報Ⅰ 基礎確認', subjectId: 'info1',
      materialIds: ['watanabe_info'],
      materialRange: '未習単元から1章ずつ',
      steps: [
        { minutes: 25, text: '1章の解説を通読。用語には下線を引くだけで暗記しようとしない' },
        { minutes: 25, text: '章末問題を白紙で解く。答え合わせと直しまで一気に' },
        { minutes: 20, text: '間違えた設問だけを Anki 化(用語→定義の1枚+誤答の理由1枚)' },
      ],
      endCondition: '章末問題の8割が、翌週見返して即答できる状態',
      avoid: [
        '解説を全部覚えようとする(共テ配点比の割に時間対効果が低い)',
        '情報の学習を土日に持ち越す(平日この枠で完結させる)',
      ],
    },
    kyotsu_math_wed: {
      title: '共テ数学 大問別演習', subjectId: 'math',
      materialIds: ['kyotsu_math_1a', 'kyotsu_math_2bc'],
      materialRange: 'ⅠA・ⅡBC のうち直近で失点の多い大問1つ',
      steps: [
        { minutes: 5,  text: '前回の記録から、失点率の高い大問を1つ選ぶ' },
        { minutes: 30, text: 'その大問だけを3年分、時間を測って通す(1問あたり実試験想定時間)' },
        { minutes: 25, text: '採点し、失点箇所を「計算ミス/設問の読み違い/知識不足」に分類' },
        { minutes: 10, text: '知識不足のものだけ Anki 化' },
      ],
      endCondition: '同じ大問で、3年分中2年分の目標得点(8割)に到達している',
      avoid: [
        '通しセットを解く(この枠は大問特化。通しは土曜9:30枠)',
        '計算ミスを「ケアレス」で片付ける(発生条件を1行書く)',
      ],
    },
    gendaibun: {
      title: '現代文', subjectId: 'japanese',
      materialIds: ['gendaibun_pract'],
      materialRange: '塾指定の1本',
      steps: [
        { minutes: 5,  text: '設問を先に全部読む。何を問われるか意識してから本文に入る' },
        { minutes: 25, text: '本文を通読。段落ごとに1行で要約を余白に書く' },
        { minutes: 25, text: '設問を解く。答案は必ず本文中の語を根拠として引用する' },
        { minutes: 15, text: '模範解答と比較。ずれた箇所を「本文の読み違い/設問の読み違い」で分類' },
      ],
      endCondition: '各設問について、根拠にした本文の1文が特定できている',
      avoid: [
        '設問を読まずに本文だけ読む',
        '「なんとなく」で選択肢を選ぶ(必ず本文根拠)',
      ],
    },
    cram_english_hw: {
      title: '塾英語 宿題', subjectId: 'english',
      materialIds: ['cram_english'],
      steps: [
        { minutes: 5,  text: '宿題範囲を確認し、確実に解ける問題と迷う問題に分類' },
        { minutes: 20, text: '迷う問題を優先して解く。分からない単語は本文中で意味を推定してから辞書' },
        { minutes: 5,  text: '答え合わせ。翌日の授業で聞くことを1つだけメモ' },
      ],
      endCondition: '宿題が全問解答済みで、質問1つが言語化されている',
      avoid: [
        '完璧に仕上げようとして時間超過する(30分厳守)',
        '辞書から先に引く(語彙の推定練習にならない)',
      ],
    },
    cram_math_session: {
      title: '塾 数学(応用)', subjectId: 'math',
      materialIds: ['cram_math'],
      steps: [
        { minutes: 5,   text: '前週の白紙再現(帰宅後の枠でやる)で解けた/解けない問題の分類を確認' },
        { minutes: 140, text: '授業を受ける。板書は最小限にし、解答の「発想の起点」を余白に1行で書く' },
        { minutes: 15,  text: '授業後、明日の白紙再現で確認する問題を2問選び、印を付ける' },
      ],
      endCondition: '再現対象2問の選定が済んでいる',
      avoid: [
        '板書を写すのが目的化する',
        '全問を再現しようとする(2問に絞る)',
      ],
    },
    cram_english_session: {
      title: '塾 英語 過去問演習', subjectId: 'english',
      materialIds: ['cram_english', 'hit20_english'],
      steps: [
        { minutes: 5,   text: '前週の返却があれば、減点分類だけ確認しておく' },
        { minutes: 140, text: '授業を受ける。和訳・要約は「日本語として自然か」を必ず自問' },
        { minutes: 15,  text: '授業後、次回までに再解答する大問を1つ決める' },
      ],
      endCondition: '次回までに白紙再解答する大問1つが決まっている',
      avoid: ['英文の意味理解で満足する(答案の形にできて初めて得点)'],
    },
    focus_seisu_kakuritsu: {
      title: 'FocusGold 整数/確率', subjectId: 'math',
      materialIds: ['focus_1a'],
      materialRange: '整数の性質 / 場合の数と確率',
      steps: [
        { minutes: 5,  text: '前回どこまで進んだかを付箋で確認し、続きの例題2〜3問を選ぶ' },
        { minutes: 40, text: '例題を白紙で解く。5分で方針が立たなければ解答を見る' },
        { minutes: 15, text: '解答を読んでから、同じ例題を白紙で再現' },
      ],
      endCondition: '選んだ例題を、解答を見ずに白紙で再現できる',
      avoid: [
        '整数と確率を同じ日に両方やる(混ざる。1枠1分野)',
        '応用問題に手を出す(この枠は典型手筋の定着)',
      ],
    },
    math_record: {
      title: '数学 記録・提出 / FocusGold 続き', subjectId: 'math',
      materialIds: ['focus_2bc', 'math_gotou_note'],
      steps: [
        { minutes: 10, text: 'A週:一橋過去問の答案を清書・提出。B週:前週の Focus 付箋問題の再現から開始' },
        { minutes: 40, text: 'A週:誤答ノートに「知識/論理/計算」の分類で貼り込み。B週:数列・微積・ベクトルから1分野続き' },
        { minutes: 10, text: '手帳に「今週の数学で伸ばす一点」を1行書く' },
      ],
      endCondition: 'A週=答案が提出可能な状態。B週=Focus 付箋問題2問が白紙再現できる',
      avoid: [
        'A週に Focus を進めようとする(答案清書と分析を優先)',
        '手帳の一行を「頑張る」で終わらせる(具体行動で書く)',
      ],
    },
    kyotsu_math_thu: {
      title: '共テ数学 大問演習+直し', subjectId: 'math',
      materialIds: ['kyotsu_math_1a', 'kyotsu_math_2bc'],
      materialRange: '週替わりで ⅠA / ⅡBC',
      steps: [
        { minutes: 5,  text: 'ⅠA / ⅡBC のうち今週の対象を確認(A週=ⅠA、B週=ⅡBC など運用ルール)' },
        { minutes: 35, text: '大問2つを時間を測って解く。実試験想定時間を厳守' },
        { minutes: 15, text: '採点。失点箇所を計算/読解/知識に分類' },
        { minutes: 5,  text: '知識不足のものだけ Anki 化予約(実際の Anki 化は 22:40 の夜処理枠または土曜 15:00 の集約枠)' },
      ],
      endCondition: '大問2つの採点と失点分類が終わっている',
      avoid: ['通しで解こうとする', '計算ミスの発生条件を書かない'],
    },
    wh_anki: {
      title: '世界史 Anki化', subjectId: 'worldhistory',
      materialIds: ['anki_deck', 'wh_ronjutsu_note'],
      steps: [
        { minutes: 20, text: '今日の通史で「教科書にあってスピマスになかった語」を Anki カード化' },
        { minutes: 12, text: '因果関係3行メモから、Cloze カード(空欄補充型)を1〜2枚追加' },
        { minutes: 8,  text: '今日追加分だけ即座に1周' },
      ],
      endCondition: '追加カードを1周し、8割が即答できる',
      avoid: ['1回で大量に作る(1枠20枚以内を目安)', '過去の未学習カードまで手を広げる'],
    },
    math_gotou: {
      title: '数学 誤答ノート整理', subjectId: 'math',
      materialIds: ['math_gotou_note'],
      steps: [
        { minutes: 5,  text: '今日の一橋過去問 or FocusGold から、失点した問題を1〜2問選ぶ' },
        { minutes: 25, text: '「何をどう間違えたか」「正しい発想の起点は何だったか」を各3行で書く' },
        { minutes: 10, text: '同じ発想で解ける類題を Focus からピックアップし、翌週の該当枠で解くことを決める' },
      ],
      endCondition: '1〜2問について、間違いと正しい起点、類題の予約が済んでいる',
      avoid: ['すべての失点を貼り込もうとする(1〜2問に絞る)', '解答を写すだけ(自分の言葉で言い換える)'],
    },
    cram_memo: {
      title: '塾メモ3行+Anki', subjectId: 'seikei',
      materialIds: ['anki_deck'],
      steps: [
        { minutes: 5,  text: '今日の塾数学で「発想の起点」を3行だけ書く' },
        { minutes: 15, text: 'その3行から、Cloze カードを1〜2枚作る' },
        { minutes: 10, text: '既存 Anki の当日分をこなす(復習)' },
      ],
      endCondition: '3行メモと復習が完了',
      avoid: ['塾ノート全体を清書する(3行に絞る)'],
    },
    teppeki_review: {
      title: '鉄壁', subjectId: 'english',
      materialIds: ['teppeki'],
      steps: [
        { minutes: 5,  text: '前日までの範囲から、覚束ない章を1つ選ぶ' },
        { minutes: 20, text: '見出し語を隠して意味が言えるか確認。詰まった語だけ赤ペン' },
        { minutes: 5,  text: '赤ペンの語だけ Anki の英単語デッキに追加' },
      ],
      endCondition: '選んだ章の見出し語8割が即答できる',
      avoid: ['新しい章に手を出す(既習の反復優先)', '例文まで読む(語義の想起優先)'],
    },
    stepup: {
      title: 'ステップアップノート30 古典文法', subjectId: 'japanese',
      materialIds: ['stepup_kobun'],
      steps: [
        { minutes: 5,  text: '前回続きから1〜2章を確認' },
        { minutes: 20, text: '設問を白紙で解く。詰まった項目は該当ページに戻って音読' },
        { minutes: 5,  text: '間違えた活用・意味識別を Anki に追加' },
      ],
      endCondition: '1〜2章分の設問が全問正答',
      avoid: ['解説を先に読む(まず自力)'],
    },
    tomii: {
      title: '富井の古典文法', subjectId: 'japanese',
      materialIds: ['tomii_kobun'],
      steps: [
        { minutes: 5,  text: 'ステップアップで詰まった単元に対応する解説パートを開く' },
        { minutes: 20, text: '解説を音読。例文の逐語訳を白紙でやってみる' },
        { minutes: 5,  text: '翌日のステップアップの対象単元を決める' },
      ],
      endCondition: '該当単元の例文が、逐語で訳せる',
      avoid: ['解説を通読するだけ(必ず例文の逐語訳を書く)'],
    },
    kadowaki: {
      title: '門脇の英語 正誤問題', subjectId: 'english',
      materialIds: ['kadowaki_seigo'],
      steps: [
        { minutes: 5,  text: '前回続きから10問' },
        { minutes: 20, text: '10問を解き、誤りの型(語法/時制/主述/態など)を余白に一言で記す' },
        { minutes: 5,  text: '同じ型で3回以上詰まっている類型を Anki に追加' },
      ],
      endCondition: '10問中、誤り箇所の指摘が8問以上正しい',
      avoid: ['「なんとなく違和感」で選ぶ(必ず型を言語化)'],
    },

    // ---- 土曜 -----------------------------------------------------------
    sat_speedmaster_recall: {
      title: 'スピマス 当週4テーマの白紙再現', subjectId: 'worldhistory',
      materialIds: ['speedmaster_wh'],
      materialRange: '月・木で扱った計4テーマ',
      steps: [
        { minutes: 40, text: '4テーマ分の空欄を、教材を見ずに白紙に書き出す' },
        { minutes: 15, text: '教材と照合。書けなかった語だけ抜き出し、色を変えて書き足す' },
        { minutes: 5,  text: '2週連続で書けなかった語を Anki に追加' },
      ],
      endCondition: '4テーマ分の白紙再現率が8割を超えている',
      avoid: ['教材を見ながら書く(意味がなくなる)', '書けなかった語をその場で暗記しようとする'],
    },
    sat_kyotsu_math_full: {
      title: '共テ数学 通し+採点', subjectId: 'math',
      materialIds: ['kyotsu_math_1a', 'kyotsu_math_2bc'],
      materialRange: 'ⅠA・ⅡBC を隔週交互',
      steps: [
        { minutes: 5,  text: 'A週=ⅠA、B週=ⅡBC(または前週失点の多い方)を選ぶ' },
        { minutes: 70, text: '試験時間で通しで解く。マークミスがないか最後の3分で確認' },
        { minutes: 15, text: '自己採点。大問ごとの得点と時間配分を手帳に記録' },
      ],
      endCondition: '通しの得点と、大問別時間配分の記録が済んでいる',
      avoid: ['通しの途中で解答を見る(次の直し枠で見る)'],
    },
    sat_kyotsu_math_fix: {
      title: '共テ数学 直し', subjectId: 'math',
      materialIds: ['kyotsu_math_1a', 'kyotsu_math_2bc'],
      steps: [
        { minutes: 30, text: '失点した大問だけを白紙で再解答' },
        { minutes: 20, text: '解答と比較し、失点分類(計算/読解/知識)を確定' },
        { minutes: 10, text: '同じ失点分類の頻度を今月分で集計し、来週の水曜18:00枠の対象大問を決める' },
      ],
      endCondition: '来週の水曜対象大問1つが決まっている',
      avoid: ['解けた大問の別解を追う(この枠は失点回収)'],
    },
    sat_kyotsu_wh_full: {
      title: '共テ世界史 通し+採点', subjectId: 'worldhistory',
      materialIds: ['kyotsu_wh'],
      steps: [
        { minutes: 60, text: '試験時間で通しで解く。設問ごとに「教科書のどの章か」を余白に書く' },
      ],
      endCondition: '通しが終わり、章メモが余白に書かれている',
      avoid: ['難問に時間を使いすぎる(実試験想定の時間配分を守る)'],
    },
    sat_wh_fix: {
      title: '世界史 直し・教科書照合', subjectId: 'worldhistory',
      materialIds: ['textbook_wh', 'kyotsu_wh'],
      steps: [
        { minutes: 30, text: '失点した設問について、余白に書いた「章」を教科書で開き、該当ページを通読' },
        { minutes: 20, text: '教科書の当該記述と、設問の選択肢のズレを言語化(1行)' },
        { minutes: 10, text: 'ズレが3件以上あった章を、翌週の通史対象候補としてメモ' },
      ],
      endCondition: 'ズレの言語化と、翌週対象候補のメモが済んでいる',
      avoid: ['模範解答の解説だけで満足する(教科書に必ず戻る)'],
    },
    sat_anki: {
      title: 'Anki化(今週分の集約)', subjectId: 'worldhistory',
      materialIds: ['anki_deck'],
      steps: [
        { minutes: 20, text: '今週追加予約したカードをまとめて作成(世界史/数学/英語 横断)' },
        { minutes: 10, text: '今日追加分だけ1周' },
      ],
      endCondition: '今週分の追加カードが全て作成され、1周終わっている',
      avoid: ['今週の過去問すべてから作ろうとする(予約分に限定)'],
    },
    sat_maintenance_a_seikei: {
      title: '維持枠:政経(A週)', subjectId: 'seikei',
      materialIds: [],
      steps: [
        { minutes: 20, text: '共テ政経の問題集から1テーマ(時事系優先)。用語の意味と背景を確認' },
        { minutes: 10, text: '出題頻度が高い制度・条約を Anki に3枚まで追加' },
      ],
      endCondition: '1テーマ分の用語が説明できる',
      avoid: ['政経に深入りしすぎる(維持枠の30分厳守)'],
    },
    sat_maintenance_b_science: {
      title: '維持枠:鎌田の化学基礎(B週)', subjectId: 'science',
      materialIds: ['kamata_kagaku'],
      steps: [
        { minutes: 20, text: '1講進める。例題は必ず自分で計算まで書く' },
        { minutes: 10, text: '公式と単位換算のパターンだけ Anki に追加' },
      ],
      endCondition: '1講分の例題が独力で解ける',
      avoid: ['暗記に走る(必ず単位を追う)'],
    },
    sat_hit_english: {
      title: '一橋英語 過去問(A週)', subjectId: 'english',
      materialIds: ['hit20_english', 'hit_aobon'],
      steps: [
        { minutes: 5,   text: '年度を1つ選び、全大問通しの準備' },
        { minutes: 100, text: '時間を測って通しで解く。自由英作文は必ず書き切る' },
        { minutes: 15,  text: '自己採点。長文は「訳のズレ」「設問の読み違い」「語彙不足」で失点分類' },
      ],
      endCondition: '通しの得点と、失点分類が記録されている',
      avoid: ['自由英作文を「後回し」にする(必ず書き切る)'],
    },
    sat_wh_recovery: {
      title: '世界史通史の回収(B週)', subjectId: 'worldhistory',
      materialIds: ['speedmaster_wh', 'textbook_wh'],
      materialRange: '今週スピマスで書けなかったテーマ',
      steps: [
        { minutes: 60, text: '今週の白紙再現(8:30枠)で書けなかった箇所を、教科書に戻って音読' },
        { minutes: 40, text: '該当範囲を白紙で書き直す。前回書けなかった語が今回書けるかを確認' },
        { minutes: 20, text: '2週連続で書けない語をリスト化(次週の通史で優先扱い)' },
      ],
      endCondition: '前週書けなかった語のうち、8割が今回書けている',
      avoid: ['新しい範囲に進もうとする(この枠は回収専用)'],
    },
    sat_evening: {
      title: '記録・提出+情報Ⅰ', subjectId: 'info1',
      materialIds: ['watanabe_info'],
      steps: [
        { minutes: 20, text: '今週の答案類を清書・提出できる状態にまとめる' },
        { minutes: 40, text: '情報Ⅰの残り章を1章進める(9月中)/ 10月以降は過去問の写経1本' },
      ],
      endCondition: '答案提出準備が済み、情報Ⅰの1章が終わっている',
      avoid: ['答案清書に1時間かける(20分厳守)'],
    },
    sat_night_anki: {
      title: 'Anki・記録', subjectId: 'seikei',
      materialIds: ['anki_deck'],
      steps: [
        { minutes: 20, text: '今日の追加カード全体を1周' },
        { minutes: 10, text: '手帳に「今週の伸びしろ1つ」「詰まりポイント1つ」を書く' },
      ],
      endCondition: '週の振り返り2行と Anki 1周が終わっている',
      avoid: ['手帳に3項目以上書く(1つずつに絞る)'],
    },

    // ---- 日曜 -----------------------------------------------------------
    sun_wh_morning: {
      title: '世界史(通史回収 or 一橋過去問)', subjectId: 'worldhistory',
      materialIds: ['textbook_wh', 'speedmaster_wh', 'hit20_worldhistory'],
      steps: [
        { minutes: 5,  text: '9月中=通史回収 / 10月の一橋過去問該当週=過去問 / 10月の非該当週=通史回収' },
        { minutes: 75, text: '過去問の週:第1問(論述)を時間を測って解き、教科書照合。通史の週:今週書けなかった語の教科書再読' },
        { minutes: 10, text: '過去問の週:論述の構成を3行に圧縮できるか確認。通史の週:来週の対象語をメモ' },
      ],
      endCondition: '過去問の週=論述の構成が3行で言える。通史の週=対象語のメモが済んでいる',
      avoid: ['過去問の週に第2問・第3問まで手を広げる(第1問優先)'],
    },
    sun_submit: {
      title: '提出・記録', subjectId: 'seikei',
      materialIds: [],
      steps: [
        { minutes: 15, text: '土曜に清書した答案を最終確認して封入・投函(または送信)' },
        { minutes: 15, text: '手帳に、答案の自己評価(手応え/不安)を大問別に1行ずつ' },
      ],
      endCondition: '提出物が投函され、自己評価の記録が済んでいる',
      avoid: ['再度直そうとする(この時間は事務作業に限定)'],
    },
    sun_cram_math_recall: {
      title: '塾数学の白紙再現', subjectId: 'math',
      materialIds: ['cram_math'],
      materialRange: '水曜の授業で印を付けた2問',
      steps: [
        { minutes: 20, text: '印を付けた2問を白紙で解く。詰まったら発想の起点(1行メモ)だけ思い出す' },
        { minutes: 10, text: '解答と比較し、再現できなかった箇所を「発想」「計算」で分類' },
      ],
      endCondition: '2問とも、発想の起点が言語化できている',
      avoid: ['解答を先に見る', '3問以上やろうとする'],
    },
    sun_kyotsu_kobun_kanbun: {
      title: '共テ古文・漢文', subjectId: 'japanese',
      materialIds: ['kyotsu_kobun_kanbun'],
      steps: [
        { minutes: 5,  text: '古文/漢文を隔週交互に選ぶ' },
        { minutes: 45, text: '大問1本を試験時間で通し。逐語で意味が取れなかった箇所に○を付ける' },
        { minutes: 30, text: '直し。○の語について、活用と意味を確認' },
        { minutes: 10, text: '同じ型で複数回詰まっている語を Anki に追加' },
      ],
      endCondition: '大問1本の得点と、詰まった語の記録が済んでいる',
      avoid: ['和訳を読んでから解く'],
    },
    sun_gotou: {
      title: '誤答Anki化・誤答ノート', subjectId: 'seikei',
      materialIds: ['anki_deck', 'math_gotou_note'],
      steps: [
        { minutes: 30, text: '今週の全科目から、失点した問題を科目1〜2問ずつ選び、誤答ノートに貼る' },
        { minutes: 30, text: '貼った問題から Anki カードを作成(発想の起点/知識の欠落を Cloze で)' },
      ],
      endCondition: '科目ごとに1〜2問の誤答が整理され、Anki 化が済んでいる',
      avoid: ['全失点を貼ろうとする(科目1〜2問に絞る)'],
    },
    sun_buffer: {
      title: 'バッファ', subjectId: 'life',
      materialIds: [],
      steps: [
        { minutes: 60, text: 'この枠は「空いたら休む枠」。埋める前提で計画しない。前枠が延びた場合の吸収帯として存在する' },
      ],
      endCondition: '休むか、前の延長を吸収するかのどちらか。「何かをやる」で埋めない',
      avoid: [
        '「時間があるから何かやる」で新規タスクを始める',
        '休みを罪悪感で消す',
      ],
    },
    sun_evening_study: {
      title: '情報Ⅰ / 世界史論述または数学', subjectId: 'info1',
      materialIds: ['watanabe_info', 'wh_ronjutsu_note'],
      steps: [
        { minutes: 5,  text: '9月中=情報Ⅰ / 10月=世界史論述 or 数学を週ごとに選ぶ' },
        { minutes: 70, text: '選んだ対象を進める。情報Ⅰ=1章、論述=1題の起草、数学=Focus 応用2問' },
        { minutes: 15, text: '振り返り。今日のうちに追加すべき Anki を予約' },
      ],
      endCondition: '選んだ対象が完結している',
      avoid: ['複数対象を並行する'],
    },
    sun_language: {
      title: '現代文または古文文法', subjectId: 'japanese',
      materialIds: ['gendaibun_pract', 'stepup_kobun'],
      steps: [
        { minutes: 5,  text: '週替わりで現代文 or 古文文法を選ぶ' },
        { minutes: 45, text: '対象1本(現代文=1題 / 古文文法=1〜2章)' },
        { minutes: 10, text: '答え合わせと、詰まった単元の翌週予約' },
      ],
      endCondition: '対象が完結している',
      avoid: ['両方やろうとする'],
    },
    sun_wh_review: {
      title: '世界史 週間総復習', subjectId: 'worldhistory',
      materialIds: ['speedmaster_wh', 'anki_deck'],
      steps: [
        { minutes: 30, text: '今週扱った4テーマの白紙再現(2回目。土曜の8:30とは別)' },
        { minutes: 20, text: '書けなかった箇所を Anki の当日追加分に加える' },
        { minutes: 10, text: '来週の対象テーマ4つを決定(第1問対策で中世〜近世ヨーロッパを優先)' },
      ],
      endCondition: '来週の対象4テーマが決まっている',
      avoid: ['来週分を「気分」で決める(第1問頻出範囲を優先)'],
    },
    sun_week_close: {
      title: '週の記録・翌週決定', subjectId: 'seikei',
      materialIds: [],
      steps: [
        { minutes: 15, text: '手帳に週の総括(伸びしろ/詰まり/次週の重心)を書く' },
        { minutes: 15, text: '翌週の月〜日の重心を1つずつ決める(基本は本テンプレのまま。ズレ調整だけ)' },
      ],
      endCondition: '翌週の各曜日の重心が決まっている',
      avoid: ['テンプレを大きく作り直す(調整は最小限)'],
    },
  },

  // ==========================================================================
  // フェーズⅠ:平日テンプレート(月〜金 = 1〜5)
  // --------------------------------------------------------------------------
  // 就寝24:00 / 起床7:00 / 朝Anki30分 新設(2026-08 差替え)
  // ==========================================================================
  weekdaySlots: {
    // ===== 月 =====
    1: [
      { start:'07:00', end:'07:10', kind:'life',  title:'起床・洗面' },
      { start:'07:10', end:'07:40', kind:'study', title:'朝Anki', subjectId:'seikei', howtoId:'morning_anki', note:'当日の期限カードのレビュー' },
      { start:'07:40', end:'08:00', kind:'life',  title:'朝食・準備' },
      { start:'08:00', end:'08:25', kind:'life',  title:'通学(25分)' },
      { start:'08:30', end:'16:30', kind:'life',  title:'学校', note:'昼Ankiは朝の繰り越し分のみ・最大15分' },
      { start:'16:30', end:'16:45', kind:'life',  title:'軽食' },
      { start:'16:45', end:'18:45', kind:'study', title:'世界史 通史', subjectId:'worldhistory', howtoId:'wh_tsushi', note:'120分。スピマス2テーマ+教科書照合', focus:true },
      { start:'18:45', end:'19:45', kind:'study', title:'FocusGold(整数/確率)', subjectId:'math', howtoId:'focus_seisu_kakuritsu', note:'60分' },
      { start:'19:45', end:'20:30', kind:'study', title:'鉄壁', subjectId:'english', howtoId:'teppeki_review', note:'45分' },
      { start:'20:30', end:'20:55', kind:'life',  title:'帰宅(25分)' },
      { start:'20:55', end:'21:40', kind:'life',  title:'夕食' },
      { start:'21:40', end:'22:10', kind:'life',  title:'筋トレ' },
      { start:'22:10', end:'22:40', kind:'life',  title:'風呂' },
      { start:'22:40', end:'23:20', kind:'study', title:'世界史 Anki化', subjectId:'worldhistory', howtoId:'wh_anki', note:'40分' },
      { start:'23:20', end:'24:00', kind:'life',  title:'予備・就寝準備' },
    ],
    // ===== 火 =====
    2: [
      { start:'07:00', end:'07:10', kind:'life',  title:'起床・洗面' },
      { start:'07:10', end:'07:40', kind:'study', title:'朝Anki', subjectId:'seikei', howtoId:'morning_anki', note:'当日の期限カードのレビュー' },
      { start:'07:40', end:'08:00', kind:'life',  title:'朝食・準備' },
      { start:'08:00', end:'08:25', kind:'life',  title:'通学(25分)' },
      { start:'08:30', end:'16:30', kind:'life',  title:'学校', note:'昼Ankiは朝の繰り越し分のみ・最大15分' },
      { start:'16:30', end:'16:45', kind:'life',  title:'軽食' },
      { start:'16:45', end:'18:45', kind:'study', title:'一橋数学 過去問', subjectId:'math', howtoId:'hit_math_kakomon', note:'A週:120分通し', weekAB:'A', focus:true, focusWeekAB:'A' },
      { start:'16:45', end:'18:45', kind:'study', title:'FocusGold 集中演習', subjectId:'math', howtoId:'focus_120', note:'B週:前週の詰まり分野', weekAB:'B', focus:true, focusWeekAB:'B' },
      { start:'18:45', end:'19:45', kind:'study', title:'数学 記録・提出', subjectId:'math', howtoId:'math_record', note:'A週・60分', weekAB:'A' },
      { start:'18:45', end:'19:45', kind:'study', title:'FocusGold 続き', subjectId:'math', howtoId:'math_record', note:'B週・60分', weekAB:'B' },
      { start:'19:45', end:'20:30', kind:'study', title:'古文文法(富井→ステップアップノート30)', subjectId:'japanese', howtoId:'kobun_set', note:'45分' },
      { start:'20:30', end:'20:55', kind:'life',  title:'帰宅(25分)' },
      { start:'20:55', end:'21:40', kind:'life',  title:'夕食' },
      { start:'21:40', end:'22:10', kind:'life',  title:'筋トレ' },
      { start:'22:10', end:'22:40', kind:'life',  title:'風呂' },
      { start:'22:40', end:'23:20', kind:'study', title:'数学 誤答ノート', subjectId:'math', howtoId:'math_gotou', note:'40分' },
      { start:'23:20', end:'24:00', kind:'life',  title:'予備・就寝準備' },
    ],
    // ===== 水(塾あり)=====
    3: [
      { start:'07:00', end:'07:10', kind:'life',  title:'起床・洗面' },
      { start:'07:10', end:'07:40', kind:'study', title:'朝Anki', subjectId:'seikei', howtoId:'morning_anki', note:'当日の期限カードのレビュー' },
      { start:'07:40', end:'08:00', kind:'life',  title:'朝食・準備' },
      { start:'08:00', end:'08:25', kind:'life',  title:'通学(25分)' },
      { start:'08:30', end:'16:30', kind:'life',  title:'学校', note:'昼Ankiは朝の繰り越し分のみ・最大15分' },
      { start:'16:30', end:'16:50', kind:'life',  title:'移動 学校→塾(20分)' },
      { start:'16:50', end:'17:10', kind:'life',  title:'軽食' },
      { start:'17:10', end:'17:40', kind:'study', title:'返却分析', subjectId:'seikei', howtoId:'henkyaku', note:'30分' },
      { start:'17:40', end:'19:15', kind:'study', title:'情報Ⅰ',       subjectId:'info1', howtoId:'info_intro',       note:'95分', validUntil:'2026-09-30' },
      { start:'17:40', end:'19:15', kind:'study', title:'共テ数学 大問別演習', subjectId:'math',  howtoId:'kyotsu_math_wed', note:'95分', validFrom:'2026-10-01' },
      { start:'19:20', end:'22:00', kind:'study', title:'塾:数学応用', subjectId:'math', howtoId:'cram_math_session', note:'160分の授業', focus:true },
      { start:'22:00', end:'22:05', kind:'life',  title:'帰宅(5分)' },
      { start:'22:05', end:'22:45', kind:'life',  title:'夕食' },
      { start:'22:45', end:'23:10', kind:'life',  title:'風呂' },
      { start:'23:10', end:'23:40', kind:'study', title:'塾メモ3行+Anki', subjectId:'seikei', howtoId:'cram_memo', note:'30分' },
      { start:'23:40', end:'24:00', kind:'life',  title:'予備・就寝準備' },
    ],
    // ===== 木 =====
    4: [
      { start:'07:00', end:'07:10', kind:'life',  title:'起床・洗面' },
      { start:'07:10', end:'07:40', kind:'study', title:'朝Anki', subjectId:'seikei', howtoId:'morning_anki', note:'当日の期限カードのレビュー' },
      { start:'07:40', end:'08:00', kind:'life',  title:'朝食・準備' },
      { start:'08:00', end:'08:25', kind:'life',  title:'通学(25分)' },
      { start:'08:30', end:'16:30', kind:'life',  title:'学校', note:'昼Ankiは朝の繰り越し分のみ・最大15分' },
      { start:'16:30', end:'16:45', kind:'life',  title:'軽食' },
      { start:'16:45', end:'18:45', kind:'study', title:'世界史 通史', subjectId:'worldhistory', howtoId:'wh_tsushi', note:'120分。スピマス2テーマ+教科書照合', focus:true },
      { start:'18:45', end:'19:45', kind:'study', title:'共テ数学 大問演習+直し', subjectId:'math', howtoId:'kyotsu_math_thu', note:'60分' },
      { start:'19:45', end:'20:30', kind:'study', title:'古文文法(富井→ステップアップノート30)', subjectId:'japanese', howtoId:'kobun_set', note:'45分' },
      { start:'20:30', end:'20:55', kind:'life',  title:'帰宅(25分)' },
      { start:'20:55', end:'21:40', kind:'life',  title:'夕食' },
      { start:'21:40', end:'22:10', kind:'life',  title:'筋トレ' },
      { start:'22:10', end:'22:40', kind:'life',  title:'風呂' },
      { start:'22:40', end:'23:20', kind:'study', title:'世界史 Anki化', subjectId:'worldhistory', howtoId:'wh_anki', note:'40分' },
      { start:'23:20', end:'24:00', kind:'life',  title:'予備・就寝準備' },
    ],
    // ===== 金(塾あり)=====
    5: [
      { start:'07:00', end:'07:10', kind:'life',  title:'起床・洗面' },
      { start:'07:10', end:'07:40', kind:'study', title:'朝Anki', subjectId:'seikei', howtoId:'morning_anki', note:'当日の期限カードのレビュー' },
      { start:'07:40', end:'08:00', kind:'life',  title:'朝食・準備' },
      { start:'08:00', end:'08:25', kind:'life',  title:'通学(25分)' },
      { start:'08:30', end:'16:30', kind:'life',  title:'学校', note:'昼Ankiは朝の繰り越し分のみ・最大15分' },
      { start:'16:30', end:'16:50', kind:'life',  title:'移動 学校→塾(20分)' },
      { start:'16:50', end:'17:10', kind:'life',  title:'軽食' },
      { start:'17:10', end:'17:40', kind:'study', title:'塾英語 宿題', subjectId:'english', howtoId:'cram_english_hw', note:'30分' },
      { start:'17:40', end:'18:40', kind:'study', title:'現代文', subjectId:'japanese', howtoId:'gendaibun', note:'60分' },
      { start:'18:40', end:'19:15', kind:'study', title:'世界史 通史', subjectId:'worldhistory', howtoId:'wh_tsushi_short', note:'35分・スピマス1テーマ集中' },
      { start:'19:20', end:'22:00', kind:'study', title:'塾:英語過去問', subjectId:'english', howtoId:'cram_english_session', note:'160分の授業', focus:true },
      { start:'22:00', end:'22:05', kind:'life',  title:'帰宅(5分)' },
      { start:'22:05', end:'22:45', kind:'life',  title:'夕食' },
      { start:'22:45', end:'23:10', kind:'life',  title:'風呂' },
      { start:'23:10', end:'23:40', kind:'study', title:'門脇 正誤', subjectId:'english', howtoId:'kadowaki', note:'30分' },
      { start:'23:40', end:'24:00', kind:'life',  title:'予備・就寝準備' },
    ],
  },

  // ==========================================================================
  // フェーズⅠ:土曜テンプレート
  // ==========================================================================
  saturdaySlots: [
    { start:'07:30', end:'08:30', kind:'life',  title:'起床・朝食・Anki' },
    { start:'08:30', end:'09:30', kind:'study', title:'スピマス 当週4テーマ 白紙再現', subjectId:'worldhistory', howtoId:'sat_speedmaster_recall' },
    { start:'09:30', end:'11:00', kind:'study', title:'共テ数学 通し+採点', subjectId:'math', howtoId:'sat_kyotsu_math_full', note:'ⅠA・ⅡBC 隔週交互' },
    { start:'11:00', end:'12:00', kind:'study', title:'共テ数学 直し', subjectId:'math', howtoId:'sat_kyotsu_math_fix' },
    { start:'12:00', end:'13:00', kind:'life',  title:'昼食' },
    { start:'13:00', end:'14:00', kind:'study', title:'共テ世界史 通し+採点', subjectId:'worldhistory', howtoId:'sat_kyotsu_wh_full', focus:true },
    { start:'14:00', end:'15:00', kind:'study', title:'世界史 直し・教科書照合', subjectId:'worldhistory', howtoId:'sat_wh_fix' },
    { start:'15:00', end:'15:30', kind:'study', title:'Anki化', subjectId:'worldhistory', howtoId:'sat_anki' },
    { start:'15:30', end:'16:00', kind:'study', title:'維持枠:政経', subjectId:'seikei', howtoId:'sat_maintenance_a_seikei', weekAB:'A' },
    { start:'15:30', end:'16:00', kind:'study', title:'維持枠:鎌田の化学基礎', subjectId:'science', howtoId:'sat_maintenance_b_science', weekAB:'B' },
    { start:'16:00', end:'16:30', kind:'life',  title:'休憩' },
    { start:'16:30', end:'17:30', kind:'study', title:'返却分析(部分再答案)', subjectId:'seikei', howtoId:'henkyaku' },
    { start:'17:30', end:'19:30', kind:'study', title:'一橋英語 過去問', subjectId:'english', howtoId:'sat_hit_english', weekAB:'A' },
    { start:'17:30', end:'19:30', kind:'study', title:'世界史通史の回収', subjectId:'worldhistory', howtoId:'sat_wh_recovery', weekAB:'B' },
    { start:'19:30', end:'20:30', kind:'life',  title:'夕食' },
    { start:'20:30', end:'21:30', kind:'study', title:'記録・提出+情報Ⅰ', subjectId:'info1', howtoId:'sat_evening', note:'9月中は情報Ⅰ。10月以降は過去問回収' },
    { start:'21:30', end:'22:00', kind:'study', title:'Anki・記録', subjectId:'seikei', howtoId:'sat_night_anki' },
    { start:'22:00', end:'22:30', kind:'life',  title:'筋トレ軽め' },
    { start:'22:30', end:'23:10', kind:'life',  title:'風呂' },
    { start:'23:10', end:'24:00', kind:'life',  title:'予備・就寝準備' },
  ],

  // ==========================================================================
  // フェーズⅠ:日曜テンプレート
  // ==========================================================================
  sundaySlots: [
    { start:'07:30', end:'08:30', kind:'life',  title:'起床・朝食・Anki' },
    { start:'08:30', end:'10:00', kind:'study', title:'世界史(通史回収 or 一橋過去問)', subjectId:'worldhistory', howtoId:'sun_wh_morning', note:'9月:通史回収 / 10月:一橋世界史 隔週', focus:true },
    { start:'10:00', end:'10:30', kind:'study', title:'提出・記録', subjectId:'seikei', howtoId:'sun_submit' },
    { start:'10:30', end:'12:00', kind:'study', title:'FocusGold 典型演習', subjectId:'math', howtoId:'focus_tenkei' },
    { start:'12:00', end:'13:00', kind:'life',  title:'昼食' },
    { start:'13:00', end:'13:30', kind:'study', title:'塾数学の白紙再現', subjectId:'math', howtoId:'sun_cram_math_recall' },
    { start:'13:30', end:'15:00', kind:'study', title:'共テ古文・漢文', subjectId:'japanese', howtoId:'sun_kyotsu_kobun_kanbun' },
    { start:'15:00', end:'16:00', kind:'study', title:'誤答Anki化・誤答ノート', subjectId:'seikei', howtoId:'sun_gotou' },
    { start:'16:00', end:'17:00', kind:'study', title:'バッファ', subjectId:'life', howtoId:'sun_buffer', note:'空いたら休む枠。埋めなくてよい' },
    { start:'17:00', end:'18:30', kind:'study', title:'情報Ⅰ / 世界史論述または数学', subjectId:'info1', howtoId:'sun_evening_study', note:'9月:情報Ⅰ / 10月〜:切替' },
    { start:'18:30', end:'19:30', kind:'study', title:'現代文または古文文法', subjectId:'japanese', howtoId:'sun_language' },
    { start:'19:30', end:'20:30', kind:'life',  title:'夕食' },
    { start:'20:30', end:'21:30', kind:'study', title:'世界史 週間総復習', subjectId:'worldhistory', howtoId:'sun_wh_review' },
    { start:'21:30', end:'22:00', kind:'study', title:'記録・翌週決定', subjectId:'seikei', howtoId:'sun_week_close' },
    { start:'22:00', end:'22:30', kind:'life',  title:'ストレッチ' },
    { start:'22:30', end:'23:10', kind:'life',  title:'風呂' },
    { start:'23:10', end:'24:00', kind:'life',  title:'予備・就寝準備' },
  ],

  // ==========================================================================
  // 特別日オーバーライド(模試・本番)
  // ==========================================================================
  overrides: [
    {
      date: '2026-11-03',
      label: '模試:一橋大入試オープン(河合塾)',
      note: '通常の火曜テンプレートを終日模試で上書き',
      reviewNoteForNextSunday: true,
      slots: [
        { start:'06:30', end:'07:30', kind:'life',  title:'起床・朝食' },
        { start:'07:30', end:'08:30', kind:'life',  title:'会場移動' },
        { start:'08:30', end:'17:30', kind:'study', title:'模試:一橋大入試オープン', subjectId:'seikei', note:'河合塾 主催。時間は各予備校の公式サイトで要確認', focus:true },
        { start:'17:30', end:'19:00', kind:'life',  title:'帰宅・夕食' },
        { start:'19:00', end:'20:30', kind:'study', title:'模試 当日の見直し(記憶が新しいうちに)', subjectId:'seikei', note:'答え合わせはしない。「時間配分の失敗」「詰まった問題」だけ書き出す' },
        { start:'20:30', end:'22:00', kind:'life',  title:'風呂・休息' },
        { start:'22:00', end:'23:00', kind:'life',  title:'就寝準備' },
      ],
    },
    {
      date: '2026-11-29',
      label: '模試:一橋大本番レベル模試(東進)',
      note: '通常の日曜テンプレートを終日模試で上書き',
      reviewNoteForNextSunday: true,
      slots: [
        { start:'06:30', end:'07:30', kind:'life',  title:'起床・朝食' },
        { start:'07:30', end:'08:30', kind:'life',  title:'会場移動' },
        { start:'08:30', end:'17:30', kind:'study', title:'模試:一橋大本番レベル模試', subjectId:'seikei', note:'東進 主催。時間は各予備校の公式サイトで要確認', focus:true },
        { start:'17:30', end:'19:00', kind:'life',  title:'帰宅・夕食' },
        { start:'19:00', end:'20:30', kind:'study', title:'模試 当日の見直し(記憶が新しいうちに)', subjectId:'seikei', note:'答え合わせはしない。「時間配分の失敗」「詰まった問題」だけ書き出す' },
        { start:'20:30', end:'22:00', kind:'life',  title:'風呂・休息' },
        { start:'22:00', end:'23:00', kind:'life',  title:'就寝準備' },
      ],
    },
    {
      date: '2027-01-16',
      label: '共通テスト本番 1日目',
      slots: [
        { start:'06:00', end:'07:30', kind:'life',  title:'起床・朝食' },
        { start:'07:30', end:'09:00', kind:'life',  title:'会場移動' },
        { start:'09:00', end:'18:00', kind:'study', title:'共通テスト本番 1日目', subjectId:'seikei', focus:true },
        { start:'18:00', end:'19:30', kind:'life',  title:'帰宅・夕食' },
        { start:'19:30', end:'22:00', kind:'life',  title:'休息' },
        { start:'22:00', end:'23:00', kind:'life',  title:'就寝準備' },
      ],
    },
    {
      date: '2027-01-17',
      label: '共通テスト本番 2日目',
      slots: [
        { start:'06:00', end:'07:30', kind:'life',  title:'起床・朝食' },
        { start:'07:30', end:'09:00', kind:'life',  title:'会場移動' },
        { start:'09:00', end:'18:00', kind:'study', title:'共通テスト本番 2日目', subjectId:'seikei', focus:true },
        { start:'18:00', end:'19:30', kind:'life',  title:'帰宅・夕食' },
        { start:'19:30', end:'22:00', kind:'life',  title:'休息' },
        { start:'22:00', end:'23:00', kind:'life',  title:'就寝準備' },
      ],
    },
    {
      date: '2027-02-25',
      label: '二次試験 1日目',
      slots: [
        { start:'06:00', end:'07:30', kind:'life',  title:'起床・朝食' },
        { start:'07:30', end:'09:00', kind:'life',  title:'会場移動' },
        { start:'09:00', end:'18:00', kind:'study', title:'二次試験 1日目', subjectId:'seikei', focus:true },
        { start:'18:00', end:'19:30', kind:'life',  title:'帰宅・夕食' },
        { start:'19:30', end:'22:00', kind:'life',  title:'休息' },
        { start:'22:00', end:'23:00', kind:'life',  title:'就寝準備' },
      ],
    },
    {
      date: '2027-02-26',
      label: '二次試験 2日目',
      slots: [
        { start:'06:00', end:'07:30', kind:'life',  title:'起床・朝食' },
        { start:'07:30', end:'09:00', kind:'life',  title:'会場移動' },
        { start:'09:00', end:'18:00', kind:'study', title:'二次試験 2日目', subjectId:'seikei', focus:true },
        { start:'18:00', end:'19:30', kind:'life',  title:'帰宅・夕食' },
        { start:'19:30', end:'22:00', kind:'life',  title:'休息' },
        { start:'22:00', end:'23:00', kind:'life',  title:'就寝準備' },
      ],
    },
  ],

};
