// ------------------------------------------------------------------
// 商品ページ(docs-xxx/index.html)を組み立てる。
// build-all.mjs が価格を集めたあとにこの関数を呼ぶ。保存済みの data.json から
// 同じ形のデータを作れば、価格を取りに行かずに見た目だけ確かめることもできる。
// ------------------------------------------------------------------

import {
  escapeHtml,
  renderTemplate,
  renderUnitSection,
  renderOtherShopsSection,
  renderReviewLinks,
  formatUpdatedText,
  buildJsonLd,
  buildBreadcrumbJsonLd,
  todayJstDateString,
} from "./common.mjs";
import {
  renderConclusionSection,
  renderFaqSection,
  renderTrustSection,
  renderExperienceSection,
  renderLensSpecSection,
} from "./page-extras.mjs";
import {
  renderTopStrip,
  renderSiteHeader,
  renderSiteFooter,
  renderHeadAssets,
  readProductData,
  typeLabelOf,
  splitProductName,
  productNameHtml,
  TYPE_COLORS,
} from "./layout.mjs";
import { articleForSpecType } from "../articles.config.mjs";
import { renderCompareSection } from "./compare-section.mjs";
import { renderAdvisor } from "./advisor.mjs";

const yen = (n) => Math.round(n).toLocaleString("ja-JP");

/** 02 箱数別の最安値:各モールの1位だけを並べた表 */
function renderUnitSummary({ unitResults, otherShopsRankedByUnitKey, bestUnitKey }) {
  const hasOther = unitResults.some((r) => (otherShopsRankedByUnitKey[r.unit.key] || []).length > 0);
  const cell = (item) =>
    item
      ? `<a class="shop-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener sponsored">${escapeHtml(item.shop)} →</a><span class="sub">合計${yen(item.price)}円・1箱${yen(item.boxUnitPrice)}円</span>`
      : `<span class="sub">該当なし</span>`;
  const rows = unitResults
    .map((r) => {
      const other = (otherShopsRankedByUnitKey[r.unit.key] || [])[0];
      const cands = [r.rakutenRanking[0], r.yahooRanking[0], other].filter(Boolean);
      const min = cands.length ? cands.reduce((a, b) => (b.rawUnitPrice < a.rawUnitPrice ? b : a)) : null;
      return `<tr${r.unit.key === bestUnitKey ? ' class="best"' : ""}>
<td class="lbl-cell" style="font-weight:700;white-space:nowrap">${escapeHtml(r.unit.label)}</td>
<td class="mall" data-label="楽天市場の1位">${cell(r.rakutenRanking[0])}</td>
<td class="mall" data-label="Yahoo!ショッピングの1位">${cell(r.yahooRanking[0])}</td>
${hasOther ? `<td class="mall" data-label="その他のショップ">${cell(other)}</td>\n` : ""}<td class="per">${min ? `<span class="num">${yen(min.unitPrice)}</span>円〜` : "―"}</td>
</tr>`;
    })
    .join("\n");
  return `<div class="tbl-wrap"><table class="tbl units" style="min-width:620px">
<thead><tr><th>箱数</th><th>楽天市場の1位</th><th>Yahoo!ショッピングの1位</th>${hasOther ? "<th>その他のショップ</th>" : ""}<th style="text-align:right">1枚あたり</th></tr></thead>
<tbody>
${rows}
</tbody></table></div>`;
}

/** サイドバー:同じタイプのほかの商品(前回ビルドの data.json から1枚あたりを読む) */
function renderSameTypeBox({ product, products, root }) {
  const type = typeLabelOf(product);
  const others = products
    .filter((p) => p.id !== product.id && typeLabelOf(p) === type)
    .map((p) => {
      const d = readProductData(root, p);
      const per = d && d.overallBest && typeof d.overallBest.rawUnitPrice === "number" ? Math.round(d.overallBest.rawUnitPrice) : null;
      return { p, per };
    })
    .sort((a, b) => (a.per ?? 1e9) - (b.per ?? 1e9));
  if (others.length === 0) return "";
  const article = articleForSpecType(product.specs && product.specs.type);
  const links = others
    .map(
      ({ p, per }) =>
        `<a class="side-link" href="/${p.slug}/"><span>${productNameHtml(p.shortName || p.siteName)}</span>${per !== null ? `<span class="p">${per}円</span>` : ""}</a>`
    )
    .join("\n");
  return `<nav class="side-box" aria-label="ほかの${type}">
<p class="side-h" style="background:${TYPE_COLORS[type]}">ほかの${type}ワンデー</p>
${links}
${article ? `<a class="side-more" href="/hikaku/${article.slug}/">${type}${others.length + 1}商品を比べる →</a>` : ""}
</nav>`;
}

import { computePriceDrops, renderRecentDropsBox } from "./price-drops.mjs";

export function renderProductPage(ctx) {
  const {
    product,
    products,
    root,
    template,
    canonicalUrl,
    siteBaseUrl,
    updatedAt,
    unitResults,
    otherShopsRankedByUnitKey,
    overallBest,
    overallBestUnit,
    overallBestUnitResult,
    priceHistorySectionHtml,
    historyForExtras,
    rxFreeSectionHtml,
    rxFreeBestForHistory,
  } = ctx;

  const name = product.shortName || product.siteName.replace(/\s*最安値.*$/, "");
  const type = typeLabelOf(product);
  const { base, suffix } = splitProductName(name);
  const lensesPerBox = product.lensesPerBox || 30;
  const allItems = unitResults.flatMap((r) => [...r.rakutenRanking, ...r.yahooRanking]);

  const otherShopsHtmlByUnitKey = {};
  for (const unit of product.units) {
    if (!otherShopsRankedByUnitKey[unit.key]) continue;
    otherShopsHtmlByUnitKey[unit.key] = renderOtherShopsSection(unit, otherShopsRankedByUnitKey[unit.key]);
  }
  const unitsHtml = unitResults
    .map(({ unit, rakutenRanking, yahooRanking }) =>
      renderUnitSection(unit, rakutenRanking, yahooRanking, otherShopsHtmlByUnitKey[unit.key] || "")
    )
    .join("\n");

  const stats = overallBest
    ? `<div class="p-stats">
<div><p class="lbl">本日の1枚あたり</p><p class="val price"><span class="num">${yen(overallBest.unitPrice)}</span>円</p></div>
<div><p class="lbl">最安の買い方</p><p class="val small">${escapeHtml(overallBestUnit.label)}</p></div>
<div><p class="lbl">1箱(${lensesPerBox}枚)あたり</p><p class="val"><span class="num">${yen(overallBest.boxUnitPrice)}</span>円</p></div>
</div>`
    : "";

  const hasExperience = !!(product.experience && product.experience.items && product.experience.items.length);
  const toc = [
    ["s-best", "本日の最安値"],
    ["s-units", "箱数別の最安値"],
    ...(rxFreeSectionHtml ? [["s-rx", "処方箋なしで買えるショップ"]] : []),
    ["s-history", "価格推移"],
    ["s-about", "商品について"],
    ...(product.compare ? [["s-compare", "似た商品との違い"]] : []),
    ...(hasExperience ? [["s-exp", "運営者の体験"]] : []),
    ...(product.lensSpec || product.officialProductUrl ? [["s-spec", "度数の範囲"]] : []),
    ["s-faq", "よくある質問"],
    ["s-reviews", "口コミ"],
  ]
    .map(([id, label]) => `<a class="side-link" href="#${id}">${label}<span>›</span></a>`)
    .join("\n");

  const experienceBox = hasExperience
    ? `<div class="side-exp"><p class="side-h">運営者の体験</p><div>この商品は運営者が実際に使ったことがあります。<br><a href="#s-exp" style="font-weight:700">体験談を読む →</a></div></div>`
    : `<div class="side-exp"><p class="side-h">運営者の体験</p><div>運営者は、メダリストワンデープラスを長年愛用しています。<br><a href="/medalist-saiyasu/#s-exp" style="font-weight:700">体験談を読む →</a></div></div>`;

  const historyBody =
    priceHistorySectionHtml ||
    `<p style="border:1px dashed #B9D3EC;border-radius:6px;padding:20px;text-align:center;font-size:13px;color:#4A6378">価格の記録を始めたばかりです。記録が2日分以上たまると、ここに過去30日の最安値の動きをグラフで表示します。</p>`;

  // 検索結果のタイトルは全商品同じ形。ページの見出し(H1)と同じ言葉で始める
  const headTitle = product.seoTitle || `${name} 最安値【毎日更新】楽天・Yahoo!比較`;
  return renderTemplate(template, {
    HEAD_TITLE: escapeHtml(headTitle),
    META_DESCRIPTION: escapeHtml(product.metaDescription),
    // og:titleもtitleと同じにする(違うとGoogleが古い「〜最安値価格情報」をタイトルに使ってしまうため)
    PAGE_TITLE: escapeHtml(headTitle),
    CANONICAL_URL: escapeHtml(canonicalUrl),
    SEARCH_CONSOLE_VERIFICATION: product.searchConsoleVerification || "",
    HEAD_ASSETS: renderHeadAssets("style.css"),
    JSON_LD:
      buildJsonLd({ productName: product.productSchemaName, siteName: product.siteName, allItems, brandName: product.brandName }) +
      "\n" +
      buildBreadcrumbJsonLd({ siteBaseUrl, productName: name, productUrl: canonicalUrl }),
    TOP_STRIP: renderTopStrip(formatUpdatedText(updatedAt).replace("最終更新: ", "") + " 更新"),
    SITE_HEADER: renderSiteHeader(),
    SITE_FOOTER: renderSiteFooter(products),
    ADVISOR: renderAdvisor(products, root),
    BREADCRUMB: (() => {
      const a = articleForSpecType(product.specs && product.specs.type);
      return `<a href="/">トップ</a><span class="sep">›</span>${a ? `<a href="/hikaku/${a.slug}/">${escapeHtml(a.navLabel)}</a><span class="sep">›</span>` : ""}<span>${escapeHtml(name)}</span>`;
    })(),
    TAG_COLOR: TYPE_COLORS[type],
    TAG_TEXT: escapeHtml(`${type}・${product.brand || ""}・1日使い捨て`),
    H1_LINE1: escapeHtml(base),
    H1_LINE2: escapeHtml(suffix ? suffix + " " : ""),
    SUBTITLE: escapeHtml(product.subtitle || ""),
    STATS: stats,
    CONCLUSION: renderConclusionSection({
      productName: name,
      overallBest,
      unitLabel: overallBestUnit ? overallBestUnit.label : "",
      history: historyForExtras,
      today: todayJstDateString(),
      rxFreeBest: rxFreeBestForHistory,
      mallRxNote: product.mallRxNote || "",
    }),
    UPDATED_TEXT: escapeHtml(formatUpdatedText(updatedAt)),
    RX_FREE_SECTION: rxFreeSectionHtml
      ? `  <section class="sec rx-free" id="s-rx">\n    <h2 class="sec-h">処方箋なしで買えるショップ</h2>\n${rxFreeSectionHtml}\n  </section>`
      : "",
    UNIT_SUMMARY: renderUnitSummary({
      unitResults,
      otherShopsRankedByUnitKey,
      bestUnitKey: overallBestUnit ? overallBestUnit.key : null,
    }),
    UNITS_HTML: unitsHtml,
    PRODUCT_INTRO: product.productIntroHtml || "",
    PRICE_HISTORY: historyBody,
    PRODUCT_INFO_HEADING: escapeHtml(product.productInfoHeading || `${name}とは`),
    PRODUCT_INFO_HTML: product.productInfoHtml || "",
    IMG_ALT: escapeHtml(name),
    BAND_IMG: escapeHtml(product.productInfoImageOverride || "images/product-1.jpg"),
    COMPARE_SECTION: renderCompareSection({ product, products, root, overallBest }),
    EXPERIENCE_SECTION: renderExperienceSection(product.experience),
    LENS_SPEC_SECTION: renderLensSpecSection(product),
    FAQ_ITEMS: renderFaqSection({
      productName: name,
      unitResults,
      otherShopsRankedByUnitKey,
      history: historyForExtras,
      today: todayJstDateString(),
    }),
    REVIEW_LINKS: renderReviewLinks(overallBestUnitResult?.rakutenRanking[0], overallBestUnitResult?.yahooRanking[0]),
    SIDE_TOC: toc,
    SIDE_SAME_TYPE: renderSameTypeBox({ product, products, root }),
    SIDE_DROPS: renderRecentDropsBox({ drops: computePriceDrops({ products, root, today: todayJstDateString() }), currentProduct: product, type: typeLabelOf(product) }),
    SIDE_EXPERIENCE: experienceBox,
    SIDE_NOTE: renderTrustSection({ brandKey: product.brandKey }),
  });
}
