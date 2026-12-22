import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

interface FundingItem { name: string; kind: string; repay: string; check: string; summary: string; source: string; url: string }
// 各カテゴリは公式ページで内容を確認済み（確認日：2026-12-20）。条件は改定されるため最新は公式ページで確認すること。
const FUNDING: FundingItem[] = [
  { name: '創業資金', kind: '融資', repay: '返済あり（設備資金20年以内・運転資金10年以内、据置各5年以内と公表）', check: '日本政策金融公庫の審査', summary: '日本政策金融公庫「新規開業・スタートアップ支援資金」は、新たに事業を始める方または事業開始後おおむね7年以内の方を対象に、設備資金と運転資金を融資する制度です。融資限度額は7,200万円、返済期間は設備資金20年以内・運転資金10年以内（据置期間は各5年以内）と公表されています。審査の結果、希望に沿えない場合があることも明記されています。', source: '日本政策金融公庫「新規開業・スタートアップ支援資金」', url: 'https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html' },
  { name: '銀行融資', kind: '融資', repay: '返済あり（期間・条件は各金融機関と契約による）', check: '各金融機関の審査', summary: '金融機関は、借り手の状況をきめ細かく把握し、円滑な資金供給や貸付けの条件変更等に努めることが求められています（金融庁の監督指針）。借入れや返済で取引金融機関との間に困りごとがある場合は、財務局・財務事務所の「中小企業等金融円滑化相談窓口」や、経済産業局の「経営改善・資金繰り相談窓口」へ相談できます。融資の可否・条件は各金融機関の審査によります。', source: '金融庁「中小・地域金融機関向けの総合的な監督指針」', url: 'https://www.fsa.go.jp/common/law/guide/chusho/02d.html' },
  { name: '公的融資制度', kind: '融資', repay: '返済あり（制度ごとに限度額・利率・返済期間が異なる）', check: '日本政策金融公庫の審査', summary: '日本政策金融公庫の中小企業事業は、中小企業者への長期資金を主に取り扱い、短期の運転資金は取り扱っていません。目的別の制度として、省力化支援資金、スタートアップ支援資金、BCP資金、中小企業経営力強化資金、事業承継・集約・活性化支援資金などが公式ページに掲載されています。制度ごとに限度額・利率・返済期間が異なります。', source: '日本政策金融公庫「事業資金 中小企業の方【中小企業事業】」', url: 'https://www.jfc.go.jp/n/finance/search/index_c.html' },
  { name: '信用保証制度', kind: '保証', repay: '保証付き融資自体は返済あり（保証は債務の保証）', check: '金融機関・信用保証協会の審査', summary: '中小企業が金融機関から融資を受ける際、信用保証協会が債務保証をする制度です。窓口は金融機関、または各都道府県等の信用保証協会です。創業関連保証は事業を営む前でも利用でき、信用保証協会による100％保証で最大3,500万円の資金調達が可能と経済産業省が公表しています。', source: '中小企業庁「信用保証協会について」／経済産業省「創業期に利用可能な信用保証制度について」', url: 'https://www.chusho.meti.go.jp/faq/faq/faq20_hoshou.html' },
  { name: 'ベンチャーキャピタル', kind: '出資', repay: '出資のため融資のような返済義務は原則なし（条件は各ファンドによる）', check: '各ファンドの投資判断', summary: 'ベンチャーキャピタルは、成長が見込まれる企業へ出資する投資会社です。中小企業基盤整備機構は「起業支援ファンド」などのファンド出資事業を通じて、ベンチャーキャピタル等が運営するファンドへ出資し、国内のリスクマネー供給を後押ししています（2026年10月21日にも起業支援ファンドへの出資公表があります）。企業が直接受けるのは各ファンドからの投資で、投資可否は各ファンドの判断によります。', source: '中小企業基盤整備機構「起業支援ファンド」公表資料', url: 'https://www.smrj.go.jp/sme/funding/fund/news/fbrion0000001zma-att/qsktgp000000emup.pdf' },
  { name: 'エンジェル投資家', kind: '出資', repay: '出資のため融資のような返済義務は原則なし（税制利用には確認申請等の手続き）', check: '個人投資家の投資判断', summary: 'エンジェル投資家は、創業期の企業へ個人で出資する投資家です。エンジェル税制は、スタートアップへ投資を行った個人投資家に対して税制上の優遇措置を行う制度で、起業特例・優遇措置A・優遇措置Bなどがあります。利用には、スタートアップが都道府県等へ確認申請を行い、交付された確認書を投資家が確定申告で提出する手続きが必要です。', source: '経済産業省「エンジェル税制」', url: 'https://www.meti.go.jp/policy/newbusiness/angeltax/index.html' },
  { name: 'クラウドファンディング', kind: '出資', repay: '株式投資型は出資のため融資のような返済義務は原則なし（発行・投資上限あり）', check: '取扱業者・投資家の判断', summary: '株式投資型クラウドファンディングは、新規・成長企業がインターネットを通じて多くの人から少額ずつ資金を集める仕組みで、2015年に導入されました。日本証券業協会の2025年2月の規則改正資料では、発行総額上限の引上げ（1億円から5億円）と、投資上限の柔軟化（50万円、または年収・純資産に応じた設定で上限200万円）が示されています。取り扱う業者は金融商品取引業者としての登録と協会規則の遵守が必要です。', source: '日本証券業協会「株式投資型クラウドファンディング業務に関する規則の一部改正について」（2025年2月25日）', url: 'https://www.jsda.or.jp/about/public/kekka/files/20250225_cf_PCkekka_sankou.pdf' },
  { name: '地域金融機関', kind: '融資・相談', repay: '融資を受ける場合は返済あり（条件は各機関による）', check: '各地域金融機関の審査・相談', summary: '地域金融機関には、地域密着型金融の担い手として、資金供給者としての役割だけでなく、顧客企業へのコンサルティング機能の発揮や、地域経済の活性化への貢献が期待されています（金融庁の監督指針）。地域の中小企業等の経営改善・事業再生支援も、資金繰り支援にとどまらず実情に応じて行うことが求められています。', source: '金融庁「中小・地域金融機関向けの総合的な監督指針」', url: 'https://www.fsa.go.jp/common/law/guide/chusho/02d.html' },
  { name: '事業承継資金', kind: '融資', repay: '返済あり（設備資金20年以内・運転資金10年以内、据置各5年以内と公表）', check: '日本政策金融公庫の審査', summary: '日本政策金融公庫「事業承継・集約・活性化支援資金」（中小企業事業）は、事業の譲渡、株式の譲渡、合併などにより事業や企業を承継・集約する中小企業者の資金調達を支援する制度です。直接貸付の融資限度額は14億4千万円、返済期間は設備資金20年以内・運転資金10年以内（据置期間は各5年以内）と公表されています。申込みは日本公庫各支店の中小企業事業の窓口です。', source: '日本政策金融公庫「事業承継・集約・活性化支援資金」', url: 'https://www.jfc.go.jp/n/finance/search/jigyoukeisyou_t.html' },
  { name: '設備投資資金', kind: '補助金', repay: '補助金は返済なし（対象経費の一部補助で自己負担と公募条件あり）', check: '公募審査（GビズIDプライム等が必要）', summary: '設備投資の支援策の一例として「中小企業省力化投資補助金（一般型）」があります。人手不足に悩む中小企業等が、IoT・ロボット等の人手不足解消に効果があるデジタル技術等を活用した設備を導入する経費の一部を補助する制度で、補助上限額は従業員数に応じて750万円から8,000万円（条件により最大1億円）、補助率は中小企業1/2などが公表されています。申請にはGビズIDプライムアカウントが必要です。公募時期・要件は公式ページで確認してください。', source: '中小企業省力化投資補助金（一般型）公式ページ', url: 'https://shoryokuka.smrj.go.jp/ippan/' },
];

const SOURCES = [
  { name: '中小企業庁', url: 'https://www.chusho.meti.go.jp/', note: '補助金・支援制度の公式情報' },
  { name: '日本政策金融公庫', url: 'https://www.jfc.go.jp/', note: '公的融資制度の公式情報' },
  { name: '日本銀行', url: 'https://www.boj.or.jp/', note: '金融政策・金融統計' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '経済統計' },
];

interface Bookmark { title: string; kind: string; note: string }
interface DataMeta {
  source: string; sourceUrl: string; license: string; licenseUrl: string;
  fetchedAt: string; count: number; note: string; period?: string; keywords?: string[]; files?: string[];
}
type SubsidyRow = [string, string, number, number, number | null, string | null, string | null, string, number];
interface SubsidiesData { meta: DataMeta; areas: string[]; employees: string[]; institutions: string[]; rows: SubsidyRow[] }
interface Indicator { code: string; name: string; unit: string; stat: string; cycle: string }
type RegionalRow = [number, number, number, number];
interface RegionalData { meta: DataMeta; prefectures: string[]; indicators: Indicator[]; rows: RegionalRow[] }
type JgbRow = [string, ...(number | null)[]];
interface JgbData { meta: DataMeta; tenors: number[]; rows: JgbRow[] }
type NationalRow = [number, string, number];
interface NationalData { meta: DataMeta; indicators: Indicator[]; rows: NationalRow[] }
interface MetaData { fetchedAt: string; totalCount: number; datasets: Array<DataMeta & { key: string; label: string }> }

const dataCache = new Map<string, Promise<unknown>>();
function fetchData<T>(name: string): Promise<T> {
  if (!dataCache.has(name)) {
    dataCache.set(name, fetch(`./data/${name}.json`).then((res) => {
      if (!res.ok) throw new Error(`データ取得に失敗しました（${res.status}）`);
      return res.json() as Promise<unknown>;
    }));
  }
  return dataCache.get(name) as Promise<T>;
}

// 大きなデータセットは分割ファイル（meta.json の files）として収録し、ここで結合する
async function fetchDataset<T extends { rows: unknown[] }>(key: string): Promise<T> {
  const meta = await fetchData<MetaData>('meta');
  const dataset = meta.datasets.find((ds) => ds.key === key);
  if (!dataset?.files?.length) throw new Error(`データセットが見つかりません：${key}`);
  const parts = await Promise.all(dataset.files.map(async (file) => {
    const res = await fetch(`./data/${file}`);
    if (!res.ok) throw new Error(`データ取得に失敗しました（${res.status}）`);
    return res.json() as Promise<Record<string, unknown> & { rows: unknown[] }>;
  }));
  const head = parts[0] as Record<string, unknown>;
  return { ...head, rows: parts.flatMap((part) => part.rows) } as T;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

const fmt = new Intl.NumberFormat('ja-JP');
function fmtValue(value: number): string {
  return Number.isInteger(value) ? fmt.format(value) : fmt.format(Math.round(value * 1000) / 1000);
}
function todayString(): string {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];

// 対象地域は「全国 / 東京都 / …」のような複合表記で登録されるため、
// 完全一致ではなく構成要素で判定する。都道府県を選んだ場合は全国対象も含める。
function subsidyAreaMatches(area: string, selected: string): boolean {
  if (!selected) return true;
  const parts = area.split(' / ').map((part) => part.trim());
  if (selected === '全国') return parts.includes('全国');
  return parts.includes(selected) || parts.includes('全国');
}
function fillAreaSelect(select: HTMLSelectElement): void {
  select.append(new Option('対象地域：すべて', ''), new Option('対象地域：全国対象のみ', '全国'));
  for (const pref of PREFECTURES) select.append(new Option(`対象地域：${pref}（全国対象を含む）`, pref));
}
function daysUntil(date: string, today: string): number {
  const ms = Date.parse(`${date}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`);
  return Math.round(ms / 86400000);
}
function shortArea(area: string): string {
  return area.length > 42 ? `${area.slice(0, 42)}…` : area;
}

function downloadCsv(filename: string, headers: string[], rows: Array<Array<string | number | null>>, sourceNote: string): void {
  const esc = (v: string | number | null) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const lines = [`# ${sourceNote}`, headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))];
  const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN FINANCE INTELLIGENCE</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/subsidies">補助金・助成金</a>
        <a href="#/deadlines">締切カレンダー</a>
        <a href="#/funding">資金調達</a>
        <a href="#/markets">金融情報</a>
        <a href="#/national">全国金融指標</a>
        <a href="#/regions">地域経済</a>
        <a href="#/bookmarks">ブックマーク</a>
        <a href="#/ai">AI金融相談</a>
        <a href="#/sources">データソース</a>
        <a href="#/about">運用方針</a>
      </nav>
    </div>
  </header>
  <main id="page-root" class="site-main"></main>
  <footer class="site-footer">
    <p>JAPAN FINANCE INTELLIGENCE — 全国企業・地域経済・金融・補助金・資金調達情報分析プラットフォーム</p>
    <p>開発・運用は完全無料です。出典・取得日・利用条件を表示します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '公開情報を中心に扱い、非公開の財務情報や個人の口座・資産情報は収集しません。補助金の採択や融資の承認を保証しません。投資商品の売買推奨はしません。');
}

function metaBox(meta: DataMeta): HTMLElement {
  const box = el('div', 'card meta-box');
  const sourceLink = el('a', '', '公式ページ');
  sourceLink.href = meta.sourceUrl; sourceLink.target = '_blank'; sourceLink.rel = 'noopener noreferrer';
  const licenseLink = el('a', '', '利用条件');
  licenseLink.href = meta.licenseUrl; licenseLink.target = '_blank'; licenseLink.rel = 'noopener noreferrer';
  const lines: Array<[string, string]> = [
    ['出典', meta.source],
    ['取得日', `${meta.fetchedAt}（静的データとして収録。最新情報は公式ページで確認）`],
    ['収録件数', `${fmt.format(meta.count)}件`],
    ['利用条件', meta.license],
  ];
  if (meta.period) lines.push(['対象期間', meta.period]);
  if (meta.keywords) lines.push(['検索キーワード', meta.keywords.join('／')]);
  for (const [label, text] of lines) {
    const p = el('p', 'meta');
    p.append(el('strong', '', `${label}：`), document.createTextNode(text));
    box.append(p);
  }
  const links = el('p', 'meta');
  links.append(sourceLink, document.createTextNode('　'), licenseLink);
  box.append(links, el('p', 'meta', meta.note));
  return box;
}

function loadingBox(text: string): HTMLElement {
  return el('p', 'lead', text);
}
function errorBox(error: unknown): HTMLElement {
  const box = el('div', 'card notice');
  box.append(el('h3', '', 'データ未取得'),
    el('p', '', `実データの読み込みに失敗しました。数値は表示しません。${error instanceof Error ? error.message : ''}`));
  return box;
}

function makeTable(headers: string[]): { wrap: HTMLElement; tbody: HTMLTableSectionElement } {
  const wrap = el('div', 'table-wrap');
  const table = el('table', 'data-table');
  const thead = el('thead');
  const tr = el('tr');
  for (const h of headers) tr.append(el('th', '', h));
  thead.append(tr);
  const tbody = el('tbody');
  table.append(thead, tbody);
  wrap.append(table);
  return { wrap, tbody };
}

function loadBookmarks(): Bookmark[] {
  try {
    const parsed = JSON.parse(localStorage.getItem('japan-finance-intelligence:bookmarks') ?? '[]') as Bookmark[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function sourceCards(): HTMLElement {
  const grid = el('div', 'card-grid');
  for (const source of SOURCES) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '公式ページを開く');
    link.href = source.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    card.append(el('h3', '', source.name), el('p', '', source.note),
      el('p', 'meta', '取得状況：公式ページへのリンク（利用条件が確認できない情報は取り込まず、公式リンクに留めます）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '日本のお金の流れと経済の動きを、見える化する'), notice());
  const stats = el('div', 'card-grid');
  stats.append(loadingBox('実データの収録件数を読み込んでいます…'));
  page.append(stats);
  void fetchData<MetaData>('meta').then((meta) => {
    stats.replaceChildren();
    const total = el('article', 'card stat-card');
    total.append(el('p', 'stat-value', fmt.format(meta.totalCount)),
      el('p', 'stat-label', `収録した実データの合計件数（${meta.fetchedAt}取得）`));
    stats.append(total);
    const hrefs: Record<string, string> = { subsidies: '#/subsidies', regional: '#/regions', jgb: '#/markets', national: '#/national', regionalFinance: '#/regions' };
    for (const ds of meta.datasets) {
      const card = el('article', 'card stat-card');
      const link = el('a', 'button secondary', 'データを見る');
      link.href = hrefs[ds.key] ?? '#/sources';
      card.append(el('p', 'stat-value', fmt.format(ds.count)),
        el('p', 'stat-label', `${ds.label}（件）`), el('p', 'meta', ds.source), link);
      stats.append(card);
    }
  }).catch((error: unknown) => { stats.replaceChildren(errorBox(error)); });

  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['補助金・助成金検索', 'Jグランツ登録の補助金・助成金を対象地域・従業員数・募集状況で検索', '#/subsidies'],
    ['補助金締切カレンダー', '募集中の補助金を締切が近い順に表示し、絞り込み結果をCSV・カレンダー形式で保存', '#/deadlines'],
    ['資金調達情報', '融資・出資・保証・補助金の比較表と公式案内（制度詳細は公式ページで確認）', '#/funding'],
    ['金融情報', '財務省「国債金利情報」の日次利回り（年限別）', '#/markets'],
    ['全国金融指標', 'マネーストック・銀行貸出・為替・消費者物価・GDPの月次・四半期推移', '#/national'],
    ['地域経済分析', '47都道府県の経済統計と金融・保険統計（県民経済計算・経済センサス等）', '#/regions'],
    ['ブックマーク', '制度・企業を保存（このブラウザ内）', '#/bookmarks'],
    ['AI金融相談', '資金調達・補助金の整理補助', '#/ai'],
    ['データソース', '公的情報源・出典・利用条件', '#/sources'],
    ['運用方針', '法令配慮と無料運用', '#/about'],
  ];
  for (const [title, text, href] of cards) {
    const card = el('article', 'card');
    const link = el('a', 'button secondary', '開く');
    link.href = href;
    card.append(el('h3', '', title), el('p', '', text), link);
    grid.append(card);
  }
  page.append(grid);
  root.replaceChildren(page);
}

function subsidyStatus(row: SubsidyRow, today: string): string {
  const [, , , , , start, end] = row;
  if (start && today < start) return '開始前';
  if (end && today > end) return '終了';
  if (start && end) return '募集中';
  return '未確認';
}

function renderSubsidies(): void {
  const page = el('section', '');
  page.append(el('h1', '', '補助金・助成金検索'), notice(),
    el('p', '', '政府公式の補助金申請システム「Jグランツ」に登録された補助金・助成金の公募情報です。対象地域・従業員数・募集状況で絞り込めます。申請条件・補助率・上限額・公募期間は公式の公募要領で必ず確認してください。採択を保証するものではありません。'));
  const body = el('div', '');
  body.append(loadingBox('補助金データを読み込んでいます…'));
  page.append(body);
  root.replaceChildren(page);

  void fetchDataset<SubsidiesData>('subsidies').then((data) => {
    const today = todayString();
    const controls = el('div', 'controls');
    const search = el('input', 'input');
    search.placeholder = '補助金名・制度名で検索（例：創業、設備、IT）';
    search.setAttribute('aria-label', '補助金名で検索');
    const areaSelect = el('select', 'input');
    areaSelect.setAttribute('aria-label', '対象地域');
    fillAreaSelect(areaSelect);
    const statusSelect = el('select', 'input');
    statusSelect.setAttribute('aria-label', '募集状況');
    for (const s of ['', '募集中', '開始前', '終了', '未確認']) {
      statusSelect.append(new Option(s ? `募集状況：${s}` : '募集状況：すべて', s));
    }
    statusSelect.value = '募集中';
    const empSelect = el('select', 'input');
    empSelect.setAttribute('aria-label', '従業員数');
    empSelect.append(new Option('従業員数：すべて', ''));
    for (const emp of data.employees) empSelect.append(new Option(emp, emp));
    const sortSelect = el('select', 'input');
    sortSelect.setAttribute('aria-label', '並び順');
    sortSelect.append(new Option('並び順：締切が近い順', 'end'),
      new Option('並び順：上限額が高い順', 'limit'),
      new Option('並び順：開始日が新しい順', 'start'));
    controls.append(search, areaSelect, statusSelect, empSelect, sortSelect);

    const summary = el('p', 'lead');
    const { wrap, tbody } = makeTable(['補助金名', '対象地域', '従業員数', '補助上限額', '募集期間', '状況', '公式']);
    const more = el('button', 'button secondary', 'もっと見る');
    more.type = 'button';
    const csvButton = el('button', 'button secondary', '絞り込み結果をCSVで保存（出典付き）');
    csvButton.type = 'button';
    let shown = 100;
    let currentFiltered: SubsidyRow[] = [];
    csvButton.addEventListener('click', () => {
      downloadCsv(`subsidies-${todayString()}.csv`,
        ['補助金名', '制度名', '対象地域', '従業員数', '補助上限額（円）', '募集開始日', '募集終了日', '状況', '公式URL'],
        currentFiltered.map((row) => [row[1], data.institutions[row[8]] ?? '', data.areas[row[2]] ?? '未確認',
          data.employees[row[3]] ?? '未確認', row[4] && row[4] > 0 ? row[4] : '未確認',
          row[5] ?? '未確認', row[6] ?? '未確認', subsidyStatus(row, today),
          `https://www.jgrants-portal.go.jp/subsidy/${row[0]}`]),
        `${data.meta.source}／取得日：${data.meta.fetchedAt}／採択を保証するものではありません。申請前に公式の公募要領で確認してください。`);
    });

    const draw = () => {
      const q = search.value.trim();
      const filtered = data.rows.filter((row) => {
        const title = row[1];
        const institution = data.institutions[row[8]] ?? '';
        if (q && !title.includes(q) && !institution.includes(q)) return false;
        if (!subsidyAreaMatches(data.areas[row[2]] ?? '', areaSelect.value)) return false;
        if (empSelect.value && data.employees[row[3]] !== empSelect.value) return false;
        if (statusSelect.value && subsidyStatus(row, today) !== statusSelect.value) return false;
        return true;
      });
      if (sortSelect.value === 'limit') {
        filtered.sort((a, b) => (b[4] ?? 0) - (a[4] ?? 0));
      } else if (sortSelect.value === 'start') {
        filtered.sort((a, b) => (b[5] ?? '').localeCompare(a[5] ?? ''));
      } else {
        filtered.sort((a, b) => (a[6] ?? '9999').localeCompare(b[6] ?? '9999'));
      }
      currentFiltered = filtered;
      summary.textContent = `該当 ${fmt.format(filtered.length)}件（全${fmt.format(data.rows.length)}件中）／ ${Math.min(shown, filtered.length)}件を表示`;
      tbody.replaceChildren();
      for (const row of filtered.slice(0, shown)) {
        const tr = el('tr');
        const titleCell = el('td');
        titleCell.append(el('strong', '', row[1]));
        const institution = data.institutions[row[8]] ?? '';
        if (institution) titleCell.append(el('div', 'meta', `制度名：${institution}`));
        if (row[7]) titleCell.append(el('div', 'meta', `管理番号：${row[7]}`));
        const link = el('a', '', '公式で確認');
        link.href = `https://www.jgrants-portal.go.jp/subsidy/${row[0]}`;
        link.target = '_blank'; link.rel = 'noopener noreferrer';
        const linkCell = el('td'); linkCell.append(link);
        tr.append(titleCell,
          el('td', '', data.areas[row[2]] ?? '未確認'),
          el('td', '', data.employees[row[3]] ?? '未確認'),
          el('td', 'num', row[4] && row[4] > 0 ? `${fmt.format(row[4])}円` : '未確認'),
          el('td', '', `${row[5] ?? '未確認'} 〜 ${row[6] ?? '未確認'}`),
          el('td', '', subsidyStatus(row, today)),
          linkCell);
        tbody.append(tr);
      }
      if (!filtered.length) {
        const tr = el('tr');
        const td = el('td', '', '該当する補助金がありません。条件を変えてください。');
        td.colSpan = 7;
        tr.append(td);
        tbody.append(tr);
      }
      more.style.display = filtered.length > shown ? '' : 'none';
    };
    const reset = () => { shown = 100; draw(); };
    search.addEventListener('input', reset);
    for (const select of [areaSelect, statusSelect, empSelect, sortSelect]) {
      select.addEventListener('change', reset);
    }
    more.addEventListener('click', () => { shown += 100; draw(); });
    draw();
    body.replaceChildren(controls, summary, csvButton, wrap, more, metaBox(data.meta));
  }).catch((error: unknown) => { body.replaceChildren(errorBox(error)); });
}


function renderDeadlines(): void {
  const page = el('section', '');
  page.append(el('h1', '', '補助金締切カレンダー'), notice(),
    el('p', '', 'Jグランツ登録情報のうち、閲覧時点で「募集中」の補助金・助成金を締切が近い順に表示します。終了した制度は含めません。残り日数は閲覧日を基準にした計算値で、締切時刻や必着・消印の別は公式の公募要領で必ず確認してください。取得日以降に公募期間が変更されている場合があります。'));
  const body = el('div', '');
  body.append(loadingBox('補助金データを読み込んでいます…'));
  page.append(body);
  root.replaceChildren(page);

  void fetchDataset<SubsidiesData>('subsidies').then((data) => {
    const today = todayString();
    const open = data.rows.filter((row) => subsidyStatus(row, today) === '募集中' && row[6])
      .sort((a, b) => (a[6] ?? '').localeCompare(b[6] ?? ''));
    const upcoming = data.rows.filter((row) => subsidyStatus(row, today) === '開始前' && row[5])
      .sort((a, b) => (a[5] ?? '').localeCompare(b[5] ?? ''));
    const within = (days: number) => open.filter((row) => daysUntil(row[6] as string, today) <= days).length;

    const stats = el('div', 'card-grid');
    const statCards: Array<[string, string]> = [
      [fmt.format(open.length), `募集中（${today}時点・登録情報ベース）`],
      [fmt.format(within(7)), '7日以内に締切'],
      [fmt.format(within(30)), '30日以内に締切'],
      [fmt.format(upcoming.length), '開始前（今後開始予定）'],
    ];
    for (const [value, label] of statCards) {
      const card = el('article', 'card stat-card');
      card.append(el('p', 'stat-value', value), el('p', 'stat-label', label));
      stats.append(card);
    }

    const monthCounts = new Map<string, number>();
    for (const row of open) {
      const month = (row[6] as string).slice(0, 7);
      monthCounts.set(month, (monthCounts.get(month) ?? 0) + 1);
    }
    const monthTable = makeTable(['締切月', '募集中の件数']);
    for (const [month, count] of [...monthCounts.entries()].sort()) {
      const tr = el('tr');
      tr.append(el('td', '', month), el('td', 'num', `${fmt.format(count)}件`));
      monthTable.tbody.append(tr);
    }

    const controls = el('div', 'controls');
    const search = el('input', 'input');
    search.placeholder = '補助金名・制度名で検索';
    search.setAttribute('aria-label', '補助金名で検索');
    const areaSelect = el('select', 'input');
    areaSelect.setAttribute('aria-label', '対象地域');
    fillAreaSelect(areaSelect);
    const horizonSelect = el('select', 'input');
    horizonSelect.setAttribute('aria-label', '締切までの期間');
    horizonSelect.append(new Option('締切：すべて', ''),
      new Option('締切：7日以内', '7'), new Option('締切：30日以内', '30'),
      new Option('締切：90日以内', '90'));
    controls.append(search, areaSelect, horizonSelect);

    const summary = el('p', 'lead');
    const { wrap, tbody } = makeTable(['締切日', '残り日数', '補助金名', '対象地域', '補助上限額', '公式']);
    const more = el('button', 'button secondary', 'もっと見る');
    more.type = 'button';
    const csvButton = el('button', 'button secondary', '絞り込み結果をCSVで保存（出典付き）');
    csvButton.type = 'button';
    const icsButton = el('button', 'button secondary', '締切をカレンダー形式（.ics）で保存');
    icsButton.type = 'button';
    let shown = 100;
    let currentFiltered: SubsidyRow[] = [];
    csvButton.addEventListener('click', () => {
      downloadCsv(`subsidy-deadlines-${todayString()}.csv`,
        ['締切日', '残り日数（計算値）', '補助金名', '制度名', '対象地域', '補助上限額（円）', '公式URL'],
        currentFiltered.map((row) => [row[6] ?? '未確認', row[6] ? daysUntil(row[6], today) : '未確認', row[1],
          data.institutions[row[8]] ?? '', data.areas[row[2]] ?? '未確認',
          row[4] && row[4] > 0 ? row[4] : '未確認', `https://www.jgrants-portal.go.jp/subsidy/${row[0]}`]),
        `${data.meta.source}／取得日：${data.meta.fetchedAt}／残り日数は閲覧日基準の計算値です。採択を保証するものではありません。締切時刻・必着等の条件は公式の公募要領で確認してください。`);
    });
    icsButton.addEventListener('click', () => {
      const escIcs = (v: string) => v.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
      const fold = (line: string) => line.match(/.{1,40}/g)?.join('\r\n ') ?? line;
      const stamp = today.replace(/-/g, '');
      const events = currentFiltered.filter((row) => row[6]).map((row) => {
        const end = row[6] as string;
        const next = new Date(`${end}T00:00:00Z`);
        next.setUTCDate(next.getUTCDate() + 1);
        return ['BEGIN:VEVENT', `UID:${row[0]}@japan-finance-intelligence`, `DTSTAMP:${stamp}T000000Z`,
          `DTSTART;VALUE=DATE:${end.replace(/-/g, '')}`,
          `DTEND;VALUE=DATE:${next.toISOString().slice(0, 10).replace(/-/g, '')}`,
          fold(`SUMMARY:${escIcs(`補助金締切：${row[1]}`)}`),
          fold(`DESCRIPTION:${escIcs(`公式で確認：https://www.jgrants-portal.go.jp/subsidy/${row[0]}（取得日：${data.meta.fetchedAt}。採択を保証するものではありません。締切時刻・必着等の条件は公式の公募要領で確認してください。）`)}`),
          'END:VEVENT'].join('\r\n');
      });
      const blob = new Blob([['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//JAPAN FINANCE INTELLIGENCE//Deadlines//JA', ...events, 'END:VCALENDAR'].join('\r\n')],
        { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = `subsidy-deadlines-${todayString()}.ics`; a.click();
      URL.revokeObjectURL(url);
    });
    const draw = () => {
      const q = search.value.trim();
      const horizon = horizonSelect.value ? Number(horizonSelect.value) : null;
      const filtered = open.filter((row) => {
        const institution = data.institutions[row[8]] ?? '';
        if (q && !row[1].includes(q) && !institution.includes(q)) return false;
        if (!subsidyAreaMatches(data.areas[row[2]] ?? '', areaSelect.value)) return false;
        if (horizon !== null && daysUntil(row[6] as string, today) > horizon) return false;
        return true;
      });
      currentFiltered = filtered;
      summary.textContent = `募集中 ${fmt.format(filtered.length)}件（締切が近い順）／ ${Math.min(shown, filtered.length)}件を表示`;
      tbody.replaceChildren();
      for (const row of filtered.slice(0, shown)) {
        const remain = daysUntil(row[6] as string, today);
        const tr = el('tr');
        const titleCell = el('td');
        titleCell.append(el('strong', '', row[1]));
        const institution = data.institutions[row[8]] ?? '';
        if (institution) titleCell.append(el('div', 'meta', `制度名：${institution}`));
        const link = el('a', '', '公式で確認');
        link.href = `https://www.jgrants-portal.go.jp/subsidy/${row[0]}`;
        link.target = '_blank'; link.rel = 'noopener noreferrer';
        const linkCell = el('td'); linkCell.append(link);
        tr.append(el('td', '', row[6] ?? '未確認'),
          el('td', 'num', remain === 0 ? '本日締切' : `${remain}日`),
          titleCell,
          el('td', '', shortArea(data.areas[row[2]] ?? '未確認')),
          el('td', 'num', row[4] && row[4] > 0 ? `${fmt.format(row[4])}円` : '未確認'),
          linkCell);
        tbody.append(tr);
      }
      if (!filtered.length) {
        const tr = el('tr');
        const td = el('td', '', '条件に合う募集中の補助金がありません。条件を変えてください。');
        td.colSpan = 6;
        tr.append(td);
        tbody.append(tr);
      }
      more.style.display = filtered.length > shown ? '' : 'none';
    };
    const reset = () => { shown = 100; draw(); };
    search.addEventListener('input', reset);
    areaSelect.addEventListener('change', reset);
    horizonSelect.addEventListener('change', reset);
    more.addEventListener('click', () => { shown += 100; draw(); });
    draw();

    const parts: HTMLElement[] = [stats, el('h2', '', '締切月別の件数（募集中）'), monthTable.wrap,
      el('h2', '', '締切が近い順'), controls, summary, csvButton, icsButton, wrap, more];
    if (upcoming.length) {
      const upTable = makeTable(['開始日', '補助金名', '対象地域', '募集終了日', '公式']);
      for (const row of upcoming.slice(0, 50)) {
        const tr = el('tr');
        const link = el('a', '', '公式で確認');
        link.href = `https://www.jgrants-portal.go.jp/subsidy/${row[0]}`;
        link.target = '_blank'; link.rel = 'noopener noreferrer';
        const linkCell = el('td'); linkCell.append(link);
        tr.append(el('td', '', row[5] ?? '未確認'), el('td', '', row[1]),
          el('td', '', shortArea(data.areas[row[2]] ?? '未確認')),
          el('td', '', row[6] ?? '未確認'), linkCell);
        upTable.tbody.append(tr);
      }
      parts.push(el('h2', '', '開始前（今後開始予定）'),
        el('p', 'meta', `開始前の制度 ${fmt.format(upcoming.length)}件のうち開始日が近い順に${Math.min(50, upcoming.length)}件を表示します。募集中の制度とは区別してください。`),
        upTable.wrap);
    }
    parts.push(metaBox(data.meta));
    body.replaceChildren(...parts);
  }).catch((error: unknown) => { body.replaceChildren(errorBox(error)); });
}

function regionalSection(key: string, heading: string): HTMLElement {
  const section = el('div', '');
  section.append(el('h2', '', heading));
  const body = el('div', '');
  body.append(loadingBox('データを読み込んでいます…'));
  section.append(body);

  void fetchDataset<RegionalData>(key).then((data) => {
    const controls = el('div', 'controls');
    const indicatorSelect = el('select', 'input');
    indicatorSelect.setAttribute('aria-label', '指標');
    data.indicators.forEach((ind, i) => {
      indicatorSelect.append(new Option(`${ind.name}（${ind.unit || '単位なし'}）`, String(i)));
    });
    const yearSelect = el('select', 'input');
    yearSelect.setAttribute('aria-label', '年');
    const search = el('input', 'input');
    search.placeholder = '都道府県名で検索';
    search.setAttribute('aria-label', '都道府県名で検索');
    controls.append(indicatorSelect, yearSelect, search);

    const compareControls = el('div', 'controls');
    const prefA = el('select', 'input');
    prefA.setAttribute('aria-label', '比較する都道府県A');
    const prefB = el('select', 'input');
    prefB.setAttribute('aria-label', '比較する都道府県B');
    data.prefectures.forEach((pref, i) => {
      prefA.append(new Option(`比較A：${pref}`, String(i)));
      prefB.append(new Option(`比較B：${pref}`, String(i)));
    });
    const tokyo = data.prefectures.indexOf('東京都');
    const osaka = data.prefectures.indexOf('大阪府');
    prefA.value = String(tokyo >= 0 ? tokyo : 0);
    prefB.value = String(osaka >= 0 ? osaka : 1);
    compareControls.append(prefA, prefB);
    const compareHost = el('div', '');

    const summary = el('p', 'lead');
    const { wrap, tbody } = makeTable(['順位', '都道府県', '値', '単位', '対象年', '統計調査名']);

    const yearsFor = (idx: number): number[] => {
      const years = new Set<number>();
      for (const row of data.rows) if (row[0] === idx) years.add(row[2]);
      return [...years].sort((a, b) => b - a);
    };
    const fillYears = () => {
      const idx = Number(indicatorSelect.value);
      const ind = data.indicators[idx] as Indicator;
      yearSelect.replaceChildren();
      for (const year of yearsFor(idx)) {
        yearSelect.append(new Option(`${year}${ind.cycle}`, String(year)));
      }
    };
    const draw = () => {
      const idx = Number(indicatorSelect.value);
      const ind = data.indicators[idx] as Indicator;
      const year = Number(yearSelect.value);
      const q = search.value.trim();
      const rows = data.rows
        .filter((row) => row[0] === idx && row[2] === year)
        .sort((a, b) => b[3] - a[3]);
      // 2つの都道府県を比較（値は公表統計の実測値、差・倍率・順位は計算値）
      const compareValue = (prefIdx: number, targetYear: number) =>
        data.rows.find((row) => row[0] === idx && row[1] === prefIdx && row[2] === targetYear)?.[3];
      const rankOf = (prefIdx: number) => {
        const pos = rows.findIndex((row) => row[1] === prefIdx);
        return pos >= 0 ? `${pos + 1}位／${rows.length}件中` : '未取得';
      };
      const aIdx = Number(prefA.value);
      const bIdx = Number(prefB.value);
      const aVal = compareValue(aIdx, year);
      const bVal = compareValue(bIdx, year);
      const aPrev = compareValue(aIdx, year - 1);
      const bPrev = compareValue(bIdx, year - 1);
      const showVal = (value: number | undefined) =>
        value === undefined ? '未取得' : `${fmtValue(value)}${ind.unit}`;
      const showDiff = (value: number | undefined, prev: number | undefined) =>
        value === undefined || prev === undefined ? '未取得' : `${value - prev >= 0 ? '+' : ''}${fmtValue(value - prev)}${ind.unit}`;
      const compareTable = makeTable(['項目', data.prefectures[aIdx] ?? '未確認', data.prefectures[bIdx] ?? '未確認']);
      const compareRows: Array<[string, string, string]> = [
        [`値（${year}${ind.cycle}）`, showVal(aVal), showVal(bVal)],
        ['順位（値の大きい順）', rankOf(aIdx), rankOf(bIdx)],
        [`前年値（${year - 1}${ind.cycle}）`, showVal(aPrev), showVal(bPrev)],
        ['前年との差（計算値）', showDiff(aVal, aPrev), showDiff(bVal, bPrev)],
      ];
      for (const [label, aText, bText] of compareRows) {
        const tr = el('tr');
        tr.append(el('td', '', label), el('td', 'num', aText), el('td', 'num', bText));
        compareTable.tbody.append(tr);
      }
      const gap = aVal !== undefined && bVal !== undefined
        ? `差（A−B・計算値）：${aVal - bVal >= 0 ? '+' : ''}${fmtValue(aVal - bVal)}${ind.unit}`
          + (bVal !== 0 ? `／倍率（A÷B・計算値）：${fmtValue(aVal / bVal)}倍` : '／倍率は分母が0のため表示しません')
        : '差・倍率：どちらかの値が未取得のため表示しません';
      compareHost.replaceChildren(
        el('h3', '', `2つの都道府県を比較：${ind.name}（${year}${ind.cycle}）`),
        compareTable.wrap, el('p', 'meta', gap));
      summary.textContent = `${ind.name}：${year}${ind.cycle}の都道府県別データ ${rows.length}件（単位：${ind.unit || 'なし'}、出典統計：${ind.stat}）`;
      tbody.replaceChildren();
      rows.forEach((row, i) => {
        const pref = data.prefectures[row[1]] ?? '未確認';
        if (q && !pref.includes(q)) return;
        const tr = el('tr');
        tr.append(el('td', 'num', String(i + 1)), el('td', '', pref),
          el('td', 'num', fmtValue(row[3])), el('td', '', ind.unit || '—'),
          el('td', '', `${row[2]}${ind.cycle}`), el('td', '', ind.stat));
        tbody.append(tr);
      });
      if (!tbody.children.length) {
        const tr = el('tr');
        const td = el('td', '', '該当するデータがありません（未取得の年・都道府県は表示しません）。');
        td.colSpan = 6;
        tr.append(td);
        tbody.append(tr);
      }
    };
    indicatorSelect.addEventListener('change', () => { fillYears(); draw(); });
    yearSelect.addEventListener('change', draw);
    search.addEventListener('input', draw);
    prefA.addEventListener('change', draw);
    prefB.addEventListener('change', draw);
    fillYears();
    draw();
    body.replaceChildren(controls, compareControls, compareHost, summary, wrap, metaBox(data.meta));
  }).catch((error: unknown) => { body.replaceChildren(errorBox(error)); });
  return section;
}

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域経済分析（都道府県別統計）'), notice(),
    el('p', '', 'e-Stat統計ダッシュボードの公表統計から、県民経済計算・経済センサスなどの都道府県別経済統計と、国内銀行貸出残高・郵便貯金残高・保険普及率などの金融・保険統計を収録しています。指標と年を選ぶと47都道府県を値の大きい順に表示します。調査年・単位は指標ごとに異なり、古い最新年の指標はそのまま表示します（推計で補完しません）。'),
    regionalSection('regional', '都道府県別経済統計'),
    regionalSection('regionalFinance', '都道府県別金融・保険統計'));
  root.replaceChildren(page);
}

function renderNational(): void {
  const page = el('section', '');
  page.append(el('h1', '', '全国金融・物価・GDP指標'), notice(),
    el('p', '', '日本銀行・総務省統計局・内閣府の公表統計から、マネタリーベース、マネーストック、銀行貸出、コールレート、ドル・円相場（月末）、消費者物価指数（2020年基準）、GDP（2020年基準・季節調整値）の月次・四半期推移を収録しています。株価指数など第三者の権利が及ぶ可能性がある指標は収録していません。投資商品の売買を推奨するものではありません。'));
  const body = el('div', '');
  body.append(loadingBox('全国指標データを読み込んでいます…'));
  page.append(body);
  root.replaceChildren(page);

  void fetchDataset<NationalData>('national').then((data) => {
    const controls = el('div', 'controls');
    const indicatorSelect = el('select', 'input');
    indicatorSelect.setAttribute('aria-label', '指標');
    data.indicators.forEach((ind, i) => {
      indicatorSelect.append(new Option(`${ind.name}（${ind.unit || '単位なし'}・${ind.cycle}）`, String(i)));
    });
    const search = el('input', 'input');
    search.placeholder = '期間で検索（例：2026、2025-06、2026-Q）';
    search.setAttribute('aria-label', '期間で検索');
    controls.append(indicatorSelect, search);

    const summary = el('p', 'lead');
    const { wrap, tbody } = makeTable(['対象期間', '値', '前回との差（計算値）', '前年同期間との差・率（計算値）', '単位', '周期', '統計調査名']);
    const more = el('button', 'button secondary', 'もっと見る');
    more.type = 'button';
    const csvButton = el('button', 'button secondary', '表示中の指標をCSVで保存（出典付き）');
    csvButton.type = 'button';
    let shown = 60;
    let currentRows: NationalRow[] = [];
    let currentInd: Indicator | null = null;
    csvButton.addEventListener('click', () => {
      if (!currentInd) return;
      const ind = currentInd;
      const series = data.rows.filter((row) => row[0] === data.indicators.indexOf(ind));
      const prevOf = new Map(series.map((row, i) => [row[1], i > 0 ? (series[i - 1] as NationalRow)[2] : null]));
      const byPeriod = new Map(series.map((row) => [row[1], row[2]]));
      const yearAgo = (period: string) => byPeriod.get(`${Number(period.slice(0, 4)) - 1}${period.slice(4)}`);
      downloadCsv(`national-indicator-${todayString()}.csv`,
        ['指標名', '対象期間', '値', '前回との差（計算値）', '前年同期間との差（計算値）', '前年同期間比（%・計算値）', '単位', '周期', '統計調査名'],
        currentRows.map((row) => { const prev = prevOf.get(row[1]); const ya = yearAgo(row[1]); return [ind.name, row[1], row[2], prev === null || prev === undefined ? '' : Math.round((row[2] - prev) * 1000) / 1000, ya === undefined ? '未取得' : Math.round((row[2] - ya) * 1000) / 1000, ya === undefined || ya === 0 ? '未取得' : Math.round(((row[2] - ya) / Math.abs(ya)) * 10000) / 100, ind.unit, ind.cycle, ind.stat]; }),
        `${data.meta.source}／取得日：${data.meta.fetchedAt}／前回との差・前年同期間との差と率は公表値からの計算値です。前年同期間の公表値がない場合は未取得と表示します。投資商品の売買を推奨するものではありません。`);
    });

    const draw = () => {
      const idx = Number(indicatorSelect.value);
      const ind = data.indicators[idx] as Indicator;
      const q = search.value.trim();
      const rows = data.rows
        .filter((row) => row[0] === idx && (!q || row[1].includes(q)))
        .slice().reverse();
      const series = data.rows.filter((row) => row[0] === idx);
      const prevOf = new Map(series.map((row, i) => [row[1], i > 0 ? (series[i - 1] as NationalRow)[2] : null]));
      const byPeriod = new Map(series.map((row) => [row[1], row[2]]));
      currentRows = rows; currentInd = ind;
      const latest = series.at(-1);
      summary.textContent = latest
        ? `${ind.name}：最新は${latest[1]}の${fmtValue(latest[2])}${ind.unit}（出典統計：${ind.stat}）／ 該当${fmt.format(rows.length)}件中${Math.min(shown, rows.length)}件を表示（新しい順）`
        : `${ind.name}：データ未取得`;
      tbody.replaceChildren();
      for (const row of rows.slice(0, shown)) {
        const tr = el('tr');
        const prev = prevOf.get(row[1]);
        const diff = prev === null || prev === undefined ? '—' : `${row[2] - prev >= 0 ? '+' : ''}${fmtValue(Math.round((row[2] - prev) * 1000) / 1000)}`;
        const ya = byPeriod.get(`${Number(row[1].slice(0, 4)) - 1}${row[1].slice(4)}`);
        const yoy = ya === undefined ? '未取得'
          : `${row[2] - ya >= 0 ? '+' : ''}${fmtValue(Math.round((row[2] - ya) * 1000) / 1000)}`
            + (ya === 0 ? '（率は分母が0のため表示しません）'
              : `（${row[2] - ya >= 0 ? '+' : ''}${fmtValue(Math.round(((row[2] - ya) / Math.abs(ya)) * 10000) / 100)}%）`);
        tr.append(el('td', '', row[1]), el('td', 'num', fmtValue(row[2])), el('td', 'num', diff),
          el('td', 'num', yoy),
          el('td', '', ind.unit || '—'), el('td', '', ind.cycle), el('td', '', ind.stat));
        tbody.append(tr);
      }
      if (!rows.length) {
        const tr = el('tr');
        const td = el('td', '', '該当する期間のデータがありません（未取得の期間は表示しません）。');
        td.colSpan = 7;
        tr.append(td);
        tbody.append(tr);
      }
      more.style.display = rows.length > shown ? '' : 'none';
    };
    indicatorSelect.addEventListener('change', () => { shown = 60; draw(); });
    search.addEventListener('input', () => { shown = 60; draw(); });
    more.addEventListener('click', () => { shown += 120; draw(); });
    draw();
    body.replaceChildren(controls, summary, csvButton, wrap, more, metaBox(data.meta));
  }).catch((error: unknown) => { body.replaceChildren(errorBox(error)); });
}

function renderMarkets(): void {
  const page = el('section', '');
  page.append(el('h1', '', '金融情報（国債金利）'), notice(),
    el('p', '', '財務省「国債金利情報」の日次データです。流通市場における固定利付国債の実勢価格に基づく主要年限ごとの半年複利利回り（単位：%）を表示します。投資商品の売買を推奨するものではありません。'));
  const body = el('div', '');
  body.append(loadingBox('国債金利データを読み込んでいます…'));
  page.append(body);
  root.replaceChildren(page);

  void fetchDataset<JgbData>('jgb').then((data) => {
    const latest = data.rows[data.rows.length - 1] as JgbRow;
    const latestCard = el('div', 'card');
    latestCard.append(el('h3', '', `最新の年限別利回り（${latest[0]}、単位：%）`));
    const latestTable = makeTable(['年限', ...data.tenors.map((t) => `${t}年`)]);
    const tr = el('tr');
    tr.append(el('td', '', '利回り'));
    for (let i = 0; i < data.tenors.length; i++) {
      const value = latest[i + 1] as number | null;
      tr.append(el('td', 'num', value === null || value === undefined ? '—' : value.toFixed(3)));
    }
    latestTable.tbody.append(tr);
    latestCard.append(latestTable.wrap);

    // 利回りの変化と年限間スプレッド（公表値からの計算値。売買推奨はしません）
    const tenorValue = (row: JgbRow | undefined, tenor: number): number | null => {
      if (!row) return null;
      const idx = data.tenors.indexOf(tenor);
      const value = idx >= 0 ? row[idx + 1] : null;
      return typeof value === 'number' ? value : null;
    };
    const rowOnOrBefore = (date: string): JgbRow | undefined =>
      [...data.rows].reverse().find((row) => row[0] <= date);
    const shiftDate = (date: string, months: number): string => {
      const d = new Date(`${date}T00:00:00Z`);
      d.setUTCMonth(d.getUTCMonth() + months);
      return d.toISOString().slice(0, 10);
    };
    const prevRow = data.rows[data.rows.length - 2] as JgbRow | undefined;
    const monthRow = rowOnOrBefore(shiftDate(latest[0], -1));
    const yearRow = rowOnOrBefore(shiftDate(latest[0], -12));
    const diffText = (now: number | null, before: number | null): string =>
      now === null || before === null ? '未取得'
        : `${now - before >= 0 ? '+' : ''}${(now - before).toFixed(3)}`;
    const changeCard = el('div', 'card');
    changeCard.append(el('h3', '', '利回りの変化（計算値・単位：%ポイント）'),
      el('p', 'meta', `最新 ${latest[0]} と、前営業日 ${prevRow?.[0] ?? '未取得'}、約1か月前 ${monthRow?.[0] ?? '未取得'}、約1年前 ${yearRow?.[0] ?? '未取得'} の公表利回りとの差です。将来の金利を予測するものではなく、投資商品の売買推奨はしません。`));
    const changeTable = makeTable(['年限', '最新（%）', '前営業日との差', '約1か月前との差', '約1年前との差']);
    for (const tenor of [2, 5, 10, 20, 30]) {
      const now = tenorValue(latest, tenor);
      const tr2 = el('tr');
      tr2.append(el('td', '', `${tenor}年`),
        el('td', 'num', now === null ? '未取得' : now.toFixed(3)),
        el('td', 'num', diffText(now, tenorValue(prevRow, tenor))),
        el('td', 'num', diffText(now, tenorValue(monthRow, tenor))),
        el('td', 'num', diffText(now, tenorValue(yearRow, tenor))));
      changeTable.tbody.append(tr2);
    }
    changeCard.append(changeTable.wrap);
    const spread = (row: JgbRow | undefined, long: number, short: number): string => {
      const l = tenorValue(row, long);
      const s2 = tenorValue(row, short);
      return l === null || s2 === null ? '未取得' : `${(l - s2).toFixed(3)}%ポイント`;
    };
    changeCard.append(el('p', 'meta',
      `年限間スプレッド（計算値）：10年−2年は最新 ${spread(latest, 10, 2)}（約1年前 ${spread(yearRow, 10, 2)}）、30年−10年は最新 ${spread(latest, 30, 10)}（約1年前 ${spread(yearRow, 30, 10)}）。`));

    const controls = el('div', 'controls');
    const search = el('input', 'input');
    search.placeholder = '日付で検索（例：2026-12、2025）';
    search.setAttribute('aria-label', '日付で検索');
    const tenorSelect = el('select', 'input');
    tenorSelect.setAttribute('aria-label', '年限');
    tenorSelect.append(new Option('年限：すべて表示', '-1'));
    data.tenors.forEach((tenor, i) => {
      tenorSelect.append(new Option(`${tenor}年物だけ表示`, String(i)));
    });
    controls.append(search, tenorSelect);

    const summary = el('p', 'lead');
    const tableHost = el('div', '');
    const more = el('button', 'button secondary', 'もっと見る');
    more.type = 'button';
    let shown = 60;

    const draw = () => {
      const q = search.value.trim();
      const tenorIdx = Number(tenorSelect.value);
      const filtered = data.rows.filter((row) => !q || row[0].includes(q)).slice().reverse();
      summary.textContent = `該当 ${fmt.format(filtered.length)}件（全${fmt.format(data.rows.length)}件中）／ ${Math.min(shown, filtered.length)}件を表示（新しい順、単位：%）`;
      const headers = tenorIdx >= 0
        ? ['基準日', `${data.tenors[tenorIdx]}年`]
        : ['基準日', ...data.tenors.map((t) => `${t}年`)];
      const { wrap, tbody } = makeTable(headers);
      for (const row of filtered.slice(0, shown)) {
        const rowTr = el('tr');
        rowTr.append(el('td', '', row[0]));
        const indexes = tenorIdx >= 0 ? [tenorIdx] : data.tenors.map((_, i) => i);
        for (const i of indexes) {
          const value = row[i + 1] as number | null;
          rowTr.append(el('td', 'num', value === null || value === undefined ? '—' : value.toFixed(3)));
        }
        tbody.append(rowTr);
      }
      if (!filtered.length) {
        const emptyTr = el('tr');
        const td = el('td', '', '該当する日付のデータがありません。');
        td.colSpan = headers.length;
        emptyTr.append(td);
        tbody.append(emptyTr);
      }
      tableHost.replaceChildren(wrap);
      more.style.display = filtered.length > shown ? '' : 'none';
    };
    search.addEventListener('input', () => { shown = 60; draw(); });
    tenorSelect.addEventListener('change', () => { shown = 60; draw(); });
    more.addEventListener('click', () => { shown += 120; draw(); });
    draw();
    body.replaceChildren(latestCard, changeCard, controls, summary, tableHost, more, metaBox(data.meta));
  }).catch((error: unknown) => { body.replaceChildren(errorBox(error)); });
}

function renderFunding(): void {
  const page = el('section', '');
  page.append(el('h1', '', '資金調達情報'), notice(),
    el('p', '', '融資・出資・保証・補助金の違いを比較し、制度の詳細は公式ページで確認できるように整理します。比較表は一般的な整理で、特定の調達方法を推奨するものではありません。融資の承認や補助金の採択を保証しません。'));
  const controls = el('div', 'controls');
  const search = el('input', 'input');
  search.placeholder = '資金調達で検索（例：融資）';
  search.setAttribute('aria-label', '資金調達で検索');
  const kindSelect = el('select', 'input');
  kindSelect.setAttribute('aria-label', '調達の種類');
  kindSelect.append(new Option('種類：すべて', ''));
  for (const kind of [...new Set(FUNDING.map((item) => item.kind))]) {
    kindSelect.append(new Option(`種類：${kind}`, kind));
  }
  controls.append(search, kindSelect);
  const summary = el('p', 'lead');
  const compare = makeTable(['名称', '種類', '返済・自己負担', '審査・判断', '公式']);
  const list = el('div', 'card-grid');
  const sources = sourceCards();
  const draw = () => {
    const q = search.value.trim();
    const items = FUNDING.filter((item) =>
      (!kindSelect.value || item.kind === kindSelect.value)
      && (!q || item.name.includes(q) || item.summary.includes(q) || item.kind.includes(q)));
    summary.textContent = `該当 ${items.length}件（全${FUNDING.length}件中）／確認日：2026-12-20・公式情報で確認。条件は改定されるため申込み前に公式ページで確認してください。`;
    compare.tbody.replaceChildren();
    list.replaceChildren();
    for (const item of items) {
      const link = el('a', '', '公式で確認');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      const linkCell = el('td'); linkCell.append(link);
      const tr = el('tr');
      tr.append(el('td', '', item.name), el('td', '', item.kind),
        el('td', '', item.repay), el('td', '', item.check), linkCell);
      compare.tbody.append(tr);
      const card = el('article', 'card');
      const cardLink = el('a', 'button secondary', '公式ページを開く');
      cardLink.href = item.url; cardLink.target = '_blank'; cardLink.rel = 'noopener noreferrer';
      card.append(el('h3', '', item.name), el('p', 'meta', `種類：${item.kind}／${item.repay}`),
        el('p', '', item.summary),
        el('p', 'meta', `出典：${item.source}／確認日：2026-12-20／確認状態：公式情報で確認。条件は改定されるため、申込み前に公式ページで最新の内容を確認してください。`),
        cardLink);
      list.append(card);
    }
    if (!items.length) {
      const tr = el('tr');
      const td = el('td', '', '該当する項目がありません。条件を変えてください。');
      td.colSpan = 5;
      tr.append(td);
      compare.tbody.append(tr);
      list.append(el('p', '', '該当する項目がありません。'));
    }
    for (const card of Array.from(sources.children) as HTMLElement[]) {
      card.style.display = !q || (card.textContent ?? '').includes(q) ? '' : 'none';
    }
  };
  search.addEventListener('input', draw);
  kindSelect.addEventListener('change', draw);
  draw();
  page.append(controls, summary, el('h2', '', '資金調達の比較表'), compare.wrap,
    el('h2', '', '制度・方法の詳細'), list, sources);
  root.replaceChildren(page);
}

function renderBookmarks(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'ブックマーク・調査メモ'), notice(),
    el('p', '', 'ブックマークはこのブラウザ内にのみ保存されます。口座情報や資産情報は登録しないでください。'));
  const key = 'japan-finance-intelligence:bookmarks';
  let items = loadBookmarks();
  const card = el('div', 'card');
  const draw = () => {
    card.replaceChildren();
    if (!items.length) card.append(el('p', '', 'ブックマークはまだありません。'));
    for (const item of items) {
      const row = el('div', 'row task-row');
      const del = el('button', 'button secondary', '削除');
      del.type = 'button';
      del.addEventListener('click', () => {
        if (!window.confirm(`「${item.title}」を削除しますか？`)) return;
        items = items.filter((x) => x !== item);
        localStorage.setItem(key, JSON.stringify(items));
        draw();
      });
      row.append(el('span', '', `${item.title}／種類：${item.kind}／メモ：${item.note || '未入力'}`), del);
      card.append(row);
    }
  };
  draw();
  const form = el('form', 'form');
  const title = el('input', 'input'); title.required = true; title.placeholder = '制度・企業の名称';
  const kind = el('select', 'input');
  for (const k of ['補助金', '資金調達', '企業', '地域経済', 'その他']) {
    const opt = el('option', '', k); opt.value = k; kind.append(opt);
  }
  const note = el('input', 'input'); note.placeholder = 'メモ・公式URL';
  const add = el('button', 'button', '保存する'); add.type = 'submit';
  form.append(title, kind, note, add);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    items.unshift({ title: title.value.trim(), kind: kind.value, note: note.value.trim() });
    localStorage.setItem(key, JSON.stringify(items));
    draw();
    form.reset();
  });
  page.append(card, form);
  root.replaceChildren(page);
}

function renderAi(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'AI金融相談'), notice(),
    el('p', '', 'AIは金融機関の審査や専門家の判断を代替しません。存在しない補助金や金融制度を生成せず、根拠と出典を表示します。'));
  const form = el('form', 'form');
  const input = el('input', 'input');
  input.required = true;
  input.placeholder = '相談を入力（例：設備投資に使える補助金を探したい）';
  input.setAttribute('aria-label', '金融の相談');
  const button = el('button', 'button', '案内文を作成'); button.type = 'submit';
  const result = el('div', 'card');
  result.append(el('p', '', '相談を入力すると、確認項目の整理と、ブラウザ版AIへ貼り付けるための指示文を作成します。'));
  form.append(input, button);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const q = input.value.trim();
    result.replaceChildren(
      el('h3', '', '確認項目の整理（AI参考・未確認）'),
      el('p', '', `相談内容：${q}`),
      el('p', '', '確認すること：事業分野、所在地、企業規模、創業年数、資金用途、希望調達額、申請時期、制度の利用条件と公募期間、公式窓口。'),
      el('p', 'meta', '以下の指示文をブラウザ版AIに貼り付けると、候補整理の補助に使えます。採択や融資承認を保証させないでください。'),
      el('p', '', `次の金融相談について、資金調達方法と確認項目の整理だけを行ってください。存在しない制度を作らず、採択・融資承認を保証せず、公式情報で確認すべき点を明示してください。相談：${q}`),
    );
  });
  page.append(form, result);
  root.replaceChildren(page);
}

function renderSources(): void {
  const page = el('section', '');
  page.append(el('h1', '', 'データソース・更新状況'), notice(),
    el('p', '', '利用条件が確認できる公式・公開データだけを実データとして収録しています。利用条件が不明なデータは取り込まず、公式ページへのリンクに留めます。'));
  const body = el('div', '');
  body.append(loadingBox('データソース情報を読み込んでいます…'));
  page.append(body, el('h2', '', '公式ページへの案内（未収録）'), sourceCards());
  root.replaceChildren(page);
  void fetchData<MetaData>('meta').then((meta) => {
    body.replaceChildren();
    body.append(el('p', 'lead',
      `実データ合計 ${fmt.format(meta.totalCount)}件（${meta.fetchedAt}取得）。静的データのため、最新情報は各公式ページで確認してください。`));
    for (const ds of meta.datasets) {
      body.append(el('h3', '', ds.label), metaBox(ds));
    }
  }).catch((error: unknown) => { body.replaceChildren(errorBox(error)); });
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは禁止し、無料枠を超えた場合は処理を停止します。'),
    el('p', '', '実データは、利用条件が確認できる公式・公開データ（Jグランツ補助金情報取得API、e-Stat統計ダッシュボードWebAPI、財務省「国債金利情報」CSV）から取得し、出典・取得日・対象期間・利用条件を表示します。全国金融・物価・GDP指標と都道府県別金融・保険統計も統計ダッシュボード経由の公表統計です。株価指数など第三者の権利が及ぶ可能性がある指標は収録しません。未確認・未取得の項目はそのまま表示し、数値を推測で補完しません。'),
    el('p', '', '補助金の採択・融資の承認を保証する表現や、投資商品の売買推奨はしません。投資助言・融資仲介・出資募集などの規制対象サービスは、法的要件を確認するまで実装しません。'),
    el('p', '', '公開情報とAI推定情報を区別し、古い情報には取得日・対象年を表示します。'));
  root.replaceChildren(page);
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/deadlines')) renderDeadlines();
  else if (hash.startsWith('#/subsidies')) renderSubsidies();
  else if (hash.startsWith('#/funding')) renderFunding();
  else if (hash.startsWith('#/markets')) renderMarkets();
  else if (hash.startsWith('#/national')) renderNational();
  else if (hash.startsWith('#/regions')) renderRegions();
  else if (hash.startsWith('#/bookmarks')) renderBookmarks();
  else if (hash.startsWith('#/ai')) renderAi();
  else if (hash.startsWith('#/sources')) renderSources();
  else if (hash.startsWith('#/about')) renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();
