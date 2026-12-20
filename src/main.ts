import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) throw new Error('#app が見つかりません');

const PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県'];
const SUBSIDIES = ['中小企業向け支援','スタートアップ向け支援','創業支援','設備投資支援','IT導入支援','研究開発支援','省エネ・脱炭素支援','農業支援','海外展開支援','人材育成支援','雇用関連助成金','事業承継支援'];
const FUNDING = ['創業資金','銀行融資','公的融資制度','信用保証制度','ベンチャーキャピタル','エンジェル投資家','クラウドファンディング','地域金融機関','事業承継資金','設備投資資金'];
const MARKETS = ['金利動向','政策金利','為替情報','国債関連情報','株式市場の公開情報','債券市場の公開情報','銀行貸出動向','金融政策','金融統計','地域金融の動向'];

const SOURCES = [
  { name: '中小企業庁', url: 'https://www.chusho.meti.go.jp/', note: '補助金・支援制度の公式情報' },
  { name: '日本政策金融公庫', url: 'https://www.jfc.go.jp/', note: '公的融資制度の公式情報' },
  { name: '日本銀行', url: 'https://www.boj.or.jp/', note: '金融政策・金融統計' },
  { name: 'e-Stat', url: 'https://www.e-stat.go.jp/', note: '経済統計' },
];

interface Bookmark { title: string; kind: string; note: string }

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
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
    <p>開発・運用は完全無料です。出典・更新日時を表示します。</p>
  </footer>`;
const rootElement = app.querySelector<HTMLElement>('#page-root');
if (!rootElement) throw new Error('#page-root が見つかりません');
const root: HTMLElement = rootElement;

function notice(): HTMLElement {
  return el('p', 'lead', '公開情報を中心に扱い、非公開の財務情報や個人の口座・資産情報は収集しません。補助金の採択や融資の承認を保証しません。投資商品の売買推奨はしません。');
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
    card.append(el('h3', '', source.name), el('p', '', source.note), el('p', 'meta', '取得状況：公式ページへのリンク（自動取得は利用条件確認後に段階実装）'), link);
    grid.append(card);
  }
  return grid;
}

function renderHome(): void {
  const page = el('section', '');
  page.append(el('h1', '', '日本のお金の流れと経済の動きを、見える化する'), notice());
  const grid = el('div', 'card-grid');
  const cards: Array<[string, string, string]> = [
    ['補助金・助成金検索', '支援制度の種類と公式情報への案内', '#/subsidies'],
    ['資金調達情報', '融資・投資・創業資金の案内', '#/funding'],
    ['金融情報', '金利・為替・金融統計の案内', '#/markets'],
    ['地域経済分析', '47都道府県の経済情報', '#/regions'],
    ['ブックマーク', '制度・企業を保存（このブラウザ内）', '#/bookmarks'],
    ['AI金融相談', '資金調達・補助金の整理補助', '#/ai'],
    ['データソース', '公的情報源と利用条件', '#/sources'],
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

function categorySearch(title: string, lead: string, items: string[], placeholder: string): void {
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
    for (const item of items.filter((i) => !q || i.includes(q))) {
      const card = el('article', 'card');
      card.append(el('h3', '', item), el('p', '', '制度・市場情報：未取得（公式ページで確認）'),
        el('p', 'meta', '出典・更新日時：未確認。終了した制度と募集中の制度を区別します。'));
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

function renderRegions(): void {
  const page = el('section', '');
  page.append(el('h1', '', '地域経済分析'), notice(),
    el('p', '', '地域経済の比較は公表統計に基づいて行い、実測値・推計値・予測値を区別します。'));
  const search = el('input', 'input');
  search.placeholder = '都道府県名で検索';
  search.setAttribute('aria-label', '都道府県名で検索');
  const list = el('div', 'card-grid');
  const draw = () => {
    list.replaceChildren();
    for (const pref of PREFECTURES.filter((p) => p.includes(search.value.trim()))) {
      const card = el('article', 'card');
      card.append(el('h3', '', pref), el('p', '', '企業数・雇用・産業構造などの経済情報：未取得（公式ページで確認）'));
      list.append(card);
    }
    if (!list.children.length) list.append(el('p', '', '該当する都道府県がありません。'));
  };
  search.addEventListener('input', draw);
  draw();
  page.append(search, list);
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
    el('p', '', 'gBizINFO、法人番号公表サイト、Jグランツ、日本銀行などの公的情報を優先して調査します。利用規約・ライセンス・商用利用可否を確認してから利用します。'),
    sourceCards());
  root.replaceChildren(page);
}

function renderAbout(): void {
  const page = el('section', '');
  page.append(el('h1', '', '運用方針'),
    el('p', 'lead', '開発・運用は完全無料です。有料API・従量課金・自動アップグレード・自動チャージは禁止し、無料枠を超えた場合は処理を停止します。'),
    el('p', '', '投資助言・融資仲介・出資募集などの規制対象サービスは、法的要件を確認するまで実装しません。'),
    el('p', '', '公開情報とAI推定情報を区別し、古い情報には注意表示を付けます。'));
  root.replaceChildren(page);
}

function route(): void {
  const hash = location.hash;
  if (hash.startsWith('#/subsidies')) categorySearch('補助金・助成金検索', '申請条件・対象者・補助率・上限額・公募期間は公式情報で確認してください。', SUBSIDIES, '支援制度で検索（例：創業）');
  else if (hash.startsWith('#/funding')) categorySearch('資金調達情報', '資金調達方法の特徴・利用条件・必要書類・公式窓口を整理します。', FUNDING, '資金調達で検索（例：融資）');
  else if (hash.startsWith('#/markets')) categorySearch('金融情報・金融市場分析', 'リアルタイムデータが無料で利用できない場合は、公式の公開統計や定期更新データを優先します。', MARKETS, '金融情報で検索（例：金利）');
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
