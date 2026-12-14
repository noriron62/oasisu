// ------------------------------------------------------------------
// 運営者情報ページ(docs-root/about/index.html)を作る。
// 文章を直すときは、このファイルの中の文を書きかえる。
// ヘッダー・フッター(全商品の一覧)はほかのページと共通なので、商品を増やすと自動でそろう。
// ------------------------------------------------------------------

import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { products } from "./products.config.mjs";
import { articles } from "./articles.config.mjs";
import {
  renderTopStrip,
  renderSiteHeader,
  renderSiteFooter,
  renderHeadAssets,
  TYPE_ORDER,
  TYPE_COLORS,
  typeLabelOf,
} from "./lib/layout.mjs";
import { renderAdvisor } from "./lib/advisor.mjs";

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(__filename), "..");
const OUT_DIR = path.join(ROOT, "docs-root", "about");

const TITLE = "運営者情報｜コンタクトレンズ最安値通販価格情報";
const DESCRIPTION =
  "コンタクトレンズ最安値通販価格情報の運営者情報です。サイトの目的、価格情報の取得方法、広告表記についてご案内しています。";

function renderSidebar() {
  const typeLinks = TYPE_ORDER.map((type) => {
    const article = articles.find((a) => a.navLabel.startsWith(type));
    const n = products.filter((p) => typeLabelOf(p) === type).length;
    return `<a class="side-link" href="${article ? `/hikaku/${article.slug}/` : "/#list"}"><span><span class="side-dot" style="background:${TYPE_COLORS[type]}"></span>${type}ワンデー</span><span class="p" style="color:#4A6378">${n}商品</span></a>`;
  }).join("\n");
  return `<nav class="side-box" aria-label="このページの目次">
<p class="side-h">このページの目次</p>
<a class="side-link" href="#s-operator">運営者について<span>›</span></a>
<a class="side-link" href="#s-purpose">サイトの目的<span>›</span></a>
<a class="side-link" href="#s-price">価格情報について<span>›</span></a>
<a class="side-link" href="#s-ad">広告について<span>›</span></a>
<a class="side-link" href="#s-buy">ご購入にあたって<span>›</span></a>
</nav>
<nav class="side-box" aria-label="タイプ別">
<p class="side-h">タイプ別に比べる</p>
${typeLinks}
<a class="side-more" href="/#list">全商品の一覧 →</a>
</nav>
<div class="side-exp"><p class="side-h">運営者の体験</p><div>運営者は、メダリストワンデープラスを長年愛用しています。<br><a href="/medalist-saiyasu/#s-exp" style="font-weight:700">体験談を読む →</a></div></div>`;
}

export async function generateAboutPage() {
  const html = `<!doctype html>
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
<title>${TITLE}</title>
<meta name="description" content="${DESCRIPTION}" />
<link rel="canonical" href="https://newmediagallery.org/about/" />
<link rel="icon" href="/favicon.ico" sizes="any" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<meta property="og:type" content="website" />
<meta property="og:title" content="${TITLE}" />
<meta property="og:description" content="${DESCRIPTION}" />
<meta property="og:url" content="https://newmediagallery.org/about/" />
<meta name="twitter:card" content="summary" />
${renderHeadAssets()}
</head>
<body class="site">

${renderTopStrip("")}
${renderSiteHeader()}

<nav class="site-crumb" aria-label="パンくずリスト"><div class="site-inner"><a href="/">トップ</a><span class="sep">›</span><span>運営者情報</span></div></nav>

<section class="p-band a-band">
<div class="site-inner">
  <div class="p-band-text">
    <span class="p-tag" style="color:#1A63AD">About</span>
    <h1>運営者情報</h1>
    <p class="p-band-sub">コンタクトレンズ最安値通販価格情報について</p>
  </div>
</div>
</section>

<div class="site-body">
<main class="site-main">

  <section class="sec about-text" id="s-operator">
    <h2 class="sec-h">運営者について</h2>
    <p>当サイト「コンタクトレンズ最安値通販価格情報」は、<strong>noriron</strong>が個人で運営しています。</p>
    <p>私自身も日常的にコンタクトレンズを使っていて、「毎回どのショップが一番安いのか調べるのが手間だな」という実感がありました。きっと、ほかのコンタクト愛用者の方も同じことを考えているんじゃないかなと考えて、価格を毎日チェックして一覧にできないかと考え、皆さんに愛用してもらおうと、このサイトを作りました。</p>
  </section>

  <section class="sec about-text" id="s-purpose">
    <h2 class="sec-h">サイトの目的</h2>
    <p>楽天市場・Yahoo!ショッピングで販売されている、人気の1日使い捨てコンタクトレンズの価格を毎日チェックし、購入単位(箱数・パック)ごとの最安値ショップをまとめています。</p>
    <p>「同じ商品なのに、ショップによって単位や価格の見せ方がバラバラで比較しづらい」という状況を整理し、1枚あたりの単価で公平に比較できることを目指しています。</p>
  </section>

  <section class="sec about-text" id="s-price">
    <h2 class="sec-h">価格情報について</h2>
    <p>掲載している価格は、楽天市場・Yahoo!ショッピングの価格を、毎日チェックして更新しています。</p>
    <p class="about-note">※ 表示価格は取得した時点のものであり、実際の購入時点の価格・送料・在庫状況とは異なる場合があります。ご購入の際は、必ず各ショップの商品ページで最新の情報をご確認ください。当サイトの情報の正確性について、完全性を保証するものではありません。</p>
  </section>

  <section class="sec about-text" id="s-ad">
    <h2 class="sec-h">広告について</h2>
    <p>当サイトは、楽天アフィリエイト・Yahoo!ショッピング等の広告プログラムを利用しています。</p>
  </section>

  <section class="sec about-text" id="s-buy">
    <h2 class="sec-h">コンタクトレンズのご購入にあたって</h2>
    <p class="about-note">コンタクトレンズは高度管理医療機器です。当サイトは価格比較を目的とした情報サイトであり、医療的なアドバイスを行うものではありません。ご自身の目に合った商品かどうかは個人差があるため、ご購入・ご使用にあたっては、眼科での検査・処方をふまえたうえでご検討ください。</p>
  </section>

</main>

<aside class="site-side">
${renderSidebar()}
</aside>
</div>

${renderSiteFooter(products)}

${renderAdvisor(products, ROOT)}

</body>
</html>
`;
  await mkdir(OUT_DIR, { recursive: true });
  await writeFile(path.join(OUT_DIR, "index.html"), html, "utf-8");
  console.log("[info] 運営者情報ページを生成しました: /about/");
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === __filename;
if (isDirectRun) {
  generateAboutPage().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
