// ------------------------------------------------------------------
// タイプ別の比較記事(/hikaku/〜/)を生成する。
// 各商品の docs-xxx/data.json(その日の最安値)と price-history.json(過去30日)
// を読み、1枚あたりの値段でのランキング・両目1年分の費用の目安・スペック表を
// 毎日作り直す。出力先は docs-root/hikaku/〜/index.html(サイト直下に公開)。
// PRODUCT_ID で商品を絞ったビルドでも、ほかの商品の data.json は前回の
// ビルド結果が残っているので、常に全商品分で作る。
// ------------------------------------------------------------------

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { products } from "./products.config.mjs";
import { articles } from "./articles.config.mjs";
import { escapeHtml } from "./lib/common.mjs";
import { MAKER_OFFICIAL_SITES, renderLensSpecBody } from "./lib/page-extras.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const OUT_BASE = path.join(ROOT, "docs-root", "hikaku");

const yen = (n) => Math.round(n).toLocaleString("ja-JP");

function todayJst() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(new Date()); // "2026-12-12"
}
function monthDay(dateStr) {
  const [, m, d] = dateStr.split("-").map(Number);
  return `${m}月${d}日`;
}

async function readJson(file, fallback) {
  try {
    return JSON.parse(await readFile(file, "utf-8"));
  } catch {
    return fallback;
  }
}

/** 記事に載せる1商品分のデータ */
async function loadProductRow(product) {
  const dir = path.join(ROOT, product.outputDir);
  const data = await readJson(path.join(dir, "data.json"), null);
  if (!data || !data.overallBest || typeof data.overallBest.rawUnitPrice !== "number") return null;
  const history = await readJson(path.join(dir, "price-history.json"), []);
  const lensesPerBox = product.lensesPerBox || 30;
  const best = data.overallBest;
  const perLens = best.rawUnitPrice;
  // 過去30日の最安(1枚あたり)。記録は「1箱あたり」で持っているので枚数で割る
  const histPerLens = history.map((h) => h.price / lensesPerBox);
  const min30 = histPerLens.length >= 7 ? Math.min(...histPerLens, perLens) : null;
  return {
    product,
    name: product.shortName || product.siteName,
    url: `/${product.slug}/`,
    maker: (MAKER_OFFICIAL_SITES[product.brandKey] || {}).name || product.brand || "",
    perLens,
    best,
    unitLabel: data.overallBestUnitLabel || "",
    min30,
    yearCost: perLens * 2 * 365, // 両目で毎日1枚ずつ、1年(730枚)使った場合
    specs: product.specs || {},
  };
}

function renderRankingTable(rows) {
  const body = rows
    .map(
      (r, i) => `        <tr>
          <td class="num">${i + 1}</td>
          <td><a href="${r.url}">${escapeHtml(r.name)}</a><span class="sub">${escapeHtml(r.maker)}</span></td>
          <td class="num"><strong>${yen(r.perLens)}円</strong></td>
          <td>${escapeHtml(r.unitLabel)}<span class="sub">${escapeHtml(r.best.source)}・${escapeHtml(r.best.shop)}</span></td>
          <td class="num">${r.min30 !== null ? `${yen(r.min30)}円` : "記録中"}</td>
        </tr>`
    )
    .join("\n");
  return `    <div class="table-scroll">
      <table class="article-table">
        <thead>
          <tr><th>順位</th><th>商品名</th><th>本日の1枚あたり</th><th>最安の買い方・ショップ</th><th>過去30日の最安(1枚あたり)</th></tr>
        </thead>
        <tbody>
${body}
        </tbody>
      </table>
    </div>`;
}

function renderYearCostTable(rows) {
  const cheapest = rows[0];
  const body = rows
    .map(
      (r) => `        <tr>
          <td><a href="${r.url}">${escapeHtml(r.name)}</a></td>
          <td class="num">${yen(r.yearCost)}円</td>
          <td class="num">${r === cheapest ? "―" : `+${yen(r.yearCost - cheapest.yearCost)}円`}</td>
        </tr>`
    )
    .join("\n");
  return `    <div class="table-scroll">
      <table class="article-table">
        <thead>
          <tr><th>商品名</th><th>両目・1年分(730枚)の目安</th><th>いちばん安い商品との差</th></tr>
        </thead>
        <tbody>
${body}
        </tbody>
      </table>
    </div>`;
}

function renderSpecTable(rows) {
  const body = rows
    .map(
      (r) => `        <tr>
          <td><a href="${r.url}">${escapeHtml(r.name)}</a></td>
          <td>${escapeHtml(r.specs.material || "―")}</td>
          <td class="num">${r.specs.water != null ? `${r.specs.water}%` : "―"}</td>
          <td class="num">${r.specs.dk != null ? r.specs.dk : "―"}</td>
          <td class="num">${r.specs.uv === true ? "あり" : r.specs.uv === false ? "なし" : "―"}</td>
        </tr>`
    )
    .join("\n");
  return `    <div class="table-scroll">
      <table class="article-table">
        <thead>
          <tr><th>商品名</th><th>素材</th><th>含水率</th><th>酸素透過率(Dk/t)</th><th>UVカット</th></tr>
        </thead>
        <tbody>
${body}
        </tbody>
      </table>
    </div>`;
}

/** 度数・乱視軸の範囲(公式情報で確認できた商品は規格、できなかった商品は公式ページへの案内) */
function renderSpecRangeSection(rows, article) {
  // 公式情報で規格を確認できた商品を先に、公式ページへの案内だけの商品を後に並べる
  const targets = [
    ...rows.filter((r) => r.product.lensSpec),
    ...rows.filter((r) => !r.product.lensSpec && r.product.officialProductUrl),
  ];
  if (targets.length === 0) return "";
  const blocks = targets
    .map((r) => {
      const inner = r.product.lensSpec
        ? renderLensSpecBody(r.product.lensSpec)
        : `<p class="article-note">作られている度数の範囲は、<a href="${escapeHtml(r.product.officialProductUrl)}" target="_blank" rel="noopener">メーカー公式の製品ページ</a>(添付文書)でご確認ください。</p>`;
      return `    <div class="spec-block">
      <h3 class="spec-title"><a href="${r.url}">${escapeHtml(r.name)}</a></h3>
      ${inner}
    </div>`;
    })
    .join("\n");
  return `  <section class="article-section">
    <h2 class="section-heading">${escapeHtml(article.specHeading)}</h2>
    <p class="article-note">${escapeHtml(article.specNote)}</p>
${blocks}
  </section>`;
}

function renderArticlePage({ article, rows, siteBaseUrl, today }) {
  const canonical = `${siteBaseUrl}/hikaku/${article.slug}/`;
  const cheapest = rows[0];
  const last = rows[rows.length - 1];
  const conclusion =
    `${monthDay(today)}の時点で、${escapeHtml(article.navLabel)}${rows.length}商品のうち1枚あたりがいちばん安いのは` +
    `<strong>${escapeHtml(cheapest.name)}</strong>で、<strong>1枚あたり${yen(cheapest.perLens)}円</strong>` +
    `(${escapeHtml(cheapest.best.source)}の「${escapeHtml(cheapest.best.shop)}」の${escapeHtml(cheapest.unitLabel)})です。` +
    (rows.length >= 2
      ? `いちばん高い${escapeHtml(last.name)}(1枚あたり${yen(last.perLens)}円)とは、両目で1年使うと約${yen(last.yearCost - cheapest.yearCost)}円の差になります。`
      : "");

  const otherArticles = articles
    .filter((a) => a.slug !== article.slug)
    .map((a) => `<a href="/hikaku/${a.slug}/">${escapeHtml(a.navLabel)}の最安値比較</a>`)
    .join("　/　");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "ホーム", item: `${siteBaseUrl}/` },
        { "@type": "ListItem", position: 2, name: article.title.replace(/【.*?】/g, ""), item: canonical },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: article.title.replace(/【.*?】/g, ""),
      itemListElement: rows.map((r, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: r.name,
        url: `${siteBaseUrl}${r.url}`,
      })),
    },
  ]
    .map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`)
    .join("\n");

  return `<!doctype html>
<html lang="ja">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-GQCW2NT4GB"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-GQCW2NT4GB');
</script>
<title>${escapeHtml(article.seoTitle)}</title>
<meta name="description" content="${escapeHtml(article.metaDescription)}" />
<link rel="canonical" href="${escapeHtml(canonical)}" />
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<meta property="og:type" content="article" />
<meta property="og:title" content="${escapeHtml(article.title)}" />
<meta property="og:description" content="${escapeHtml(article.metaDescription)}" />
<meta property="og:url" content="${escapeHtml(canonical)}" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Noto+Sans+JP:wght@400;500;700;900&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="/style.css" />
${jsonLd}
</head>
<body>

<div class="wrap">

  <header class="top">
    <h1>${escapeHtml(article.title)}</h1>
    <p class="subtitle">${escapeHtml(article.lead)}</p>
  </header>

  <nav class="breadcrumb" aria-label="パンくずリスト">
    <a href="/">ホーム</a><span class="sep">&gt;</span><span>${escapeHtml(article.navLabel)}の最安値比較</span>
  </nav>

  <section class="conclusion" aria-label="本日の結論">
    <p class="conclusion-label">本日の結論</p>
    <p class="conclusion-text">${conclusion}</p>
  </section>

  <section class="article-section">
    <h2 class="section-heading">1枚あたりの最安値ランキング(${monthDay(today)}更新)</h2>
    <p class="article-note">楽天市場・Yahoo!ショッピングのすべての箱数(まとめ買い)の中から、1枚あたりがいちばん安い買い方を商品ごとに選んで比べています。商品名を押すと、箱数別・ショップ別の詳しい価格を見られます。</p>
${renderRankingTable(rows)}
  </section>

  <section class="article-section">
    <h2 class="section-heading">両目で1年使った場合の費用の目安</h2>
    <p class="article-note">本日の1枚あたりの最安値で、両目に毎日1枚ずつ、1年間(730枚)使ったときの金額です。実際の金額は、買うタイミングやポイント還元、使う日数によって変わります。</p>
${renderYearCostTable(rows)}
  </section>

  <section class="article-section">
    <h2 class="section-heading">スペックの比較</h2>
    <p class="article-note">素材・含水率・酸素透過率・UVカットの有無です(メーカー公式・販売店の情報をもとに掲載)。最新の仕様は、各メーカーの公式サイトでご確認ください。</p>
${renderSpecTable(rows)}
  </section>

${renderSpecRangeSection(rows, article)}

  <section class="article-section article-guide">
    <h2 class="section-heading">${escapeHtml(article.guideHeading)}</h2>
${article.guideHtml}
  </section>

  <section class="trust" aria-label="当サイトについて">
    <p>コンタクトレンズは高度管理医療機器です。目の健康のため、購入前に眼科で検査を受け、その後も定期的に検診を受けてください。</p>
    <p>価格は楽天市場・Yahoo!ショッピングを毎日調べた時点のもので、実際の購入時の価格・送料・在庫とは異なる場合があります。最新の情報は各ショップのページでご確認ください。【広告】本サイトは広告を含みます。</p>
    <p>ほかのタイプの比較:${otherArticles}</p>
    <p>このサイトの運営者や、価格の調べ方については<a href="/about/">運営者情報</a>をご覧ください。<a href="/">トップページへ →</a></p>
  </section>

</div>
</body>
</html>
`;
}

export async function generateArticles() {
  const siteBaseUrl = (process.env.SITE_BASE_URL || "https://example.com").replace(/\/+$/, "");
  const today = todayJst();
  await mkdir(OUT_BASE, { recursive: true });
  const sitemapUrls = [];

  for (const article of articles) {
    const targets = products.filter((p) => p.specs && p.specs.type === article.specType);
    const rows = (await Promise.all(targets.map(loadProductRow))).filter(Boolean);
    if (rows.length === 0) {
      console.log(`[warn] 比較記事 ${article.slug}: 対象商品のデータがないため作成しません`);
      continue;
    }
    rows.sort((a, b) => a.perLens - b.perLens);
    const outDir = path.join(OUT_BASE, article.slug);
    await mkdir(outDir, { recursive: true });
    await writeFile(path.join(outDir, "index.html"), renderArticlePage({ article, rows, siteBaseUrl, today }), "utf-8");
    sitemapUrls.push(`${siteBaseUrl}/hikaku/${article.slug}/`);
    console.log(`[info] 比較記事を生成しました: /hikaku/${article.slug}/ (${rows.length}商品)`);
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (u) => `  <url>
    <loc>${escapeHtml(u)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>daily</changefreq>
  </url>`
  )
  .join("\n")}
</urlset>
`;
  await writeFile(path.join(OUT_BASE, "sitemap.xml"), sitemap, "utf-8");
}

const isDirectRun = process.argv[1] === fileURLToPath(import.meta.url);
if (isDirectRun) {
  generateArticles().catch((err) => {
    console.error("致命的なエラーが発生しました:", err);
    process.exit(1);
  });
}
