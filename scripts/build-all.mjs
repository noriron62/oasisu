// scripts/build-all.mjs
//
// scripts/products.config.mjs に定義された全商品について、
// 楽天・Yahoo!から価格を取得し、商品ごとに docs-xxx/data.json ・
// index.html ・ sitemap.xml ・ robots.txt を生成する。
//
// 商品数が増えても対応できるよう、以下の設計にしている。
//   - 商品を1つずつ順番に処理し、間に待ち時間を入れる（API負荷対策）
//   - 1商品でエラーが起きても、そこで全体を止めず次の商品へ進む
//     （失敗した商品は、前回成功時のファイルをそのまま残す）
//   - 最後に「何商品中、何商品成功したか」の一覧をログに出す
//
// 環境変数（GitHub Actions の Secrets）:
//   SITE_BASE_URL        サイトのドメイン（例: https://example.com）。
//                          商品ごとのURLは SITE_BASE_URL + "/" + slug + "/" で組み立てる。
//   RAKUTEN_APP_ID / RAKUTEN_ACCESS_KEY / RAKUTEN_AFFILIATE_ID
//   YAHOO_CLIENT_ID
//   MOSHIMO_A_ID / MOSHIMO_P_ID / MOSHIMO_PC_ID / MOSHIMO_PL_ID
//   VALUECOMMERCE_SID / VALUECOMMERCE_PID
// （すべて商品共通。商品ごとに変える必要はない）

import { readFile, writeFile, mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { products } from "./products.config.mjs";
import { generateRootFiles } from "./generate-root-files.mjs";
import { generateTopPage } from "./generate-top-page.mjs";
import { generateArticles } from "./generate-articles.mjs";
import { articleForSpecType } from "./articles.config.mjs";
import { scrapeShopPrice } from "./lib/scrape-rx-free.mjs";
import { scrapeOtherShopPrice } from "./lib/scrape-rx-free.mjs";
import {
  escapeHtml,
  renderTemplate,
  renderThemeStyle,
  sleep,
  fetchRakutenRaw,
  fetchRakutenByItemCode,
  resolveRakutenItemCodeFromPageUrl,
  scrapeRakutenSearchPage,
  fetchYahooRaw,
  normalizeRakutenItem,
  normalizeYahooItem,
  applyCommonFilters,
  buildRanking,
  renderUnitSection,
  renderReviewLinks,
  renderHeroSection,
  formatUpdatedText,
  buildJsonLd,
  buildBreadcrumbJsonLd,
  todayJstDateString,
  updatePriceHistory,
  renderPriceHistorySection,
  renderRxFreeSection,
  renderOtherShopsSection,
} from "./lib/common.mjs";
import { renderConclusionSection, renderFaqSection, renderTrustSection, renderExperienceSection, renderLensSpecSection } from "./lib/page-extras.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");
const TEMPLATE_PATH = path.join(ROOT, "docs-template", "site.template.html");
const STYLE_CSS_PATH = path.join(ROOT, "docs-template", "style.css");

// トップページ(generate-top-page.mjs)と同じ並び順にするための、
// ブランド(メーカー)表示順。ここに無いブランドは末尾に追加される。
const BRAND_ORDER = ["seed", "acuvue", "coopervision", "bausch", "alcon"];

/**
 * 各ページ最下部の「取り扱い商品一覧」を、メーカー(brand)ごとに
 * 見出し付きでグループ化して生成する。
 */
function renderProductListFooterByBrand(products) {
  const groups = new Map();
  for (const p of products) {
    const key = p.brandKey || p.brand || "other";
    if (!groups.has(key)) groups.set(key, { brand: p.brand || "その他", items: [] });
    groups.get(key).items.push(p);
  }
  const orderedKeys = [
    ...BRAND_ORDER.filter((k) => groups.has(k)),
    ...[...groups.keys()].filter((k) => !BRAND_ORDER.includes(k)),
  ];
  return orderedKeys
    .map((key) => {
      const { brand, items } = groups.get(key);
      const linksHtml = items
        .map(
          (p) =>
            `          <a href="/${p.slug}/">${escapeHtml(p.shortName || p.siteName)}</a>`
        )
        .join("\n");
      return `        <div class="footer-brand-group">
          <p class="footer-brand-name">${escapeHtml(brand)}</p>
${linksHtml}
        </div>`;
    })
    .join("\n");
}

const SITE_BASE_URL = (process.env.SITE_BASE_URL || "https://example.com").replace(/\/+$/, "");
const DELAY_BETWEEN_PRODUCTS_MS = 1500; // 商品間の待ち時間（API負荷対策）

const RAKUTEN_APP_ID = process.env.RAKUTEN_APP_ID || "";
const RAKUTEN_ACCESS_KEY = process.env.RAKUTEN_ACCESS_KEY || "";
const RAKUTEN_AFFILIATE_ID = process.env.RAKUTEN_AFFILIATE_ID || "";
const YAHOO_CLIENT_ID = process.env.YAHOO_CLIENT_ID || "";
const MOSHIMO = {
  aId: process.env.MOSHIMO_A_ID || "",
  pId: process.env.MOSHIMO_P_ID || "",
  pcId: process.env.MOSHIMO_PC_ID || "",
  plId: process.env.MOSHIMO_PL_ID || "",
};
const VALUECOMMERCE = {
  sid: process.env.VALUECOMMERCE_SID || "",
  pid: process.env.VALUECOMMERCE_PID || "",
};

/** 1商品ぶんを処理する（このcallの外に例外を投げない：呼び出し側でtry/catchする） */
async function buildOneProduct(product, template) {
  const siteUrl = `${SITE_BASE_URL}/${product.slug}/`;

  const [rakutenResult, yahooResult] = await Promise.all([
    fetchRakutenRaw({
      keyword: product.searchKeyword,
      appId: RAKUTEN_APP_ID,
      accessKey: RAKUTEN_ACCESS_KEY,
      affiliateId: RAKUTEN_AFFILIATE_ID,
      siteUrl,
    }),
    fetchYahooRaw({ keyword: product.searchKeyword, clientId: YAHOO_CLIENT_ID }),
  ]);

  if (rakutenResult.skipped) console.warn(`  [skip] 楽天: ${rakutenResult.skipped}`);
  if (yahooResult.skipped) console.warn(`  [skip] Yahoo!: ${yahooResult.skipped}`);

  let rakutenRawItems = rakutenResult.items;
  let yahooRawItems = yahooResult.items;

  // 比較単位に priceHint（想定価格帯）が設定されている場合、その価格帯を
  // 直接指定した追加取得を行う。安い順の取得だけでは、単価の安い商品が
  // 大量にあると、まとめ買い商品が取得件数の範囲外に埋もれてしまうことが
  // あるため、価格帯を直接指定して確実に拾えるようにする。
  const hintedUnits = product.units.filter((u) => u.priceHint);
  if (hintedUnits.length > 0) {
    const seenRakutenCodes = new Set(rakutenRawItems.map((i) => i.itemCode || i.itemUrl));
    const seenYahooCodes = new Set(yahooRawItems.map((i) => i.code || i.url));

    const hintedResults = await Promise.all(
      hintedUnits.flatMap((unit) => {
        // unit.hintedKeywords（配列）を指定すると、複数のキーワードで
        // それぞれ検索し、結果をすべて合流させる。表記ゆれ（例:
        // 「ワンデー」の有無）でAPIの検索結果に出てこないショップを
        // 拾うための仕組み。単一の hintedKeyword のみ指定した場合は
        // 従来通り1種類のキーワードだけで検索する。
        const keywords = unit.hintedKeywords || [unit.hintedKeyword || product.searchKeyword];
        return keywords.flatMap((keyword) => [
          fetchRakutenRaw({
            // 比較単位ごとに unit.hintedKeyword を指定した場合、価格帯指定の
            // 追加取得だけそのキーワードで検索する。同じ価格帯に類似の
            //他ユニット商品が大量にあり、通常のキーワードでは埋もれてしまう
            // ケース（例: 96枚×2箱が32枚×4箱セットに埋もれる）向けの仕組み。
            keyword,
            appId: RAKUTEN_APP_ID,
            accessKey: RAKUTEN_ACCESS_KEY,
            affiliateId: RAKUTEN_AFFILIATE_ID,
            siteUrl,
            maxPages: 5,
            minPrice: unit.priceHint.min,
            maxPrice: unit.priceHint.max,
          }).then((r) => ({ source: "rakuten", unit: unit.key, ...r })),
          fetchYahooRaw({
            keyword,
            clientId: YAHOO_CLIENT_ID,
            maxPages: 5,
            minPrice: unit.priceHint.min,
            maxPrice: unit.priceHint.max,
          }).then((r) => ({ source: "yahoo", unit: unit.key, ...r })),
        ]);
      })
    );

    for (const result of hintedResults) {
      if (result.source === "rakuten") {
        const newItems = result.items.filter(
          (i) => !seenRakutenCodes.has(i.itemCode || i.itemUrl)
        );
        for (const i of newItems) seenRakutenCodes.add(i.itemCode || i.itemUrl);
        rakutenRawItems = rakutenRawItems.concat(newItems);
      } else {
        const newItems = result.items.filter((i) => !seenYahooCodes.has(i.code || i.url));
        for (const i of newItems) seenYahooCodes.add(i.code || i.url);
        yahooRawItems = yahooRawItems.concat(newItems);
      }
    }
    console.log(
      `  [debug] 価格帯指定の追加取得: 楽天+${rakutenRawItems.length - rakutenResult.items.length}件 / Yahoo!+${yahooRawItems.length - yahooResult.items.length}件`
    );

    // 診断用ログ：どの比較単位の価格帯ヒントで、実際に何件見つかったか
    // 個別に確認できるようにする（「0件」の原因調査に使う）
    for (let i = 0; i < hintedUnits.length; i++) {
      const unit = hintedUnits[i];
      const rakutenHint = hintedResults[i * 2];
      const yahooHint = hintedResults[i * 2 + 1];
      console.log(
        `    [debug] ${unit.label}のヒント(¥${unit.priceHint.min}〜¥${unit.priceHint.max}): 楽天${rakutenHint.items.length}件 / Yahoo!${yahooHint.items.length}件`
      );
      for (const item of rakutenHint.items.slice(0, 5)) {
        console.log(`      [楽天/${unit.label}ヒント] ¥${item.itemPrice} ${item.itemName}`);
      }
      for (const item of yahooHint.items.slice(0, 5)) {
        console.log(`      [Yahoo!/${unit.label}ヒント] ¥${item.price} ${item.name}`);
      }
    }
  }

  const rakutenItems = applyCommonFilters(
    rakutenRawItems
      .filter((i) => product.isCorrectProduct(i.itemName))
      .map((i) => normalizeRakutenItem(i, { affiliateId: RAKUTEN_AFFILIATE_ID, moshimo: MOSHIMO }))
  );
  const yahooItems = applyCommonFilters(
    yahooRawItems
      .filter((i) => product.isCorrectProduct(i.name))
      .map((i) => normalizeYahooItem(i, { valuecommerce: VALUECOMMERCE }))
  );

  // 診断用ログ：ブランド判定・処方箋フィルタ後、比較単位への振り分け前の
  // 総数と商品名サンプルを出しておく（「該当0件」の原因調査に使う）
  console.log(
    `  [debug] ブランド判定後の件数: 楽天${rakutenItems.length}件 / Yahoo!${yahooItems.length}件`
  );
  for (const item of rakutenItems.slice(0, 5)) {
    console.log(`    [楽天] ¥${item.price} ${item.name}`);
  }
  for (const item of yahooItems.slice(0, 5)) {
    console.log(`    [Yahoo!] ¥${item.price} ${item.name}`);
  }
  // 「〇箱」という文字列を含む商品だけをピンポイントで抽出する
  // （全件のうち、実際にどんな箱数表記があるのか確認するため）
  const withBoxCount = [...rakutenItems, ...yahooItems].filter((i) =>
    /\d箱/.test((i.name || "").replace(/\s/g, ""))
  );
  console.log(`  [debug] 「〇箱」を含む商品: ${withBoxCount.length}件`);
  for (const item of withBoxCount.slice(0, 15)) {
    console.log(`    [${item.source}] ¥${item.price} ${item.name}`);
  }

  // 商品ごとの比較単位（例: 90枚×2箱／90枚1箱）ごとにランキングを作る。
  // 単位は配列の順番に処理し、先に該当した商品は後の単位では重複して
  // 拾わないようにする（例: 「90枚×2箱セット」に該当した商品が
  // 「90枚1箱」側にも二重計上されるのを防ぐ）。
  const claimedRakuten = new Set();
  const claimedYahoo = new Set();
  const itemKey = (item) => `${item.shop}__${item.price}__${item.url}`;

  const unitResults = [];
  for (const unit of product.units) {
    const rakutenCandidates = rakutenItems.filter(
      (i) => !claimedRakuten.has(itemKey(i)) && unit.matches(i.name, i.price)
    );
    const yahooCandidates = yahooItems.filter(
      (i) => !claimedYahoo.has(itemKey(i)) && unit.matches(i.name, i.price)
    );

    // 【実験的機能】楽天のキーワード検索API(IchibaItem/Search)が、なぜか
    // 特定のショップを検索結果に含めてくれないことがある問題への対策。
    // unit.enableSearchPageScrape: true を指定した比較単位だけ、公式APIを
    // 使わず検索結果ページを直接読み取り、そこで見つかった商品も候補に
    // 加える。ページの内部構造に依存した緩い抽出のため、既存の商品には
    // 影響が出ないよう、明示的に有効化した単位でしか動かない。
    if (unit.enableSearchPageScrape && unit.priceHint) {
      const scraped = await scrapeRakutenSearchPage(unit.hintedKeyword || product.searchKeyword, {
        minPrice: unit.priceHint.min,
        maxPrice: unit.priceHint.max,
      });
      for (const s of scraped) {
        if (!s.name) continue; // 商品名を抽出できなかったものは判定できないため除外
        if (!product.isCorrectProduct(s.name)) continue;
        if (!unit.matches(s.name, s.price)) continue;
        rakutenCandidates.push({
          source: "楽天市場",
          name: s.name,
          price: s.price,
          url: s.url,
          shop: s.shop,
          caption: "",
          catchcopy: "",
        });
      }
    }

    // APIの検索結果に、たまたま毎回出てこないショップがあった場合の救済策。
    // unit.manualListings に手動で登録しておくと、API結果に合流させる。
    // 各エントリは次の3通りのいずれかを指定できる:
    //   price    … 固定値（手動更新）
    //   itemCode … 商品コードで毎回自動的に最新価格を取得
    //   pageUrl  … 商品ページのURLから商品コードを自動で見つけ出したうえで、
    //              毎回自動的に最新価格を取得（itemCodeが分からない場合の
    //              入り口。一度見つけた商品コードは変わらないことが多いが、
    //              念のため毎回解決し直す）
    if (unit.manualListings) {
      for (const m of unit.manualListings.rakuten || []) {
        let itemCode = m.itemCode;
        if (!itemCode && m.pageUrl) {
          itemCode = await resolveRakutenItemCodeFromPageUrl(m.pageUrl, { siteUrl });
        }
        if (itemCode) {
          const fetched = await fetchRakutenByItemCode(itemCode, {
            appId: RAKUTEN_APP_ID,
            accessKey: RAKUTEN_ACCESS_KEY,
            affiliateId: RAKUTEN_AFFILIATE_ID,
            siteUrl,
          });
          console.log(
            fetched
              ? `  [manualListings/itemCode] ${itemCode}: ¥${fetched.price}（自動取得）`
              : `  [manualListings/itemCode] ${itemCode}: 取得失敗`
          );
          if (fetched) {
            // itemCode指定の場合、店舗名・アフィリエイトリンク・画像は
            // APIから取得したものをそのまま使う（設定で上書きされていれば
            // そちらを優先する）。
            rakutenCandidates.push({ ...fetched, ...(m.shop ? { shop: m.shop } : {}) });
          }
        } else {
          rakutenCandidates.push({ ...m, source: "楽天市場" });
        }
      }
      for (const m of unit.manualListings.yahoo || []) {
        yahooCandidates.push({ ...m, source: "Yahoo!ショッピング" });
      }
    }

    for (const i of rakutenCandidates) claimedRakuten.add(itemKey(i));
    for (const i of yahooCandidates) claimedYahoo.add(itemKey(i));

    const topN = product.rankingTopN || 5;
    const rakutenRanking = buildRanking(rakutenCandidates, unit.totalLenses, topN, product.lensesPerBox || 30);
    const yahooRanking = buildRanking(yahooCandidates, unit.totalLenses, topN, product.lensesPerBox || 30);
    unitResults.push({ unit, rakutenRanking, yahooRanking });
  }

  // ---- 「その他のショップ」(楽天/Yahoo!以外の独自サイト)の価格取得 ----
  // unit.otherShops に設定がある比較単位だけ対象にする。
  // 「総合最安値」の比較対象にも含めるため、楽天/Yahoo!の総合最安値計算より
  // 前にここで取得しておく。
  const otherShopsRankedByUnitKey = {};
  for (const unit of product.units) {
    if (!unit.otherShops || unit.otherShops.length === 0) continue;
    const items = [];
    for (const shop of unit.otherShops) {
      const price =
        typeof shop.staticPrice === "number" ? shop.staticPrice : await scrapeOtherShopPrice(shop.scrapeUrl);
      console.log(
        price !== null
          ? `  [その他のショップ] ${shop.shop} ${unit.label}: ¥${price}${typeof shop.staticPrice === "number" ? "（固定値）" : ""}`
          : `  [その他のショップ] ${shop.shop} ${unit.label}: 取得失敗`
      );
      if (price === null) continue;
      items.push({ shop: shop.shop, price, url: shop.affiliateUrl, source: "その他のショップ", image: shop.image });
    }
    // 通常の楽天/Yahoo!ランキングと同じ関数(buildRanking)に通すことで、
    // 順位・1箱あたり単価・1枚あたり単価を正しく計算する
    // （直接pushしただけでは、これらの項目がundefinedのままになってしまう）。
    otherShopsRankedByUnitKey[unit.key] = buildRanking(items, unit.totalLenses, items.length, product.lensesPerBox || 30);
  }

  // 「総合最安値」は、特定の比較単位に固定するのではなく、
  // 全ユニット(1箱・2箱・6箱など)の最安値候補の中から、
  // 1枚あたり単価(rawUnitPrice、四捨五入前の値)が最も安いものを選ぶ。
  // 四捨五入後のunitPriceで比較すると、同額になった際に配列内で先に
  // 出てくるユニットが残ってしまい、実際にはわずかに安い方を見逃す
  // ことがあるため、必ず四捨五入前の値で比較する。
  // 「その他のショップ」(アットレンズ等)も、同じページ内に掲載している以上、
  // 「最安値」と謳うからには比較対象に含める（楽天/Yahoo!だけで計算すると、
  // 実際にはその他のショップの方が安いのに矛盾した表示になってしまうため）。
  let overallBest = null;
  let overallBestUnit = null;
  let overallBestUnitResult = null;
  for (const unitResult of unitResults) {
    const { unit, rakutenRanking, yahooRanking } = unitResult;
    const otherShopBest = (otherShopsRankedByUnitKey[unit.key] || [])[0];
    for (const candidate of [rakutenRanking[0], yahooRanking[0], otherShopBest]) {
      if (!candidate) continue;
      if (!overallBest || candidate.rawUnitPrice < overallBest.rawUnitPrice) {
        overallBest = candidate;
        overallBestUnit = unit;
        overallBestUnitResult = unitResult;
      }
    }
  }

  const updatedAt = new Date().toISOString();
  const outDir = path.join(ROOT, product.outputDir);
  await mkdir(outDir, { recursive: true });

  // ---- 処方箋不要ショップ(レンズモード・レンズラボ等)の価格取得 ----
  // rxFreeShops が設定されている商品(今のところプロクリアワンデーのみ)だけ
  // 対象にする。公式APIが無いため、商品ページを直接取得して価格を読み取る。
  let rxFreeSectionHtml = "";
  let rxFreeBestForHistory = null; // 価格推移データ用（別枠で記録する）
  if (product.rxFreeShops) {
    const { quantities, shops } = product.rxFreeShops;
    const shopResults = [];
    for (const shop of shops) {
      const shopQuantities = [];
      for (const qty of quantities) {
        const page = shop.pages[qty];
        if (!page) continue;
        // staticPrice（手動固定値）が設定されているページは、スクレイピングせず
        // その値をそのまま使う（JavaScript描画等でスクレイピングできないショップ向け）
        const price =
          typeof page.staticPrice === "number" ? page.staticPrice : await scrapeShopPrice(page.scrapeUrl, qty);
        console.log(
          price !== null
            ? `  [処方箋不要] ${shop.name} ${qty}箱: ¥${price}${typeof page.staticPrice === "number" ? "（固定値）" : ""}`
            : `  [処方箋不要] ${shop.name} ${qty}箱: 取得失敗`
        );
        shopQuantities.push({ qty, productPrice: price, affiliateUrl: page.affiliateUrl });
      }
      shopResults.push({ name: shop.name, shippingFor: shop.shippingFor, quantities: shopQuantities });
    }

    // 総合最安値(処方箋不要側)を、価格推移グラフ用に先に控えておく
    for (const shop of shopResults) {
      for (const q of shop.quantities) {
        if (q.productPrice === null) continue;
        const total = q.productPrice + shop.shippingFor(q.qty);
        const rawUnitPrice = total / (q.qty * 30);
        if (!rxFreeBestForHistory || rawUnitPrice < rxFreeBestForHistory.rawUnitPrice) {
          rxFreeBestForHistory = {
            rawUnitPrice,
            unitPrice: Math.round(rawUnitPrice),
            // グラフには合計金額ではなく「1箱あたり」の金額を記録する。
            // 合計金額のままだと、日によって最安の箱数(1/2/4/6箱)が
            // 入れ替わるたびにグラフの数字が大きく飛んでしまうため。
            price: Math.round(total / q.qty),
            shop: shop.name,
            source: shop.name,
            url: q.affiliateUrl,
            unitLabel: `${q.qty}箱`,
          };
        }
      }
    }

    const sectionHtml = renderRxFreeSection({
      productName: product.shortName || product.siteName,
      quantities,
      shopResults,
    });

    // 処方箋不要ショップの価格推移も、処方箋あり側とは別ファイルで
    // 独立して記録する（両者は買い方の体験が異なるため、あえて1つの
    // グラフにまとめず、別々のグラフとして持たせる）。
    let rxFreePriceHistoryHtml = "";
    if (rxFreeBestForHistory) {
      const rxHistoryPath = path.join(outDir, "price-history-rxfree.json");
      let rxHistory = [];
      try {
        rxHistory = JSON.parse(await readFile(rxHistoryPath, "utf-8"));
        if (rxHistory.some((h) => !h.unitLabel)) rxHistory = [];
      } catch {
        rxHistory = [];
      }
      rxHistory = updatePriceHistory(rxHistory, {
        date: todayJstDateString(),
        price: rxFreeBestForHistory.price,
        unitLabel: rxFreeBestForHistory.unitLabel,
        source: rxFreeBestForHistory.source,
        shop: rxFreeBestForHistory.shop,
        url: rxFreeBestForHistory.url,
      });
      await writeFile(rxHistoryPath, JSON.stringify(rxHistory, null, 2), "utf-8");
      rxFreePriceHistoryHtml = renderPriceHistorySection({
        history: rxHistory,
        productName: `${product.shortName || product.siteName}（処方箋不要ショップ）`,
        lensesPerBox: 30,
      });
    }

    rxFreeSectionHtml =
      sectionHtml +
      (rxFreePriceHistoryHtml ? `\n\n${rxFreePriceHistoryHtml}` : "") +
      `\n\n  <hr style="border:none; border-top:1px solid var(--line); margin:32px 0;" />\n\n  <h2 class="section-heading" style="margin-bottom:4px;">処方箋ありでも良ければこちら</h2>`;

  }

  const payload = {
    siteName: product.siteName,
    keyword: product.searchKeyword,
    updatedAt,
    overallBest,
    // トップページのカード表示で「(6箱換算)」のように単位を出すために保持しておく
    overallBestUnitLabel: overallBestUnit ? overallBestUnit.label : null,
    units: unitResults.map(({ unit, rakutenRanking, yahooRanking }) => ({
      key: unit.key,
      label: unit.label,
      totalLenses: unit.totalLenses,
      rakuten: rakutenRanking,
      yahoo: yahooRanking,
    })),
  };

  // style.cssは全商品共通のため、docs-template/style.css を正本として
  // 毎回自動的にコピーする（商品ごとに手動で置く必要をなくすため）。
  await copyFile(STYLE_CSS_PATH, path.join(outDir, "style.css"));

  // ---- 価格推移（履歴）の更新 ----
  // 箱数によって日ごとに「一番お得な単位」が入れ替わりうるため、固定の
  // 比較単位を追い続けるのではなく、その日の総合最安値(overallBest)を
  // 1箱換算した価格を docs-xxx/price-history.json に記録していく
  // （直近30日分を保持）。
  let priceHistorySectionHtml = "";
  let historyForExtras = []; // 結論の一文・FAQでも使うため、外側に保持しておく
  if (overallBest && overallBestUnit) {
    const lensesPerBox = product.lensesPerBox || 30;
    const perBoxPrice = Math.round(overallBest.rawUnitPrice * lensesPerBox);

    const historyPath = path.join(outDir, "price-history.json");
    let history = [];
    try {
      history = JSON.parse(await readFile(historyPath, "utf-8"));
      // 旧形式（固定の比較単位の合計金額を記録していた形式）のデータが
      // 残っていた場合、今回の設計変更に伴いリセットして新形式で貯め直す
      if (history.some((h) => !h.unitLabel)) {
        history = [];
      }
    } catch {
      history = []; // ファイルが無い（初回実行）場合は空から始める
    }

    history = updatePriceHistory(history, {
      date: todayJstDateString(),
      price: perBoxPrice,
      unitLabel: overallBestUnit.label,
      source: overallBest.source,
      shop: overallBest.shop,
      url: overallBest.url,
    });

    await writeFile(historyPath, JSON.stringify(history, null, 2), "utf-8");
    historyForExtras = history;

    priceHistorySectionHtml = renderPriceHistorySection({
      history,
      productName: product.siteName.replace(/最安値通販価格情報$/, "").trim(),
      lensesPerBox,
    });
  }

  // ---- HTML生成 ----
  const canonicalUrl = siteUrl;
  const allItems = unitResults.flatMap((r) => [...r.rakutenRanking, ...r.yahooRanking]);
  // 「商品とは」欄の画像は、各商品フォルダに用意しているproduct-1.jpg
  // (運営者が手動でアップロードした、確実に正しい商品写真)を常に使う。
  // productInfoImageOverride(外部URL指定)がある場合のみ、そちらを優先する。
  const rakutenImage = product.productInfoImageOverride || "images/product-1.jpg";

  // 上ですでに取得済みの otherShopsRankedByUnitKey から、表示用HTMLを生成する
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

  const html = renderTemplate(template, {
    PAGE_TITLE: escapeHtml(product.siteName),
    // 検索結果に出る<title>。seoTitleがあればそれを使い、なければ従来どおり
    // 「サイト名｜楽天・Yahoo!ショッピング比較」にする。
    HEAD_TITLE: escapeHtml(product.seoTitle || `${product.siteName}｜楽天・Yahoo!ショッピング比較`),
    META_DESCRIPTION: escapeHtml(product.metaDescription),
    SUBTITLE: escapeHtml(product.subtitle),
    CANONICAL_URL: escapeHtml(canonicalUrl),
    SEARCH_CONSOLE_VERIFICATION: product.searchConsoleVerification || "",
    THEME_STYLE: renderThemeStyle(product.theme),
    JSON_LD:
      buildJsonLd({
        productName: product.productSchemaName,
        siteName: product.siteName,
        allItems,
        brandName: product.brandName,
      }) +
      "\n" +
      buildBreadcrumbJsonLd({
        siteBaseUrl: SITE_BASE_URL,
        productName: product.shortName || product.siteName,
        productUrl: canonicalUrl,
      }),
    BREADCRUMB_HTML: `  <nav class="breadcrumb" aria-label="パンくずリスト">
    <a href="/">ホーム</a><span class="sep">&gt;</span><span>${escapeHtml(product.shortName || product.siteName)}</span>
  </nav>`,
    PRODUCT_LIST_FOOTER_HTML: renderProductListFooterByBrand(products),
    UPDATED_TEXT: escapeHtml(formatUpdatedText(updatedAt)),
    HERO_SECTION: overallBest
      ? renderHeroSection(overallBest, overallBestUnit.heroLabel, overallBestUnit.heroName)
      : "",
    RX_FREE_SECTION: rxFreeSectionHtml,
    PRODUCT_INTRO: product.productIntroHtml,
    UNITS_HTML: unitsHtml,
    PRICE_HISTORY_SECTION: priceHistorySectionHtml,
    CONCLUSION_SECTION: renderConclusionSection({
      productName: product.shortName || product.siteName.replace(/\s*最安値.*$/, ""),
      overallBest,
      unitLabel: overallBestUnit ? overallBestUnit.label : "",
      history: historyForExtras,
      today: todayJstDateString(),
      rxFreeBest: rxFreeBestForHistory,
    }),
    FAQ_SECTION: renderFaqSection({
      productName: product.shortName || product.siteName.replace(/\s*最安値.*$/, ""),
      unitResults,
      otherShopsRankedByUnitKey,
      history: historyForExtras,
      today: todayJstDateString(),
    }),
    EXPERIENCE_SECTION: renderExperienceSection(product.experience),
    LENS_SPEC_SECTION: renderLensSpecSection(product),
    ARTICLE_LINK_SECTION: (() => {
      const a = articleForSpecType(product.specs && product.specs.type);
      return a
        ? `  <p class="article-link"><a href="/hikaku/${a.slug}/">${escapeHtml(a.navLabel)}の全商品を1枚あたりの値段で比較する →</a></p>`
        : "";
    })(),
    TRUST_SECTION: renderTrustSection({
      brandKey: product.brandKey,
      hasEyeCareNotice: /高度管理医療機器/.test(`${product.productIntroHtml || ""}${product.productInfoHtml || ""}`),
    }),
    PRODUCT_INFO_HEADING: escapeHtml(product.productInfoHeading),
    PRODUCT_INFO_HTML: product.productInfoHtml,
    PRODUCT_INFO_IMAGE: escapeHtml(rakutenImage),
    REVIEW_LINKS: renderReviewLinks(
      overallBestUnitResult?.rakutenRanking[0],
      overallBestUnitResult?.yahooRanking[0]
    ),
  });

  await writeFile(path.join(outDir, "data.json"), JSON.stringify(payload, null, 2), "utf-8");
  await writeFile(path.join(outDir, "index.html"), html, "utf-8");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${escapeHtml(canonicalUrl)}</loc>
    <lastmod>${updatedAt.slice(0, 10)}</lastmod>
    <changefreq>daily</changefreq>
  </url>
</urlset>
`;
  await writeFile(path.join(outDir, "sitemap.xml"), sitemap, "utf-8");

  const robots = `User-agent: *
Allow: /

Sitemap: ${canonicalUrl}sitemap.xml
`;
  await writeFile(path.join(outDir, "robots.txt"), robots, "utf-8");

  const summaryParts = unitResults.map(
    ({ unit, rakutenRanking, yahooRanking }) =>
      `${unit.label}: 楽天${rakutenRanking.length}件/Yahoo!${yahooRanking.length}件`
  );

  // トップページの商品カードで使う「本日の総合最安値」情報。
  // overallBestが無い(該当商品が1件も見つからなかった)場合はnullを返す。
  const topPageCard = overallBest
    ? {
        perBoxPrice: Math.round(overallBest.rawUnitPrice * (product.lensesPerBox || 30)),
        lensesPerBox: product.lensesPerBox || 30,
        unitPrice: overallBest.unitPrice,
        unitLabel: overallBestUnit.label,
      }
    : null;

  return { ok: true, summary: summaryParts.join(" / "), topPageCard };
}

async function main() {
  const template = await readFile(TEMPLATE_PATH, "utf-8");

  // PRODUCT_ID が指定されている場合（"all" 以外）は、その商品だけに絞り込む。
  // 未指定・空文字・"all" の場合は、これまで通り全商品を処理する。
  const productIdFilter = (process.env.PRODUCT_ID || "").trim();
  const targetProducts =
    productIdFilter && productIdFilter !== "all"
      ? products.filter((p) => p.id === productIdFilter)
      : products;

  if (productIdFilter && productIdFilter !== "all" && targetProducts.length === 0) {
    console.error(
      `[error] 指定された商品ID「${productIdFilter}」が products.config.mjs に見つかりません。`
    );
    process.exit(1);
  }

  if (targetProducts.length !== products.length) {
    console.log(`[info] 対象を絞り込んで実行します: ${targetProducts.map((p) => p.id).join(", ")}`);
  }

  const results = [];

  for (const product of targetProducts) {
    console.log(`\n=== ${product.siteName} (${product.slug}) ===`);
    try {
      const result = await buildOneProduct(product, template);
      console.log(`  OK: ${result.summary}`);
      results.push({ id: product.id, ok: true, detail: result.summary });
    } catch (err) {
      console.error(`  [error] ${product.id} の処理に失敗しました: ${err.message}`);
      results.push({ id: product.id, ok: false, detail: err.message });
      // このまま次の商品の処理へ進む（全体を止めない）
    }
    await sleep(DELAY_BETWEEN_PRODUCTS_MS);
  }

  console.log("\n=== 実行結果サマリー ===");
  const okCount = results.filter((r) => r.ok).length;
  const ngCount = results.length - okCount;
  for (const r of results) {
    console.log(`  ${r.ok ? "OK  " : "FAIL"} ${r.id}: ${r.detail}`);
  }
  console.log(`\n合計 ${results.length}商品中、成功 ${okCount}件 / 失敗 ${ngCount}件`);

  if (ngCount > 0) {
    console.log(
      "一部の商品でエラーが発生しましたが、成功した商品のファイルは正常に更新されています。"
    );
  }

  // ルート用ファイル（sitemap_index.xml / robots.txt）は、PRODUCT_ID による
  // 絞り込みに関わらず、常に全商品分を対象に再生成する
  // （商品を1つ追加しただけでも索引に反映されるようにするため）。
  await generateRootFiles();

  // トップページも同様に、PRODUCT_ID の絞り込みに関わらず常に全商品分を
  // 対象に再生成する（各商品の最新 data.json から値を読み込むため、
  // 一部商品だけをビルドした場合でも他商品のカードは前回分の値のまま
  // 正しく表示される）。
  await generateTopPage();

  // タイプ別の比較記事(/hikaku/〜/)も、全商品の最新 data.json から毎回作り直す
  await generateArticles();
}

main().catch((err) => {
  console.error("致命的なエラーが発生しました:", err);
  process.exit(1);
});
