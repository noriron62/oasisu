// ------------------------------------------------------------------
// サイト共通の部品(上の帯・ヘッダー・フッター)。
// 商品ページ・トップページ・比較記事のすべてで同じものを使う。
// ------------------------------------------------------------------

import { readFileSync } from "node:fs";
import path from "node:path";
import { escapeHtml } from "./common.mjs";

export const SITE_NAME = "コンタクトレンズ最安値通販価格情報 毎日更新中！";
export const SITE_TAGLINE = "1枚あたりの値段で、本当に安い買い方がわかる";

/** products.config.mjs の specs.type → 表示用のタイプ名 */
export const TYPE_ORDER = ["近視用", "乱視用", "遠近両用"];
export function typeLabelOf(product) {
  const t = product.specs && product.specs.type;
  if (t === "乱視用") return "乱視用";
  if (t === "遠近両用") return "遠近両用";
  return "近視用";
}
export const TYPE_COLORS = { 近視用: "#1F6FBF", 乱視用: "#0C7C72", 遠近両用: "#7048B8" };
export const TYPE_MARKS = { 近視用: "近", 乱視用: "乱", 遠近両用: "遠" };

/** 商品名を「本体の名前」と「乱視用・遠近両用などの後ろの部分」に分ける(改行の位置をそろえるため) */
export function splitProductName(name) {
  const i = name.indexOf(" ");
  if (i === -1) return { base: name, suffix: "" };
  return { base: name.slice(0, i), suffix: name.slice(i + 1) };
}
/** 商品名をHTMLにする。後ろの部分(乱視用など)は途中で改行しない */
export function productNameHtml(name) {
  const { base, suffix } = splitProductName(name);
  return suffix ? `${escapeHtml(base)} <span class="nb">${escapeHtml(suffix)}</span>` : escapeHtml(base);
}

/** 各商品の data.json(前回のビルド結果)を読む。無ければ null */
export function readProductData(root, product) {
  try {
    return JSON.parse(readFileSync(path.join(root, product.outputDir, "data.json"), "utf-8"));
  } catch {
    return null;
  }
}

export function renderTopStrip(updatedText) {
  return `<div class="site-strip"><div class="site-inner">
  <span>楽天市場・Yahoo!ショッピングのコンタクトレンズ最安値を毎日チェック</span>${updatedText ? `<span>${escapeHtml(updatedText)}</span>` : ""}
</div></div>`;
}

export function renderSiteHeader() {
  return `<header class="site-header"><div class="site-inner">
  <a class="site-logo" href="/">
    <span class="site-mark" aria-hidden="true">最</span>
    <span class="site-name"><span class="site-title">${escapeHtml(SITE_NAME)}</span><span class="site-tagline">${escapeHtml(SITE_TAGLINE)}</span></span>
  </a>
  <nav class="site-nav" aria-label="メニュー">
    <a href="/#type">タイプ別比較</a>
    <a href="/#list">商品一覧</a>
    <a href="/erabikata/">選び方</a>
    <a href="/#spec">スペック比較</a>
    <a href="/#guide">コラム</a>
    <a href="/about/">運営者情報</a>
  </nav>
</div></header>`;
}

/** フッター:全商品をタイプ別に並べる */
export function renderSiteFooter(products) {
  const cols = TYPE_ORDER.map((type) => {
    const links = products
      .filter((p) => typeLabelOf(p) === type)
      .map((p) => `<a href="/${p.slug}/">${escapeHtml(p.shortName || p.siteName)}</a>`)
      .join("");
    return `<div class="site-foot-col"><p class="site-foot-h">${type}</p>${links}</div>`;
  }).join("\n");
  return `<footer class="site-footer"><div class="site-inner site-foot-grid">
${cols}
<div class="site-foot-col"><p class="site-foot-h">このサイトについて</p><a href="/about/">運営者情報</a><a href="/erabikata/">コンタクトレンズの選び方の目安</a><a href="/#spec">スペック比較表</a><a href="/#guide">コンタクトレンズ選びのコラム</a><a href="/hikaku/kinshi-oneday/">近視用ワンデーの比較</a><a href="/hikaku/ranshi-oneday/">乱視用ワンデーの比較</a><a href="/hikaku/enkin-oneday/">遠近両用ワンデーの比較</a></div>
</div>
<p class="site-foot-note">【広告】本サイトは広告を含みます。価格は楽天市場・Yahoo!ショッピングを毎日調べた時点のもので、実際の購入時の価格・送料・在庫とは異なる場合があります。<br>© 2026 コンタクトレンズ最安値通販価格情報</p>
</footer>`;
}

/** <head>内の共通の読み込み(フォント・スタイル) */
export function renderHeadAssets(stylePath = "/style.css") {
  return `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Noto+Sans+JP:wght@400;500;700;900&family=Barlow+Condensed:wght@600;700&display=swap" rel="stylesheet" />
<link rel="stylesheet" href="${stylePath}" />`;
}
