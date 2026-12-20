// scripts/generate-top-page.mjs
//
// products.config.mjs の全商品を対象に、ドメイン直下のトップページ
// (docs-root/index.html) をブランド別に自動生成する。
//
// 「本日の総合最安値」は、各商品の docs-xxx/data.json（前回のビルドで
// 書き出された最新データ）から読み込む。PRODUCT_ID で一部商品だけに
// 絞り込んでビルドした場合でも、対象外の商品については前回分のデータが
// そのまま docs-xxx/data.json に残っているため、トップページには
// 常に全商品が反映される。
//
// 単体実行: SITE_BASE_URL=https://example.com node scripts/generate-top-page.mjs
// （build-all.mjs の最後からも自動的に呼び出される）

import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { products } from "./products.config.mjs";
import { escapeHtml, formatUpdatedText, todayJstDateString } from "./lib/common.mjs";
import { updates } from "./updates.config.mjs";
import { computePriceDrops, priceDropUpdateItems, renderRecentDropsBox } from "./lib/price-drops.mjs";
import {
  SITE_NAME,
  TYPE_ORDER,
  TYPE_COLORS,
  TYPE_MARKS,
  typeLabelOf,
  productNameHtml,
  readProductData,
  renderTopStrip,
  renderSiteHeader,
  renderSiteFooter,
  renderHeadAssets,
} from "./lib/layout.mjs";
import { renderAdvisor } from "./lib/advisor.mjs";
import { articles } from "./articles.config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const TEMPLATE_PATH = path.join(ROOT, "docs-template", "toppage.template.html");
const STYLE_CSS_PATH = path.join(ROOT, "docs-template", "style.css");
const OUT_DIR = path.join(ROOT, "docs-root");

const SITE_BASE_URL = (process.env.SITE_BASE_URL || "https://example.com").replace(/\/+$/, "");

// ブランドの表示順（この配列に無い brandKey の商品は末尾にまとめて表示する）
const BRAND_ORDER = ["seed", "acuvue", "coopervision", "bausch", "alcon"];

// コラム（FAQ）。表示用HTMLと、FAQPage構造化データの両方をこの1つの配列から生成する。
const COLUMNS = [
  {
    q: "1日使い捨てレンズは何箱まとめ買いするのがお得?",
    a: "まとめ買いをするほど1枚あたりの単価は下がりやすい傾向がありますが、使用期限や保管状況も踏まえて、無理のない範囲でのまとめ買いがおすすめです。",
  },
  {
    q: "楽天市場とYahoo!ショッピング、どちらが安い?",
    a: "どちらが安いかは商品やタイミングによって変わります。同じ商品でもモールによって取り扱いショップや在庫状況が異なるため、購入前に両方チェックするのがおすすめです。",
  },
  {
    q: "コンタクトレンズの送料について",
    a: "まとめ買いをすると送料無料になるショップが多い傾向があります。1箱だけの注文だと送料がかかる場合もあるため、購入前に確認しておくと安心です。",
  },
  {
    q: "処方箋不要で購入できるお店の選び方",
    a: "処方箋の提示を求めないショップも多くありますが、自分の目に合った度数かどうかは重要です。定期的に眼科で検査を受けたうえでの購入をおすすめします。",
  },
  {
    q: "乱視用レンズと通常レンズの違いは?",
    a: "乱視用レンズは、度数だけでなく乱視の角度(乱視軸)の指定が必要です。レンズの向きがズレないような設計になっているのが特徴です。",
  },
  {
    q: "遠近両用(マルチフォーカル)レンズが気になる方へ",
    a: "近くと遠く、両方にピントを合わせやすいよう設計されたレンズです。慣れるまで少し時間がかかることもあるため、まずは少量から試すのがおすすめです。",
  },
  {
    q: "コンタクトレンズの使用期限・保管について",
    a: "1日使い捨てタイプは、開封したその日のうちに使い切るのが基本です。未開封であれば、パッケージに記載の使用期限内に使用してください。",
  },
  {
    q: "国産メーカーと海外メーカーの違いは?",
    a: "シードのような国内メーカーは国内生産にこだわっていることが多く、海外メーカーは世界的な規模でのシリコーンハイドロゲル素材の開発が進んでいる傾向があります。それぞれ特徴が異なるので、装用感を比べてみるのもおすすめです。",
  },
  {
    q: "クーポンやポイント還元をさらに活用するには",
    a: "楽天市場やYahoo!ショッピングでは、期間限定のポイントアップキャンペーンが行われることがあります。まとめ買いのタイミングをキャンペーン時期に合わせると、よりお得に購入できます。",
  },
  {
    q: "初めてコンタクトレンズを使う方へ",
    a: "初めての方は、まず眼科で目の状態を確認し、自分に合った種類・度数を処方してもらうことが大切です。当サイトは価格比較を目的としているため、購入前の検査は別途受けることをおすすめします。",
  },
  {
    q: "中学生・高校生のコンタクトレンズの選び方",
    a: "成長期は目の状態が変化しやすいため、保護者の方と一緒に眼科を受診し、定期的に処方内容を確認することが大切です。衛生管理のしやすさから、1日使い捨てタイプが選ばれることが多い傾向があります。部活動や行事の予定に合わせて、無理のない範囲で使用を検討しましょう。",
  },
  {
    q: "高齢者のコンタクトレンズ選びで気をつけたいこと",
    a: "年齢を重ねると、老眼(近くが見えにくくなる状態)や、涙の量が減ることによる乾燥が気になりやすくなります。遠近両用タイプや、うるおいを意識した設計のレンズが選択肢になりますが、白内障・緑内障など加齢に伴う目の病気が隠れている場合もあるため、まずは眼科での検査をおすすめします。1日使い捨てタイプは、レンズケースの手入れが不要な分、日々のお手入れの負担を減らしやすい点も特徴です。",
  },
];

/** 西暦の日付から「2026年8月3日(令和8年)」のような文字列を作る */
function formatTodayText(date) {
  // GitHub ActionsのサーバーはUTCで動いているため、getFullYear()等の
  // ローカルタイムのメソッドをそのまま使うとUTCの日付になってしまう
  // （日本時間の深夜0時〜9時台は、UTC的にはまだ「前日」になるため、
  // 1日遅れて表示されるバグの原因だった）。Intl.DateTimeFormatで
  // 日本時間(Asia/Tokyo)の年・月・日を明示的に取り出す。
  const parts = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);
  const y = Number(parts.find((p) => p.type === "year").value);
  const m = Number(parts.find((p) => p.type === "month").value);
  const d = Number(parts.find((p) => p.type === "day").value);
  const reiwaYear = y - 2018; // 令和1年 = 2019年
  return `${y}年${m}月${d}日(令和${reiwaYear}年)`;
}

/** 商品ごとの「本日の総合最安値」を、前回ビルド時点の data.json から読み込む */
async function loadOverallBest(product) {
  const dataPath = path.join(ROOT, product.outputDir, "data.json");
  try {
    const raw = await readFile(dataPath, "utf-8");
    const data = JSON.parse(raw);
    if (!data.overallBest) return null;
    return { ...data.overallBest, unitLabel: data.overallBestUnitLabel || null };
  } catch {
    return null; // まだ一度もビルドされていない商品は null のまま
  }
}

/** 商品ごとの画像(product-1.jpg)が用意されているかを確認する */
function findProductImage(product) {
  const imgPath = path.join(ROOT, product.outputDir, "images", "product-1.jpg");
  if (existsSync(imgPath)) {
    return `/${product.slug}/images/product-1.jpg`;
  }
  return null;
}

function renderProductCard(product, overallBest) {
  const accent = product.theme?.accent || "#0C6E6B";
  const image = findProductImage(product);
  const thumbHtml = image
    ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(product.shortName)}" loading="lazy" />`
    : "商品画像";

  let priceHtml;
  let dealLink; // 商品名・価格・単価(上3つ)を、実際の最安値ショップへ飛ばすためのリンク先
  if (overallBest && typeof overallBest.rawUnitPrice === "number") {
    const lensesPerBox = product.lensesPerBox || 30;
    const perBoxPrice = Math.round(overallBest.rawUnitPrice * lensesPerBox);
    const unitLabel = overallBest.unitLabel || "";
    priceHtml = `
          <p class="price-main"><span class="unit-label">1箱</span>¥${perBoxPrice.toLocaleString("ja-JP")}</p>
          <p class="price-sub">${escapeHtml(unitLabel ? `(${unitLabel}換算) ` : "")}1枚あたり¥${overallBest.unitPrice}</p>`;
    dealLink = overallBest.url || null;
  } else {
    priceHtml = `<p class="price-unavailable">価格情報を準備中です</p>`;
    dealLink = null;
  }

  // 上3つ(商品名・画像・価格)は、実際の最安値ショップ(楽天/Yahoo!等)へ
  // 直接リンクする。ショップのURLがまだ無い場合は、代わりに自サイトの
  // 商品ページへのリンクにフォールバックする。
  const dealHref = dealLink || `/${product.slug}/`;
  const dealAttrs = dealLink
    ? `href="${escapeHtml(dealHref)}" target="_blank" rel="noopener sponsored"`
    : `href="${escapeHtml(dealHref)}"`;

  return `      <div class="top-product-card" id="product-${product.slug}" style="--card-c:${accent}; --card-dim:${accent}1a">
        <a class="top-product-card-deal" ${dealAttrs}>
          <div class="thumb">${thumbHtml}</div>
          <div class="body">
            <p class="name">${escapeHtml(product.shortName)}</p>${priceHtml}
          </div>
        </a>
        <a class="cta" href="/${product.slug}/">最安値を見る →</a>
      </div>`;
}

function renderBrandSections(productsWithData) {
  const groups = new Map();
  for (const item of productsWithData) {
    const key = item.product.brandKey || "other";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }

  const orderedKeys = [
    ...BRAND_ORDER.filter((k) => groups.has(k)),
    ...[...groups.keys()].filter((k) => !BRAND_ORDER.includes(k)),
  ];

  return orderedKeys
    .map((key) => {
      const items = groups.get(key);
      const brandName = items[0].product.brand || "その他";
      const brandColor = items[0].product.theme?.accent || "#0C6E6B";
      const cardsHtml = items.map((item) => renderProductCard(item.product, item.overallBest)).join("\n");
      return `  <section class="brand-group" id="brand-${escapeHtml(key)}">
    <div class="brand-title" style="--brand-c:${brandColor}; --brand-dim:${brandColor}1a">
      <h2>${escapeHtml(brandName)}</h2><span>${items.length}商品</span>
    </div>
    <div class="top-product-grid">
${cardsHtml}
    </div>
  </section>`;
    })
    .join("\n\n");
}

function renderJumpNav(productsWithData) {
  const groups = new Map();
  for (const { product } of productsWithData) {
    const key = product.brandKey || "other";
    if (!groups.has(key)) groups.set(key, product);
  }
  const orderedKeys = [
    ...BRAND_ORDER.filter((k) => groups.has(k)),
    ...[...groups.keys()].filter((k) => !BRAND_ORDER.includes(k)),
  ];
  return orderedKeys
    .map((key) => {
      const product = groups.get(key);
      const color = product.theme?.accent || "#0C6E6B";
      return `      <a class="jump-pill" style="--jump-c:${color}" href="#brand-${escapeHtml(key)}">${escapeHtml(product.brand || "その他")}</a>`;
    })
    .join("\n");
}

function renderFooterLinks(productsWithData) {
  const groups = new Map();
  for (const { product } of productsWithData) {
    const key = product.brandKey || product.brand || "other";
    if (!groups.has(key)) groups.set(key, { brand: product.brand || "その他", items: [] });
    groups.get(key).items.push(product);
  }
  const orderedKeys = [
    ...BRAND_ORDER.filter((k) => groups.has(k)),
    ...[...groups.keys()].filter((k) => !BRAND_ORDER.includes(k)),
  ];
  return orderedKeys
    .map((key) => {
      const { brand, items } = groups.get(key);
      const linksHtml = items
        .map((p) => `          <a href="/${p.slug}/">${escapeHtml(p.shortName)}</a>`)
        .join("\n");
      return `        <div class="footer-brand-group">
          <p class="footer-brand-name">${escapeHtml(brand)}</p>
${linksHtml}
        </div>`;
    })
    .join("\n");
}

function renderColumnHtml() {
  return `<div class="qa-list">\n${COLUMNS.map(
    (c) => `      <details class="qa"><summary>${escapeHtml(c.q)}</summary><p>${escapeHtml(c.a)}</p></details>`
  ).join("\n")}\n</div>`;
}

/**
 * 商品スペック比較表を生成する。素材・含水率・酸素透過率・UVカット等の
 * 固定スペック(product.specs)と、その日の実勢価格(overallBest)を
 * 組み合わせて1つの表にする。並び替え・絞り込みはブラウザ側のJSで行う
 * ため、ここでは全データをJSONとして埋め込むだけにする。
 */
function renderSpecCompareTable(productsWithData) {
  const rows = productsWithData
    .filter(({ product }) => product.specs)
    .map(({ product, overallBest }) => {
      const lensesPerBox = product.lensesPerBox || 30;
      const price =
        overallBest && typeof overallBest.rawUnitPrice === "number"
          ? Math.round(overallBest.rawUnitPrice)
          : null;
      return {
        name: product.shortName,
        url: `/${product.slug}/`,
        type: product.specs.type,
        material: product.specs.material,
        water: product.specs.water,
        dk: product.specs.dk,
        uv: product.specs.uv ? "あり" : "なし",
        origin: product.specs.origin,
        price,
      };
    });

  const typeOptions = [...new Set(rows.map((r) => r.type))];
  const materialOptions = [...new Set(rows.map((r) => r.material))];

  const typeOptionsHtml = typeOptions
    .map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`)
    .join("");
  const materialOptionsHtml = materialOptions
    .map((m) => `<option value="${escapeHtml(m)}">${escapeHtml(m)}</option>`)
    .join("");

  return `  <section class="sec spec-compare" id="spec" aria-label="商品スペック比較表">
    <h2 class="sec-h">スペック比較表</h2>
    <p class="sec-lead">列の見出しをクリックすると並び替え、プルダウンで絞り込みができます</p>

    <div class="spec-controls">
      <label>タイプで絞り込む:
        <select id="spec-filter-type"><option value="">すべて</option>${typeOptionsHtml}</select>
      </label>
      <label>素材で絞り込む:
        <select id="spec-filter-material"><option value="">すべて</option>${materialOptionsHtml}</select>
      </label>
      <label>UVカットで絞り込む:
        <select id="spec-filter-uv"><option value="">すべて</option><option value="あり">あり</option><option value="なし">なし</option></select>
      </label>
      <label>産地で絞り込む:
        <select id="spec-filter-origin"><option value="">すべて</option><option value="国産">国産</option><option value="海外">海外</option></select>
      </label>
    </div>

    <div class="spec-table-scroll">
      <table id="spec-table">
        <thead>
          <tr>
            <th class="spec-name-col">商品名</th>
            <th data-key="price" class="spec-sortable">最安値(1枚あたり) <span class="spec-arrow">▼</span></th>
            <th data-key="material" class="spec-sortable">素材</th>
            <th data-key="water" class="spec-sortable">含水率 <span class="spec-arrow">▼</span></th>
            <th data-key="dk" class="spec-sortable">酸素透過率(Dk/t) <span class="spec-arrow">▼</span></th>
            <th data-key="uv" class="spec-sortable">UVカット</th>
            <th data-key="origin" class="spec-sortable">産地</th>
          </tr>
        </thead>
        <tbody id="spec-body"></tbody>
      </table>
    </div>
    <p class="spec-scroll-hint">← 横にスライドすると、他の項目も見られます →</p>

    <div class="spec-note-box">
      <h3>数値の見方について</h3>
      <p><strong>含水率</strong>とは、レンズに含まれる水分の割合です。一般的に含水率が高いほど、装用時のうるおいを感じやすい傾向があるとされていますが、周囲の乾燥した環境では水分が蒸発しやすくなり、逆に乾燥を感じやすくなる場合もあるとされています。</p>
      <p><strong>酸素透過率(Dk/t)</strong>は、レンズがどれだけ酸素を通しやすいかを示す数値です。数値が高いほど角膜に酸素が届きやすく、長時間の装用でも負担を感じにくい傾向があるとされています。シリコーンハイドロゲル素材は、従来素材と比べて酸素透過率が高い傾向があります。</p>
      <p><strong>素材</strong>は大きく「シリコーンハイドロゲル系」と「従来素材(HEMA系等)」に分かれます。シリコーンハイドロゲル系は高い酸素透過率が特徴とされる一方、従来素材はやわらかい装用感が特徴とされています。どちらが合うかは個人差があるため、実際に試して確かめることをおすすめします。</p>
    </div>
  </section>

  <script>
  (function () {
    var products = ${JSON.stringify(rows)};
    var sortKey = "water";
    var sortDir = -1;

    function render() {
      var fType = document.getElementById("spec-filter-type").value;
      var fMaterial = document.getElementById("spec-filter-material").value;
      var fUv = document.getElementById("spec-filter-uv").value;
      var fOrigin = document.getElementById("spec-filter-origin").value;

      var rows = products.filter(function (p) {
        return (!fType || p.type === fType) &&
          (!fMaterial || p.material === fMaterial) &&
          (!fUv || p.uv === fUv) &&
          (!fOrigin || p.origin === fOrigin);
      });

      if (sortKey) {
        rows = rows.slice().sort(function (a, b) {
          var av = a[sortKey], bv = b[sortKey];
          if (av === null) return 1;
          if (bv === null) return -1;
          if (typeof av === "number") return (av - bv) * sortDir;
          return String(av).localeCompare(String(bv), "ja") * sortDir;
        });
      }

      document.querySelectorAll("#spec-table thead th.spec-sortable").forEach(function (th) {
        th.classList.toggle("spec-sorted", th.dataset.key === sortKey);
        var arrow = th.querySelector(".spec-arrow");
        if (arrow) arrow.textContent = sortDir === 1 ? "▲" : "▼";
      });

      var tbody = document.getElementById("spec-body");
      tbody.innerHTML = rows.map(function (p) {
        var priceText = p.price !== null ? "¥" + p.price : "ー";
        return "<tr>" +
          "<td class=\\"spec-name-col\\"><a href=\\"" + p.url + "\\">" + p.name + "</a></td>" +
          "<td class=\\"spec-price\\">" + priceText + "</td>" +
          "<td>" + p.material + "</td>" +
          "<td>" + p.water + "%</td>" +
          "<td>" + p.dk + "</td>" +
          "<td>" + p.uv + "</td>" +
          "<td>" + p.origin + "</td>" +
        "</tr>";
      }).join("");
    }

    document.querySelectorAll("#spec-table thead th.spec-sortable").forEach(function (th) {
      th.addEventListener("click", function () {
        var key = th.dataset.key;
        if (sortKey === key) { sortDir *= -1; } else { sortKey = key; sortDir = -1; }
        render();
      });
    });

    ["spec-filter-type", "spec-filter-material", "spec-filter-uv", "spec-filter-origin"].forEach(function (id) {
      document.getElementById(id).addEventListener("change", render);
    });

    render();
  })();
  </script>`;
}

function buildJsonLd(productsWithData) {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: productsWithData.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.product.shortName,
      url: `${SITE_BASE_URL}/${item.product.slug}/`,
    })),
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: COLUMNS.map((c) => ({
      "@type": "Question",
      name: c.q,
      acceptedAnswer: { "@type": "Answer", text: c.a },
    })),
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "コンタクトレンズ最安値通販価格情報",
    url: `${SITE_BASE_URL}/`,
  };

  return [website, itemList, faqPage]
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join("\n");
}

// ---- 2026-12 リニューアル後のトップページの部品 ----

const yen = (n) => Math.round(n).toLocaleString("ja-JP");

/** 各商品の前回データ(1枚あたり・1箱あたり)をまとめる */
function collectRows(productsWithData) {
  return productsWithData.map(({ product, overallBest }) => {
    const lensesPerBox = product.lensesPerBox || 30;
    const per = overallBest && typeof overallBest.rawUnitPrice === "number" ? overallBest.rawUnitPrice : null;
    return {
      product,
      type: typeLabelOf(product),
      name: product.shortName || product.siteName,
      per,
      box: per !== null ? per * lensesPerBox : null,
      lensesPerBox,
      image: findProductImage(product),
    };
  });
}

/** 01 タイプ別の最安値比較(色付きの3行) */
function renderTypeRows(rows) {
  return `<div class="t-types">\n${TYPE_ORDER.map((type) => {
    const list = rows.filter((r) => r.type === type);
    const article = articles.find((a) => a.navLabel.startsWith(type));
    const prices = list.filter((r) => r.per !== null).map((r) => r.per);
    const min = prices.length ? Math.min(...prices) : null;
    const href = article ? `/hikaku/${article.slug}/` : "#list";
    return `<a class="t-type" href="${href}" style="--c:${TYPE_COLORS[type]}">
<span class="t-type-mark">${TYPE_MARKS[type]}</span>
<span class="t-type-body"><strong>${type}ワンデー<span class="pc-only">の最安値比較</span></strong><span>${list.length}商品を1枚あたりで比較</span></span>
<span class="t-type-price">${min !== null ? `1枚 <span class="num">${Math.round(min)}</span>円〜` : ""}</span>
<span class="t-type-go">比べる →</span>
</a>`;
  }).join("\n")}\n</div>`;
}

/** 02 商品一覧(タイプ別・1枚あたりの安い順) */
function renderProductList(rows) {
  return TYPE_ORDER.map((type) => {
    const list = rows
      .filter((r) => r.type === type)
      .sort((a, b) => (a.per ?? 1e9) - (b.per ?? 1e9));
    if (list.length === 0) return "";
    const trs = list
      .map((r) => {
        const search = `${r.name} ${r.product.brand || ""} ${type}`;
        return `<tr data-search="${escapeHtml(search)}">
<td class="pl-img">${r.image ? `<img src="${escapeHtml(r.image)}" alt="" loading="lazy" />` : ""}</td>
<td class="pl-name"><a href="/${r.product.slug}/">${productNameHtml(r.name)}</a><span class="sub">${escapeHtml(r.product.brand || "")}</span></td>
<td class="pl-box">${r.box !== null ? `<span class="sub">1箱(${r.lensesPerBox}枚)</span><span class="num">${yen(r.box)}</span>円` : "―"}</td>
<td class="pl-per">${r.per !== null ? `<span class="sub">1枚あたり</span><span class="num">${Math.round(r.per)}</span>円` : "―"}</td>
<td class="pl-go"><a class="btn-blue" href="/${r.product.slug}/">最安値を見る →</a></td>
</tr>`;
      })
      .join("\n");
    return `<div class="pl-group">
<p class="pl-group-h" style="--c:${TYPE_COLORS[type]}"><span>${TYPE_MARKS[type]}</span>${type}(${list.length}商品)</p>
<table class="plist"><tbody>
${trs}
</tbody></table>
</div>`;
  }).join("\n");
}

/** 05 更新情報(新しい順に5件) */
function renderUpdates() {
  const auto = products
    .filter((p) => p.addedOn)
    .map((p) => ({ date: p.addedOn, text: `${p.shortName || p.siteName}の最安値比較を追加しました`, href: `/${p.slug}/` }));
  // 値下がり(直近14日・同じ日は1行にまとめる)は、日付が同じなら他のお知らせより後ろに並べる
  const drops = priceDropUpdateItems(computePriceDrops({ products, root: ROOT, today: todayJstDateString() }));
  const list = [...auto, ...updates, ...drops]
    .map((u, i) => ({ ...u, i }))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.i - b.i))
    .slice(0, 5);
  return `<ul class="updates">\n${list
    .map((u) => {
      const [y, m, d] = u.date.split("-");
      const text = u.html ? u.html : u.href ? `<a href="${u.href}">${escapeHtml(u.text)}</a>` : escapeHtml(u.text);
      return `<li><time datetime="${u.date}">${y}.${m}.${d}</time><span>${text}</span></li>`;
    })
    .join("\n")}\n</ul>`;
}

/** サイドバー */
function renderSidebar(rows) {
  const typeLinks = TYPE_ORDER.map((type) => {
    const article = articles.find((a) => a.navLabel.startsWith(type));
    const n = rows.filter((r) => r.type === type).length;
    return `<a class="side-link" href="${article ? `/hikaku/${article.slug}/` : "#list"}"><span><span class="side-dot" style="background:${TYPE_COLORS[type]}"></span>${type}ワンデー</span><span class="p" style="color:#4A6378">${n}商品</span></a>`;
  }).join("\n");
  const brands = [...new Set(rows.map((r) => r.product.brand).filter(Boolean))];
  const brandLinks = brands
    .map((b) => `<a class="side-link" href="#list" data-brand="${escapeHtml(b)}">${escapeHtml(b)}<span class="p" style="color:#4A6378">${rows.filter((r) => r.product.brand === b).length}</span></a>`)
    .join("\n");
  return `<div class="side-box side-search">
<p class="side-h">商品をさがす</p>
<div><input type="search" id="site-search" placeholder="例:メダリスト、乱視" aria-label="商品名でさがす" /></div>
</div>
${renderRecentDropsBox({ drops: computePriceDrops({ products, root: ROOT, today: todayJstDateString() }) })}
<nav class="side-box" aria-label="タイプ別">
<p class="side-h">タイプ別に比べる</p>
${typeLinks}
</nav>
<div class="side-box">
<p class="side-h">選び方の目安</p>
<a class="side-link" href="/erabikata/#s-numbers">4つの数字の見方<span>›</span></a>
<a class="side-link" href="/erabikata/#s-cases">使い方別の選び方<span>›</span></a>
<a class="side-more" href="/erabikata/">選び方の目安を読む →</a>
</div>
<nav class="side-box" aria-label="メーカー別">
<p class="side-h">メーカー別</p>
${brandLinks}
</nav>
<div class="side-exp"><p class="side-h">運営者の体験</p><div>運営者は、メダリストワンデープラスを長年愛用しています。通販で最安値のショップから買い続けています。<br><a href="/medalist-saiyasu/#s-exp" style="font-weight:700">体験談を読む →</a></div></div>
<div class="side-box">
<p class="side-h">このサイトについて</p>
<ul class="side-list">
<li>楽天市場・Yahoo!ショッピングの価格を毎日調べています</li>
<li>1枚あたりの値段で比べています。処方箋なしで買えるショップがある商品は、その価格も載せています</li>
<li>期限が近い商品やお試し用の少量パックは比較から外しています</li>
</ul>
<a class="side-more" href="/about/">運営者情報 →</a>
</div>
<div class="side-note">コンタクトレンズは高度管理医療機器です。購入前に眼科で検査を受け、定期的に目の状態を確認してください。</div>
<script>
(function () {
  var box = document.getElementById("site-search");
  if (!box) return;
  function apply() {
    var q = box.value.trim().toLowerCase();
    document.querySelectorAll(".plist tr[data-search]").forEach(function (tr) {
      tr.style.display = !q || tr.dataset.search.toLowerCase().indexOf(q) !== -1 ? "" : "none";
    });
    document.querySelectorAll(".pl-group").forEach(function (g) {
      var any = [].some.call(g.querySelectorAll("tr[data-search]"), function (tr) { return tr.style.display !== "none"; });
      g.style.display = any ? "" : "none";
    });
  }
  box.addEventListener("input", apply);
  box.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); document.getElementById("list").scrollIntoView(); } });
  document.querySelectorAll("[data-brand]").forEach(function (a) {
    a.addEventListener("click", function () { box.value = a.dataset.brand; apply(); });
  });
})();
</script>`;
}

export async function generateTopPage() {
  const template = await readFile(TEMPLATE_PATH, "utf-8");

  const productsWithData = [];
  let latest = null;
  for (const product of products) {
    const overallBest = await loadOverallBest(product);
    productsWithData.push({ product, overallBest });
    const d = readProductData(ROOT, product);
    if (d && d.updatedAt && (!latest || d.updatedAt > latest)) latest = d.updatedAt;
  }
  const rows = collectRows(productsWithData);

  await mkdir(OUT_DIR, { recursive: true });
  // style.cssはルートにも必要（各商品ページと同じデザインをそのまま使うため）
  await copyFile(STYLE_CSS_PATH, path.join(OUT_DIR, "style.css"));

  const description =
    "楽天市場・Yahoo!ショッピングの価格を毎日調べ、1日使い捨てコンタクトレンズの最安値を1枚あたりの値段で比較しています。";
  const values = {
    SEARCH_CONSOLE_VERIFICATION: "",
    PAGE_TITLE: escapeHtml(SITE_NAME),
    META_DESCRIPTION: escapeHtml(description),
    CANONICAL_URL: escapeHtml(`${SITE_BASE_URL}/`),
    HEAD_ASSETS: renderHeadAssets(),
    JSON_LD: buildJsonLd(productsWithData),
    TOP_STRIP: renderTopStrip(latest ? formatUpdatedText(latest).replace("最終更新: ", "") + " 更新" : ""),
    SITE_HEADER: renderSiteHeader(),
    SUBTITLE: escapeHtml(
      "同じレンズでも、ショップや箱数で1枚あたりの値段は大きく変わります。人気の1日使い捨てコンタクトを、本当に安い買い方で比べられます。"
    ),
    PRODUCT_COUNT: String(products.length),
    TODAY_TEXT: escapeHtml(formatTodayText(new Date()).replace(/\(.*\)$/, "")),
    TYPE_ROWS: renderTypeRows(rows),
    PRODUCT_LIST: renderProductList(rows),
    SPEC_COMPARE_TABLE: renderSpecCompareTable(productsWithData),
    COLUMN_HTML: renderColumnHtml(),
    UPDATES_HTML: renderUpdates(),
    SIDEBAR: renderSidebar(rows),
    SITE_FOOTER: renderSiteFooter(products),
    ADVISOR: renderAdvisor(products, ROOT),
  };
  const html = template.replace(/{{([A-Z_]+)}}/g, (m, k) => (k in values ? values[k] : m));

  await writeFile(path.join(OUT_DIR, "index.html"), html, "utf-8");
  console.log(`[info] トップページを生成しました（対象商品: ${products.length}件）`);
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  generateTopPage().catch((err) => {
    console.error("致命的なエラーが発生しました:", err);
    process.exit(1);
  });
}
