// ------------------------------------------------------------------
// 値下がり情報
// 各商品の docs-xxx/price-history.json(1日1件、1箱あたりの最安値)から、
// 「1枚あたりの最安値が下がった日」を見つける。
//
// 載せる条件(どちらか):
//   ・前日より1枚あたり3円以上下がった
//   ・過去30日の中でいちばん安くなった(記録が7日分以上あるときだけ)
// どちらの場合も、四捨五入した値段で1円以上下がったときだけ載せる。
// 値上がりは載せない。直近14日より古いものは出さない。
// ------------------------------------------------------------------
import fs from "node:fs";
import path from "node:path";
import { escapeHtml } from "./common.mjs";
import { typeLabelOf } from "./layout.mjs";

const BIG_DROP_YEN = 3;
const LOW_WINDOW_DAYS = 30;
const LOW_MIN_RECORDS = 7;
export const RECENT_DAYS = 14;

function addDays(dateStr, n) {
  const d = new Date(dateStr + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

function readHistory(root, product) {
  try {
    const file = path.join(root, product.outputDir, "price-history.json");
    const h = JSON.parse(fs.readFileSync(file, "utf8"));
    return Array.isArray(h) ? h.filter((e) => e && e.date && typeof e.price === "number") : [];
  } catch {
    return [];
  }
}

/** 直近 RECENT_DAYS 日の値下がりを新しい順に返す */
export function computePriceDrops({ products, root, today }) {
  const since = addDays(today, -(RECENT_DAYS - 1));
  const drops = [];
  for (const product of products) {
    const perBox = product.lensesPerBox || 30;
    const h = readHistory(root, product).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
    const per = (e) => e.price / perBox;
    for (let i = 1; i < h.length; i++) {
      const e = h[i];
      if (e.date < since || e.date > today) continue;
      const cur = per(e);
      const prev = per(h[i - 1]);
      const from = Math.round(prev);
      const to = Math.round(cur);
      if (from - to < 1) continue;
      const windowStart = addDays(e.date, -LOW_WINDOW_DAYS);
      const past = h.slice(0, i).filter((x) => x.date >= windowStart);
      const big = prev - cur >= BIG_DROP_YEN;
      const low = past.length >= LOW_MIN_RECORDS && cur < Math.min(...past.map(per));
      if (!big && !low) continue;
      drops.push({ date: e.date, product, from, to, low });
    }
  }
  return drops.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.from - b.to - (a.from - a.to)));
}

const nameOf = (p) => p.shortName || p.siteName;
const mmdd = (date) => `${Number(date.slice(5, 7))}/${Number(date.slice(8, 10))}`;

/**
 * トップページの更新情報用。同じ日の値下がりは1行にまとめる。
 * 返す形: { date, html }
 */
export function priceDropUpdateItems(drops) {
  const byDate = new Map();
  for (const d of drops) {
    if (!byDate.has(d.date)) byDate.set(d.date, []);
    byDate.get(d.date).push(d);
  }
  return [...byDate.entries()].map(([date, list]) => {
    if (list.length === 1) {
      const d = list[0];
      return {
        date,
        html: `<a href="/${d.product.slug}/">${escapeHtml(nameOf(d.product))}の最安値が1枚${d.from}円→${d.to}円に下がりました</a>`,
      };
    }
    const parts = list
      .map((d) => `<a href="/${d.product.slug}/">${escapeHtml(nameOf(d.product))}</a>(${d.from}円→${d.to}円)`)
      .join("・");
    return { date, html: `${parts}の最安値が下がりました` };
  });
}

/**
 * 右の欄の「最近の値下がり(直近14日)」。
 * currentProduct を渡すと、その商品の値下がりを先に出す。
 */
export function renderRecentDropsBox({ drops, currentProduct = null, type = null, limit = 4 }) {
  // type(近視用・乱視用・遠近両用)を渡すと、そのタイプの商品だけに絞る
  if (type) drops = drops.filter((d) => typeLabelOf(d.product) === type);
  const mine = currentProduct ? drops.filter((d) => d.product.id === currentProduct.id) : [];
  const others = drops.filter((d) => !currentProduct || d.product.id !== currentProduct.id);
  const list = [...mine, ...others].slice(0, limit);
  const body = list.length
    ? list
        .map((d) => {
          const isMine = currentProduct && d.product.id === currentProduct.id;
          return `<a class="side-link side-drop${isMine ? " is-mine" : ""}" href="/${d.product.slug}/"><span><span class="side-drop-date">${mmdd(d.date)}</span>${escapeHtml(nameOf(d.product))}</span><span class="p">${d.from}→${d.to}円</span></a>`;
        })
        .join("\n")
    : `<p class="side-drop-empty">直近14日に、目立った値下がりはありません。</p>`;
  return `<nav class="side-box side-drops" aria-label="最近の値下がり">
<p class="side-h">${type ? type + "の" : ""}最近の値下がり(直近14日)</p>
${body}
<p class="side-drop-note">1枚あたりの最安値です。</p>
</nav>`;
}
