// ------------------------------------------------------------------
// 商品ページに追加する「そのページにしかない情報」の部品。
//   1. 結論の一文(ページ上部):本日の最安値と、過去の平均との比較
//   2. よくある質問(FAQ):その日のデータを使って答える
//   3. 信頼性の情報(ページ下部):運営者情報・眼科の案内・メーカー公式サイト
// どれもその日の価格データから毎日作り直すので、商品ごと・日ごとに内容が変わる。
// ------------------------------------------------------------------

import { escapeHtml } from "./common.mjs";

const yen = (n) => Math.round(n).toLocaleString("ja-JP");

// メーカー公式サイト(ブランド単位)。2026-12に各URLが公式サイトであることを確認済み。
export const MAKER_OFFICIAL_SITES = {
  seed: { name: "シード", url: "https://www.seed.co.jp/" },
  acuvue: { name: "アキュビュー(ジョンソン・エンド・ジョンソン)", url: "https://www.acuvue.com/ja-jp/" },
  coopervision: { name: "クーパービジョン", url: "https://coopervision.jp/" },
  bausch: { name: "ボシュロム", url: "https://www.bausch.co.jp/" },
  alcon: { name: "アルコン", url: "https://www.myalcon.com/jp/contact-lenses/" },
};

/** "2026-12-12" → "12月12日" */
function formatMonthDay(dateStr) {
  const [, m, d] = dateStr.split("-").map(Number);
  return `${m}月${d}日`;
}

/** 今日を除いた過去の記録(1箱あたりの価格)の平均。7日分未満なら null */
function pastAverage(history, today) {
  const past = (history || []).filter((h) => h.date !== today);
  if (past.length < 7) return null;
  return { avg: past.reduce((s, h) => s + h.price, 0) / past.length, days: past.length };
}

/**
 * 1. 結論の一文
 * overallBest: 総合最安値の商品(buildRankingの1件)
 * unitLabel: その比較単位の表示名(例:「6箱(192枚)」)
 * history: 価格推移の記録(1箱あたりの価格)。今日の分を含む
 */
export function renderConclusionSection({ productName, overallBest, unitLabel, history, today, rxFreeBest, mallRxNote }) {
  if (!overallBest) return "";
  const lensesPerBox = overallBest.lensesPerBox || 30;
  const perBoxToday = Math.round(overallBest.rawUnitPrice * lensesPerBox);

  let sentence =
    `${formatMonthDay(today)}の時点で${escapeHtml(productName)}をいちばん安く買えるのは、` +
    `<strong>${escapeHtml(overallBest.source)}の「${escapeHtml(overallBest.shop)}」の${escapeHtml(unitLabel)}</strong>です。` +
    `合計${yen(overallBest.price)}円で、<strong>1枚あたり${yen(overallBest.unitPrice)}円</strong>` +
    `(1箱${lensesPerBox}枚あたり${yen(perBoxToday)}円)になります。`;

  // 過去の平均より安い日だけ、その差を書く(高い日・ほぼ同じ日は書かない)
  const past = pastAverage(history, today);
  if (past) {
    const diff = Math.round(past.avg - perBoxToday);
    if (diff >= 10) {
      sentence += `過去${past.days}日間の平均(1箱あたり${yen(past.avg)}円)より<strong>${yen(diff)}円安く</strong>なっています。`;
    }
  }

  let rxFreeSentence = "";
  if (rxFreeBest) {
    rxFreeSentence = `<p style="font-size:13px;color:#4A6378">処方箋不要のショップでは、${escapeHtml(rxFreeBest.shop)}の${escapeHtml(rxFreeBest.unitLabel)}が1枚あたり${yen(rxFreeBest.unitPrice)}円です。</p>`;
  }

  // 楽天・Yahoo!のショップで処方箋の提出が一般的な商品だけに出す短い注意書き
  const mallRxSentence = mallRxNote
    ? `<p style="font-size:13px;color:#4A6378">${escapeHtml(mallRxNote)}</p>`
    : "";

  return `<div class="best-box">
      <p>${sentence}</p>
      ${mallRxSentence}
      ${rxFreeSentence}
      <a class="btn-orange" href="${escapeHtml(overallBest.url)}" target="_blank" rel="noopener sponsored">このショップで見る →</a>
    </div>`;
}

/** 1つの比較単位の中で、楽天・Yahoo!・その他のショップのうち最も安いもの */
function bestOfUnit(unitResult, otherShopsRanked) {
  const candidates = [unitResult.rakutenRanking[0], unitResult.yahooRanking[0], (otherShopsRanked || [])[0]].filter(Boolean);
  return candidates.reduce((a, b) => (!a || b.rawUnitPrice < a.rawUnitPrice ? b : a), null);
}

/** 楽天・Yahoo!それぞれの、全比較単位を通した1枚あたりの最安 */
function bestBySource(unitResults, key) {
  let best = null;
  for (const r of unitResults) {
    const item = r[key][0];
    if (item && (!best || item.rawUnitPrice < best.item.rawUnitPrice)) best = { item, unit: r.unit };
  }
  return best;
}

/**
 * 2. よくある質問(FAQ)
 */
export function renderFaqSection({ productName, unitResults, otherShopsRankedByUnitKey, history, today }) {
  const qa = [];
  const name = escapeHtml(productName);

  // Q. 楽天とYahoo!、どちらが安い？
  const r = bestBySource(unitResults, "rakutenRanking");
  const y = bestBySource(unitResults, "yahooRanking");
  if (r && y) {
    const cheaper = r.item.rawUnitPrice <= y.item.rawUnitPrice ? r : y;
    const other = cheaper === r ? y : r;
    const cheaperName = cheaper === r ? "楽天市場" : "Yahoo!ショッピング";
    const otherName = cheaper === r ? "Yahoo!ショッピング" : "楽天市場";
    const same = Math.round(cheaper.item.rawUnitPrice) === Math.round(other.item.rawUnitPrice);
    qa.push({
      q: "楽天市場とYahoo!ショッピング、どちらが安いですか？",
      a: same
        ? `${formatMonthDay(today)}の時点では、どちらも1枚あたり${yen(cheaper.item.unitPrice)}円で、ほぼ同じです。`
        : `${formatMonthDay(today)}の時点では<strong>${cheaperName}</strong>のほうが安く、最安は${escapeHtml(cheaper.unit.label)}の1枚あたり${yen(cheaper.item.unitPrice)}円です(${otherName}の最安は1枚あたり${yen(other.item.unitPrice)}円)。` +
          `ただし、実際の負担額はポイント還元やクーポンで変わります。よく使うほうのポイント倍率も、購入前に確認してください。`,
    });
  }

  // Q. 何箱まとめて買うのがお得？
  const perUnit = unitResults
    .map((ur) => ({ unit: ur.unit, best: bestOfUnit(ur, (otherShopsRankedByUnitKey || {})[ur.unit.key]) }))
    .filter((x) => x.best);
  if (perUnit.length >= 2) {
    const cheapest = perUnit.reduce((a, b) => (b.best.rawUnitPrice < a.best.rawUnitPrice ? b : a));
    const list = perUnit.map((x) => `${escapeHtml(x.unit.label)}:1枚あたり${yen(x.best.unitPrice)}円`).join("、");
    qa.push({
      q: "何箱まとめて買うのがいちばんお得ですか？",
      a: `${formatMonthDay(today)}の比較では、${list}で、<strong>${escapeHtml(cheapest.unit.label)}</strong>がいちばん割安です。` +
        `まとめ買いは1枚あたりが安くなりやすい一方、使い切るまでの期間が長くなります。度数が変わる可能性がある方は、使い切れる量を選んでください。`,
    });
  }

  // Q. 最近、値上がりしていますか？
  const h = history || [];
  if (h.length >= 7) {
    const min = h.reduce((a, b) => (b.price < a.price ? b : a));
    const max = h.reduce((a, b) => (b.price > a.price ? b : a));
    const first = h[0];
    const last = h[h.length - 1];
    const diff = last.price - first.price;
    const trend =
      Math.abs(diff) < 10
        ? "大きな値動きはなく、ほぼ横ばいです"
        : diff > 0
        ? `${formatMonthDay(first.date)}と比べて1箱あたり${yen(diff)}円上がっています`
        : `${formatMonthDay(first.date)}と比べて1箱あたり${yen(-diff)}円下がっています`;
    qa.push({
      q: "最近、値上がりしていますか？",
      a:
        min.price === max.price
          ? `当サイトが記録している過去${h.length}日間、最安値(1箱あたり)はずっと${yen(min.price)}円で、値動きはありません。`
          : `当サイトが記録している過去${h.length}日間の最安値(1箱あたり)は${yen(min.price)}円〜${yen(max.price)}円で、${trend}。詳しくは上の「価格推移」のグラフをご覧ください。`,
    });
  } else {
    qa.push({
      q: "最近、値上がりしていますか？",
      a: "価格の記録を始めてから日が浅いため、まだ判断できません。毎日の最安値を記録しているので、7日分たまるとここで値動きをお知らせします。",
    });
  }

  // Q. 処方箋なしで買えますか？(固定の回答)
  qa.push({
    q: "処方箋なしで買えますか？",
    a: `ショップによって、購入時に処方箋の提出を求めるところと求めないところがあります。ただし、${name}を含むコンタクトレンズは高度管理医療機器です。処方箋の有無にかかわらず、眼科で検査を受けて、度数やベースカーブなどを確認してから購入してください。`,
  });

  const items = qa
    .map(
      ({ q, a }) => `    <div class="faq-item">
      <h3 class="faq-q">Q. ${q}</h3>
      <p class="faq-a">${a}</p>
    </div>`
    )
    .join("\n");

  return items;
}

/**
 * 3. 信頼性の情報(ページ下部)
 * hasEyeCareNotice: 商品紹介文にすでに眼科の案内がある場合は、重ねて表示しない
 */
export function renderTrustSection({ brandKey }) {
  // 新デザインではサイドバーの注意書きとして表示する(眼科の案内・メーカー公式・運営者情報)
  const maker = MAKER_OFFICIAL_SITES[brandKey];
  const makerLink = maker
    ? `製品の詳しい仕様や正しい使い方は、<a href="${escapeHtml(maker.url)}" target="_blank" rel="noopener">${escapeHtml(maker.name)} 公式サイト</a>でご確認ください。`
    : "";
  return `<div class="side-note">コンタクトレンズは高度管理医療機器です。購入前に眼科で検査を受け、定期的に検診を受けてください。${makerLink}運営者や価格の調べ方は<a href="/about/">運営者情報</a>をご覧ください。</div>`;
}

/**
 * 4. 運営者の使用体験(products.config.mjs の experience がある商品だけ表示)
 */
export function renderExperienceSection(experience) {
  if (!experience || !experience.items || experience.items.length === 0) return "";
  const rows = experience.items
    .map(
      (it) => `    <div class="experience-item">
      <p class="experience-label">${escapeHtml(it.label)}</p>
      <p class="experience-text">${escapeHtml(it.text)}</p>
    </div>`
    )
    .join("\n");
  const related = experience.relatedLink
    ? `    <p class="experience-related"><a href="${escapeHtml(experience.relatedLink.href)}">${escapeHtml(experience.relatedLink.text)}</a></p>\n`
    : "";
  return `  <section class="sec experience" id="s-exp" aria-label="運営者の体験">
    <h2 class="sec-h">${escapeHtml(experience.heading)}</h2>
${rows}
${related}    <p class="experience-note">※ つけ心地や見え方には個人差があります。ご自身に合うかどうかは、眼科で相談してください。</p>
  </section>`;
}

/** 度数・規格の中身(表または一覧)。商品ページと比較記事の両方で使う */
export function renderLensSpecBody(spec) {
  if (!spec) return "";
  const basics = `<p class="spec-basics">ベースカーブ(BC):<strong>${escapeHtml(spec.bc)}</strong> ・ 直径(DIA):<strong>${escapeHtml(spec.dia)}</strong></p>`;
  let body = "";
  if (spec.rows) {
    body = `<div class="table-scroll"><table class="article-table spec-table">
      <thead><tr><th>球面度数</th><th>円柱度数(CYL)</th><th>円柱軸(AX)</th></tr></thead>
      <tbody>
${spec.rows
  .map((r) => `        <tr><td>${escapeHtml(r.sph)}</td><td>${escapeHtml(r.cyl)}</td><td>${escapeHtml(r.axis)}</td></tr>`)
  .join("\n")}
      </tbody>
    </table></div>`;
  } else if (spec.list) {
    body = `<dl class="spec-list">
${spec.list.map((x) => `      <dt>${escapeHtml(x.label)}</dt><dd>${escapeHtml(x.value)}</dd>`).join("\n")}
    </dl>`;
  }
  const notes = (spec.notes || []).map((n) => `<p class="spec-note">${escapeHtml(n)}</p>`).join("");
  const source = `<p class="spec-source">出典:<a href="${escapeHtml(spec.source.url)}" target="_blank" rel="noopener">${escapeHtml(spec.source.name)}</a>(${escapeHtml(spec.checkedOn)}確認)。製作範囲は変わることがあるため、最新の情報は出典でご確認ください。</p>`;
  return `${basics}\n${body}\n${notes}\n${source}`;
}

/**
 * 5. 度数・規格(商品ページ)
 * lensSpec があれば規格を表示し、なければ officialProductUrl への案内だけ出す。
 */
export function renderLensSpecSection(product) {
  const name = escapeHtml(product.shortName || product.siteName);
  const type = product.specs && product.specs.type;
  const what = type === "乱視用" ? "度数・乱視軸の範囲" : type === "遠近両用" ? "度数・加入度数の範囲" : "度数の範囲";
  if (product.lensSpec) {
    return `  <section class="sec lens-spec" id="s-spec" aria-label="度数・規格">
    <h2 class="sec-h">${what}</h2>
    <p class="article-note">ご自身の度数(処方箋やいま使っているレンズの箱に書かれている値)が、この商品にあるかを確認できます。</p>
    ${renderLensSpecBody(product.lensSpec)}
  </section>`;
  }
  if (product.officialProductUrl) {
    return `  <section class="sec lens-spec" id="s-spec" aria-label="度数・規格">
    <h2 class="sec-h">${what}</h2>
    <p class="article-note">作られている${what}は、<a href="${escapeHtml(product.officialProductUrl)}" target="_blank" rel="noopener">メーカー公式の製品ページ</a>(添付文書)でご確認ください。</p>
  </section>`;
  }
  return "";
}
