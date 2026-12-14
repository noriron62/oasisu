// ------------------------------------------------------------------
// 商品ページの「似た商品との違い」。
// products.config.mjs の商品に compare: { ids: [...], points: [{ title, html }] } を書くと出る。
// 表と値段の差の文は、仕様(specs)と毎日の価格(data.json)から自動で作る。
// points の文章は商品ごとに人が書いて見直したもの。値段は毎日変わるので points には書かない。
// ------------------------------------------------------------------

import { escapeHtml } from "./common.mjs";
import { readProductData, productNameHtml } from "./layout.mjs";

const nameOf = (p) => p.shortName || p.siteName.replace(/\s*最安値.*$/, "");

export function renderCompareSection({ product, products, root, overallBest }) {
  const c = product.compare;
  if (!c || !Array.isArray(c.ids) || c.ids.length === 0) return "";
  const others = c.ids.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  if (others.length === 0) return "";

  const perOf = (p) => {
    if (p.id === product.id) return overallBest && typeof overallBest.rawUnitPrice === "number" ? overallBest.rawUnitPrice : null;
    const d = readProductData(root, p);
    return d && d.overallBest && typeof d.overallBest.rawUnitPrice === "number" ? d.overallBest.rawUnitPrice : null;
  };
  const rows = [product, ...others].map((p) => ({ p, per: perOf(p), s: p.specs || {} }));
  const me = rows[0];

  const tr = rows
    .map(({ p, per, s }) => {
      const isMe = p.id === product.id;
      const name = isMe ? `<strong>${productNameHtml(nameOf(p))}</strong><span class="sub">このページの商品</span>` : `<a href="/${p.slug}/">${productNameHtml(nameOf(p))}</a>`;
      return `<tr${isMe ? ' class="best"' : ""}>
<td>${name}</td>
<td class="per">${per !== null ? `<span class="num">${Math.round(per)}</span>円` : "―"}</td>
<td>${p.lensesPerBox || 30}枚</td>
<td>${escapeHtml(s.material || "―")}</td>
<td>${s.water != null ? `${s.water}%` : "―"}</td>
<td>${s.dk != null ? s.dk : "―"}</td>
<td>${s.uv === true ? "あり" : s.uv === false ? "なし" : "―"}</td>
</tr>`;
    })
    .join("\n");

  // 本日の値段の差(自動)
  let priceText = "";
  if (me.per !== null) {
    const parts = rows.slice(1).filter((r) => r.per !== null).map((r) => {
      const diff = Math.round(r.per) - Math.round(me.per);
      if (diff === 0) return `${escapeHtml(nameOf(r.p))}と同じ`;
      return `${escapeHtml(nameOf(r.p))}より<strong>${Math.abs(diff)}円${diff > 0 ? "安く" : "高く"}</strong>`;
    });
    if (parts.length) {
      const yearDiff = rows.slice(1).filter((r) => r.per !== null && Math.round(r.per) > Math.round(me.per));
      const yearText = yearDiff.length
        ? `両目で毎日使うと1年で約730枚なので、1枚${Math.round(yearDiff[0].per) - Math.round(me.per)}円の差は、${escapeHtml(nameOf(yearDiff[0].p))}と比べて年間およそ${((Math.round(yearDiff[0].per) - Math.round(me.per)) * 730).toLocaleString("ja-JP")}円の差になります。`
        : "";
      priceText = `<p>本日の1枚あたりで比べると、${escapeHtml(nameOf(product))}は${parts.join("、")}なっています。${yearText}</p>`;
    }
  }

  const points = (c.points || [])
    .map((pt) => `<h3>${escapeHtml(pt.title)}</h3>\n${pt.html}`)
    .join("\n");

  return `<section class="sec compare" id="s-compare">
<h2 class="sec-h">似た商品との違い</h2>
<p class="sec-lead">${escapeHtml(nameOf(product))}と、よく比べられる${others.length}商品を、本日の1枚あたりの最安値と仕様で並べました。</p>
<div class="tbl-wrap"><table class="tbl cmp">
<thead><tr><th>商品</th><th style="text-align:right">1枚あたり</th><th>1箱</th><th>素材</th><th>含水率</th><th>酸素透過率<br>(Dk/t)</th><th>UVカット</th></tr></thead>
<tbody>
${tr}
</tbody></table></div>
${priceText}
<div class="compare-points">
${points}
</div>
<p class="updated-small">仕様はメーカー公式・販売店の情報をもとにしています。合うレンズは目の状態によって違うので、変えるときは眼科で相談してください。</p>
</section>`;
}
