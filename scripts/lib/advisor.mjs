// ------------------------------------------------------------------
// 「レンズ選びの相談」(右下のボタンから開く、選択肢をタップして進む案内)。
// 自由入力はなし。選び方の決まりはこのファイルの pick() に書いてある。
// 商品の値段・仕様はビルドのたびに data.json と products.config.mjs から埋め込む。
// ------------------------------------------------------------------

import { readProductData, typeLabelOf } from "./layout.mjs";

export function advisorData(products, root) {
  return products.map((p) => {
    const d = readProductData(root, p);
    const per = d && d.overallBest && typeof d.overallBest.rawUnitPrice === "number" ? Math.round(d.overallBest.rawUnitPrice) : null;
    const s = p.specs || {};
    return {
      id: p.id,
      name: p.shortName || p.siteName.replace(/\s*最安値.*$/, ""),
      url: `/${p.slug}/`,
      type: typeLabelOf(p),
      per,
      dk: s.dk ?? null,
      water: s.water ?? null,
      uv: s.uv === true,
      sh: /シリコーンハイドロゲル/.test(s.material || ""),
    };
  });
}

export function renderAdvisor(products, root) {
  const json = JSON.stringify(advisorData(products, root)).replace(/</g, "\\u003c");
  return `
<button type="button" class="to-top" id="to-top" aria-label="ページの先頭へ戻る" hidden><svg class="to-top-ring" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23" fill="none" stroke="#E3ECF5" stroke-width="3"/><circle id="to-top-bar" cx="26" cy="26" r="23" fill="none" stroke="#1A63AD" stroke-width="3" stroke-linecap="round" stroke-dasharray="144.5" stroke-dashoffset="144.5" transform="rotate(-90 26 26)"/></svg><svg class="to-top-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="#1A63AD" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
<button type="button" class="adv-fab" id="adv-open" aria-haspopup="dialog"><span class="adv-fab-ico">?</span>レンズ選びを相談</button>
<div class="adv-panel" id="adv-panel" role="dialog" aria-label="レンズ選びの相談" hidden>
  <div class="adv-head"><span class="adv-ava">最</span><div><p class="adv-title">レンズ選びの相談</p><p class="adv-sub">タップで答えるだけ・登録不要</p></div><button type="button" class="adv-x" id="adv-close" aria-label="閉じる">×</button></div>
  <div class="adv-log" id="adv-log" aria-live="polite"></div>
  <div class="adv-choices" id="adv-choices"></div>
</div>
<script>
(function () {
  var P = ${json};
  var panel = document.getElementById("adv-panel"), log = document.getElementById("adv-log"), box = document.getElementById("adv-choices");
  var A = {};
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function say(html, who) { var d = document.createElement("div"); d.className = "adv-msg " + (who || "bot"); d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; }
  function ask(q, opts) {
    say(q);
    box.innerHTML = "";
    opts.forEach(function (o) {
      var b = document.createElement("button"); b.type = "button"; b.className = "adv-opt"; b.textContent = o[0];
      b.onclick = function () { say(esc(o[0]), "me"); box.innerHTML = ""; setTimeout(o[1], 250); };
      box.appendChild(b);
    });
  }
  function restart() { log.innerHTML = ""; A = {}; start(); }
  function endButtons() {
    box.innerHTML = "";
    var b = document.createElement("button"); b.type = "button"; b.className = "adv-opt"; b.textContent = "最初からやり直す"; b.onclick = restart; box.appendChild(b);
  }
  var NOTE = '<p class="adv-note">ここに出すのは、答えた条件に合う候補です。合うレンズは目の形や涙の量でも変わるので、最終的には眼科でお試しのレンズをつけて確かめてください。</p>';
  function card(p, why) {
    return '<a class="adv-card" href="' + p.url + '"><span class="adv-card-n">' + esc(p.name) + '</span>' +
      (p.per !== null ? '<span class="adv-card-p">本日1枚 <b>' + p.per + '</b>円〜</span>' : "") +
      '<span class="adv-card-w">' + why + '</span><span class="adv-card-go">最安値を見る →</span></a>';
  }

  // ---- 入口:いま使っているレンズ ----
  function start() {
    ask("こんにちは。コンタクト選びをお手伝いします。<br>いま使っているレンズはありますか？", [
      ["ある", function () { askType(true); }],
      ["初めて・まだ決めていない", function () { askType(false); }],
    ]);
  }
  function askType(hasLens) {
    ask(hasLens ? "どのタイプのレンズですか？" : "まず、どのタイプのレンズが必要ですか？", [
      ["近視用", function () { A.type = "近視用"; hasLens ? askCurrent() : askHours(); }],
      ["乱視用", function () { A.type = "乱視用"; hasLens ? askCurrent() : askHours(); }],
      ["遠近両用", function () { A.type = "遠近両用"; hasLens ? askCurrent() : askHours(); }],
      ["わからない", function () {
        say("処方箋やレンズの箱に「CYL」「AX」があれば乱視用、「ADD」があれば遠近両用です。どれもなければ近視用(または遠視用)です。");
        askType(hasLens);
      }],
    ]);
  }
  function askCurrent() {
    var list = P.filter(function (p) { return p.type === A.type; });
    var opts = list.map(function (p) { return [p.name, function () { showCurrent(p); }]; });
    opts.push(["この中にない", function () { say("ごめんなさい、まだ載せていない商品です。条件から近い商品を探しますね。"); askHours(); }]);
    ask("使っているレンズを選んでください。", opts);
  }
  function showCurrent(p) {
    say((p.per !== null ? esc(p.name) + "の本日の最安値は、<b>1枚あたり" + p.per + "円</b>です。" : esc(p.name) + "のページはこちらです。") +
      card(p, "ショップ別・箱数別の最安値と、30日間の値動きを見られます"));
    ask("ほかに気になることはありますか？", [
      ["もっと安いレンズも知りたい", function () {
        var cheaper = P.filter(function (x) { return x.type === p.type && x.id !== p.id && x.per !== null && p.per !== null && x.per <= p.per; })
          .sort(function (a, b) { return a.per - b.per; }).slice(0, 3);
        if (!cheaper.length) { say(esc(p.name) + "は、当サイトの" + esc(p.type) + "の中でいちばん安い商品です。いまのレンズのまま、最安値のショップで買うのがおすすめです。"); endButtons(); return; }
        say("本日の1枚あたりが" + esc(p.name) + "と同じか、それより安い" + esc(p.type) + "です。" + cheaper.map(function (x) {
          var d = p.per - x.per; return card(x, d > 0 ? "1枚あたり" + d + "円安い(両目で1年使うと約" + (d * 730).toLocaleString() + "円の差)" : "1枚あたりは同じ");
        }).join(""));
        say("レンズを変えると、つけ心地や見え方が変わることがあります。変えるときは眼科で度数やベースカーブを確かめてください。");
        endButtons();
      }],
      ["乾きが気になる", function () { better(p, "dry"); }],
      ["目の疲れ・充血が気になる", function () { better(p, "tired"); }],
      ["これで大丈夫", function () { say("ありがとうございました。上のボタンから最安値のショップを見られます。"); endButtons(); }],
    ]);
  }
  // 今のレンズより「乾きにくさ」「酸素の通しやすさ」で上の、同じタイプの商品を出す
  function better(cur, kind) {
    var list = P.filter(function (x) { return x.type === cur.type && x.id !== cur.id; });
    var out;
    if (kind === "tired") {
      out = list.filter(function (x) { return (x.dk || 0) > (cur.dk || 0); }).sort(function (a, b) { return b.dk - a.dk; }).slice(0, 3);
    } else {
      out = list.filter(function (x) { return (x.sh && !cur.sh) || (x.sh === cur.sh && (x.water || 99) < (cur.water || 99)); })
        .sort(function (a, b) { return (b.sh - a.sh) || (a.water - b.water); }).slice(0, 3);
    }
    if (!out.length) {
      say(kind === "tired"
        ? esc(cur.name) + "は、当サイトの" + esc(cur.type) + "の中で酸素透過率がいちばん高いレンズです。疲れや充血が続くときは、つける時間を短くしたり、眼科で相談したりしてみてください。"
        : esc(cur.name) + "より乾きにくい傾向のレンズは、当サイトの" + esc(cur.type) + "にはありません。乾きが続くときは、目薬やつける時間の調整もあわせて、眼科で相談してみてください。");
      endButtons(); return;
    }
    var lead = kind === "tired"
      ? esc(cur.name) + "(酸素透過率" + cur.dk + ")より、酸素を通しやすい" + esc(cur.type) + "です。"
      : esc(cur.name) + "(" + (cur.sh ? "シリコーンハイドロゲル・" : "") + "含水率" + cur.water + "%)より、乾きにくい傾向の" + esc(cur.type) + "です。";
    say(lead + out.map(function (x) {
      var w = kind === "tired" ? "酸素透過率" + x.dk + "(今のレンズは" + cur.dk + ")" : (x.sh ? "シリコーンハイドロゲル素材・" : "") + "含水率" + x.water + "%(今のレンズは" + cur.water + "%)";
      if (x.per !== null && cur.per !== null) w += "・1枚あたり" + (x.per > cur.per ? (x.per - cur.per) + "円高い" : x.per < cur.per ? (cur.per - x.per) + "円安い" : "同じ");
      return card(x, w);
    }).join("") + '<p class="adv-note">' + esc(cur.name) + 'との違いは、<a href="' + cur.url + '#s-compare">いまのレンズのページの「似た商品との違い」</a>でも表で比べられます。</p>');
    say(kind === "dry"
      ? "乾きやすさは、レンズ表面の加工や目へのなじみ方でも変わるので、数字だけでは決まりません。変えるときは眼科でお試しのレンズをつけて確かめてください。"
      : "レンズを変えるときは、眼科で度数やベースカーブを確かめてから選んでください。");
    endButtons();
  }
  // ---- 初めての人:3つの質問 ----
  function askHours() {
    ask("1日に何時間くらいつけますか？", [
      ["8時間より短い", function () { A.hours = "short"; askConcern(); }],
      ["8〜12時間", function () { A.hours = "mid"; askConcern(); }],
      ["12時間以上", function () { A.hours = "long"; askConcern(); }],
    ]);
  }
  function askConcern() {
    ask("いちばん気になることは？", [
      ["とにかく値段", function () { A.concern = "price"; result(); }],
      ["乾きやすさ", function () { A.concern = "dry"; result(); }],
      ["目の疲れ・充血", function () { A.concern = "tired"; result(); }],
      ["紫外線", function () { A.concern = "uv"; result(); }],
      ["目の痛み・強い充血がある", function () {
        say("目の痛みや強い充血があるときは、レンズを外して、早めに眼科で診てもらってください。レンズ選びは、目の状態を確かめてからにしましょう。");
        endButtons();
      }],
    ]);
  }
  function why(p, list) {
    var maxDk = Math.max.apply(null, list.map(function (x) { return x.dk || 0; }));
    var parts = [];
    if (p.role === "longwear") parts.push("長くつける方向けに、酸素を通しやすいレンズ");
    else if (A.concern === "price") parts.push("このタイプで1枚あたりが安い");
    if (A.concern === "dry") parts.push(p.sh ? "乾きにくいとされるシリコーンハイドロゲル素材" : "含水率" + p.water + "%");
    if (A.concern === "tired" || A.hours === "long") parts.push("酸素透過率" + p.dk + (p.dk === maxDk ? "(このタイプでいちばん高い)" : ""));
    if (A.concern === "uv" || p.uv) parts.push(p.uv ? "UVカットあり" : "");
    return parts.filter(Boolean).filter(function (v, i, a) { return a.indexOf(v) === i; }).join("・");
  }
  function pick() {
    var list = P.filter(function (p) { return p.type === A.type && p.id !== A.exclude; });
    var byPer = function (a, b) { return (a.per || 1e9) - (b.per || 1e9); };
    var byDk = function (a, b) { return (b.dk || 0) - (a.dk || 0); };
    var out;
    if (A.concern === "price") {
      out = list.slice().sort(byPer).slice(0, 2);
      // 長くつける人には、酸素を通しやすいレンズも1つ添える
      if (A.hours === "long") { var hi = list.slice().sort(byDk)[0]; if (out.indexOf(hi) < 0) out.push(Object.assign({}, hi, { role: "longwear" })); }
      else if (list.length > 2) out.push(list.slice().sort(byPer)[2]);
    } else if (A.concern === "dry") {
      out = list.slice().sort(function (a, b) { return (b.sh - a.sh) || ((a.water || 99) - (b.water || 99)); }).slice(0, 3);
    } else if (A.concern === "tired") {
      out = list.slice().sort(byDk).slice(0, 3);
    } else {
      var uv = list.filter(function (p) { return p.uv; });
      out = uv.sort(A.hours === "long" ? byDk : byPer).slice(0, 3);
    }
    return { out: out, list: list };
  }
  function result() {
    var r = pick();
    if (!r.out.length) { say("条件に合う商品が見つかりませんでした。"); endButtons(); return; }
    var head = { price: "値段を重視した候補です。", dry: "乾きにくさを重視した候補です。", tired: "酸素の通しやすさを重視した候補です。", uv: "UVカット付きの候補です。" }[A.concern];
    if (A.hours === "long" && A.concern !== "tired") head += "12時間以上つける方には、酸素透過率の高いレンズもおすすめです。";
    say(head + r.out.map(function (p) { return card(p, why(p, r.list)); }).join(""));
    say(NOTE);
    endButtons();
  }

  function open(e) { if (e) e.preventDefault(); panel.hidden = false; if (!log.children.length) start(); }
  document.getElementById("adv-open").onclick = open;
  document.querySelectorAll("[data-adv-open]").forEach(function (el) { el.addEventListener("click", open); });
  document.getElementById("adv-close").onclick = function () { panel.hidden = true; };
})();
</script>
<script>
(function () {
  var b = document.getElementById("to-top");
  if (!b) return;
  var bar = document.getElementById("to-top-bar");
  var C = 144.5;
  function onScroll() {
    var y = window.scrollY;
    b.hidden = y < 600;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var r = max > 0 ? Math.min(1, y / max) : 1;
    if (bar) bar.setAttribute("stroke-dashoffset", String(C * (1 - r)));
  }
  window.addEventListener("resize", onScroll);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  b.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
})();
</script>`;
}
