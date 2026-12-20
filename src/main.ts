import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

interface FundingItem { name: string; summary: string; source: string; url: string }
// 各カテゴリは公式ページで内容を確認済み（確認日：2026-12-20）。条件は改定されるため最新は公式ページで確認すること。
const FUNDING: FundingItem[] = [
  { name: '創業資金', summary: '日本政策金融公庫「新規開業・スタートアップ支援資金」は、新たに事業を始める方または事業開始後おおむね7年以内の方を対象に、設備資金と運転資金を融資する制度です。融資限度額は7,200万円、返済期間は設備資金20年以内・運転資金10年以内（据置期間は各5年以内）と公表されています。審査の結果、希望に沿えない場合があることも明記されています。', source: '日本政策金融公庫「新規開業・スタートアップ支援資金」', url: 'https://www.jfc.go.jp/n/finance/search/01_sinkikaigyou_m.html' },
  { name: '銀行融資', summary: '金融機関は、借り手の状況をきめ細かく把握し、円滑な資金供給や貸付けの条件変更等に努めることが求められています（金融庁の監督指針）。借入れや返済で取引金融機関との間に困りごとがある場合は、財務局・財務事務所の「中小企業等金融円滑化相談窓口」や、経済産業局の「経営改善・資金繰り相談窓口」へ相談できます。融資の可否・条件は各金融機関の審査によります。', source: '金融庁「中小・地域金融機関向けの総合的な監督指針」', url: 'https://www.fsa.go.jp/common/law/guide/chusho/02d.html' },
  { name: '公的融資制度', summary: '日本政策金融公庫の中小企業事業は、中小企業者への長期資金を主に取り扱い、短期の運転資金は取り扱っていません。目的別の制度として、省力化支援資金、スタートアップ支援資金、BCP資金、中小企業経営力強化資金、事業承継・集約・活性化支援資金などが公式ページに掲載されています。制度ごとに限度額・利率・返済期間が異なります。', source: '日本政策金融公庫「事業資金 中小企業の方【中小企業事業】」', url: 'https://www.jfc.go.jp/n/finance/search/index_c.html' },
  { name: '信用保証制度', summary: '中小企業が金融機関から融資を受ける際、信用保証協会が債務保証をする制度です。窓口は金融機関、または各都道府県等の信用保証協会です。創業関連保証は事業を営む前でも利用でき、信用保証協会による100％保証で最大3,500万円の資金調達が可能と経済産業省が公表しています。', source: '中小企業庁「信用保証協会について」／経済産業省「創業期に利用可能な信用保証制度について」', url: 'https://www.chusho.meti.go.jp/faq/faq/faq20_hoshou.html' },
  { name: 'ベンチャーキャピタル', summary: 'ベンチャーキャピタルは、成長が見込まれる企業へ出資する投資会社です。中小企業基盤整備機構は「起業支援ファンド」などのファンド出資事業を通じて、ベンチャーキャピタル等が運営するファンドへ出資し、国内のリスクマネー供給を後押ししています（2026年10月21日にも起業支援ファンドへの出資公表があります）。企業が直接受けるのは各ファンドからの投資で、投資可否は各ファンドの判断によります。', source: '中小企業基盤整備機構「起業支援ファンド」公表資料', url: 'https://www.smrj.go.jp/sme/funding/fund/news/fbrion0000001zma-att/qsktgp000000emup.pdf' },
  { name: 'エンジェル投資家', summary: 'エンジェル投資家は、創業期の企業へ個人で出資する投資家です。エンジェル税制は、スタートアップへ投資を行った個人投資家に対して税制上の優遇措置を行う制度で、起業特例・優遇措置A・優遇措置Bなどがあります。利用には、スタートアップが都道府県等へ確認申請を行い、交付された確認書を投資家が確定申告で提出する手続きが必要です。', source: '経済産業省「エンジェル税制」', url: 'https://www.meti.go.jp/policy/newbusiness/angeltax/index.html' },
  { name: 'クラウドファンディング', summary: '株式投資型クラウドファンディングは、新規・成長企業がインターネットを通じて多くの人から少額ずつ資金を集める仕組みで、2015年に導入されました。日本証券業協会の2025年2月の規則改正資料では、発行総額上限の引上げ（1億円から5億円）と、投資上限の柔軟化（50万円、または年収・純資産に応じた設定で上限200万円）が示されています。取り扱う業者は金融商品取引業者としての登録と協会規則の遵守が必要です。', source: '日本証券業協会「株式投資型クラウドファンディング業務に関する規則の一部改正について」（2025年2月25日）', url: 'https://www.jsda.or.jp/about/public/kekka/files/20250225_cf_PCkekka_sankou.pdf' },
  { name: '地域金融機関', summary: '地域金融機関には、地域密着型金融の担い手として、資金供給者としての役割だけでなく、顧客企業へのコンサルティング機能の発揮や、地域経済の活性化への貢献が期待されています（金融庁の監督指針）。地域の中小企業等の経営改善・事業再生支援も、資金繰り支援にとどまらず実情に応じて行うことが求められています。', source: '金融庁「中小・地域金融機関向けの総合的な監督指針」', url: 'https://www.fsa.go.jp/common/law/guide/chusho/02d.html' },
  { name: '事業承継資金', summary: '日本政策金融公庫「事業承継・集約・活性化支援資金」（中小企業事業）は、事業の譲渡、株式の譲渡、合併などにより事業や企業を承継・集約する中小企業者の資金調達を支援する制度です。直接貸付の融資限度額は14億4千万円、返済期間は設備資金20年以内・運転資金10年以内（据置期間は各5年以内）と公表されています。申込みは日本公庫各支店の中小企業事業の窓口です。', source: '日本政策金融公庫「事業承継・集約・活性化支援資金」', url: 'https://www.jfc.go.jp/n/finance/search/jigyoukeisyou_t.html' },
  { name: '設備投資資金', summary: '設備投資の支援策の一例として「中小企業省力化投資補助金（一般型）」があります。人手不足に悩む中小企業等が、IoT・ロボット等の人手不足解消に効果があるデジタル技術等を活用した設備を導入する経費の一部を補助する制度で、補助上限額は従業員数に応じて750万円から8,000万円（条件により最大1億円）、補助率は中小企業1/2などが公表されています。申請にはGビズIDプライムアカウントが必要です。公募時期・要件は公式ページで確認してください。', source: '中小企業省力化投資補助金（一般型）公式ページ', url: 'https://shoryokuka.smrj.go.jp/ippan/' },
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

app.innerHTML = `
  <header class="site-header">
    <div class="site-header-inner">
      <a class="site-logo" href="#/">JAPAN FINANCE INTELLIGENCE</a>
      <nav class="site-nav" aria-label="メインナビゲーション">
        <a href="#/">トップ</a>
        <a href="#/subsidies">補助金・助成金</a>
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
    ['資金調達情報', '融資・投資・創業資金の案内（制度詳細は公式ページで確認）', '#/funding'],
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
    areaSelect.append(new Option('対象地域：すべて', ''));
    for (const area of data.areas) areaSelect.append(new Option(area, area));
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
    let shown = 100;

    const draw = () => {
      const q = search.value.trim();
      const filtered = data.rows.filter((row) => {
        const title = row[1];
        const institution = data.institutions[row[8]] ?? '';
        if (q && !title.includes(q) && !institution.includes(q)) return false;
        if (areaSelect.value && data.areas[row[2]] !== areaSelect.value) return false;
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
    body.replaceChildren(controls, summary, wrap, more, metaBox(data.meta));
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
    fillYears();
    draw();
    body.replaceChildren(controls, summary, wrap, metaBox(data.meta));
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
    const { wrap, tbody } = makeTable(['対象期間', '値', '単位', '周期', '統計調査名']);
    const more = el('button', 'button secondary', 'もっと見る');
    more.type = 'button';
    let shown = 60;

    const draw = () => {
      const idx = Number(indicatorSelect.value);
      const ind = data.indicators[idx] as Indicator;
      const q = search.value.trim();
      const rows = data.rows
        .filter((row) => row[0] === idx && (!q || row[1].includes(q)))
        .slice().reverse();
      const latest = data.rows.filter((row) => row[0] === idx).at(-1);
      summary.textContent = latest
        ? `${ind.name}：最新は${latest[1]}の${fmtValue(latest[2])}${ind.unit}（出典統計：${ind.stat}）／ 該当${fmt.format(rows.length)}件中${Math.min(shown, rows.length)}件を表示（新しい順）`
        : `${ind.name}：データ未取得`;
      tbody.replaceChildren();
      for (const row of rows.slice(0, shown)) {
        const tr = el('tr');
        tr.append(el('td', '', row[1]), el('td', 'num', fmtValue(row[2])),
          el('td', '', ind.unit || '—'), el('td', '', ind.cycle), el('td', '', ind.stat));
        tbody.append(tr);
      }
      if (!rows.length) {
        const tr = el('tr');
        const td = el('td', '', '該当する期間のデータがありません（未取得の期間は表示しません）。');
        td.colSpan = 5;
        tr.append(td);
        tbody.append(tr);
      }
      more.style.display = rows.length > shown ? '' : 'none';
    };
    indicatorSelect.addEventListener('change', () => { shown = 60; draw(); });
    search.addEventListener('input', () => { shown = 60; draw(); });
    more.addEventListener('click', () => { shown += 120; draw(); });
    draw();
    body.replaceChildren(controls, summary, wrap, more, metaBox(data.meta));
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
    body.replaceChildren(latestCard, controls, summary, tableHost, more, metaBox(data.meta));
  }).catch((error: unknown) => { body.replaceChildren(errorBox(error)); });
}

function categorySearch(title: string, lead: string, items: FundingItem[], placeholder: string): void {
  const page = el('section', '');
  page.append(el('h1', '', title), notice(), el('p', '', lead));
  const search = el('input', 'input');
  search.placeholder = placeholder;
  search.setAttribute('aria-label', placeholder);
  const list = el('div', 'card-grid');
  const sources = sourceCards();
  const draw = () => {
    list.replaceChildren();
    const q = search.value.trim();
    for (const item of items.filter((i) => !q || i.name.includes(q) || i.summary.includes(q))) {
      const card = el('article', 'card');
      const link = el('a', 'button secondary', '公式ページを開く');
      link.href = item.url; link.target = '_blank'; link.rel = 'noopener noreferrer';
      card.append(el('h3', '', item.name), el('p', '', item.summary),
        el('p', 'meta', `出典：${item.source}／確認日：2026-12-20／確認状態：公式情報で確認。条件は改定されるため、申込み前に公式ページで最新の内容を確認してください。`),
        link);
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する項目がありません。'));
    for (const card of Array.from(sources.children) as HTMLElement[]) {
      card.style.display = !q || (card.textContent ?? '').includes(q) ? '' : 'none';
    }
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list, sources);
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
  if (hash.startsWith('#/subsidies')) renderSubsidies();
  else if (hash.startsWith('#/funding')) categorySearch('資金調達情報', '資金調達方法の特徴・利用条件・必要書類・公式窓口を整理します。制度の詳細は公式ページで確認してください。', FUNDING, '資金調達で検索（例：融資）');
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
