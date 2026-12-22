import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
const meta = JSON.parse(readFileSync(new URL('../public/data/meta.json', import.meta.url), 'utf8'));
function loadDataset(key) {
  const ds = meta.datasets.find((d) => d.key === key);
  const parts = ds.files.map((f) => JSON.parse(readFileSync(new URL(`../public/data/${f}`, import.meta.url), 'utf8')));
  return { ...parts[0], rows: parts.flatMap((part) => part.rows) };
}
const subsidies = loadDataset('subsidies');
const regional = loadDataset('regional');
const jgb = loadDataset('jgb');
const national = loadDataset('national');
const regionalFinance = loadDataset('regionalFinance');

test('未確認と未取得の表示がある', () => {
  assert.match(main, /未確認/);
  assert.match(main, /未取得/);
});

test('公的情報源リンクがある', () => {
  assert.match(main, /chusho\.meti\.go\.jp/);
  assert.match(main, /boj\.or\.jp/);
  assert.match(main, /jgrants-portal\.go\.jp/);
});

test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});

test('採択・融資承認の保証や投資推奨をしない', () => {
  assert.match(main, /採択や融資の承認を保証しません/);
  assert.match(main, /売買推奨はしません/);
});

test('実データが数千件以上収録されている', () => {
  assert.ok(meta.totalCount >= 10000, `total=${meta.totalCount}`);
  assert.equal(subsidies.rows.length, subsidies.meta.count);
  assert.ok(subsidies.rows.length >= 3000);
  assert.equal(regional.rows.length, regional.meta.count);
  assert.ok(regional.rows.length >= 10000);
  assert.equal(regional.prefectures.length, 47);
  assert.ok(regional.indicators.length >= 15);
  assert.equal(jgb.rows.length, jgb.meta.count);
  assert.ok(jgb.rows.length >= 2000);
  assert.equal(jgb.tenors.length, 15);
  assert.equal(national.rows.length, national.meta.count);
  assert.ok(national.rows.length >= 4000);
  assert.ok(national.indicators.length >= 15);
  assert.equal(regionalFinance.rows.length, regionalFinance.meta.count);
  assert.ok(regionalFinance.rows.length >= 5000);
  assert.equal(regionalFinance.prefectures.length, 47);
  assert.ok(regionalFinance.indicators.length >= 10);
  assert.equal(meta.totalCount,
    subsidies.rows.length + regional.rows.length + jgb.rows.length
    + national.rows.length + regionalFinance.rows.length);
});

test('全国指標の期間と値は妥当', () => {
  for (const row of national.rows) {
    assert.match(row[1], /^\d{4}-(0[1-9]|1[0-2]|Q[1-4])$/);
    assert.ok(Number.isFinite(row[2]));
    assert.ok(row[0] >= 0 && row[0] < national.indicators.length);
  }
  assert.doesNotMatch(JSON.stringify(national.indicators), /日経平均|TOPIX/);
});

test('都道府県別金融・保険統計の値は数値で都道府県範囲内', () => {
  for (const row of regionalFinance.rows) {
    assert.ok(row[1] >= 0 && row[1] < 47);
    assert.ok(Number.isFinite(row[3]));
    assert.ok(row[2] >= 2005 && row[2] <= 2100);
  }
});

test('各データに出典・取得日・利用条件がある', () => {
  for (const ds of meta.datasets) {
    assert.ok(ds.source.length > 0, ds.key);
    assert.match(ds.fetchedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(ds.license.length > 0, ds.key);
    assert.match(ds.licenseUrl, /^https:\/\//);
    assert.match(ds.sourceUrl, /^https:\/\//);
  }
});

test('補助金データにタイトルと募集期間がある', () => {
  const withTitle = subsidies.rows.filter((r) => r[1].length > 0).length;
  assert.equal(withTitle, subsidies.rows.length);
  const withPeriod = subsidies.rows.filter((r) => r[5] && r[6]).length;
  assert.ok(withPeriod / subsidies.rows.length > 0.9);
});

test('地域統計の値は数値で都道府県範囲内', () => {
  for (const row of regional.rows) {
    assert.ok(row[1] >= 0 && row[1] < 47);
    assert.ok(Number.isFinite(row[3]));
    assert.ok(row[2] >= 2005 && row[2] <= 2100);
  }
});

test('締切カレンダー・地域比較・利回り変化がある', () => {
  assert.match(main, /補助金締切カレンダー/);
  assert.match(main, /残り日数/);
  assert.match(main, /開始前（今後開始予定）/);
  assert.match(main, /2つの都道府県を比較/);
  assert.match(main, /前年との差（計算値）/);
  assert.match(main, /約1年前との差/);
  assert.match(main, /10年−2年/);
  // 対象地域は複合表記の構成要素で判定し、都道府県選択時は全国対象を含む
  assert.match(main, /subsidyAreaMatches/);
  assert.match(main, /全国対象を含む/);
});

test('出典付きCSV保存と前回との差がある', () => {
  assert.match(main, /絞り込み結果をCSVで保存（出典付き）/);
  assert.match(main, /表示中の指標をCSVで保存（出典付き）/);
  assert.match(main, /前回との差（計算値）/);
  assert.match(main, /採択を保証するものではありません。申請前に公式の公募要領で確認/);
});

test('資金調達比較・前年同期間比・締切保存がある', () => {
  assert.match(main, /資金調達の比較表/);
  assert.match(main, /特定の調達方法を推奨するものではありません/);
  assert.match(main, /種類：すべて/);
  assert.match(main, /前年同期間との差・率（計算値）/);
  assert.match(main, /前年同期間の公表値がない場合は未取得/);
  assert.match(main, /締切をカレンダー形式（\.ics）で保存/);
  assert.match(main, /BEGIN:VCALENDAR/);
  assert.match(main, /補助金締切：/);
});
