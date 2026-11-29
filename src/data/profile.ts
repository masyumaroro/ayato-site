// サイトに載せる内容はすべてこのファイルにまとめています。
// 文章を直したいときは、基本的にここだけ編集すれば反映されます。

export const profile = {
  name: '西囿 綾翔',
  reading: 'にしぞの あやと',
  affiliation: '近畿大学 情報学部 情報学科 3年',
  lead: '興味を持ったことは、形になるまで作る。大学からプログラミングを始めた、情報学部の3年生です。',
  github: 'masyumaroro',
  // 公開してよいメールアドレスを入れると、連絡先に表示されます（空のままなら表示しません）
  email: '',
};

// アイコンの色（グラデーションの2色）
export const hues = {
  amber: ['#ffb547', '#f07b1d'],
  red: ['#ff6f7d', '#d93a54'],
  teal: ['#3fd6c4', '#169a8f'],
  violet: ['#a78bfa', '#6d4ee6'],
  blue: ['#6ea8ff', '#3563e9'],
  green: ['#6ee7a0', '#22a25b'],
  slate: ['#9aa3b5', '#5b6478'],
} as const;
export type Hue = keyof typeof hues;

// 「大切にしていること」：キーキャップ付きの4項目
export const values: { key: string; title: string; body: string }[] = [
  { key: '作', title: '作る', body: '献立アプリ「飯ガチャ」を、フロントからバックエンド、AWSへの公開まで一人で形にしました。' },
  { key: '完', title: 'やり切る', body: 'ハッカソンでは終盤に機能を絞り込み、分担の見直しを提案して、チームで最優秀賞を受賞しました。' },
  { key: '学', title: '学ぶ', body: '大学に入ってからプログラミングを始め、基本情報技術者試験に合格しました。' },
  { key: '続', title: '続ける', body: 'AtCoderでグラフ問題に取り組み、そのためにC++も使い始めました。' },
];

export type Work = {
  id: string;
  title: string;
  icon: string;
  hue: Hue;
  status: string;
  summary: string;
  where?: string;
  body: string[];
  meta: { k: string; v: string }[];
  tags: string[];
  link?: { label: string; href: string };
};

// 制作物：先頭の1件を大きく表示します
export const works: Work[] = [
  {
    id: 'meshi',
    title: '飯ガチャ',
    icon: '飯',
    hue: 'amber',
    status: '公開中',
    summary: '「今日なに食べよう」を抽選で決める献立アプリ',
    body: [
      '毎日の献立に迷っている友人を見て作りました。フロントエンドをAWSのS3とCloudFrontで配信し、バックエンドのSpring BootはDockerでRenderに載せています。',
      '実装にはClaude Codeを活用し、デプロイやインフラまわりの知識は一つずつ調べながら身につけました。今後はメニューの登録・保存とログインに対応し、スマホアプリ化も目指しています。',
    ],
    meta: [
      { k: '種類', v: '個人開発' },
      { k: 'フロントエンド', v: 'React（S3＋CloudFront）' },
      { k: 'バックエンド', v: 'Spring Boot（Docker／Render）' },
      { k: '今後の予定', v: 'メニューの保存、ログイン、アプリ化' },
    ],
    tags: ['React', 'Spring Boot', 'Docker', 'AWS', 'Render'],
    link: { label: 'GitHubでソースコードを見る', href: 'https://github.com/masyumaroro/meshi-gacha' },
  },
  {
    id: 'dema',
    title: 'デマッター',
    icon: 'デ',
    hue: 'red',
    status: '最優秀賞',
    summary: 'デマを見抜くTwitter風のパロディアプリ',
    where: '登竜門ハッカソン（初心者向け、開発期間2週間、10チーム以上）',
    body: [
      'ほぼ初対面のチームで開発し、バックエンドを担当しました。初めてのGitでコミットとプルリクエストを重ね、終盤は機能の絞り込みと分担の見直しを自分から提案しました。',
    ],
    meta: [
      { k: '大会', v: '登竜門ハッカソン' },
      { k: '結果', v: '最優秀賞' },
      { k: '担当', v: 'バックエンド' },
      { k: '期間', v: '2週間' },
    ],
    tags: ['チーム開発', 'バックエンド', 'Git'],
  },
  {
    id: 'pass',
    title: 'KINDAI PASS',
    icon: 'K',
    hue: 'teal',
    status: '応募',
    summary: '近大病院の通院支援アプリを広げるための提案',
    where: '近畿大学病院「通院支援アプリ アイデアコンテスト2026」',
    body: [
      '「次にすること」だけを渡す、をコンセプトに、通院支援アプリをもっと使ってもらうための提案をまとめ、一次審査に個人で応募しました。',
    ],
    meta: [
      { k: 'コンテスト', v: '通院支援アプリ アイデアコンテスト2026' },
      { k: '形式', v: '個人で応募' },
    ],
    tags: ['企画', 'UI/UX'],
  },
  {
    id: 'mayowanai',
    title: 'もう迷わないもん',
    icon: '迷',
    hue: 'violet',
    status: '制作中',
    summary: '近くのおすすめの飲食店を提案するアプリ',
    body: [
      'ボタンを押すと、近くのおすすめの飲食店を提案してくれるアプリです。昼・夜や値段感の条件を指定できるようにし、友人にも使ってもらえる形で公開する予定です。',
    ],
    meta: [
      { k: '種類', v: '個人開発' },
      { k: '状況', v: '制作中' },
    ],
    tags: ['個人開発'],
  },
  {
    id: 'bot',
    title: 'Discord Bot',
    icon: 'B',
    hue: 'blue',
    status: '作成',
    summary: 'Gemini APIと連携するDiscord Bot',
    body: ['OpenClawを使い、Gemini APIと連携するDiscord Botを作りました。macOSのLaunchAgentによる常駐設定にも取り組みました。'],
    meta: [
      { k: '連携', v: 'Gemini API' },
      { k: '動作環境', v: 'macOS（LaunchAgent）' },
    ],
    tags: ['Gemini API', 'macOS'],
  },
  {
    id: 'game',
    title: 'ブラウザゲーム',
    icon: 'G',
    hue: 'green',
    status: '過去の制作',
    summary: 'JavaScriptで作ったボクセル風・妖怪集めのゲーム',
    body: ['JavaScriptで約半年、ボクセル風のゲームや妖怪集めのゲームを制作していました。'],
    meta: [
      { k: '言語', v: 'JavaScript' },
      { k: '期間', v: '約半年' },
    ],
    tags: ['JavaScript'],
  },
];

export const ideas: { title: string; body: string }[] = [
  { title: '自動運転ラジコンによる学食デリバリー', body: 'カメラと深層学習で走るラジコンを、大学の友人とチームで開発する構想です。まず小型ロボットで自動運転を実証し、予算は5万円程度に抑える計画です。' },
  { title: 'バイク乗りのためのSNS', body: '既存のサービスは、どこに何があるか分かりにくいと感じています。迷わず使える画面設計のものを作りたいと考えています。' },
  { title: '英語学習を習慣にするアプリ', body: '毎週決まった時間の通知と宿題の確認で、オンラインの塾に通っているような感覚を作り、学習を続けられるようにします。' },
  { title: 'ゲームの中から依頼できる開発環境', body: '3Dゲームを遊びながら、その場でClaudeに依頼して作り変えていける仕組みを試作したいと考えています。' },
];

// 経験期間（月）。バーの長さはこの値から計算します
export const languages: { name: string; icon: string; hue: Hue; months: number; label: string; use: string }[] = [
  { name: 'Python', icon: 'Py', hue: 'blue', months: 24, label: '約2年', use: '授業の課題、AtCoder、機械学習の演習' },
  { name: 'Java', icon: 'J', hue: 'red', months: 24, label: '約2年', use: '大学の授業' },
  { name: 'JavaScript', icon: 'JS', hue: 'amber', months: 6, label: '約半年', use: 'ブラウザゲームの制作' },
  { name: 'C++', icon: 'C', hue: 'violet', months: 3, label: '約3か月', use: '競技プログラミング（グラフ問題）' },
];

export const tools: { group: string; items: string[] }[] = [
  { group: 'Web・インフラ', items: ['React', 'Spring Boot', 'Docker', 'AWS（S3、CloudFront）', 'Render', 'Git／GitHub'] },
  { group: '機械学習・データ', items: ['PyTorch Geometric', 'NetworkX', 'Google Colab'] },
  { group: '開発環境', items: ['VS Code', 'Claude Code'] },
];

export const studies: { field: string; icon: string; hue: Hue; items: string[] }[] = [
  { field: 'コンピュータビジョン', icon: '視', hue: 'teal', items: ['FCN、DeepLabV3、Mask R-CNN、FastSAMによるセグメンテーションの比較', 'DETRとYOLOによる物体検出の比較', 'CLIPによるゼロショット画像分類', 'HOG特徴量と線形SVMによる歩行者検出'] },
  { field: 'グラフ・ネットワーク', icon: '網', hue: 'violet', items: ['PyTorch GeometricによるGNN（Karate Club）', 'Coraデータセットでのnode2vecのパラメータ検証', 'NetworkXによるコミュニティ検出', 'BFS・DFSなどの探索アルゴリズム'] },
  { field: 'データベース', icon: 'DB', hue: 'blue', items: ['トランザクションとACID特性', '分離レベルとロック', '分散データベース（2相コミット、Paxos、Spanner）', 'データベースセキュリティ'] },
  { field: '情報理論・人工知能', icon: '情', hue: 'amber', items: ['相互情報量と条件付きエントロピー', 'マルコフ情報源の定常分布とエントロピーレート', '単一化アルゴリズム（Robinsonの方法）'] },
];

export const facts: { k: string; v: string; icon: string; hue: Hue }[] = [
  { k: '所属', v: '近畿大学 情報学部 情報学科 3年（2028年3月 卒業見込み）', icon: '学', hue: 'blue' },
  { k: '資格', v: '基本情報技術者試験 合格、普通自動車第一種運転免許（AT限定）', icon: '資', hue: 'green' },
  { k: '課外活動', v: '英語研究会（文化会）会計補佐', icon: '英', hue: 'teal' },
  { k: '学習中', v: 'TOEIC（リスニングを重点的に学習中）', icon: '習', hue: 'violet' },
  { k: '趣味', v: 'バイク（PCX125）、筋力トレーニング、アクションゲーム', icon: '趣', hue: 'amber' },
];
