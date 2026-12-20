#!/usr/bin/env python3
"""公式・公開API/CSVから実データを取得し public/data/*.json を生成する。

データ源と利用条件（2026-12-20確認）:
- Jグランツ補助金情報取得API（デジタル庁）: 利用申請・認証なし、10回/秒まで。
  出典「出典：Jグランツ」表記と、政府・自治体が内容を保証しない旨の表示が必要。
  https://fs2.jgrants-portal.go.jp/API利用規約.pdf
- 統計ダッシュボード WebAPI（総務省統計局・e-Stat）: e-Stat利用規約
  （政府標準利用規約2.0準拠、出典記載で自由利用・商用可、加工時はその旨明記）。
  https://www.e-stat.go.jp/node/308
- 財務省「国債金利情報」CSV: 公共データ利用規約（第1.0版）PDL1.0、出典記載。
  https://www.mof.go.jp/about_mof/notice/index.html
- 全国金融・物価・GDP指標、都道府県別金融・保険統計も統計ダッシュボードWebAPI
  （日本銀行・総務省統計局・内閣府の公表統計）から取得する。日経平均株価・
  TOPIX・新発10年国債利回りは第三者の権利が及ぶ可能性があるため収録しない。
有料API・従量課金は使わない。数値は取得値のまま格納し、欠損は除外する。
"""
import csv
import io
import json
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "data"
JST = timezone(timedelta(hours=9))
FETCHED_AT = datetime.now(JST).strftime("%Y-%m-%d")
UA = {"User-Agent": "Mozilla/5.0 (JAPAN FINANCE INTELLIGENCE data fetch)"}

PREFECTURES = ['北海道','青森県','岩手県','宮城県','秋田県','山形県','福島県','茨城県','栃木県','群馬県','埼玉県','千葉県','東京都','神奈川県','新潟県','富山県','石川県','福井県','山梨県','長野県','岐阜県','静岡県','愛知県','三重県','滋賀県','京都府','大阪府','兵庫県','奈良県','和歌山県','鳥取県','島根県','岡山県','広島県','山口県','徳島県','香川県','愛媛県','高知県','福岡県','佐賀県','長崎県','熊本県','大分県','宮崎県','鹿児島県','沖縄県']


def get_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=90) as res:
        return res.read()


def get_json(url: str):
    return json.loads(get_bytes(url).decode("utf-8"))


def write_json(name: str, payload) -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    text = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    (OUT / name).write_text(text, encoding="utf-8")
    print(name, len(text.encode("utf-8")), "bytes")
    return len(text.encode("utf-8"))


MAX_PART_BYTES = 45000


def write_split(name: str, head: dict, rows: list) -> list[str]:
    """大きなJSONを分割して書く（push時のサイズ制限回避）。先頭ファイルにheadを含む。"""
    chunks, current, size = [], [], 0
    for row in rows:
        row_size = len(json.dumps(row, ensure_ascii=False).encode("utf-8")) + 1
        if current and size + row_size > MAX_PART_BYTES:
            chunks.append(current)
            current, size = [], 0
        current.append(row)
        size += row_size
    if current:
        chunks.append(current)
    files = []
    for i, chunk in enumerate(chunks, 1):
        filename = f"{name}-{i}.json"
        payload = {**head, "rows": chunk} if i == 1 else {"rows": chunk}
        write_json(filename, payload)
        files.append(filename)
    return files


def fetch_subsidies() -> dict:
    keywords = ["補助", "支援", "助成", "給付", "融資", "奨励", "補助金", "助成金",
                "創業", "設備投資", "IT導入", "事業承継", "省力化", "脱炭素",
                "賃上げ", "研究開発", "海外展開", "人材育成", "事業再構築", "販路開拓"]
    seen: dict[str, list] = {}
    for kw in keywords:
        q = urllib.parse.urlencode(
            {"keyword": kw, "sort": "created_date", "order": "DESC", "acceptance": "0"})
        data = get_json(f"https://api.jgrants-portal.go.jp/exp/v1/public/subsidies?{q}")
        for r in data.get("result", []):
            if r["id"] in seen:
                continue
            seen[r["id"]] = r
        print("jgrants", kw, "total", len(seen))
        time.sleep(0.3)  # 利用制限10回/秒を十分下回る
    # 繰り返しが多い項目は辞書化してファイルサイズを抑える
    def dictionary(values):
        uniq = sorted(set(values))
        return uniq, {v: i for i, v in enumerate(uniq)}

    def jst_date(value):
        if not value:
            return None
        dt = datetime.fromisoformat(value.replace("Z", "+00:00"))
        return dt.astimezone(JST).strftime("%Y-%m-%d")

    records = list(seen.values())
    areas, area_idx = dictionary([r.get("target_area_search") or "未確認" for r in records])
    employees, emp_idx = dictionary(
        [r.get("target_number_of_employees") or "未確認" for r in records])
    institutions, inst_idx = dictionary([r.get("institution_name") or "" for r in records])
    rows = [[
        r["id"], r.get("title") or "",
        area_idx[r.get("target_area_search") or "未確認"],
        emp_idx[r.get("target_number_of_employees") or "未確認"],
        r.get("subsidy_max_limit"), jst_date(r.get("acceptance_start_datetime")),
        jst_date(r.get("acceptance_end_datetime")), r.get("name") or "",
        inst_idx[r.get("institution_name") or ""],
    ] for r in records]
    meta = {
        "source": "出典：Jグランツ（デジタル庁 補助金申請システム）補助金情報取得API",
        "sourceUrl": "https://www.jgrants-portal.go.jp/",
        "apiUrl": "https://developers.digital.go.jp/documents/jgrants/api/",
        "license": "Jグランツ Web-API利用規約（出典表記必須）",
        "licenseUrl": "https://fs2.jgrants-portal.go.jp/API%E5%88%A9%E7%94%A8%E8%A6%8F%E7%B4%84.pdf",
        "fetchedAt": FETCHED_AT,
        "keywords": keywords,
        "count": len(rows),
        "note": "このコンテンツは、政府公式の補助金申請システム jGrants の Web-API 機能を利用して取得した情報をもとに作成されたものです。コンテンツの内容は日本国政府及び自治体によって保証されたものではありません。公募期間・対象・上限額は取得時点の登録情報で、申請前に公式の公募要領で必ず確認してください。採択を保証するものではありません。",
    }
    meta["files"] = write_split("subsidies", {
        "meta": meta,
        "fields": ["id", "title", "areaIdx", "employeesIdx", "maxLimit", "start", "end", "code", "institutionIdx"],
        "areas": areas, "employees": employees, "institutions": institutions,
    }, rows)
    return meta


# (系列コード, 採用する周期コード 3=年 / 4=年度)
INDICATORS = [
    ("0705100401010010000", "4"),  # 県内総生産（名目）2015年基準
    ("0705100400020010010", "4"),  # 県民所得 2015年基準
    ("0705100400020110010", "4"),  # 1人当たり県民所得（2015年基準）
    ("0701010000000010000", "3"),  # 事業所数
    ("0701010001000010012", "3"),  # 事業所数（民営）
    ("0701020001000010010", "3"),  # 従業者数（民営）
    ("0502010000000010010", "3"),  # 製造品出荷額等
    ("0502030100000010010", "3"),  # 製造業事業所数
    ("0502040000000010010", "3"),  # 製造業従業者数
    ("0601010100000010010", "3"),  # 卸売業年間商品販売額
    ("0601010200000010010", "3"),  # 小売業年間商品販売額
    ("0601020000000010010", "3"),  # 商業事業所数
    ("0601030000000010010", "3"),  # 商業従業者数
    ("0301020001000010010", "3"),  # 有効求人倍率（年）
    ("0802010103000010000", "4"),  # 新設住宅着工戸数（総戸数・年度）
    ("0401010000000010010", "3"),  # 農業産出額
    ("0702020101010010000", "3"),  # 国内銀行預金残高
    ("0702020101010010010", "3"),  # 国内銀行個人預金残高
    ("1302040000000190010", "4"),  # 財政力指数（都道府県財政）
    ("1302040102000010010", "4"),  # 地方税（都道府県財政）
    ("0201010000000010000", "3"),  # 総人口（総数）
]
MIN_YEAR = 2005


def indicator_meta(code: str, cycle: str) -> dict:
    q = urllib.parse.urlencode({"Lang": "JP", "IndicatorCode": code})
    data = get_json(f"https://dashboard.e-stat.go.jp/api/1.0/Json/getIndicatorInfo?{q}")
    objs = data["GET_META_INDICATOR_INF"]["METADATA_INF"]["CLASS_INF"]["CLASS_OBJ"]
    if isinstance(objs, dict):
        objs = [objs]
    obj = objs[0]
    classes = obj.get("CLASS", [])
    if isinstance(classes, dict):
        classes = [classes]
    chosen = None
    for c in classes:
        if c.get("RegionalRank", {}).get("@code") == "3" and c.get("cycle", {}).get("@code") == cycle:
            chosen = c
            break
    if chosen is None:
        raise RuntimeError(f"都道府県・周期{cycle}のメタ情報が見つかりません: {code} {obj.get('@name')}")
    return {
        "code": code,
        "name": obj.get("@name", ""),
        "unit": chosen.get("@unit", ""),
        "stat": chosen.get("@statName", ""),
        "cycle": "年度" if cycle == "4" else "年",
    }


def fetch_regional() -> dict:
    indicators = []
    rows = []
    for idx, (code, cycle) in enumerate(INDICATORS):
        meta = indicator_meta(code, cycle)
        indicators.append(meta)
        q = urllib.parse.urlencode(
            {"Lang": "JP", "IndicatorCode": code, "RegionLevel": "3", "Cycle": cycle})
        data = get_json(f"https://dashboard.e-stat.go.jp/api/1.0/Json/getData?{q}")
        objs = data["GET_STATS"]["STATISTICAL_DATA"]["DATA_INF"]["DATA_OBJ"]
        if isinstance(objs, dict):
            objs = [objs]
        count = 0
        for o in objs:
            v = o["VALUE"]
            if v.get("@cycle") != cycle or v.get("@regionRank") != "3":
                continue
            region = v.get("@regionCode", "")
            if len(region) != 5 or not region.endswith("000"):
                continue
            pref_idx = int(region[:2]) - 1
            if not (0 <= pref_idx < 47):
                continue
            time_code = v.get("@time", "")
            year = int(time_code[:4])
            if year < MIN_YEAR:
                continue
            try:
                value = float(v.get("$", ""))
            except ValueError:
                continue
            if value == int(value):
                value = int(value)
            rows.append([idx, pref_idx, year, value])
            count += 1
        print("dashboard", code, meta["name"], count)
        time.sleep(0.3)
    meta = {
        "source": "出典：政府統計の総合窓口(e-Stat) 統計ダッシュボード WebAPI（各指標の統計調査名を併記）を加工して作成",
        "sourceUrl": "https://dashboard.e-stat.go.jp/",
        "license": "e-Stat利用規約（政府標準利用規約第2.0版準拠。出典記載により自由利用・商用利用可、加工時はその旨を明記）",
        "licenseUrl": "https://www.e-stat.go.jp/node/308",
        "fetchedAt": FETCHED_AT,
        "period": f"{MIN_YEAR}年以降の都道府県別データ（指標ごとに最新年が異なります）",
        "count": len(rows),
        "note": "数値は公表統計の実測値です。調査年・基準年・単位は指標ごとに異なります。最新年が古い指標はそのまま表示し、推計で補完していません。",
    }
    meta["files"] = write_split("regional", {
        "meta": meta, "prefectures": PREFECTURES, "indicators": indicators,
    }, rows)
    return meta


ERA_OFFSET = {"S": 1925, "H": 1988, "R": 2018}
JGB_FROM = "2018-01-01"


def parse_jgb_csv(text: str, rows: dict) -> None:
    reader = csv.reader(io.StringIO(text))
    lines = list(reader)
    for line in lines[2:]:
        if not line or not line[0] or line[0][0] not in ERA_OFFSET:
            continue
        era, rest = line[0][0], line[0][1:]
        try:
            y, m, d = (int(x) for x in rest.split("."))
        except ValueError:
            continue
        date = f"{ERA_OFFSET[era] + y:04d}-{m:02d}-{d:02d}"
        if date < JGB_FROM:
            continue
        values = []
        for cell in line[1:16]:
            cell = cell.strip()
            values.append(float(cell) if cell not in ("", "-") else None)
        rows[date] = [date, *values]


def fetch_jgb() -> dict:
    rows: dict[str, list] = {}
    for url in [
        "https://www.mof.go.jp/jgbs/reference/interest_rate/data/jgbcm_all.csv",
        "https://www.mof.go.jp/jgbs/reference/interest_rate/jgbcm.csv",
    ]:
        parse_jgb_csv(get_bytes(url).decode("shift_jis", "ignore"), rows)
        print("jgb", url, len(rows))
    sorted_rows = [rows[k] for k in sorted(rows)]
    meta = {
        "source": "出典：財務省「国債金利情報」（https://www.mof.go.jp/jgbs/reference/interest_rate/）を加工して作成",
        "sourceUrl": "https://www.mof.go.jp/jgbs/reference/interest_rate/",
        "license": "公共データ利用規約（第1.0版）PDL1.0（出典記載により自由利用・商用利用可）",
        "licenseUrl": "https://www.digital.go.jp/resources/open_data/public_data_license_v1.0",
        "fetchedAt": FETCHED_AT,
        "period": f"{sorted_rows[0][0]}〜{sorted_rows[-1][0]}（日次、{JGB_FROM}以降を収録）",
        "count": len(sorted_rows),
        "note": "流通市場における固定利付国債の実勢価格に基づく主要年限ごとの半年複利利回り（単位：%）です。欠損（-）は空欄で表示します。投資商品の売買を推奨するものではありません。",
    }
    meta["files"] = write_split("jgb", {
        "meta": meta,
        "tenors": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 15, 20, 25, 30, 40],
    }, sorted_rows)
    return meta


# 全国指標: (系列コード, 周期 1=月/2=四半期, 季節調整 1=原数値/2=季調値)
NATIONAL_INDICATORS = [
    ("0702010102000010010", "1", "1"),  # マネタリーベース平均残高
    ("0702010102000030010", "1", "1"),  # （前年同月比）マネタリーベース平均残高
    ("0702010200000010010", "1", "1"),  # マネーストック（M2）
    ("0702010200000030010", "1", "1"),  # （前年同月比）マネーストック（M2）
    ("0702010202000010030", "1", "1"),  # マネーストック（広義流動性）
    ("0702010202000030030", "1", "1"),  # （前年同月比）マネーストック（広義流動性）
    ("0702020201000010000", "1", "1"),  # 銀行貸出
    ("0702020201000030000", "1", "1"),  # （前年同月比）銀行貸出
    ("0702020300000010010", "1", "1"),  # コールレート（無担保O/N物）
    ("0702020401000010010", "1", "1"),  # ドル・円スポット17時時点／月末
    ("0703010501010090000", "1", "1"),  # 消費者物価指数（総合）2020年基準
    ("0703010501010090010", "1", "1"),  # 消費者物価指数（生鮮食品を除く総合）2020年基準
    ("0703010501010090040", "1", "1"),  # 消費者物価指数（生鮮食品及びエネルギーを除く総合）2020年基準
    ("0703010501010030000", "1", "1"),  # （前年同月比）消費者物価指数（総合）2020年基準
    ("0703010501010030010", "1", "1"),  # （前年同月比）消費者物価指数（生鮮食品を除く総合）2020年基準
    ("0703010501010030040", "1", "1"),  # （前年同月比）消費者物価指数（生鮮食品及びエネルギーを除く総合）2020年基準
    ("0705010501000010000", "2", "2"),  # （季節調整値）国内総生産（支出側）（名目）2020年基準
    ("0705020501000010000", "2", "2"),  # （季節調整値）国内総生産（支出側）（実質）2020年基準
    ("0705010501000060000", "2", "2"),  # （前期比年率）国内総生産（支出側）（名目）2020年基準
    ("0705020501000060000", "2", "2"),  # （前期比年率）国内総生産（支出側）（実質）2020年基準
]

# 都道府県別金融・保険: (系列コード, 周期 3=年/4=年度)
PREF_FINANCE_INDICATORS = [
    ("0702020201010010010", "3"),  # 国内銀行貸出残高
    ("0702020102000010010", "3"),  # 郵便貯金残高
    ("0702020101010110000", "4"),  # 国内銀行預金残高（人口1人当たり）
    ("0702020102000110010", "4"),  # 郵便貯金残高（人口1人当たり）
    ("0702030104000020010", "3"),  # 任意自動車保険普及率（車両）
    ("0702030104000020020", "3"),  # 任意自動車保険普及率（対人）
    ("0702030104000020030", "3"),  # 任意自動車保険普及率（対物）
    ("0702030104000020050", "3"),  # 任意自動車保険普及率（人身傷害実損払）
    ("0702030201020010010", "3"),  # 民間生命保険保有契約件数
    ("0702030202020010010", "3"),  # 民間生命保険保有契約保険金額
    ("0702030201010110010", "4"),  # 民間生命保険新契約件数（個人契約分）
    ("0702030202010110010", "4"),  # 民間生命保険新契約保険金額（個人契約分）
]

CYCLE_LABEL = {"1": "月", "2": "四半期", "3": "年", "4": "年度"}


def indicator_class(code: str, rank: str, cycle: str, seasonal: str = "1") -> dict:
    q = urllib.parse.urlencode({"Lang": "JP", "IndicatorCode": code})
    data = get_json(f"https://dashboard.e-stat.go.jp/api/1.0/Json/getIndicatorInfo?{q}")
    objs = data["GET_META_INDICATOR_INF"]["METADATA_INF"]["CLASS_INF"]["CLASS_OBJ"]
    if isinstance(objs, dict):
        objs = [objs]
    obj = objs[0]
    classes = obj.get("CLASS", [])
    if isinstance(classes, dict):
        classes = [classes]
    for c in classes:
        if (c.get("RegionalRank", {}).get("@code") == rank
                and c.get("cycle", {}).get("@code") == cycle
                and c.get("IsSeasonal", {}).get("@code", "1") == seasonal):
            return {
                "code": code,
                "name": c.get("@name") or obj.get("@name", ""),
                "unit": c.get("@unit", ""),
                "stat": c.get("@statName", ""),
                "cycle": CYCLE_LABEL[cycle],
            }
    raise RuntimeError(f"メタ情報が見つかりません: {code} rank={rank} cycle={cycle} seasonal={seasonal}")


def dashboard_values(code: str, rank: str, cycle: str, seasonal: str = "1") -> list:
    q = urllib.parse.urlencode(
        {"Lang": "JP", "IndicatorCode": code, "RegionLevel": rank, "Cycle": cycle})
    data = get_json(f"https://dashboard.e-stat.go.jp/api/1.0/Json/getData?{q}")
    objs = data["GET_STATS"]["STATISTICAL_DATA"]["DATA_INF"]["DATA_OBJ"]
    if isinstance(objs, dict):
        objs = [objs]
    values = []
    for o in objs:
        v = o["VALUE"]
        if v.get("@cycle") != cycle or v.get("@regionRank") != rank:
            continue
        if v.get("@isSeasonal", "1") != seasonal:
            continue
        try:
            value = float(v.get("$", ""))
        except ValueError:
            continue
        if value == int(value):
            value = int(value)
        values.append((v.get("@regionCode", ""), v.get("@time", ""), value))
    return values


def period_label(time_code: str, cycle: str) -> str | None:
    year = int(time_code[:4])
    if year < MIN_YEAR:
        return None
    if cycle == "1":
        return f"{year}-{time_code[4:6]}"
    if cycle == "2":
        return f"{year}-Q{time_code[4]}"
    return str(year)


DASHBOARD_LICENSE = {
    "license": "e-Stat利用規約（政府標準利用規約第2.0版準拠。出典記載により自由利用・商用利用可、加工時はその旨を明記）",
    "licenseUrl": "https://www.e-stat.go.jp/node/308",
    "sourceUrl": "https://dashboard.e-stat.go.jp/",
    "fetchedAt": FETCHED_AT,
}


def fetch_national() -> dict:
    indicators = []
    rows = []
    for idx, (code, cycle, seasonal) in enumerate(NATIONAL_INDICATORS):
        meta = indicator_class(code, "2", cycle, seasonal)
        indicators.append(meta)
        count = 0
        for region, time_code, value in dashboard_values(code, "2", cycle, seasonal):
            if region != "00000":
                continue
            label = period_label(time_code, cycle)
            if label is None:
                continue
            rows.append([idx, label, value])
            count += 1
        print("national", code, meta["name"], count)
        time.sleep(0.3)
    rows.sort(key=lambda r: (r[0], r[1]))
    meta = {
        "source": "出典：政府統計の総合窓口(e-Stat) 統計ダッシュボード WebAPI（日本銀行・総務省統計局・内閣府の公表統計。各指標の統計調査名を併記）を加工して作成",
        **DASHBOARD_LICENSE,
        "period": f"{MIN_YEAR}年以降の月次・四半期データ（指標ごとに最新時点が異なります）",
        "count": len(rows),
        "note": "数値は公表統計の実測値です。消費者物価指数は2020年基準、GDPは2020年基準の季節調整値です。株価指数など第三者の権利が及ぶ可能性がある指標は収録していません。投資商品の売買を推奨するものではありません。",
    }
    meta["files"] = write_split("national", {
        "meta": meta, "indicators": indicators,
    }, rows)
    return meta


def fetch_pref_finance() -> dict:
    indicators = []
    rows = []
    for idx, (code, cycle) in enumerate(PREF_FINANCE_INDICATORS):
        meta = indicator_class(code, "3", cycle)
        indicators.append(meta)
        count = 0
        for region, time_code, value in dashboard_values(code, "3", cycle):
            if len(region) != 5 or not region.endswith("000"):
                continue
            pref_idx = int(region[:2]) - 1
            if not (0 <= pref_idx < 47):
                continue
            year = int(time_code[:4])
            if year < MIN_YEAR:
                continue
            rows.append([idx, pref_idx, year, value])
            count += 1
        print("pref-finance", code, meta["name"], count)
        time.sleep(0.3)
    meta = {
        "source": "出典：政府統計の総合窓口(e-Stat) 統計ダッシュボード WebAPI（各指標の統計調査名を併記）を加工して作成",
        **DASHBOARD_LICENSE,
        "period": f"{MIN_YEAR}年以降の都道府県別データ（指標ごとに最新年が異なります）",
        "count": len(rows),
        "note": "国内銀行貸出残高・郵便貯金残高・保険普及率などの公表統計です。最新年が古い指標はそのまま表示し、推計で補完していません。",
    }
    meta["files"] = write_split("regional-finance", {
        "meta": meta, "prefectures": PREFECTURES, "indicators": indicators,
    }, rows)
    return meta


def main() -> None:
    subsidies = fetch_subsidies()
    regional = fetch_regional()
    jgb = fetch_jgb()
    national = fetch_national()
    pref_finance = fetch_pref_finance()
    datasets = [
        {"key": "subsidies", "label": "補助金・助成金（Jグランツ）", **subsidies},
        {"key": "regional", "label": "都道府県別経済統計（e-Stat統計ダッシュボード）", **regional},
        {"key": "jgb", "label": "国債金利情報（財務省）", **jgb},
        {"key": "national", "label": "全国金融・物価・GDP指標（e-Stat統計ダッシュボード）", **national},
        {"key": "regionalFinance", "label": "都道府県別金融・保険統計（e-Stat統計ダッシュボード）", **pref_finance},
    ]
    total = sum(ds["count"] for ds in datasets)
    write_json("meta.json", {
        "fetchedAt": FETCHED_AT,
        "datasets": datasets,
        "totalCount": total,
    })
    print("total", total)


if __name__ == "__main__":
    main()
