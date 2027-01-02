// scripts/products.config.mjs
//
// 商品を追加したいときは、この配列に1項目追加するだけでよい。
// 検索キーワード・ブランド判定・比較単位（何箱で比較するか）などを
// 商品ごとに定義する。共通の処理（API取得・単価計算・HTML生成・
// アフィリエイトリンク化など）は scripts/lib/common.mjs 側にまとまっている。

import { stripShippingPromoText } from "./lib/common.mjs";

/**
 * 商品名から「単品」を最優先で除外し、対象の箱数表記があるかを判定する
 * 共通ヘルパー（通常版・乱視用のいずれの判定にも使う）。
 */
function isBoxCount(name, targetCount) {
  if (!name) return false;
  const n = stripShippingPromoText(name.replace(/\s/g, ""));
  if (/単品/.test(n)) return false;
  return new RegExp(`${targetCount}箱`).test(n);
}

export const products = [
  // ------------------------------------------------------------------
  // 1. ワンデーアキュビューオアシス（通常）
  // ------------------------------------------------------------------
  {
    id: "oasys-saiyasu",
    compare: {
      ids: ["moist-saiyasu", "dailies-total-one-saiyasu", "precision1-saiyasu"],
      points: [
        { title: "シリコーンハイドロゲル素材かどうか", html: "<p>ワンデーアキュビューオアシス・デイリーズトータルワン・プレシジョンワンは、酸素を通しやすいシリコーンハイドロゲル素材です。ワンデーアキュビューモイストは従来からある素材(etafilcon A)です。酸素透過率(Dk/t)は、トータルワン156、オアシス121、プレシジョンワン100、モイスト33.3の順です。</p>" },
        { title: "含水率は低め", html: "<p>オアシスの含水率は38%で、モイスト(58%)より低い数値です。含水率が50%より低いレンズは「低含水」と呼ばれ、エアコンの効いた部屋のような乾燥した場所でも乾きにくい傾向があるとされています。</p><p>理由は2つあります。1つめは、レンズにもともと含まれている水分が少ないので、空気中へ逃げていく水分の量もそのぶん少なくなることです。2つめは涙との関係です。レンズの水分が蒸発すると、レンズは減った分を目の表面の涙から吸い上げて元に戻ろうとすることがあります。蒸発が少ないレンズは、そのぶん目の涙を取られにくくなります。</p><p>ただし、乾きやすさはレンズ表面の加工や、目へのなじみ方(フィッティング)によっても変わるので、含水率だけでは決まりません。また、従来の素材では含水率が低いと酸素を通しにくくなりますが、オアシスはシリコーンハイドロゲル素材なので、含水率が低くても酸素を通しやすいのが特徴です。乾燥が気になる方は、目薬の使用やつける時間の調整もあわせて、眼科で相談すると安心です。</p>" },
        { title: "同じアキュビューのモイストとどう選ぶか", html: "<p>オアシスとモイストは、どちらもジョンソン・エンド・ジョンソンのワンデーです。UVカットはどちらにも付いています(トータルワンには付いていません)。酸素の通しやすさを重視するならオアシス、値段を重視するなら上の表の1枚あたりで比べてみてください。</p>" },
      ],
    },
    slug: "oasys-saiyasu", // サイトURL・FTPアップロード先フォルダ名に使う
    outputDir: "docs", // 生成物の出力先（既存の運用をそのまま踏襲）
    siteName: "ワンデーアキュビューオアシス最安値通販価格情報",
    theme: { accent: "#0C6E6B", gold: "#B8892B" }, // ティール系(元のデザイン)
    historyUnitKey: "bundle", // 価格推移グラフで記録する比較単位（90枚×2箱セット）
    searchKeyword: "ワンデーアキュビューオアシス 90枚",
    metaDescription:
      "ワンデーアキュビューオアシス 90枚入り×2箱セット（180枚）の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「90枚入り×2箱セット(180枚)」を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "ワンデーアキュビューオアシス 90枚入り×2箱セット（180枚）",
    brandName: "ACUVUE", // JSON-LD(構造化データ)のbrand.nameに使用
    brand: "ジョンソン・エンド・ジョンソン(アキュビュー)", // トップページのブランド別グルーピングに使用
    brandKey: "acuvue",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "senofilcon A(シリコーンハイドロゲル)",
      water: 38, // 含水率(%)
      dk: 121, // 酸素透過率(Dk/t)
      uv: true, // UVカットの有無
      origin: "海外",
      type: "標準（近視）", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "ワンデーアキュビューオアシス", // トップページの商品カード・フッターで使う短い正式名称
    // 度数・規格(メーカー公式の製品ページで2026-12-12に確認)
    lensSpec: {
      source: { name: "アキュビュー公式 製品ページ", url: "https://www.acuvue.com/ja-jp/products/acuvue-oasys-1-day/" },
      checkedOn: "2026年12月",
      bc: "9.0mm / 8.5mm",
      dia: "14.3mm",
      list: [
        { label: "BC 9.0mmの度数", value: "-0.50D〜-6.00D(0.25Dステップ)、-6.50D〜-12.00D(0.50Dステップ)、+0.50D〜+5.00D(0.25Dステップ)" },
        { label: "BC 8.5mmの度数", value: "-0.50D〜-6.00D(0.25Dステップ)、-6.50D〜-12.00D(0.50Dステップ)" },
      ],
    },

    /** 商品名が「ワンデーアキュビューオアシス」（乱視用ではない）であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(乱視|トーリック|toric)/i.test(n)) return false; // 乱視用は別商品として除外
      if (/(MAX|マックス)/i.test(n)) return false; // オアシスMAXは別商品として除外
      return /アキュビュー/.test(n) && /オアシス/.test(n);
    },

    units: [
      {
        key: "bundle",
        label: "90枚×2箱セット",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューオアシス 90枚入り×2箱セット(180枚)",
        // 検索キーワードから「2箱」を外した影響で、1箱の商品が大量にヒットし
        // 2箱セットが取得範囲から押し出されてしまうため、価格帯を直接指定する
        priceHint: { min: 13000, max: 18000 },
        introHtml: "",
        /** 「90枚入り×2箱（180枚）セット」らしきものだけを判定する */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;

          const mentionsSingleBoxTerms = /(1箱)/.test(n);
          const mentions2Box = /2箱/.test(n);
          if (mentionsSingleBoxTerms && !mentions2Box) return false;

          if (/180枚/.test(n)) return true;

          const has90 = /90/.test(n);
          const has2Box =
            /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
          return has90 && has2Box;
        },
      },
      {
        key: "single90",
        label: "90枚1箱",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューオアシス 90枚1箱",
        // 実際に確認できた1箱の価格帯(7,600円前後)をもとに、
        // その価格帯を直接指定した追加取得を行う（postageFlag/shipping絞り込みの
        // 影響で、通常の安い順取得だけでは埋もれてしまうことがあるため）
        priceHint: { min: 6500, max: 10000 },
        introHtml: `    <h2 class="section-heading">90枚1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、90枚1箱(単品)の価格帯も
      別枠で掲載しています。<strong>90枚×2箱セットとは金額の単位が異なる</strong>ため、
      混同しないようご注意ください(こちらは90枚1箱分の価格です)。
    </p>`,
        /** bundleに該当しない商品のうち、90枚を含み他の箱数を明示していないものを対象にする */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          const otherBoxCount = /(3箱|4箱|5箱|6箱|180枚|270枚|360枚)/;
          if (otherBoxCount.test(n)) return false;
          return /90/.test(n);
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">なぜ「90枚入り×2箱セット」がお得なのか</h2>
    <p>
      ワンデーアキュビューオアシスは、購入する数量によって1枚あたりの単価が変わります。
      1箱(30枚)だけの購入は数量が少ないため単価が割高になりがちで、
      2箱に増やしても送料や販売手数料の比率はあまり下がらず、単価の下がり方はゆるやかです。
    </p>
    <p>
      一方で、<strong>90枚入り×2箱セット(180枚)</strong>は、多くのショップが
      「送料込み・まとめ買い向け」として力を入れて価格設定している定番の販売単位のため、
      1枚あたりの単価がもっとも下がりやすい傾向があります。
      そのため当サイトでは、この90枚入り×2箱セットに絞って、
      楽天市場・Yahoo!ショッピングの実勢価格を比較しています。
    </p>`,

    productInfoHeading: "ワンデーアキュビューオアシスとは",
    productInfoHtml: `        <p>
          ワンデーアキュビューオアシスは、ジョンソン・エンド・ジョンソンが展開する
          「アキュビュー」シリーズの1日使い捨てタイプのコンタクトレンズです。
          シリコーンハイドロゲルという素材を使用しており、レンズを通して角膜に
          酸素を届けやすい設計になっているのが特徴です。
        </p>
        <h3>素材と装用感</h3>
        <p>
          シリコーンハイドロゲル素材は、従来の含水率重視の素材に比べて、
          長時間の装用でも乾燥感を抑えやすいとされています。
          涙となじみやすい表面設計により、まばたきの際の摩擦を軽減する
          工夫がされている点も特徴です。
        </p>
        <h3>UVカット機能</h3>
        <p>
          レンズには紫外線をカットする機能が備わっており、
          屋外での活動が多い方にも配慮された設計になっています
          （UVカット機能はあくまで補助的なものであり、サングラス等の
          代わりにはなりませんのでご注意ください）。
        </p>
        <h3>1日使い捨てのメリット</h3>
        <p>
          毎日新しいレンズに交換するため、レンズケースや洗浄液を使った
          お手入れが不要です。衛生面を重視したい方や、レンズケアの
          手間を減らしたい方に選ばれています。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>乾燥や装用中の違和感が気になる方</li>
          <li>レンズケアの手間を減らしたい方</li>
          <li>紫外線対策も意識したい方</li>
          <li>まとめ買いでコストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブ・含水率などの詳細仕様は変更される場合があります。
          ご購入前に、各販売店の商品ページやメーカーの公式情報で
          最新の仕様をご確認ください。本ページは購入の最終判断材料として
          ではなく、比較検討のための参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 2. ワンデーアキュビューオアシス 乱視用
  // ------------------------------------------------------------------
  {
    id: "oasys-max-saiyasu",
    addedOn: "2026-12-16",
    slug: "oasys-max-saiyasu",
    outputDir: "docs-oasys-max",
    siteName: "ワンデーアキュビューオアシスMAX最安値通販価格情報",
    theme: { accent: "#0C6E6B", gold: "#B8892B" },
    historyUnitKey: "bundle",
    searchKeyword: "ワンデーアキュビューオアシスMAX 90枚",
    metaDescription:
      "ワンデーアキュビューオアシスMAXの楽天市場・Yahoo!ショッピングの価格を毎日調べ、90枚×2箱セット・90枚1箱の最安値を1枚あたりで比較しています。",
    subtitle:
      "「90枚×2箱」「90枚1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "ワンデーアキュビューオアシスMAX 90枚入り",
    brandName: "ACUVUE",
    brand: "ジョンソン・エンド・ジョンソン(アキュビュー)",
    brandKey: "acuvue",
    // メーカー公式の仕様(J&J技術仕様・添付文書で2026-12-16に確認)
    specs: {
      material: "senofilcon A(シリコーンハイドロゲル)",
      water: 38,
      dk: 121,
      uv: true,
      origin: "海外",
      type: "標準（近視）",
    },
    shortName: "ワンデーアキュビューオアシスMAX",

    /** 商品名が「ワンデーアキュビューオアシスMAX」(乱視用・遠近両用ではない)であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(乱視|トーリック|toric|マルチ|遠近)/i.test(n)) return false;
      return /アキュビュー/.test(n) && /オアシス/.test(n) && /(MAX|マックス)/i.test(n);
    },

    compare: {
      ids: ["oasys-saiyasu", "dailies-total-one-saiyasu", "precision1-saiyasu"],
      points: [
        { title: "通常のオアシスとの違い", html: "<p>素材(senofilcon A)・含水率38%・酸素透過率121は、通常のワンデーアキュビューオアシスと同じです。違いは2つの新しい技術で、涙を安定させてうるおいを保つ「ティアステイブル テクノロジー」と、散乱しやすい短い波長の光(HEV、380〜450nm)を約60%以上カットする「HEVフィルター」が加わっています。そのぶん1枚あたりは通常のオアシスより高くなりやすいので、上の表で今日の差を確かめてください。</p>" },
        { title: "パソコンやスマホを長く見る方向け", html: "<p>ジョンソン・エンド・ジョンソンは、オアシスMAXを「アキュビュー」史上最高の快適性とうるおいを目指したレンズとしています。画面を長く見る日が多く、夕方の見えにくさや疲れが気になる方が、通常のオアシスから試す候補になります。合うかどうかは目の状態によって違うので、変えるときは眼科でお試しのレンズをつけて確かめてください。</p>" },
        { title: "トータルワン・プレシジョンワンとの比較", html: "<p>同じシリコーンハイドロゲル素材のレンズでは、酸素透過率はデイリーズトータルワン(156)がもっとも高く、オアシスMAX(121)、プレシジョンワン(100)と続きます。UVカットはオアシスMAXとプレシジョンワンにあり、トータルワンにはありません。</p>" },
      ],
    },

    units: [
      {
        key: "bundle",
        label: "90枚×2箱セット",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューオアシスMAX 90枚入り×2箱セット(180枚)",
        priceHint: { min: 17000, max: 26000 },
        introHtml: "",
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/(1箱)/.test(n) && !/2箱/.test(n)) return false;
          if (/180枚/.test(n)) return true;
          const has90 = /90/.test(n);
          const has2Box = /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
          return has90 && has2Box;
        },
      },
      {
        key: "single90",
        label: "90枚1箱",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューオアシスMAX 90枚1箱",
        priceHint: { min: 8500, max: 13500 },
        introHtml: "",
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|180枚|270枚|360枚)/.test(n)) return false;
          return /90/.test(n);
        },
      },
    ],

    // 処方箋不要ショップのセクションを入れた分、楽天/Yahoo!ランキングは各ベスト3に絞る
    rankingTopN: 3,

    // 「処方箋不要」を明言している専門ショップ
    rxFreeShops: {
      quantities: [1, 2, 4, 6],
      shops: [
        {
          name: "レンズモード",
          // 送料: 300円×箱数（最低1,000円）
          shippingFor: (boxes) => Math.max(300 * boxes, 1000),
          // JavaScriptで価格を表示する作りのため自動取得ができない。
          // 商品価格は固定値（staticPrice、2026-12-16確認）で運用し、運営者が定期的に
          // （目安2週間ごと）手動で最新価格に更新する方針とする。
          pages: {
            1: {
              staticPrice: 5980,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FJOS1M%2F",
            },
            2: {
              staticPrice: 11956,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FJOS1M%212%2F",
            },
            4: {
              staticPrice: 23900,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FJOS1M%214%2F",
            },
            6: {
              staticPrice: 35844,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FJOS1M%216%2F",
            },
          },
        },
      ],
    },

    productIntroHtml: `    <h2 class="section-heading">90枚パックで比べています</h2>
    <p>
      ワンデーアキュビューオアシスMAXは、30枚入りと90枚入りがあり、多くのショップで
      <strong>90枚入りのほうが1枚あたりが安く</strong>設定されています。そのため当サイトでは、
      90枚×2箱セット(180枚)と90枚1箱の2つの単位で、楽天市場・Yahoo!ショッピングの価格を比べています。
    </p>
    <p class="note">
      ※ ショップによっては、購入時に処方箋の提出を求められます。購入前に各ショップの商品ページでご確認ください。
      コンタクトレンズは高度管理医療機器です。購入前に眼科で検査を受け、定期的に検診を受けてください。
    </p>`,

    productInfoHeading: "ワンデーアキュビューオアシスMAXとは",
    productInfoHtml: `        <p>
          ワンデーアキュビューオアシスMAXは、ジョンソン・エンド・ジョンソンが2024年7月に発売した、
          1日使い捨てのコンタクトレンズです。通常のワンデーアキュビューオアシスと同じ
          シリコーンハイドロゲル素材(senofilcon A)を使い、酸素を通しやすいのが特徴です。
        </p>
        <h3>ティアステイブル テクノロジー</h3>
        <p>
          レンズ全体とその表面に保湿成分を行き渡らせる製法で、涙を安定させ、
          うるおいが続きやすいように設計されています。
        </p>
        <h3>HEVフィルター</h3>
        <p>
          散乱しやすい短い波長の光(HEV:380〜450nm)を約60%以上カットし、
          色鮮やかで快適な見え方を目指したレンズです。UVカット機能もあります
          (UVカットは補助的なもので、サングラス等の代わりにはなりません)。
        </p>
        <h3>こんな方に向いています</h3>
        <ul>
          <li>パソコンやスマホを長く見る日が多い方</li>
          <li>今オアシスを使っていて、うるおいや見え方をもう一段よくしたい方</li>
          <li>酸素を通しやすいシリコーンハイドロゲル素材を選びたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブなどの詳細仕様は変更される場合があります。ご購入前に、各販売店の
          商品ページやメーカーの公式情報で最新の仕様をご確認ください。
        </p>`,
  },
  {
    id: "oasys-ranshi-saiyasu",
    compare: {
      ids: ["moist-ranshi-saiyasu", "precision1-toric-saiyasu", "seed-ranshi-saiyasu"],
      points: [
        { title: "酸素透過率は乱視用の中でいちばん高い", html: "<p>ワンデーアキュビューオアシス乱視用はシリコーンハイドロゲル素材で、酸素透過率(Dk/t)は121です。同じシリコーンハイドロゲルのプレシジョンワン乱視用(100)より高く、シードワンデーピュアうるおいプラス乱視用(42.9)やワンデーアキュビューモイスト乱視用(33.3)を大きく上回ります。長い時間つける日が多い方は、選ぶときの目安になります。</p>" },
        { title: "同じアキュビューのモイスト乱視用との違い", html: "<p>モイスト乱視用は従来からある素材(etafilcon A)で、含水率は58%です。オアシス乱視用は含水率38%の低含水で、酸素も通しやすいレンズです。どちらもUVカットが付いています。値段は上の表の1枚あたりで比べてください。</p>" },
        { title: "乱視用は「向きが安定するか」も大切", html: "<p>乱視用レンズは、まばたきをしてもレンズの向きがずれないことが見え方の安定につながります。向きを安定させる仕組みはメーカーごとに違うため、仕様の数字が近くても、合う・合わないが分かれることがあります。乱視の度数や軸(角度)の指定も必要なので、商品を変えるときは眼科で確かめてから選んでください。</p>" },
      ],
    },
    slug: "oasys-ranshi-saiyasu",
    outputDir: "docs-toric",
    siteName: "ワンデーアキュビューオアシス乱視用最安値通販価格情報",
    theme: { accent: "#3B5BA5", gold: "#B8892B" }, // インディゴ系(通常版と見分けやすい配色)
    historyUnitKey: "box6", // 価格推移グラフで記録する比較単位（6箱が主軸のため）
    searchKeyword: "ワンデーアキュビューオアシス 乱視",
    metaDescription:
      "ワンデーアキュビューオアシス乱視用の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、6箱(180枚)あたりの最安値トップ5を掲載しています。",
    subtitle:
      "「6箱(180枚)」を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "ワンデーアキュビューオアシス 乱視用",
    brandName: "ACUVUE", // JSON-LD(構造化データ)のbrand.nameに使用
    brand: "ジョンソン・エンド・ジョンソン(アキュビュー)", // トップページのブランド別グルーピングに使用
    brandKey: "acuvue",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "senofilcon A(シリコーンハイドロゲル)",
      water: 38, // 含水率(%)
      dk: 121, // 酸素透過率(Dk/t)
      uv: true, // UVカットの有無
      origin: "海外",
      type: "乱視用", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "ワンデーアキュビューオアシス 乱視用", // トップページの商品カード・フッターで使う短い正式名称
    // 度数・規格(アキュビュー公式の製品ページの仕様表で2026-12-12に確認)
    lensSpec: {
      source: { name: "アキュビュー公式 製品ページ", url: "https://www.acuvue.com/ja-jp/products/acuvue-oasys-1-day-for-astigmatism/" },
      checkedOn: "2026年12月",
      bc: "8.5mm",
      dia: "14.3mm",
      rows: [
        { sph: "±0.00D〜-6.00D(0.25Dステップ)", cyl: "-0.75D、-1.25D、-1.75D、-2.25D", axis: "20°、90°、160°、180°" },
        { sph: "-6.50D〜-9.00D(0.50Dステップ)", cyl: "-0.75D、-1.25D、-1.75D", axis: "20°、90°、160°、180°" },
        { sph: "+0.25D〜+4.00D(0.25Dステップ)", cyl: "-0.75D、-1.25D、-1.75D", axis: "90°、180°" },
      ],
    },

    /** 商品名が「ワンデーアキュビューオアシス 乱視用」であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      const negatesRanshi = /(非乱視|乱視用ではな|乱視無し|乱視なし)/.test(n);
      if (negatesRanshi) return false;
      if (/(MAX|マックス)/i.test(n)) return false; // オアシスMAX乱視用は別商品
      return (
        /アキュビュー/.test(n) &&
        /オアシス/.test(n) &&
        /(乱視|トーリック|toric)/i.test(n)
      );
    },

    units: [
      {
        key: "box6",
        label: "6箱(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューオアシス 乱視用 6箱セット(180枚)",
        // 1箱・2箱の価格帯から概算した想定価格帯。当初15,000円からにしていたが、
        // 「4箱」の商品(15,000〜16,000円台に多い)と価格帯が重なり、本物の
        // 6箱セットが埋もれてしまっていたため、下限を引き上げて回避している
        priceHint: { min: 17000, max: 26000 },
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 6) || /180枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box2",
        label: "2箱(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューオアシス 乱視用 2箱セット(60枚)",
        // 実際に確認できた2箱セットの価格帯(6,700〜7,000円前後)をもとに、
        // その価格帯を直接指定した追加取得を行う（安い順の取得だけでは、
        // 3,000円台の1箱商品が大量にあり、埋もれてしまうため）
        priceHint: { min: 5500, max: 9000 },
        introHtml: `    <h2 class="section-heading">2箱(単品)でも比較したい方へ</h2>
    <p>
      2箱セット(60枚・約2ヶ月分)で販売しているショップも一部あるため、
      見つかった場合はこちらに別枠で掲載しています。<strong>6箱の価格とは
      単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 2);
        },
      },
      {
        key: "box1",
        label: "1箱(30枚)",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューオアシス 乱視用 1箱(30枚)",
        introHtml: `    <h2 class="section-heading">1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、1箱(30枚・約1ヶ月分)の
      価格帯も別枠で掲載しています。<strong>6箱・2箱の価格とは単位が異なる</strong>
      ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 「2箱」等をはっきり示す表記がある商品は、こちらでは対象外にする
        // （box2・box6ユニット側で正しく拾われるようにするため）
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|60枚|90枚|180枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">6箱(180枚)あたりの価格を中心に比較しています</h2>
    <p>
      ワンデーアキュビューオアシス乱視用は、標準の30枚入り(1箱)を何箱まとめて
      購入するかによって、1枚あたりの単価が変わります。1箱・2箱だけの購入では、
      送料や販売手数料の比率が高く、単価が割高になりがちです。
    </p>
    <p>
      一方で、<strong>6箱(180枚・約6ヶ月分)</strong>は、まとめ買い向けに
      価格設定しているショップが多く、1枚あたりの単価がもっとも下がりやすい
      傾向があります。そのため当サイトでは、6箱(180枚)あたりの実勢価格を
      中心に比較しつつ、2箱・1箱で見つかった場合は、それぞれ別枠で
      あわせて掲載しています。
    </p>`,

    productInfoHeading: "ワンデーアキュビューオアシス乱視用とは",
    productInfoHtml: `        <p>
          ワンデーアキュビューオアシス乱視用は、ジョンソン・エンド・ジョンソンが
          展開する「アキュビュー」シリーズの、乱視矯正に対応した1日使い捨て
          タイプのコンタクトレンズです。通常版と同じシリコーンハイドロゲル素材を
          採用しつつ、乱視特有のレンズの向きのズレを抑える設計になっているのが
          特徴です。
        </p>
        <h3>乱視用ならではの安定した見え方</h3>
        <p>
          乱視用レンズは、瞬きのたびにレンズの向きがズレると視界がぼやけやすく
          なります。安定した装用感を保つための設計により、まばたきの際も
          レンズの向きが元の位置に戻りやすいよう工夫されています。
        </p>
        <h3>素材と装用感</h3>
        <p>
          シリコーンハイドロゲル素材は、従来の含水率重視の素材に比べて、
          長時間の装用でも乾燥感を抑えやすいとされています。
        </p>
        <h3>UVカット機能</h3>
        <p>
          レンズには紫外線をカットする機能が備わっており、屋外での活動が
          多い方にも配慮された設計になっています（UVカット機能はあくまで
          補助的なものであり、サングラス等の代わりにはなりませんのでご注意ください）。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>乱視があり、見え方の安定感を重視したい方</li>
          <li>乾燥や装用中の違和感が気になる方</li>
          <li>まとめ買いでコストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・乱視軸・カーブなどの詳細仕様は変更される場合があります。
          乱視用レンズは度数だけでなく乱視軸の指定も必要なため、
          ご購入前に必ず眼科での検査・処方をふまえてご確認ください。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 3. ワンデーアキュビューモイスト
  // ------------------------------------------------------------------
  {
    id: "moist-saiyasu",
    compare: {
      ids: ["oasys-saiyasu", "medalist-saiyasu", "seed-saiyasu"],
      points: [
        { title: "同じアキュビューのオアシスとの違いは素材", html: "<p>ワンデーアキュビューモイストは従来からある素材(etafilcon A)で、含水率は58%です。オアシスはシリコーンハイドロゲル素材で、含水率は38%と低く、酸素透過率(Dk/t)はモイストの33.3に対してオアシスは121です。酸素の通しやすさを重視するならオアシス、値段を重視するなら上の表の1枚あたりで比べてみてください。</p>" },
        { title: "シードとは含水率が同じ、酸素透過率はシードが上", html: "<p>モイストとシードワンデーピュアうるおいプラスは、含水率がどちらも58%です。酸素透過率はシード(42.9)のほうが高く、シードは1箱32枚入りです。どちらもUVカットが付いています。</p>" },
        { title: "メダリストとの違いはUVカット", html: "<p>メダリストワンデープラスには、UVカットがありません。モイストはUVカット付きで、酸素透過率もメダリスト(24.4)より高い数値です。値段はメダリストのほうが安いことが多いので、上の表で今日の差を確かめてください。</p>" },
      ],
    },
    slug: "moist-saiyasu",
    outputDir: "docs-moist",
    siteName: "ワンデーアキュビューモイスト最安値通販価格情報",
    theme: { accent: "#B8631D", gold: "#B8892B" }, // アンバー系(通常版・乱視用と見分けやすい配色)
    historyUnitKey: "bundle", // 価格推移グラフで記録する比較単位（90枚×2箱セット）
    searchKeyword: "ワンデーアキュビューモイスト 90枚",
    metaDescription:
      "ワンデーアキュビューモイスト 90枚入り×2箱セット（180枚）の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「90枚入り×2箱セット(180枚)」を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "ワンデーアキュビューモイスト 90枚入り×2箱セット（180枚）",
    brandName: "ACUVUE", // JSON-LD(構造化データ)のbrand.nameに使用
    brand: "ジョンソン・エンド・ジョンソン(アキュビュー)", // トップページのブランド別グルーピングに使用
    brandKey: "acuvue",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "etafilcon A",
      water: 58, // 含水率(%)
      dk: 33.3, // 酸素透過率(Dk/t)
      uv: true, // UVカットの有無
      origin: "海外",
      type: "標準（近視）", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "ワンデーアキュビューモイスト", // トップページの商品カード・フッターで使う短い正式名称
    // 度数・規格(メーカー公式の製品ページで2026-12-12に確認)
    lensSpec: {
      source: { name: "アキュビュー公式 製品ページ", url: "https://www.acuvue.com/ja-jp/products/acuvue-moist-1-day/" },
      checkedOn: "2026年12月",
      bc: "9.0mm / 8.5mm",
      dia: "14.2mm",
      list: [
        { label: "BC 9.0mmの度数", value: "-0.50D〜-6.00D(0.25Dステップ)、-6.50D〜-12.00D(0.50Dステップ)、+0.50D〜+5.00D(0.25Dステップ)" },
        { label: "BC 8.5mmの度数", value: "-0.50D〜-6.00D(0.25Dステップ)、-6.50D〜-12.00D(0.50Dステップ)" },
      ],
    },
    // 運営者本人の使用体験(2026-12に本人から聞き取った内容のみで構成)
    experience: {
      heading: "運営者がワンデーアキュビューモイストを使っていたときのこと",
      items: [
        { label: "使っていた期間", text: "初めてのコンタクトレンズとして、2年ほど使っていました。その後メダリストワンデープラスに切り替え、今も使っています。" },
        { label: "選んだ理由", text: "初めてコンタクトを作ったときに、眼科と販売店にすすめられたからです。" },
        { label: "つけ心地", text: "つけ心地はよく、たしかにうるおっていて、乾燥には強いと感じました。" },
        { label: "買い方", text: "最初はお店まで行って買っていました。在庫があればその日に受け取れますが、ないと後日また取りに行かなければならず、面倒でした。その後ネット通販に変えたところ、値段も安く、お店まで行く手間もなくなって楽になりました。" },
        { label: "気になった点", text: "特に不満はありませんでしたが、値段は高いと感じていました(お店ではなおさらで、ネットで買っても)。" },
      ],
      relatedLink: { href: "/medalist-saiyasu/", text: "今使っているメダリストワンデープラスの最安値はこちら →" },
    },

    /** 商品名が「ワンデーアキュビューモイスト」（乱視用ではない）であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(乱視|トーリック|toric)/i.test(n)) return false; // 乱視用は別商品として除外
      if (/オアシス/.test(n)) return false; // 同シリーズの別商品(オアシス)との混同を防ぐ
      return /アキュビュー/.test(n) && /モイスト/.test(n);
    },

    units: [
      {
        key: "bundle",
        label: "90枚×2箱セット",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューモイスト 90枚入り×2箱セット(180枚)",
        // 検索キーワードから「2箱」を外した影響で、1箱の商品が大量にヒットし
        // 2箱セットが取得範囲から押し出されてしまうため、価格帯を直接指定する
        priceHint: { min: 11000, max: 16000 },
        introHtml: "",
        /** 「90枚入り×2箱（180枚）セット」らしきものだけを判定する（通常版と同じロジック） */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;

          const mentionsSingleBoxTerms = /(1箱)/.test(n);
          const mentions2Box = /2箱/.test(n);
          if (mentionsSingleBoxTerms && !mentions2Box) return false;

          if (/180枚/.test(n)) return true;

          const has90 = /90/.test(n);
          const has2Box =
            /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
          return has90 && has2Box;
        },
      },
      {
        key: "single90",
        label: "90枚1箱",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューモイスト 90枚1箱",
        // 実際に確認できた1箱の価格帯(8,350円前後)をもとに、
        // その価格帯を直接指定した追加取得を行う（postageFlag/shipping絞り込みの
        // 影響で、通常の安い順取得だけでは埋もれてしまうことがあるため）
        priceHint: { min: 7000, max: 11000 },
        introHtml: `    <h2 class="section-heading">90枚1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、90枚1箱(単品)の価格帯も
      別枠で掲載しています。<strong>90枚×2箱セットとは金額の単位が異なる</strong>ため、
      混同しないようご注意ください(こちらは90枚1箱分の価格です)。
    </p>`,
        /** bundleに該当しない商品のうち、90枚を含み他の箱数を明示していないものを対象にする */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          const otherBoxCount = /(3箱|4箱|5箱|6箱|180枚|270枚|360枚)/;
          if (otherBoxCount.test(n)) return false;
          return /90/.test(n);
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">なぜ「90枚入り×2箱セット」がお得なのか</h2>
    <p>
      ワンデーアキュビューモイストは、購入する数量によって1枚あたりの単価が変わります。
      1箱(30枚)だけの購入は数量が少ないため単価が割高になりがちで、
      2箱に増やしても送料や販売手数料の比率はあまり下がらず、単価の下がり方はゆるやかです。
    </p>
    <p>
      一方で、<strong>90枚入り×2箱セット(180枚)</strong>は、多くのショップが
      「送料込み・まとめ買い向け」として力を入れて価格設定している定番の販売単位のため、
      1枚あたりの単価がもっとも下がりやすい傾向があります。
      そのため当サイトでは、この90枚入り×2箱セットに絞って、
      楽天市場・Yahoo!ショッピングの実勢価格を比較しています。
    </p>`,

    productInfoHeading: "ワンデーアキュビューモイストとは",
    productInfoHtml: `        <p>
          ワンデーアキュビューモイストは、ジョンソン・エンド・ジョンソンが展開する
          「アキュビュー」シリーズの1日使い捨てタイプのコンタクトレンズです。
          独自の「ラクリオン・テクノロジー」により、うるおい成分をレンズ素材に
          閉じ込める設計になっているのが特徴とされています。
        </p>
        <h3>うるおいを保つ設計</h3>
        <p>
          ラクリオン・テクノロジーは、レンズの中にうるおい成分を組み込むことで、
          装用中もレンズの保水力を保ちやすくする技術とされています。
          朝から夜まで、やさしく軽い装用感が続きやすいとされている点が特徴です。
        </p>
        <h3>UVカット機能</h3>
        <p>
          レンズには紫外線をカットする機能が備わっており、
          屋外での活動が多い方にも配慮された設計になっています
          （UVカット機能はあくまで補助的なものであり、サングラス等の
          代わりにはなりませんのでご注意ください）。
        </p>
        <h3>1日使い捨てのメリット</h3>
        <p>
          毎日新しいレンズに交換するため、レンズケースや洗浄液を使った
          お手入れが不要です。衛生面を重視したい方や、レンズケアの
          手間を減らしたい方に選ばれています。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>装用中のうるおい・やさしい付け心地を重視したい方</li>
          <li>コンタクトレンズを初めて使う方</li>
          <li>レンズケアの手間を減らしたい方</li>
          <li>まとめ買いでコストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブ・含水率などの詳細仕様は変更される場合があります。
          ご購入前に、各販売店の商品ページやメーカーの公式情報で
          最新の仕様をご確認ください。本ページは購入の最終判断材料として
          ではなく、比較検討のための参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 4. ワンデーアキュビューモイスト乱視用
  // ------------------------------------------------------------------
  {
    id: "moist-ranshi-saiyasu",
    compare: {
      ids: ["oasys-ranshi-saiyasu", "seed-ranshi-saiyasu", "medalist-ranshi-saiyasu"],
      points: [
        { title: "シード乱視用とは含水率が同じ", html: "<p>ワンデーアキュビューモイスト乱視用とシードワンデーピュアうるおいプラス乱視用は、含水率がどちらも58%で、どちらもUVカット付きです。酸素透過率(Dk/t)はシード(42.9)のほうが高く、シードは1箱32枚入りです。</p>" },
        { title: "オアシス乱視用・メダリスト乱視用との違い", html: "<p>同じアキュビューのオアシス乱視用はシリコーンハイドロゲル素材で、酸素透過率は121とモイスト乱視用(33.3)よりずっと高い数値です。メダリストワンデープラス乱視用は酸素透過率が17.6で、UVカットがありません。</p>" },
        { title: "乱視用は「向きが安定するか」も大切", html: "<p>乱視用レンズは、まばたきをしてもレンズの向きがずれないことが見え方の安定につながります。向きを安定させる仕組みはメーカーごとに違うため、仕様の数字が近くても、合う・合わないが分かれることがあります。乱視の度数や軸(角度)の指定も必要なので、商品を変えるときは眼科で確かめてから選んでください。</p>" },
      ],
    },
    slug: "moist-ranshi-saiyasu",
    outputDir: "docs-moist-toric",
    siteName: "ワンデーアキュビューモイスト乱視用最安値通販価格情報",
    theme: { accent: "#7A3B5E", gold: "#B8892B" }, // プラム系(他3サイトと見分けやすい配色)
    historyUnitKey: "box6", // 価格推移グラフで記録する比較単位（6箱が実測でも最安のため）
    searchKeyword: "ワンデーアキュビューモイスト 乱視",
    metaDescription:
      "ワンデーアキュビューモイスト乱視用の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、6箱・4箱・2箱・1箱それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「6箱」「4箱」「2箱」「1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "ワンデーアキュビューモイスト乱視用 6箱セット（180枚）",
    brandName: "ACUVUE", // JSON-LD(構造化データ)のbrand.nameに使用
    brand: "ジョンソン・エンド・ジョンソン(アキュビュー)", // トップページのブランド別グルーピングに使用
    brandKey: "acuvue",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "etafilcon A",
      water: 58, // 含水率(%)
      dk: 33.3, // 酸素透過率(Dk/t)
      uv: true, // UVカットの有無
      origin: "海外",
      type: "乱視用", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "ワンデーアキュビューモイスト 乱視用", // トップページの商品カード・フッターで使う短い正式名称
    // 度数・規格(アキュビュー公式の製品ページの仕様表で2026-12-12に確認)
    lensSpec: {
      source: { name: "アキュビュー公式 製品ページ", url: "https://www.acuvue.com/ja-jp/products/acuvue-moist-1-day-astigmatism/" },
      checkedOn: "2026年12月",
      bc: "8.5mm",
      dia: "14.5mm",
      rows: [
        { sph: "±0.00D〜-6.00D(0.25Dステップ)", cyl: "-0.75D、-1.25D、-1.75D", axis: "10°、20°、60°、80°、90°、100°、120°、160°、170°、180°" },
        { sph: "±0.00D〜-6.00D(0.25Dステップ)", cyl: "-2.25D", axis: "20°、90°、160°、180°" },
        { sph: "-6.50D〜-9.00D(0.50Dステップ)", cyl: "-0.75D、-1.25D、-1.75D", axis: "10°、20°、90°、160°、170°、180°" },
        { sph: "+0.25D〜+4.00D(0.25Dステップ)", cyl: "-0.75D、-1.25D、-1.75D", axis: "90°、180°" },
      ],
    },

    /** 商品名が「ワンデーアキュビューモイスト乱視用」であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      const negatesRanshi = /(非乱視|乱視用ではな|乱視無し|乱視なし)/.test(n);
      if (negatesRanshi) return false;
      if (/オアシス/.test(n)) return false; // 同シリーズの別商品(オアシス)との混同を防ぐ
      return (
        /アキュビュー/.test(n) &&
        /モイスト/.test(n) &&
        /(乱視|トーリック|toric)/i.test(n)
      );
    },

    units: [
      {
        key: "box6",
        label: "6箱(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューモイスト乱視用 6箱セット(180枚)",
        // 参考価格(6箱16,770円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 14500, max: 19500 },
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 6) || /180枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box4",
        label: "4箱(120枚)",
        totalLenses: 120,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューモイスト乱視用 4箱セット(120枚)",
        // 参考価格(4箱11,659円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 10000, max: 14000 },
        introHtml: `    <h2 class="section-heading">4箱(単品)でも比較したい方へ</h2>
    <p>
      4箱セット(120枚・約4ヶ月分)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 4) || /120枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box2",
        label: "2箱(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューモイスト乱視用 2箱セット(60枚)",
        // 参考価格(2箱5,930円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 4800, max: 7500 },
        introHtml: `    <h2 class="section-heading">2箱(単品)でも比較したい方へ</h2>
    <p>
      2箱セット(60枚・約2ヶ月分)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱・4箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 2) || /60枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box1",
        label: "1箱(30枚)",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューモイスト乱視用 1箱(30枚)",
        introHtml: `    <h2 class="section-heading">1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、1箱(30枚・約1ヶ月分)の
      価格帯も別枠で掲載しています。<strong>6箱・4箱・2箱とは金額の単位が異なる</strong>
      ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 他の箱数をはっきり示す表記がある商品は、こちらでは対象外にする
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|60枚|90枚|120枚|180枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">6箱(180枚)あたりの価格を中心に比較しています</h2>
    <p>
      ワンデーアキュビューモイスト乱視用は、標準の30枚入り(1箱)を何箱まとめて
      購入するかによって、1枚あたりの単価が変わります。1箱・2箱だけの購入では、
      送料や販売手数料の比率が高く、単価が割高になりがちです。
    </p>
    <p>
      一方で、<strong>6箱(180枚・約6ヶ月分)</strong>は、まとめ買い向けに
      価格設定しているショップが多く、1枚あたりの単価がもっとも下がりやすい
      傾向があります。そのため当サイトでは、6箱(180枚)あたりの実勢価格を
      中心に比較しつつ、4箱・2箱・1箱で見つかった場合も、それぞれ別枠で
      あわせて掲載しています。
    </p>`,

    productInfoHeading: "ワンデーアキュビューモイスト乱視用とは",
    productInfoHtml: `        <p>
          ワンデーアキュビューモイスト乱視用は、ジョンソン・エンド・ジョンソンが
          展開する「アキュビュー」シリーズの、乱視矯正に対応した1日使い捨て
          タイプのコンタクトレンズです。通常版と同じ「ラクリオン・テクノロジー」
          により、うるおい成分をレンズ素材に閉じ込める設計になっているのが
          特徴とされています。
        </p>
        <h3>乱視用ならではの安定した見え方</h3>
        <p>
          乱視用レンズは、瞬きのたびにレンズの向きがズレると視界がぼやけやすく
          なります。安定した装用感を保つための設計により、まばたきの際も
          レンズの向きが元の位置に戻りやすいよう工夫されています。
        </p>
        <h3>うるおいを保つ設計</h3>
        <p>
          ラクリオン・テクノロジーは、レンズの中にうるおい成分を組み込むことで、
          装用中もレンズの保水力を保ちやすくする技術とされています。
        </p>
        <h3>UVカット機能</h3>
        <p>
          レンズには紫外線をカットする機能が備わっており、屋外での活動が
          多い方にも配慮された設計になっています（UVカット機能はあくまで
          補助的なものであり、サングラス等の代わりにはなりませんのでご注意ください）。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>乱視があり、見え方の安定感を重視したい方</li>
          <li>装用中のうるおいを重視したい方</li>
          <li>まとめ買いでコストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・乱視軸・カーブなどの詳細仕様は変更される場合があります。
          乱視用レンズは度数だけでなく乱視軸の指定も必要なため、
          ご購入前に必ず眼科での検査・処方をふまえてご確認ください。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 5. プロクリアワンデー
  // ------------------------------------------------------------------
  {
    id: "proclear-saiyasu",
    // 「本日の最安値」欄に添える短い注意書き
    mallRxNote: "※ 楽天市場・Yahoo!ショッピングのショップでは、購入後に処方箋の提出が必要です。",
    compare: {
      ids: ["medalist-saiyasu", "moist-saiyasu", "biotrue-oneday-saiyasu"],
      points: [
        { title: "含水率は60%", html: "<p>プロクリアワンデーの含水率は60%で、メダリスト(59%)・モイスト(58%)とほぼ同じ、バイオトゥルーワンデー(78%)より低い数値です。</p>" },
        { title: "酸素透過率とUVカット", html: "<p>酸素透過率(Dk/t)は22.8で、メダリスト(24.4)とほぼ同じ、モイスト(33.3)やバイオトゥルー(42)よりは低い数値です。UVカットはプロクリアとメダリストにはなく、モイストとバイオトゥルーには付いています。</p>" },
        { title: "同じタイプの中での選び方", html: "<p>4商品とも、シリコーンハイドロゲルではない素材のワンデーです。数字の差はそれほど大きくないので、つけ心地の好みと、上の表の1枚あたりの値段で選ぶ方が多い商品です。商品を変えるときは、眼科でベースカーブや度数が合うかを確かめてください。</p>" },
      ],
    },
    slug: "proclear-saiyasu",
    outputDir: "docs-proclear",
    siteName: "プロクリアワンデー最安値通販価格情報",
    theme: { accent: "#2F6B4F", gold: "#B8892B" }, // フォレストグリーン系(他4サイトと見分けやすい配色)
    historyUnitKey: "bundle", // 価格推移グラフで記録する比較単位（90枚×2箱セットが実測でも最安のため）
    searchKeyword: "プロクリアワンデー",
    metaDescription:
      "プロクリアワンデーの楽天市場・Yahoo!ショッピングの価格を毎日チェックし、処方箋不要で購入できるショップを中心に、90枚×2箱・90枚1箱・2箱・1箱それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「90枚×2箱」「90枚1箱」「2箱」「1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、処方箋不要で購入できるショップを中心に、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "プロクリアワンデー 90枚入り×2箱セット（180枚）",
    brandName: "Proclear", // JSON-LD(構造化データ)のbrand.nameに使用（クーパービジョン社製のため他商品と異なる）
    brand: "クーパービジョン", // トップページのブランド別グルーピングに使用
    brandKey: "coopervision",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "omafilcon A",
      water: 60, // 含水率(%)
      dk: 22.8, // 酸素透過率(Dk/t)
      uv: false, // UVカットの有無
      origin: "海外",
      type: "標準（近視）", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "プロクリアワンデー", // トップページの商品カード・フッターで使う短い正式名称
    // 度数・規格(メーカー公式の製品ページで2026-12-12に確認)
    lensSpec: {
      source: { name: "クーパービジョン公式 製品ページ", url: "https://coopervision.jp/contact-lenses/proclear/proclear-1day" },
      checkedOn: "2026年12月",
      bc: "8.7mm",
      dia: "14.2mm",
      list: [
        { label: "球面度数", value: "-0.25D〜-6.00D(0.25Dステップ)、-6.50D〜-12.00D(0.50Dステップ)" },
      ],
    },
    // 処方箋不要ショップのセクションを新設した分、ページが長くなりすぎない
    // よう、楽天/Yahoo!ランキングは各ベスト3に絞る
    rankingTopN: 3,

    // 「処方箋不要」を明言している専門ショップ（楽天/Yahoo!とは別に、
    // HTMLスクレイピングで価格を取得する）。1/2/4/6箱それぞれの
    // 商品ページURLと、A8.net経由のアフィリエイトリンクを保持する。
    rxFreeShops: {
      quantities: [1, 2, 4, 6],
      shops: [
        {
          name: "レンズモード",
          // 送料: 300円×箱数（最低1,000円）
          shippingFor: (boxes) => Math.max(300 * boxes, 1000),
          // レンズモードはJavaScriptで価格を表示する作りのため、自動取得ができない。
          // そのため商品価格は固定値（staticPrice）で運用し、運営者が定期的に
          // （目安2週間ごと）手動で最新価格に更新する方針とする。
          pages: {
            1: {
              staticPrice: 2230,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCP1%2F",
            },
            2: {
              staticPrice: 4456,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCP1%212%2F",
            },
            4: {
              staticPrice: 8900,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCP1%214%2F",
            },
            6: {
              staticPrice: 13344,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCP1%216%2F",
            },
          },
        },
        {
          name: "レンズラボ",
          // 送料: 全国一律700円
          shippingFor: () => 700,
          pages: {
            1: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0012-1",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0012-1",
            },
            2: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0012-2",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0012-2",
            },
            4: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0012-4",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0012-4",
            },
            6: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0012-6",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0012-6",
            },
          },
        },
      ],
    },

    /** 商品名が「プロクリアワンデー」（マルチフォーカル・乱視用ではない）であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(マルチフォーカル|遠近両用|乱視用|トーリック|toric)/i.test(n)) return false;
      return /プロクリア/.test(n);
    },

    units: [
      {
        key: "bundle",
        label: "90枚×2箱セット",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プロクリアワンデー 90枚入り×2箱セット(180枚)",
        // 参考価格(90枚×2箱13,120円)をもとに、価格帯を直接指定して追加取得する。
        // 下限は当初11,000円だったが、Yahoo!側の母数が少なすぎたため
        // 10,500円まで広げている。上限も16,000円→18,000円に広げ、
        // 処方箋不要の商品がより多く含まれるか確認中（90枚1箱・90枚1箱系の
        // 実勢価格帯とは matches() 側のロジックで区別している）。
        priceHint: { min: 10500, max: 18000 },
        // 通常の検索キーワードのままだと、同じ価格帯にある「×4箱セット」
        // 「90枚1箱」等の商品が多く、90枚×2箱セットが埋もれてしまうため、
        // 検索キーワード自体を絞り込む。Yahoo!側は「2箱」まで含めると
        // 母数が少なすぎたため、「2箱」は外して広めにしている
        // （90枚1箱との区別は matches() 側のロジックで行っている）。
        hintedKeyword: "プロクリアワンデー 90枚",
        introHtml: "",
        /** 「90枚入り×2箱（180枚）セット」らしきものだけを判定する */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;

          const mentionsSingleBoxTerms = /(1箱)/.test(n);
          const mentions2Box = /2箱/.test(n);
          if (mentionsSingleBoxTerms && !mentions2Box) return false;

          if (/180枚/.test(n)) return true;

          const has90 = /90/.test(n);
          const has2Box =
            /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
          return has90 && has2Box;
        },
      },
      {
        key: "single90",
        label: "90枚1箱",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プロクリアワンデー 90枚1箱",
        // 参考価格(90枚1箱6,800円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 5800, max: 8500 },
        introHtml: `    <h2 class="section-heading">90枚1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、90枚1箱(単品)の価格帯も
      別枠で掲載しています。<strong>90枚×2箱セットとは金額の単位が異なる</strong>ため、
      混同しないようご注意ください(こちらは90枚1箱分の価格です)。
    </p>`,
        // この商品は「標準サイズ(30枚入り)の2箱・1箱」も別途存在するため、
        // それらとの混同を防ぐよう「2箱」の表記も明示的に除外する
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          const otherBoxCount = /(2箱|3箱|4箱|5箱|6箱|60枚|180枚|270枚|360枚)/;
          if (otherBoxCount.test(n)) return false;
          return /90/.test(n);
        },
      },
      {
        key: "box2",
        label: "2箱(標準サイズ・60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プロクリアワンデー 2箱セット(60枚・標準サイズ)",
        // 参考価格(2箱4,900円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 4000, max: 6200 },
        introHtml: `    <h2 class="section-heading">標準サイズ(30枚入り)の2箱でも比較したい方へ</h2>
    <p>
      90枚パックとは別に、標準サイズ(30枚入り)を2箱で販売しているショップも
      見つかった場合は、こちらに別枠で掲載しています。<strong>90枚パックとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 90枚パック系(bundle/single90)との混同を防ぐため、「90」を含む商品は除外する
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/90/.test(n)) return false;
          if (/(3箱|4箱|5箱|6箱)/.test(n)) return false;
          return /2箱/.test(n);
        },
      },
      {
        key: "box1",
        label: "1箱(標準サイズ・30枚)",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プロクリアワンデー 1箱(30枚・標準サイズ)",
        // 参考価格(1箱2,590円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 2000, max: 3500 },
        introHtml: `    <h2 class="section-heading">標準サイズ(30枚入り)の1箱でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、標準サイズ(30枚入り)1箱の
      価格帯も別枠で掲載しています。<strong>90枚パック・2箱セットとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 他の箱数・90枚パックをはっきり示す表記がある商品は、こちらでは対象外にする
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(90|2箱|3箱|4箱|5箱|6箱|60枚|180枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">処方箋不要で購入できるショップを中心に比較しています</h2>
    <p>
      プロクリアワンデーは、コンタクトレンズの中でも「処方箋の提示が必要」な
      ショップで取り扱われることが多い商品です。当サイトでは、商品名や説明文に
      「処方箋あり」「処方箋必要」などと明記された商品はあらかじめ除外していて、
      処方箋不要で購入できるショップを中心に価格を比較しています。
    </p>
    <p>
      楽天・Yahooで扱っているお店は処方箋が必要です。でも店頭で購入するよりは
      安いので処方箋を用意できる方は、ぜひ利用したいですね！
      処方箋が不要というと一般激安サイトで手にすることになりますが、安いサイトも
      ありますので、参考にしてくださいね。掲載金額はもちろん送料無料（又は込み）です。
    </p>
    <p>
      あわせて、購入する数量によって1枚あたりの単価が変わる点にも注目しています。
      1箱(30枚)だけの購入は単価が割高になりがちですが、90枚入り×2箱セット
      (180枚)は、まとめ買い向けに価格設定しているショップが多く、
      1枚あたりの単価がもっとも下がりやすい傾向があります。そのため当サイトでは、
      90枚×2箱セットを中心に比較しつつ、90枚1箱・標準サイズの2箱・1箱で
      見つかった場合も、それぞれ別枠であわせて掲載しています。
    </p>
    <p class="note">
      ※ 「処方箋不要」とは、購入時に処方箋の提示を求めないショップがある、という
      販売形態の説明であり、眼科での検査が不要という意味ではありません。
      コンタクトレンズは高度管理医療機器です。目の健康のため、定期的に眼科での
      検査を受けたうえでご購入・ご使用くださいね。
    </p>
    <p style="text-align:center; font-weight:700; color:var(--teal); margin-top:16px;">
      瞳を美しく維持するためにも…..
    </p>`,

    productInfoHeading: "プロクリアワンデーとは",
    productInfoHtml: `        <p>
          プロクリアワンデーは、クーパービジョン社が展開する1日使い捨てタイプの
          コンタクトレンズです。瞳の角膜細胞の膜構造をモデルにした独自素材
          「オマフィルコンA」を採用し、うるおい成分「MPC」をレンズに配合している
          のが特徴とされています。
        </p>
        <h3>PCテクノロジーによる生体適合性</h3>
        <p>
          人工臓器などにも応用されている「PCテクノロジー」により、生体適合性が
          高く瞳になじみやすいとされています。また、レンズ表面に汚れが
          付着しにくい設計になっており、清潔さを保ちやすい点も特徴です。
        </p>
        <h3>うるおいを保つ設計</h3>
        <p>
          MPCという保水成分により、レンズ内の水分が減少しにくく、装用中の
          うるおいが続きやすいとされています。レンズの形状変化も少なく、
          快適なつけ心地が期待できます。
        </p>
        <h3>取り扱いやすい設計</h3>
        <p>
          薄型でありながら形状がしっかりしているため、レンズの表裏が
          分かりやすく、扱いやすい設計になっているとされています。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>装用中のうるおい・清潔さを重視したい方</li>
          <li>他のレンズで合わなかった経験がある方</li>
          <li>まとめ買いでコストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブなどの詳細仕様は変更される場合があります。
          ご購入前に、各販売店の商品ページやメーカーの公式情報で
          最新の仕様をご確認ください。コンタクトレンズは高度管理医療機器のため、
          眼科での検査・処方をふまえたうえでのご購入・ご使用をおすすめします。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // マイデイ(クーパービジョン)
  // ------------------------------------------------------------------
  {
    id: "myday-saiyasu",
    // 「本日の最安値」欄に添える短い注意書き
    mallRxNote: "※ 楽天市場・Yahoo!ショッピングのショップでは、購入後に処方箋の提出が必要です。",
    addedOn: "2026-12-17",
    slug: "myday-saiyasu",
    outputDir: "docs-myday",
    siteName: "マイデイ最安値通販価格情報",
    theme: { accent: "#3F8A2E", gold: "#E3A72F" },
    historyUnitKey: "bundle",
    searchKeyword: "マイデイ",
    metaDescription:
      "クーパービジョンのマイデイ(MyDay)の楽天市場・Yahoo!ショッピングの価格を毎日調べ、90枚×2箱・90枚1箱・30枚×2箱の最安値を1枚あたりで比較。処方箋なしで買えるショップの価格も載せています。",
    subtitle:
      "「90枚×2箱」「90枚1箱」「2箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値を掲載しています。",
    productSchemaName: "マイデイ 90枚入り×2箱セット（180枚）",
    brandName: "MyDay",
    brand: "クーパービジョン",
    brandKey: "coopervision",
    // メーカー公式の製品ページで2026-12-17に確認
    specs: {
      material: "stenfilcon A(シリコーンハイドロゲル)",
      water: 54,
      dk: 100,
      uv: true,
      origin: "海外",
      type: "標準（近視）",
    },
    shortName: "マイデイ",
    lensSpec: {
      source: { name: "クーパービジョン公式 製品ページ", url: "https://coopervision.jp/contact-lenses/myday" },
      checkedOn: "2026年12月",
      bc: "8.4mm / 8.7mm",
      dia: "14.2mm",
      list: [
        { label: "BC8.4mmの度数", value: "+6.00D〜-12.00D(+5.00Dまでと-6.00Dまでは0.25Dステップ、それより強い度数は0.50Dステップ)" },
        { label: "BC8.7mmの度数", value: "-0.25D〜-12.00D" },
      ],
    },
    rankingTopN: 3,

    // 「処方箋不要」を明言している専門ショップ
    rxFreeShops: {
      quantities: [1, 2, 4, 6],
      shops: [
        {
          name: "レンズモード",
          // 送料: 300円×箱数（最低1,000円）
          shippingFor: (boxes) => Math.max(300 * boxes, 1000),
          // JavaScriptで価格を表示する作りのため自動取得ができない。
          // 商品価格は固定値（staticPrice、2026-12-17確認）で運用し、
          // 運営者が定期的に（目安2週間ごと）手動で最新価格に更新する。
          pages: {
            1: {
              staticPrice: 3210,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCM1%2F",
            },
            2: {
              staticPrice: 6416,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCM1%212%2F",
            },
            4: {
              staticPrice: 12820,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCM1%214%2F",
            },
            6: {
              staticPrice: 19224,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCM1%216%2F",
            },
          },
        },
        {
          name: "レンズラボ",
          // 送料: 全国一律700円
          shippingFor: () => 700,
          pages: {
            1: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0014-1",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0014-1",
            },
            2: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0014-2",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0014-2",
            },
            4: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0014-4",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0014-4",
            },
            6: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0014-6",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0014-6",
            },
          },
        },
      ],
    },

    /** 商品名が「マイデイ」(乱視用・遠近両用ではない)であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(トーリック|toric|乱視|マルチ|遠近)/i.test(n)) return false;
      return /(マイデイ|マイデー|myday)/i.test(n);
    },

    compare: {
      ids: ["precision1-saiyasu", "oasys-saiyasu", "dailies-total-one-saiyasu"],
      points: [
        { title: "シリコーンハイドロゲルなのに含水率は54%", html: "<p>マイデイは、酸素をよく通すシリコーンハイドロゲル素材のワンデーです。同じ素材のオアシス(38%)やトータルワン(33%)と比べると含水率が高く、プレシジョンワン(51%)に近い数値です。クーパービジョンは、少ないシリコーンで酸素を通す「スマートシリコーン」という作りで、やわらかさと酸素の通しやすさを両立させたとしています。</p>" },
        { title: "酸素透過率はプレシジョンワンと同じ100", html: "<p>酸素透過率(Dk/t)は100で、プレシジョンワンと同じです。いちばん高いのはトータルワン(156)、次がオアシス(121)です。UVカットはマイデイ・プレシジョンワン・オアシスにあり、トータルワンにはありません。</p>" },
        { title: "処方箋の扱いに注意", html: "<p>クーパービジョンの販売方針により、楽天市場やYahoo!ショッピングのショップでは、購入後に処方箋(処方内容がわかるもの)の提出を求められるのが一般的です。処方箋を用意できない方は、このページの「処方箋なしで買えるショップ」もあわせて見てください。どちらの場合も、眼科で検査を受けてから購入してください。</p>" },
      ],
    },

    units: [
      {
        key: "bundle",
        label: "90枚×2箱セット",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "マイデイ 90枚入り×2箱セット(180枚)",
        priceHint: { min: 10500, max: 17000 },
        hintedKeyword: "マイデイ 90枚",
        introHtml: "",
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/(1箱)/.test(n) && !/2箱/.test(n)) return false;
          if (/180枚/.test(n)) return true;
          const has90 = /90/.test(n);
          const has2Box = /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
          return has90 && has2Box;
        },
      },
      {
        key: "single90",
        label: "90枚1箱",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "マイデイ 90枚1箱",
        priceHint: { min: 5500, max: 9000 },
        introHtml: "",
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|60枚|180枚|270枚|360枚)/.test(n)) return false;
          return /90/.test(n);
        },
      },
      {
        key: "box2",
        label: "2箱(標準サイズ・60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "マイデイ 2箱セット(60枚・標準サイズ)",
        priceHint: { min: 4500, max: 7500 },
        introHtml: "",
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/90/.test(n)) return false;
          if (/(3箱|4箱|5箱|6箱)/.test(n)) return false;
          return /2箱/.test(n);
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">90枚パックを中心に比べています</h2>
    <p>
      マイデイには30枚入りと90枚入りがあり、多くのショップで<strong>90枚入りのほうが1枚あたりが安く</strong>
      設定されています。当サイトでは、90枚×2箱セット(180枚)・90枚1箱・30枚入りの2箱の3つの単位で、
      楽天市場・Yahoo!ショッピングの価格を比べています。
    </p>
    <p>
      マイデイは、クーパービジョンの販売方針により、<strong>楽天市場・Yahoo!ショッピングのショップでは、
      購入後に処方箋(処方内容がわかるもの)の提出を求められるのが一般的</strong>です。このページの楽天・Yahoo!の価格は、
      処方箋を用意できる方向けの参考価格としてご覧ください。提出の方法や期限はショップごとに違うので、
      購入前に各ショップの商品ページで確かめてください。処方箋なしで買いたい方は、
      下の「処方箋なしで買えるショップ」をご覧ください。
    </p>
    <p class="note">
      ※ コンタクトレンズは高度管理医療機器です。処方箋の有無にかかわらず、購入前に眼科で検査を受け、
      定期的に検診を受けてください。
    </p>`,

    productInfoHeading: "マイデイとは",
    productInfoHtml: `        <p>
          マイデイは、クーパービジョンの1日使い捨てコンタクトレンズです。酸素をよく通す
          シリコーンハイドロゲル素材(stenfilcon A)を使いながら、含水率は54%と高めで、
          やわらかいつけ心地を目指したレンズです。
        </p>
        <h3>スマートシリコーン</h3>
        <p>
          シリコーンを酸素の通り道として効率よく配置する独自の作りで、使うシリコーンの量を
          おさえ、そのぶん水になじむ素材を多くしたとされています。酸素透過率(Dk/t)は100です。
        </p>
        <h3>UVカット</h3>
        <p>
          紫外線吸収率はUV-A 87%、UV-B 97%です(メーカー公式の数値)。UVカットは補助的なもので、
          サングラス等の代わりにはなりません。
        </p>
        <h3>こんな方に向いています</h3>
        <ul>
          <li>酸素を通しやすいシリコーンハイドロゲル素材を選びたい方</li>
          <li>シリコーンハイドロゲルの硬さが気になったことがある方</li>
          <li>90枚パックでまとめ買いしたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブなどの詳細仕様は変更される場合があります。ご購入前に、各販売店の
          商品ページやメーカーの公式情報で最新の仕様をご確認ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // マイデイ トーリック(乱視用・クーパービジョン)
  // ------------------------------------------------------------------
  {
    id: "myday-toric-saiyasu",
    // 「本日の最安値」欄に添える短い注意書き
    mallRxNote: "※ 楽天市場・Yahoo!ショッピングのショップでは、購入後に処方箋の提出が必要です。",
    addedOn: "2027-01-02",
    slug: "myday-toric-saiyasu",
    outputDir: "docs-myday-toric",
    siteName: "マイデイ トーリック最安値通販価格情報",
    theme: { accent: "#2F7A6A", gold: "#E3A72F" },
    historyUnitKey: "pack90x2",
    searchKeyword: "マイデイ トーリック",
    metaDescription:
      "クーパービジョンの乱視用ワンデー、マイデイ トーリックの楽天市場・Yahoo!ショッピングの価格を毎日調べ、90枚入り2箱・90枚入り1箱・30枚入り6箱/2箱/1箱の最安値を1枚あたりで比較。処方箋なしで買えるショップの価格も載せています。",
    subtitle:
      "「90枚入り2箱」「90枚入り1箱」「30枚入り6箱・2箱・1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値を掲載しています。",
    productSchemaName: "マイデイ トーリック 90枚入り×2箱セット（180枚）",
    brandName: "MyDay",
    brand: "クーパービジョン",
    brandKey: "coopervision",
    // クーパービジョン公式(海外)の製品ページ・販売店の表示で2027-01-02に確認
    specs: {
      material: "stenfilcon A(シリコーンハイドロゲル)",
      water: 54,
      dk: 80,
      uv: true,
      origin: "海外",
      type: "乱視用",
    },
    shortName: "マイデイ トーリック",
    rankingTopN: 3,

    // 「処方箋不要」を明言している専門ショップ
    rxFreeShops: {
      quantities: [1, 2, 4, 6],
      shops: [
        {
          name: "レンズモード",
          // 送料: 300円×箱数（最低1,000円）
          shippingFor: (boxes) => Math.max(300 * boxes, 1000),
          // JavaScriptで価格を表示する作りのため自動取得ができない。
          // セット割引はなく、1箱4,380円×箱数(2027-01-02確認)。受注発注のため届くまで1.5〜3か月かかる。
          // 運営者が定期的に(目安2週間ごと)手動で最新価格に更新する。
          pages: {
            1: {
              staticPrice: 4380,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCM1T%2F",
            },
            2: {
              staticPrice: 8760,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCM1T%2F",
            },
            4: {
              staticPrice: 17520,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCM1T%2F",
            },
            6: {
              staticPrice: 26280,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCM1T%2F",
            },
          },
        },
        {
          name: "レンズラボ",
          // 送料: 全国一律700円
          shippingFor: () => 700,
          pages: {
            1: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0195-1",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0195-1",
            },
            2: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0195-2",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0195-2",
            },
            4: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0195-4",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0195-4",
            },
            6: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0195-6",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0195-6",
            },
          },
        },
      ],
    },

    /** 商品名が「マイデイ トーリック」(乱視用)であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(マルチフォーカル|遠近)/.test(n)) return false;
      if (!/(マイデイ|マイデー|myday)/i.test(n)) return false;
      return /(トーリック|toric|乱視)/i.test(n);
    },

    compare: {
      ids: ["precision1-toric-saiyasu", "oasys-ranshi-saiyasu", "moist-ranshi-saiyasu"],
      points: [
        { title: "シリコーンハイドロゲルの乱視用で、含水率は54%", html: "<p>マイデイ トーリックは、近視用のマイデイと同じシリコーンハイドロゲル素材(stenfilcon A)の乱視用ワンデーです。同じ素材のオアシス乱視用(38%)やプレシジョンワン乱視用(51%)より含水率が高めです。</p>" },
        { title: "酸素透過率は80", html: "<p>酸素透過率(Dk/t)は80で、近視用のマイデイ(100)より低くなっています。乱視用は、向きを安定させるためにレンズの厚みが場所によって違うためです。比べた中ではオアシス乱視用(121)とプレシジョンワン乱視用(100)のほうが高く、モイスト乱視用(33.3)よりはずっと高い数値です。UVカットは4商品すべてにあります。</p>" },
        { title: "処方箋の扱いに注意", html: "<p>クーパービジョンの販売方針により、楽天市場やYahoo!ショッピングのショップでは、購入後に処方箋(処方内容がわかるもの)の提出を求められるのが一般的です。処方箋を用意できない方は、このページの「処方箋なしで買えるショップ」もあわせて見てください。乱視用は乱視の度数と軸(角度)の指定も必要なので、どちらの場合も眼科で検査を受けてから購入してください。</p>" },
      ],
    },

    units: [
      {
        key: "pack90x2",
        label: "90枚入り2箱セット(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "マイデイ トーリック 90枚入り×2箱セット(180枚)",
        priceHint: { min: 14500, max: 21000 },
        hintedKeywords: ["マイデイ トーリック", "マイデイトーリック"],
        introHtml: "",
        /** 「90枚入りを2箱」らしきものだけを判定する */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/180枚/.test(n)) return true;
          const has90 = /90枚/.test(n);
          const has2Box = /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
          if (/1箱/.test(n) && !has2Box) return false;
          return has90 && has2Box;
        },
      },
      {
        key: "pack90x1",
        label: "90枚入り1箱",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "マイデイ トーリック 90枚入り1箱",
        priceHint: { min: 7000, max: 10500 },
        hintedKeywords: ["マイデイ トーリック", "マイデイトーリック"],
        introHtml: "",
        /** 「90枚入りを1箱」らしきものだけを判定する(2箱を示す表記は除外) */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (!/90枚/.test(n)) return false;
          if (/180枚/.test(n)) return false;
          if (/(2箱|3箱|4箱|5箱|6箱|×2|ｘ2|x2)/i.test(n)) return false;
          return true;
        },
      },
      {
        key: "box6",
        label: "30枚入り6箱(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "マイデイ トーリック 30枚入り×6箱セット(180枚)",
        priceHint: { min: 14000, max: 24000 },
        hintedKeywords: ["マイデイ トーリック", "マイデイトーリック"],
        introHtml: "",
        // 90枚入りとの混同を防ぐため、「90枚」を含む商品は除外する
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(90枚|単品)/.test(n)) return false;
          return isBoxCount(n, 6) || /180枚/.test(n);
        },
      },
      {
        key: "box2",
        label: "30枚入り2箱(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "マイデイ トーリック 30枚入り×2箱セット(60枚)",
        priceHint: { min: 4800, max: 8500 },
        hintedKeywords: ["マイデイ トーリック", "マイデイトーリック"],
        introHtml: "",
        // 90枚入りとの混同を防ぐため、「90枚」を含む商品は除外する
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(90枚|単品)/.test(n)) return false;
          return isBoxCount(n, 2) || /60枚/.test(n);
        },
      },
      {
        key: "box1",
        label: "30枚入り1箱",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "マイデイ トーリック 30枚入り1箱",
        priceHint: { min: 2400, max: 4000 },
        hintedKeywords: ["マイデイ トーリック", "マイデイトーリック"],
        introHtml: "",
        // 90枚入り・他の箱数をはっきり示す表記がある商品は、こちらでは対象外にする
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|8箱|12箱|60枚|90枚|120枚|180枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">90枚入り2箱(180枚)の価格を中心に比べています</h2>
    <p>
      マイデイ トーリックには30枚入りと90枚入りがあります。
      当サイトでは、<strong>90枚入り2箱(180枚)</strong>を中心に、90枚入り1箱と、30枚入りの6箱・2箱・1箱でも楽天市場・Yahoo!ショッピングの価格を比べています。
    </p>
    <p>
      マイデイ トーリックは、クーパービジョンの販売方針により、<strong>楽天市場・Yahoo!ショッピングのショップでは、
      購入後に処方箋(処方内容がわかるもの)の提出を求められるのが一般的</strong>です。このページの楽天・Yahoo!の価格は、
      処方箋を用意できる方向けの参考価格としてご覧ください。処方箋なしで買いたい方は、
      下の「処方箋なしで買えるショップ」をご覧ください。
    </p>
    <p class="note">
      ※ コンタクトレンズは高度管理医療機器です。処方箋の有無にかかわらず、購入前に眼科で検査を受け、
      定期的に検診を受けてください。
    </p>`,

    productInfoHeading: "マイデイ トーリックとは",
    productInfoHtml: `        <p>
          マイデイ トーリックは、クーパービジョンの乱視用の1日使い捨てコンタクトレンズです。
          近視用のマイデイと同じシリコーンハイドロゲル素材(stenfilcon A)を使い、含水率は54%です。
        </p>
        <h3>スマートシリコーン</h3>
        <p>
          シリコーンを酸素の通り道として効率よく配置する独自の作りで、使うシリコーンの量をおさえ、
          やわらかいつけ心地を目指したとされています。酸素透過率(Dk/t)は80です。
        </p>
        <h3>乱視用の設計</h3>
        <p>
          まばたきをしてもレンズの向きがずれにくいように、レンズの形を工夫した乱視用の設計です。
          乱視の度数(円柱度数)は-0.75D・-1.25D・-1.75D・-2.25Dの4種類です。
          BCは8.6mm、直径は14.5mmです。
        </p>
        <h3>UVカット</h3>
        <p>
          紫外線をカットする機能があります。UVカットは補助的なもので、サングラス等の代わりにはなりません。
        </p>
        <h3>こんな方に向いています</h3>
        <ul>
          <li>乱視があり、酸素を通しやすいシリコーンハイドロゲル素材のワンデーを選びたい方</li>
          <li>近視用のマイデイを使っていて、乱視用に変えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・乱視軸・カーブなどの詳細仕様は変更される場合があります。乱視用レンズは度数だけでなく
          乱視軸の指定も必要なため、ご購入前に必ず眼科での検査・処方をふまえてご確認ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // シード ワンデーピュア ビューサポート
  // ------------------------------------------------------------------
  {
    id: "seed-viewsupport-saiyasu",
    // 処方箋不要の一般サイトでの取り扱いがなく、楽天・Yahoo!もほぼ全ショップで処方箋が必要なため、
    // 処方箋が必要と書かれた商品も比較に含める(2026-12-20 運営者の判断)
    allowRxListings: true,
    // 「本日の最安値」欄に添える短い注意書き
    mallRxNote: "※ この商品は、楽天市場・Yahoo!ショッピングでも、ほとんどのショップで処方箋の提出が必要です。このページの価格は、処方箋が必要なショップも含めて比べています。",
    addedOn: "2026-12-20",
    slug: "seed-viewsupport-saiyasu",
    outputDir: "docs-seed-viewsupport",
    siteName: "シードワンデーピュアビューサポート最安値通販価格情報",
    theme: { accent: "#2A8FA8", gold: "#E8C94A" },
    historyUnitKey: "box6",
    searchKeyword: "ワンデーピュア ビューサポート",
    metaDescription:
      "シード ワンデーピュア ビューサポートの楽天市場・Yahoo!ショッピングの価格を毎日調べ、1箱・2箱・4箱・6箱の最安値を1枚あたりで比較しています。",
    subtitle:
      "「6箱」「4箱」「2箱」「1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値を掲載しています。",
    productSchemaName: "シード ワンデーピュア ビューサポート 32枚入り",
    brandName: "SEED",
    brand: "シード(国産)",
    brandKey: "seed",
    // 販売店に載っている仕様(2026-12-20確認。素材・含水率・酸素透過率はうるおいプラスと同じ承認番号の素材)
    specs: {
      material: "SIB(国産独自素材)",
      water: 58,
      dk: 42.9,
      uv: true,
      origin: "国産",
      type: "標準（近視）",
    },
    shortName: "シードワンデーピュア ビューサポート",
    lensesPerBox: 32,

    /** 商品名が「ワンデーピュア ビューサポート」であることを確認する(カラーのアイコフレ ビューサポートは除く) */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (!/(ビューサポート|viewsupport)/i.test(n)) return false;
      if (/(アイコフレ|eyecoffret)/i.test(n)) return false;
      if (/(2week|2ウィーク|2週間|乱視|トーリック|マルチステージ)/i.test(n)) return false;
      return /(ピュア|pure|シード|seed)/i.test(n);
    },

    compare: {
      ids: ["seed-saiyasu", "oasys-max-saiyasu", "seed-multistage-saiyasu"],
      points: [
        { title: "うるおいプラスとの違いは「見え方の設計」", html: "<p>素材・含水率58%・酸素透過率42.9・UVカットは、同じシードのワンデーピュアうるおいプラスと同じです。違うのはレンズの設計で、遠くを見る度数に加えて、スマホなど近くを見るための度数(+0.50)をバランスよく配置した「View Supportゾーン」があります。スマホやパソコンを長く見る日が多い方向けのレンズです。</p>" },
        { title: "マルチステージ(遠近両用)とは目的が違う", html: "<p>同じシードのワンデーピュアマルチステージは、手元が見えにくくなってきた方のための遠近両用レンズで、加入度数は+0.75と+1.50です。ビューサポートの近く用の度数は+0.50と控えめで、ふだんの近視・遠視用レンズに近い見え方を目指しています。</p>" },
        { title: "画面を見る時間が長い方向けの別の選択肢", html: "<p>ワンデーアキュビューオアシスMAXは、画面などの光への配慮(HEVフィルター)と、酸素をよく通すシリコーンハイドロゲル素材(酸素透過率121)が特徴です。ビューサポートは見え方の設計で目の負担をへらす考え方で、1枚あたりの値段も大きく違います。合うかどうかは目の状態によって違うので、変えるときは眼科で相談してください。</p>" },
      ],
    },

    units: [
      {
        key: "box6",
        label: "6箱(192枚)",
        totalLenses: 192,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュア ビューサポート 6箱(192枚)",
        priceHint: { min: 9500, max: 15000 },
        hintedKeywords: ["ワンデーピュア ビューサポート", "ピュア ビューサポート"],
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 6) || /192枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box4",
        label: "4箱(128枚)",
        totalLenses: 128,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュア ビューサポート 4箱(128枚)",
        priceHint: { min: 6500, max: 10500 },
        hintedKeywords: ["ワンデーピュア ビューサポート", "ピュア ビューサポート"],
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 4) || /128枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box2",
        label: "2箱(64枚)",
        totalLenses: 64,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュア ビューサポート 2箱(64枚)",
        priceHint: { min: 3300, max: 5500 },
        hintedKeywords: ["ワンデーピュア ビューサポート", "ピュア ビューサポート"],
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 2) || /64枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box1",
        label: "1箱(32枚)",
        totalLenses: 32,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュア ビューサポート 1箱(32枚)",
        priceHint: { min: 1700, max: 3000 },
        hintedKeywords: ["ワンデーピュア ビューサポート", "ピュア ビューサポート"],
        introHtml: "",
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|64枚|128枚|192枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">6箱(192枚)あたりの価格を中心に比べています</h2>
    <p>
      ワンデーピュア ビューサポートは1箱32枚入りで、まとめて買うほど1枚あたりが安くなりやすい商品です。
      当サイトでは、<strong>6箱(192枚)</strong>を中心に、4箱・2箱・1箱でも楽天市場・Yahoo!ショッピングの価格を比べています。
    </p>
    <p class="note">
      ※ ビューサポートは、<strong>楽天市場・Yahoo!ショッピングでも、ほとんどのショップで購入後に処方箋の提出が必要な商品</strong>です。
      購入前に、各ショップの商品ページで処方箋の扱いを確かめてください。コンタクトレンズは高度管理医療機器です。
      購入前に眼科で検査を受け、定期的に検診を受けてください。
    </p>`,

    productInfoHeading: "シードワンデーピュア ビューサポートとは",
    productInfoHtml: `        <p>
          シード ワンデーピュア ビューサポートは、国内メーカーのシードが2021年4月に発売した、
          1日使い捨てのコンタクトレンズです。スマホやパソコンなどを長く見ることによる
          目の負担の軽減を目指して作られました。
        </p>
        <h3>View Supportゾーン</h3>
        <p>
          遠くを見るための度数に加えて、スマホなど近くを見るための度数(加入度数+0.50)を
          バランスよく配置しています。近くを見るときの目の働きを助けることを目指した設計です。
        </p>
        <h3>うるおいと酸素</h3>
        <p>
          シード独自の素材(SIB)と、保存液に含まれる天然保湿成分(アルギン酸)の組み合わせで、
          うるおいを保つように作られています。含水率は58%、レンズの中心の厚さは0.07mm(-3.00Dの場合)と薄く、
          酸素透過率は42.9です。UVカット機能もあります(サングラス等の代わりにはなりません)。
        </p>
        <h3>こんな方に向いています</h3>
        <ul>
          <li>スマホやパソコンを見る時間が長い方</li>
          <li>夕方になると、近くを見るのがつらく感じることがある方</li>
          <li>国産のワンデーを選びたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブなどの詳細仕様は変更される場合があります。ご購入前に、各販売店の
          商品ページやメーカーの公式情報で最新の仕様をご確認ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 6. シードワンデーピュアうるおいプラス
  // ------------------------------------------------------------------
  {
    id: "seed-saiyasu",
    compare: {
      ids: ["medalist-saiyasu", "moist-saiyasu", "biotrue-oneday-saiyasu"],
      points: [
        { title: "1箱32枚で、4商品の中でいちばん多い", html: "<p>メダリストワンデープラス・ワンデーアキュビューモイスト・バイオトゥルーワンデーは1箱30枚ですが、シードワンデーピュアうるおいプラスは32枚入りです。1箱の値段で比べると差がわかりにくいので、上の表の1枚あたりで比べてください。</p>" },
        { title: "酸素透過率はバイオトゥルーとほぼ同じで、4商品の中では高め", html: "<p>酸素透過率(Dk/t)は42.9で、バイオトゥルーワンデー(42)とほぼ同じです。モイスト(33.3)やメダリスト(24.4)よりは高い数値です。酸素透過率は、レンズをつけている間に黒目(角膜)へ届く酸素の量の目安になります。</p>" },
        { title: "含水率は真ん中、UVカットあり", html: "<p>含水率は58%で、モイストと同じです。いちばん高いのはバイオトゥルー(78%)です。含水率が高いレンズはやわらかく、うるおいを感じやすい一方で、乾燥した場所では水分が蒸発しやすいとされています。UVカットはシード・モイスト・バイオトゥルーにあり、メダリストにはありません。4商品の中で国内メーカーはシードだけです。</p>" },
      ],
    },
    slug: "seed-saiyasu",
    outputDir: "docs-seed",
    siteName: "シードワンデーピュアうるおいプラス最安値通販価格情報",
    theme: { accent: "#159FD1", gold: "#E8C94A" }, // 明るいスカイブルー×薄い黄色系
    historyUnitKey: "box96x2", // 価格推移グラフで記録する比較単位（96枚×2箱セットが実勢価格でも最安のため）
    searchKeyword: "ワンデーピュアうるおいプラス",
    // 検索結果に出るtitle・description。Googleは毎日ページを読み直すわけではないので、
    // 日付や具体的な値段は入れない(古い値段が検索結果に残るのを防ぐため)。
    metaDescription:
      "シード ワンデーピュアうるおいプラスは結局どこが一番安い？楽天・Yahoo!ショッピングの価格を毎日調べ、総額と1枚あたりの価格で比較。32枚・96枚のセット別の最安値と、過去30日の価格の動きがひと目でわかります。",
    subtitle:
      "「96枚×2箱」「96枚1箱」「32枚×2箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "シードワンデーピュアうるおいプラス 96枚×2箱セット（192枚）",
    brandName: "SEED", // JSON-LD(構造化データ)のbrand.nameに使用（シード社製のため他商品と異なる）
    brand: "シード(国産)", // トップページのブランド別グルーピングに使用
    brandKey: "seed",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "SIB(国産独自素材)",
      water: 58, // 含水率(%)
      dk: 42.9, // 酸素透過率(Dk/t)
      uv: true, // UVカットの有無
      origin: "国産",
      type: "標準（近視）", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "シードワンデーピュアうるおいプラス", // トップページの商品カード・フッターで使う短い正式名称
    // 度数・規格(メーカー公式の製品ページで2026-12-12に確認)
    lensSpec: {
      source: { name: "シード公式 製品ページ", url: "https://www.seed.co.jp/products/contact/soft/1daypure_up.html" },
      checkedOn: "2026年12月",
      bc: "8.80mm",
      dia: "14.2mm",
      list: [
        { label: "度数", value: "+8.00D〜+5.50D(0.50Dステップ)、+5.00D〜+0.50D(0.25Dステップ)、±0.00D、-0.50D〜-6.00D(0.25Dステップ)、-6.50D〜-16.00D(0.50Dステップ)" },
      ],
      notes: ["96枚パックは、-0.50D〜-6.00D(0.25Dステップ)、-6.50D〜-10.00D(0.50Dステップ)"],
    },
    lensesPerBox: 32, // シードは1箱32枚入りのため、「1箱あたり」表示の基準を32枚にする

    /** 商品名が「シード ワンデーピュアうるおいプラス」（乱視用・マルチフォーカルではない）であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(乱視|トーリック|toric|マルチフォーカル|遠近両用)/i.test(n)) return false;
      // 「プライムワンデー」(アイレ社)のように、比較訴求のため商品名に
      // 「ワンデーピュアうるおいプラス」という競合製品名を含めているだけの
      // 別ブランド商品を除外する
      if (/(プライムワンデー|アイレ|AIRE)/i.test(n)) return false;
      // 同じシリーズの2週間タイプ「2ウィークピュア うるおいプラス」(1箱6枚)を除外する
      if (/(2ウィーク|２ウィーク|2week|２week|ツーウィーク|2週間|２週間)/i.test(n)) return false;
      return /(ピュア|1?daypure)/i.test(n) && /うるおいプラス/.test(n);
    },

    units: [
      {
        key: "box96x2",
        label: "96枚×2箱セット(192枚)",
        totalLenses: 192,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュアうるおいプラス 96枚×2箱セット(192枚)",
        // 参考価格(96枚×2箱8,960円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 7000, max: 11000 },
        // 通常の検索キーワード(「ワンデーピュアうるおいプラス」)のままだと、
        // 同じ価格帯にある「32枚×4箱セット」等の類似商品が大量にヒットし、
        // 96枚×2箱がその中に埋もれてしまうため、この単位だけ検索キーワード
        // 自体を絞り込む。
        hintedKeyword: "ワンデーピュアうるおいプラス 96枚 2箱",
        introHtml: "",
        /** 「96枚×2箱(192枚)」らしきものだけを判定する。「2箱」という漢字表記が
         *  無く「96枚×2」のような記号表記のみのショップも拾えるよう、判定を広めにしている。
         *  さらに、postageFlag(送料込み限定)の関係でAPI取得結果自体に含まれない
         *  ショップ(例:楽天市場「まえだ」)を救済するため、以下の条件を満たす場合も
         *  96枚×2箱とみなす:
         *    ・価格が8,000円以上(このタイプが実勢価格として8,960円前後のため)
         *    ・商品名に「96」という数字を含む
         *    ・かつ「32枚」「4箱」など、明らかに別の単位を示す表記がない
         *  （この救済条件はseed-saiyasuのbox96x2にのみ適用され、他商品には影響しない） */
        matches(name, price) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/192枚/.test(n)) return true;
          if (/96/.test(n)) {
            const mentions2Box =
              /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|96.{0,4}×2|96.{0,4}x2|96.{0,4}ｘ2)/i.test(n);
            if (mentions2Box) return true;
          }
          // 価格ベースの救済条件（postageFlagの都合でAPI結果自体から漏れるショップ向け）
          if (typeof price === "number" && price >= 8000) {
            if (/96/.test(n) && !/(32枚|4箱|5箱|6箱|7箱|8箱)/.test(n)) return true;
          }
          return false;
        },
      },
      {
        key: "box96x1",
        label: "96枚1箱",
        totalLenses: 96,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュアうるおいプラス 96枚1箱",
        // 参考価格(96枚1箱4,700円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 3800, max: 6000 },
        // 通常の検索キーワードのままだと、同じ価格帯にある「32枚×2箱」の
        // 実勢価格(¥3,800前後)と重なってしまい、そちらの商品ばかりが
        // 枠を占有して本来の96枚1箱商品を拾えなくなるため、検索キーワード
        // 自体を絞り込む。
        hintedKeyword: "ワンデーピュアうるおいプラス 96枚入り",
        introHtml: `    <h2 class="section-heading">96枚1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、96枚入り1箱(単品)の価格帯も
      別枠で掲載しています。<strong>96枚×2箱セットとは金額の単位が異なる</strong>ため、
      混同しないようご注意ください(こちらは96枚1箱分の価格です)。
    </p>`,
        /** 「96枚1箱」らしきものだけを判定する（192枚・2箱を示す表記は上のbox96x2側で
         *  処理済みのため、ここでは明示的にそれらを除外する） */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/192枚/.test(n)) return false;
          if (!/96/.test(n)) return false;
          const mentions2Box =
            /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|96.{0,4}×2|96.{0,4}x2|96.{0,4}ｘ2)/i.test(n);
          return !mentions2Box;
        },
      },
      {
        key: "box2_32",
        label: "32枚×2箱セット(64枚)",
        totalLenses: 64,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュアうるおいプラス 32枚×2箱セット(64枚)",
        // 参考価格(32枚×2箱3,280円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 2500, max: 4300 },
        introHtml: `    <h2 class="section-heading">32枚×2箱セット(64枚・通常サイズ)でも比較したい方へ</h2>
    <p>
      96枚入りの大容量パックとは別に、通常サイズ(32枚入り)を2箱セットで
      販売しているショップも見つかった場合は、こちらに別枠で掲載しています。
      <strong>96枚パックとは金額の単位が異なる</strong>ため、比較する際は
      1枚あたりの単価をご確認ください。
    </p>`,
        /** 「32枚×2箱(64枚)」らしきものだけを判定する。96枚系(別ラインナップ)との混同を避ける */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/96/.test(n)) return false; // 96枚系(大容量パック)は別ユニットで扱う
          if (/64枚/.test(n)) return true;
          return isBoxCount(n, 2);
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">96枚×2箱セット(192枚)あたりの価格を中心に比較しています</h2>
    <p>
      シードワンデーピュアうるおいプラスは、標準の32枚入りを何箱まとめて
      購入するかや、大容量の96枚入りパックを選ぶかによって、1枚あたりの
      単価が変わります。当サイトでは、1枚あたりの単価がもっとも下がりやすい
      <strong>96枚×2箱セット(192枚)</strong>を基準に比較しつつ、96枚1箱・
      32枚×2箱セットで見つかった場合も、それぞれ別枠であわせて掲載しています。
    </p>
    <p class="note">
      ※ 販売単位や内容量は、時期やショップにより変更・終了している場合があります。
      ご購入前に各販売店の商品ページで最新の内容量・価格をご確認ください。
    </p>`,

    productInfoHeading: "シードワンデーピュアうるおいプラスとは",
    productInfoHtml: `        <p>
          シードワンデーピュアうるおいプラスは、国内の医療機器メーカーである
          株式会社シードが展開する、1日使い捨てタイプのコンタクトレンズです。
          「うるおいプラス」の名前の通り、装用中のうるおい感を意識した
          レンズ設計が特徴とされています。
        </p>
        <h3>手に取りやすい価格帯</h3>
        <p>
          国内メーカーが展開する1日使い捨てレンズの中でも、比較的購入しやすい
          価格帯で販売されていることが多く、まとめ買い向けの大容量パック
          (96枚入り)も用意されているのが特徴です。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>装用中のうるおいを重視したい方</li>
          <li>まとめ買いでコストを抑えたい方</li>
          <li>国内メーカーのレンズを使いたい方</li>
        </ul>
        <p>
          乱視がある方向けには「乱視用」もあります。価格は別のページで比べています →
          <a href="/seed-ranshi-saiyasu/">シード ワンデーピュアうるおいプラス 乱視用の最安値</a>
        </p>
        <p class="note">
          ※ 度数・カーブなどの詳細仕様は変更される場合があります。
          ご購入前に、各販売店の商品ページやメーカーの公式情報で
          最新の仕様をご確認ください。コンタクトレンズは高度管理医療機器のため、
          眼科での検査・処方をふまえたうえでのご購入・ご使用をおすすめします。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 7. ワンデーアキュビューモイスト マルチフォーカル(遠近両用)
  // ------------------------------------------------------------------
  {
    id: "moist-multifocal-saiyasu",
    compare: {
      ids: ["seed-multistage-saiyasu", "proclear-multifocal-saiyasu", "biotrue-oneday-multifocal-saiyasu"],
      points: [
        { title: "含水率と酸素透過率は遠近両用の中で真ん中", html: "<p>ワンデーアキュビューモイスト マルチフォーカルの含水率は58%で、シード マルチステージと同じです。酸素透過率(Dk/t)は33.3で、シード(42.9)・バイオトゥルー(42)より低く、プロクリア(22.8)より高い数値です。</p>" },
        { title: "UVカット付き", html: "<p>モイスト マルチフォーカルにはUVカットが付いています。比べた中では、シード マルチステージとバイオトゥルー マルチフォーカルにも付いていて、プロクリアワンデー マルチフォーカルにはありません。</p>" },
        { title: "遠近両用は試してから選ぶのが安心", html: "<p>遠近両用は、遠くと手元をどう見せるかの作りが商品ごとに違うレンズです。手元の文字が見やすいか、運転のときに遠くがはっきりするかは、実際につけてみないとわかりにくいので、眼科でお試しのレンズをつけてから決めてください。</p>" },
      ],
    },
    slug: "moist-multifocal-saiyasu",
    outputDir: "docs-moist-multifocal",
    siteName: "ワンデーアキュビューモイスト マルチフォーカル 遠近両用の最安値価格情報",
    theme: { accent: "#5B4B8A", gold: "#B8892B" }, // バイオレット系(他6サイトと見分けやすい配色)
    historyUnitKey: "box6", // 価格推移グラフで記録する比較単位（6箱が実勢価格でも最安のため）
    searchKeyword: "ワンデーアキュビューモイスト マルチフォーカル",
    metaDescription:
      "ワンデーアキュビューモイスト マルチフォーカル(遠近両用)の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、6箱・4箱・2箱・1箱それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「6箱」「4箱」「2箱」「1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "ワンデーアキュビューモイスト マルチフォーカル 6箱セット（180枚）",
    brandName: "ACUVUE", // JSON-LD(構造化データ)のbrand.nameに使用
    brand: "ジョンソン・エンド・ジョンソン(アキュビュー)", // トップページのブランド別グルーピングに使用
    brandKey: "acuvue",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "etafilcon A",
      water: 58, // 含水率(%)
      dk: 33.3, // 酸素透過率(Dk/t)
      uv: true, // UVカットの有無
      origin: "海外",
      type: "遠近両用", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "ワンデーアキュビューモイスト マルチフォーカル 遠近両用", // トップページの商品カード・フッターで使う短い正式名称
    // 度数・規格(メーカー公式の製品ページで2026-12-12に確認)
    lensSpec: {
      source: { name: "アキュビュー公式 製品ページ", url: "https://www.acuvue.com/ja-jp/products/acuvue-moist-multifocal/" },
      checkedOn: "2026年12月",
      bc: "8.4mm",
      dia: "14.3mm",
      list: [
        { label: "度数", value: "+5.00D〜-9.00D(0.25Dステップ)" },
        { label: "加入度数", value: "Low(+0.75D〜+1.25D)、Mid(+1.50D〜+1.75D)、High(+2.00D〜+2.50D)" },
      ],
    },

    /** 商品名が「ワンデーアキュビューモイスト マルチフォーカル(遠近両用)」であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/オアシス/.test(n)) return false; // 同シリーズの別商品(オアシス)との混同を防ぐ
      if (/乱視/.test(n) && !/(マルチフォーカル|遠近両用)/i.test(n)) return false; // 乱視用単体は除外
      return (
        /アキュビュー/.test(n) &&
        /モイスト/.test(n) &&
        /(マルチフォーカル|遠近両用)/i.test(n)
      );
    },

    units: [
      {
        key: "box6",
        label: "6箱(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューモイスト マルチフォーカル 6箱セット(180枚)",
        // 参考価格(6箱17,880円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 15500, max: 20500 },
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 6) || /180枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box4",
        label: "4箱(120枚)",
        totalLenses: 120,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューモイスト マルチフォーカル 4箱セット(120枚)",
        // 参考価格(4箱11,980円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 10500, max: 13500 },
        introHtml: `    <h2 class="section-heading">4箱(単品)でも比較したい方へ</h2>
    <p>
      4箱セット(120枚・約4ヶ月分)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 4) || /120枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box2",
        label: "2箱(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューモイスト マルチフォーカル 2箱セット(60枚)",
        // 参考価格(2箱6,070円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 5200, max: 7200 },
        introHtml: `    <h2 class="section-heading">2箱(単品)でも比較したい方へ</h2>
    <p>
      2箱セット(60枚・約2ヶ月分)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱・4箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 2) || /60枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box1",
        label: "1箱(30枚)",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "ワンデーアキュビューモイスト マルチフォーカル 1箱(30枚)",
        // 参考価格(1箱3,270円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 2600, max: 4200 },
        introHtml: `    <h2 class="section-heading">1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、1箱(30枚・約1ヶ月分)の
      価格帯も別枠で掲載しています。<strong>6箱・4箱・2箱とは金額の単位が異なる</strong>
      ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 他の箱数をはっきり示す表記がある商品は、こちらでは対象外にする
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|60枚|120枚|180枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">6箱(180枚)あたりの価格を中心に比較しています</h2>
    <p>
      ワンデーアキュビューモイスト マルチフォーカルは、標準の30枚入り(1箱)を
      何箱まとめて購入するかによって、1枚あたりの単価が変わります。1箱・2箱
      だけの購入では、送料や販売手数料の比率が高く、単価が割高になりがちです。
    </p>
    <p>
      一方で、<strong>6箱(180枚・約6ヶ月分)</strong>は、まとめ買い向けに
      価格設定しているショップが多く、1枚あたりの単価がもっとも下がりやすい
      傾向があります。そのため当サイトでは、6箱(180枚)あたりの実勢価格を
      中心に比較しつつ、4箱・2箱・1箱で見つかった場合も、それぞれ別枠で
      あわせて掲載しています。
    </p>`,

    productInfoHeading: "ワンデーアキュビューモイスト マルチフォーカルとは",
    productInfoHtml: `        <p>
          ワンデーアキュビューモイスト マルチフォーカルは、ジョンソン・エンド・
          ジョンソンが展開する「アキュビュー」シリーズの、遠近両用に対応した
          1日使い捨てタイプのコンタクトレンズです。通常版と同じ「ラクリオン・
          テクノロジー」により、うるおい成分をレンズ素材に閉じ込める設計に
          なっているのが特徴とされています。
        </p>
        <h3>遠近両用ならではの見え方設計</h3>
        <p>
          レンズ内で度数を段階的に変化させる設計により、近くも遠くも
          ピントを合わせやすいよう工夫されています。加入度数(ADD)には
          複数の種類が用意されていることが多く、見え方の度合いに応じて
          選べるようになっています。
        </p>
        <h3>うるおいを保つ設計</h3>
        <p>
          ラクリオン・テクノロジーは、レンズの中にうるおい成分を組み込むことで、
          装用中もレンズの保水力を保ちやすくする技術とされています。
        </p>
        <h3>UVカット機能</h3>
        <p>
          レンズには紫外線をカットする機能が備わっており、屋外での活動が
          多い方にも配慮された設計になっています（UVカット機能はあくまで
          補助的なものであり、サングラス等の代わりにはなりませんのでご注意ください）。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>近くも遠くも見えづらさを感じ始めた方</li>
          <li>老眼鏡と裸眼を使い分けるのが面倒に感じる方</li>
          <li>装用中のうるおいを重視したい方</li>
          <li>まとめ買いでコストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 加入度数(ADD)・カーブなどの詳細仕様は変更される場合があります。
          遠近両用レンズは見え方の感じ方に個人差が大きいため、
          ご購入前に必ず眼科での検査・処方をふまえてご確認ください。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 8. シードワンデーピュアうるおいプラス 乱視用
  // ------------------------------------------------------------------
  {
    id: "seed-ranshi-saiyasu",
    compare: {
      ids: ["medalist-ranshi-saiyasu", "moist-ranshi-saiyasu", "oasys-ranshi-saiyasu"],
      points: [
        { title: "1箱が32枚で、ほかより2枚多い", html: "<p>ほかの3商品は1箱30枚ですが、シードワンデーピュアうるおいプラス乱視用は1箱32枚入りです。1箱の値段だけを見ると高く見えることがあるので、上の表のように1枚あたりで比べるのがおすすめです。</p>" },
        { title: "酸素の通しやすさは、従来素材の中では高め", html: "<p>酸素透過率(Dk/t)は、レンズがどれだけ酸素を通すかを表す数値です。シードワンデーピュアうるおいプラス乱視用は42.9で、メダリストワンデープラス乱視用(17.6)やワンデーアキュビューモイスト乱視用(33.3)より高く、シリコーンハイドロゲル素材のワンデーアキュビューオアシス乱視用(121)よりは低い数値です。</p><p>この数値が大事になるのは、黒目の表面(角膜)には血管がなく、必要な酸素の多くを涙を通して空気から取り込んでいるからです。レンズをつけている間は角膜がレンズでおおわれるので、角膜に届くのはレンズを通り抜けた酸素だけになります。つける時間が長いほど、酸素が少ない状態が続く時間も長くなるため、長くつける日が多い方は、酸素透過率が高いレンズのほうが目への負担を抑えやすいとされています。</p>" },
        { title: "4商品の中で国産はシードだけ", html: "<p>比べた4商品のうち、国内メーカーの商品はシードだけです。UVカットはシード・モイスト・オアシスにあり、メダリストワンデープラス乱視用にはありません。</p>" },
      ],
    },
    slug: "seed-ranshi-saiyasu",
    outputDir: "docs-seed-toric",
    siteName: "シードワンデーピュアうるおいプラス 乱視用 最安値価格情報",
    theme: { accent: "#C24E3A", gold: "#B8892B" }, // テラコッタ系(通常版のスカイブルーと見分けやすい配色)
    historyUnitKey: "box6", // 価格推移グラフで記録する比較単位（6箱が実勢価格でも最安のため）
    searchKeyword: "ワンデーピュアうるおいプラス 乱視用",
    // 検索結果に出るtitle・description(日付や具体的な値段は入れない。seed-saiyasuと同じ理由)
    metaDescription:
      "シード ワンデーピュアうるおいプラス乱視用(1箱32枚入り)はどこで何箱買うのが一番安い？楽天市場・Yahoo!ショッピングの価格を毎日調べ、1箱・2箱・4箱・6箱の最安値を1枚あたりで比べています。値下がりや価格の動きもわかります。",
    subtitle:
      "「6箱」「4箱」「2箱」「1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、処方箋不要で購入できるショップを中心に、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "シードワンデーピュアうるおいプラス 乱視用 6箱セット（192枚）",
    brandName: "SEED", // JSON-LD(構造化データ)のbrand.nameに使用（シード社製のため他商品と異なる）
    brand: "シード(国産)", // トップページのブランド別グルーピングに使用
    brandKey: "seed",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "SIB(国産独自素材)",
      water: 58, // 含水率(%)
      dk: 42.9, // 酸素透過率(Dk/t)
      uv: true, // UVカットの有無
      origin: "国産",
      type: "乱視用", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "シードワンデーピュアうるおいプラス 乱視用", // トップページの商品カード・フッターで使う短い正式名称
    // 度数・規格(シード公式の製品ページの規格表で2026-12-12に確認。表の書き方をそのまま再現)
    lensSpec: {
      source: { name: "シード公式 製品ページ", url: "https://www.seed.co.jp/products/contact/soft/1daypure_up_ranshi.html" },
      checkedOn: "2026年12月",
      bc: "8.80mm",
      dia: "14.2mm",
      list: [
        { label: "球面度数", value: "+2.00D〜+0.25D(0.25Dステップ)※1、±0.00D、-0.25D〜-6.00D(0.25Dステップ)、-6.50D〜-10.00D(0.50Dステップ)" },
        { label: "円柱度数", value: "-0.75D、-1.25D、-1.75D※2、-2.25D※2" },
        { label: "円柱軸", value: "20°、90°、160°、180°" },
      ],
      notes: ["※1 プラス度数(遠視側)は、軸90°・180°のみ", "※2 -1.75D・-2.25Dは、軸180°のみ"],
    },
    lensesPerBox: 32, // シードは1箱32枚入りのため、「1箱あたり」表示の基準を32枚にする

    /** 商品名が「シード ワンデーピュアうるおいプラス 乱視用」であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(マルチフォーカル|遠近両用)/i.test(n)) return false;
      // 「プライムワンデー」(アイレ社)のように、比較訴求のため商品名に
      // 「ワンデーピュアうるおいプラス」という競合製品名を含めているだけの
      // 別ブランド商品を除外する
      if (/(プライムワンデー|アイレ|AIRE)/i.test(n)) return false;
      // 同じシリーズの2週間タイプ「2ウィークピュア うるおいプラス 乱視用」(1箱6枚)を
      // ワンデーの箱数と取り違えないよう除外する
      if (/(2ウィーク|２ウィーク|2week|２week|ツーウィーク|2週間|２週間)/i.test(n)) return false;
      if (!/(乱視|トーリック|toric)/i.test(n)) return false;
      return /(ピュア|1?daypure)/i.test(n) && /うるおいプラス/.test(n);
    },

    units: [
      {
        key: "box6",
        label: "6箱(192枚)",
        totalLenses: 192,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュアうるおいプラス 乱視用 6箱セット(192枚)",
        // 参考価格(6箱10,956円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 9500, max: 12500 },
        // 通常の検索キーワードのままだと、同じ価格帯にある「4箱セット」等の
        // 商品が多く、6箱セットが埋もれやすいため、検索キーワード自体を
        // 絞り込む。
        // 通常の検索キーワードのままだと、同じ価格帯にある「4箱セット」等の
        // 商品が多く、6箱セットが埋もれやすいため、検索キーワード自体を
        // 絞り込む。「ワンデー」を含めると「1dayPure」表記のみのショップが
        // 漏れてしまう一方、「うるおいプラス」だけだと2週間タイプ
        // (2weekPure)まで混ざってしまうため、「1day」を軸にしている
        // （「ワンデー」表記の商品にも大半"1day"表記が併記されているため、
        // 両方のショップを拾いやすい）。
        // 通常の検索キーワードのままだと、同じ価格帯にある「4箱セット」等の
        // 商品が多く、6箱セットが埋もれやすいため、検索キーワード自体を
        // 絞り込む。「ワンデー」を含めると「1dayPure」表記のみのショップが
        // 漏れてしまう一方、「うるおいプラス」だけだと2週間タイプ
        // (2weekPure)まで混ざってしまうため、「1dayPure」(続けて)を軸に
        // している（楽天の検索が「1dayPure」を1語として扱っている可能性が
        // あり、「1day」と分けて送ると一致しないことがあるため）。
        hintedKeyword: "1dayPure うるおいプラス 乱視用 6箱",
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 6) || /192枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box4",
        label: "4箱(128枚)",
        totalLenses: 128,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュアうるおいプラス 乱視用 4箱セット(128枚)",
        // 参考価格(4箱7,449円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 6500, max: 8500 },
        introHtml: `    <h2 class="section-heading">4箱(単品)でも比較したい方へ</h2>
    <p>
      4箱セット(128枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 4) || /128枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box2",
        label: "2箱(64枚)",
        totalLenses: 64,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュアうるおいプラス 乱視用 2箱セット(64枚)",
        // 参考価格(2箱3,895円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 3200, max: 4700 },
        // 通常の検索キーワードのままだと、「32枚入り」とだけ書かれた箱数
        // 表記が曖昧な商品や、実際は1箱の商品が同じ価格帯に多く、本来の
        // 2箱商品が埋もれてしまうため、検索キーワード自体を絞り込む。
        hintedKeyword: "ワンデーピュアうるおいプラス 乱視用 2箱",
        introHtml: `    <h2 class="section-heading">2箱(単品)でも比較したい方へ</h2>
    <p>
      2箱セット(64枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱・4箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 2) || /64枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box1",
        label: "1箱(32枚)",
        totalLenses: 32,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュアうるおいプラス 乱視用 1箱(32枚)",
        // 参考価格(1箱2,080円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 1700, max: 2600 },
        introHtml: `    <h2 class="section-heading">1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、1箱(32枚)の価格帯も
      別枠で掲載しています。<strong>6箱・4箱・2箱とは金額の単位が異なる</strong>
      ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 他の箱数をはっきり示す表記がある商品は、こちらでは対象外にする
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|64枚|128枚|192枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">処方箋不要で購入できるショップを中心に比較しています</h2>
    <p>
      シードワンデーピュアうるおいプラス乱視用は、「処方箋の提示が不要」な
      ショップで取り扱われることが多い商品です。当サイトでは、商品名や説明文に
      「処方箋あり」「要処方箋」などと明記された商品はあらかじめ除外しており、
      <strong>処方箋不要で購入できるショップを中心に</strong>価格を比較しています。
    </p>
    <p>
      あわせて、購入する数量によって1枚あたりの単価が変わる点にも注目しています。
      1箱(32枚)だけの購入は単価が割高になりがちですが、<strong>6箱(192枚)</strong>は
      まとめ買い向けに価格設定しているショップが多く、1枚あたりの単価がもっとも
      下がりやすい傾向があります。そのため当サイトでは、6箱セットを中心に比較しつつ、
      4箱・2箱・1箱で見つかった場合も、それぞれ別枠であわせて掲載しています。
    </p>
    <p class="note">
      ※ 「処方箋不要」とは、購入時に処方箋の提示を求めないショップがある、という
      販売形態の説明であり、眼科での検査が不要という意味ではありません。
      コンタクトレンズは高度管理医療機器です。目の健康のため、定期的に眼科での
      検査を受けたうえでご購入・ご使用ください。
    </p>`,

    productInfoHeading: "シードワンデーピュアうるおいプラス乱視用とは",
    productInfoHtml: `        <p>
          シードワンデーピュアうるおいプラス乱視用は、国内の医療機器メーカーである
          株式会社シードが展開する、乱視矯正に対応した1日使い捨てタイプの
          コンタクトレンズです。フロントトーリックデザインを採用しており、
          やさしい装用感を保ちながら乱視矯正力を維持する設計とされています。
        </p>
        <h3>安定した見え方を支える設計</h3>
        <p>
          乱視用レンズは、瞬きのたびにレンズの向きがズレると視界がぼやけやすく
          なります。ダイナミックプリズムバラストという構造により、レンズの回転を
          抑え、安定した視力矯正力を維持しやすいよう工夫されています。
        </p>
        <h3>うるおいを意識した設計</h3>
        <p>
          「うるおいプラス」の名前の通り、装用中のうるおい感を意識したレンズ
          設計が特徴とされています。通常版と同様、1箱32枚入り(通常のワンデー
          レンズより2枚多い)で販売されています。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>乱視があり、見え方の安定感を重視したい方</li>
          <li>装用中のうるおいを重視したい方</li>
          <li>まとめ買いでコストを抑えたい方</li>
          <li>国内メーカーのレンズを使いたい方</li>
        </ul>
        <p class="note">
          ※ 度数・乱視軸・カーブなどの詳細仕様は変更される場合があります。
          乱視用レンズは度数だけでなく乱視軸の指定も必要なため、
          ご購入前に必ず眼科での検査・処方をふまえてご確認ください。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 9. メダリストワンデープラス
  // ------------------------------------------------------------------
  {
    id: "medalist-saiyasu",
    compare: {
      ids: ["dailies-active-saiyasu", "seed-saiyasu", "moist-saiyasu"],
      points: [
        { title: "値段が近いのはデイリーズアクティブ", html: "<p>メダリストワンデープラスとデイリーズアクティブは、1日使い捨ての中でも1枚あたりが安い商品です。どちらもUVカットはありません。含水率はデイリーズアクティブ(69%)のほうが高く、酸素透過率(Dk/t)は、メダリスト24.4、デイリーズアクティブ26とほぼ同じです。</p>" },
        { title: "UVカットや酸素透過率を重視するなら", html: "<p>シードワンデーピュアうるおいプラスとワンデーアキュビューモイストには、UVカットが付いています。酸素透過率もシード42.9、モイスト33.3と、メダリストより高い数値です。そのぶん1枚あたりは高くなることが多いので、何を重視するかで選ぶのがおすすめです。</p>" },
      ],
    },
    slug: "medalist-saiyasu",
    outputDir: "docs-medalist",
    siteName: "メダリストワンデープラス最安値価格情報",
    theme: { accent: "#B23A6B", gold: "#B8892B" }, // ラズベリー系(他8サイトと見分けやすい配色)
    historyUnitKey: "box2_90", // 価格推移グラフで記録する比較単位（90枚パック2箱が実勢価格でも最安のため）
    searchKeyword: "メダリストワンデープラス",
    metaDescription:
      "メダリストワンデープラスの楽天市場・Yahoo!ショッピングの価格を毎日チェックし、90枚パック2箱・90枚パック1箱・6箱・2箱それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「90枚パック2箱」「90枚パック1箱」「6箱」「2箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "メダリストワンデープラス 90枚パック2箱セット（180枚）",
    brandName: "Bausch + Lomb", // JSON-LD(構造化データ)のbrand.nameに使用（ボシュロム社製のため他商品と異なる）
    brand: "ボシュロム", // トップページのブランド別グルーピングに使用
    brandKey: "bausch",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "非イオン性素材",
      water: 59, // 含水率(%)
      dk: 24.4, // 酸素透過率(Dk/t)
      uv: false, // UVカットの有無
      origin: "海外",
      type: "標準（近視）", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "メダリストワンデープラス", // トップページの商品カード・フッターで使う短い正式名称
    // 公式ページでは規格(度数)がテキストで確認できなかったため、公式ページへの案内だけ出す
    officialProductUrl: "https://www.bausch.co.jp/our-products/contact-lenses/lenses-for-short-sighted/medalist-one-day-plus/",
    // 運営者本人の使用体験(2026-12に本人から聞き取った内容のみで構成)
    experience: {
      heading: "運営者がメダリストワンデープラスを長年使って感じていること",
      items: [
        { label: "使っている期間", text: "メダリストワンデープラスを長年使っていて、今も使い続けています。その前の2年ほどは、ワンデーアキュビューモイストを使っていました。" },
        { label: "選んだ理由", text: "値段が圧倒的に安いことです。" },
        { label: "つけ心地", text: "違和感や痛みはなく、私にとっては最高のつけ心地です。乾燥もしにくいと感じています。" },
        { label: "買い方・届くまで", text: "ネット通販で、このサイトで紹介している最安値のショップから買っています。注文してから届くまでは2〜3日です。" },
        { label: "気になった点", text: "パッケージを開けると、2箱(60枚)に1枚くらいの割合で、レンズが逆さまになって入っていることがありました。" },
      ],
    },

    /** 商品名が「メダリストワンデープラス」（乱視用・マルチフォーカルではない）であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(マルチフォーカル|遠近両用|乱視用|トーリック|toric)/i.test(n)) return false;
      return /メダリスト/.test(n) && /ワンデー/.test(n) && /プラス/.test(n);
    },

    units: [
      {
        key: "box2_90",
        label: "90枚パック2箱セット(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "メダリストワンデープラス 90枚パック(マキシ)2箱セット(180枚)",
        // 参考価格(90枚パック2箱5,707円)をもとに、価格帯を直接指定して追加取得する。
        // 標準箱の6箱(180枚)と実勢価格がほぼ同額のため、価格帯だけでは
        // 区別できず、検索キーワード自体も絞り込んでいる。
        priceHint: { min: 4800, max: 6800 },
        hintedKeyword: "メダリストワンデープラス マキシボックス 2箱",
        introHtml: "",
        /** 「90枚パック(マキシ)を2箱」らしきものだけを判定する。
         *  「90枚パック」「90枚入」は、他商品の説明文中に参考情報として
         *  登場することがあり、判定基準に使うと誤爆するため対象外にした。 */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/マキシ/.test(n)) {
            const mentions1Box = /1箱/.test(n) && !/2箱/.test(n);
            if (mentions1Box) return false;
            if (/180枚/.test(n)) return true;
            const has2Box =
              /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
            return has2Box;
          }
          return false;
        },
      },
      {
        key: "box6",
        label: "6箱(標準サイズ・180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "メダリストワンデープラス 6箱セット(標準サイズ・180枚)",
        // 参考価格(6箱5,706円)をもとに、価格帯を直接指定して追加取得する。
        // 90枚パック2箱と実勢価格がほぼ同額のため、検索キーワード自体も
        // 絞り込んでいる。
        priceHint: { min: 4800, max: 6800 },
        hintedKeyword: "メダリストワンデープラス 6箱",
        introHtml: `    <h2 class="section-heading">標準サイズ(30枚入り)の6箱でも比較したい方へ</h2>
    <p>
      90枚パックとは別に、標準サイズ(30枚入り)を6箱で販売しているショップも
      見つかった場合は、こちらに別枠で掲載しています。<strong>90枚パックとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 90枚パック系(box2_90/box1_90)との混同を防ぐため、「マキシ」を含む商品は除外する。
        // 「90枚パック」「90枚入」は、この商品のように参考情報として括弧内に
        // 書かれているだけのケースがあり、除外条件に使うと誤爆するため対象外にした。
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/マキシ/.test(n)) return false;
          return isBoxCount(n, 6) || /180枚/.test(n);
        },
        // 楽天APIのキーワード検索に出てこないショップを、商品コード
        // (itemCode)の直接指定で救済登録する。
        manualListings: {
          rakuten: [{ itemCode: "otsuyocontactlens:10000008" }],
        },
      },
      {
        key: "box1_90",
        label: "90枚パック1箱(90枚)",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "メダリストワンデープラス 90枚パック(マキシ)1箱(90枚)",
        // 参考価格(90枚パック1箱3,840円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 3200, max: 4600 },
        hintedKeyword: "メダリストワンデープラス マキシボックス",
        introHtml: `    <h2 class="section-heading">90枚パック(マキシ)1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、90枚パック(マキシ)1箱(単品)の
      価格帯も別枠で掲載しています。<strong>2箱セットとは金額の単位が異なる</strong>
      ため、混同しないようご注意ください(こちらは90枚1箱分の価格です)。
    </p>`,
        /** 「90枚パック(マキシ)を1箱」らしきものだけを判定する（2箱以上を示す表記は除外）。
         *  「90枚パック」「90枚入」は、他商品の説明文中に参考情報として
         *  登場することがあり、判定基準に使うと誤爆するため対象外にした。 */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (!/マキシ/.test(n)) return false;
          if (/180枚/.test(n)) return false;
          if (/(2箱|3箱|4箱|5箱|6箱|×2|ｘ2|x2)/i.test(n)) return false;
          return true;
        },
      },
      {
        key: "box2",
        label: "2箱(標準サイズ・60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "メダリストワンデープラス 2箱セット(標準サイズ・60枚)",
        // 参考価格(2箱2,260円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 1800, max: 2800 },
        hintedKeyword: "メダリストワンデープラス 2箱",
        introHtml: `    <h2 class="section-heading">標準サイズ(30枚入り)の2箱でも比較したい方へ</h2>
    <p>
      90枚パックとは別に、標準サイズ(30枚入り)を2箱で販売しているショップも
      見つかった場合は、こちらに別枠で掲載しています。<strong>90枚パックとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 90枚パック系との混同を防ぐため、「マキシ」を含む商品は除外する。
        // 「90枚パック」「90枚入」は参考情報として括弧内に書かれているだけの
        // ケースがあり、除外条件に使うと誤爆するため対象外にした。
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/マキシ/.test(n)) return false;
          if (/(3箱|4箱|5箱|6箱)/.test(n)) return false;
          return isBoxCount(n, 2) || /60枚/.test(n);
        },
      },
    ],

    productIntroHtml: `  <div class="value-explainer" aria-label="90枚パック最安値について">
    <h2 class="section-heading">90枚パック(マキシ)最安値を中心に比較しています</h2>
    <p>
      メダリストワンデープラスは、標準サイズ(30枚入り)を何箱まとめて購入するかや、
      まとめ買い向けの90枚パック(通称「マキシ」)を選ぶかによって、1枚あたりの
      単価が変わります。当サイトでは、実勢価格でもっとも下がりやすい傾向のある
      <strong>90枚パック2箱セット(180枚)</strong>を中心に比較しつつ、90枚パック
      1箱・標準サイズの6箱・2箱で見つかった場合も、それぞれ別枠であわせて
      掲載しています。
    </p>
    <p class="note">
      ※ 販売単位や内容量は、時期やショップにより変更・終了している場合があります。
      ご購入前に各販売店の商品ページで最新の内容量・価格をご確認ください。
    </p>
  </div>

  <div class="value-explainer" aria-label="メダリストワンデープラスが安い理由とメリット">
    <h2 class="section-heading">メダリストワンデープラスが安い理由</h2>
    <p>
      メダリストワンデープラスは、他の1日使い捨てレンズと比べて比較的安く
      手に入りやすい商品です。理由としては、主に4つが挙げられます。
    </p>
    <p>
      1つ目は、<strong>発売から長く展開されている定番モデル</strong>であることです。
      長期間にわたって安定して生産されてきたことで生産ラインが確立しており、
      大量生産による製造コストの削減が実現しやすくなっているとされています。
    </p>
    <p>
      2つ目は、<strong>レンズ素材</strong>にあります。近年主流のシリコーンハイドロゲル
      素材ではなく、従来から使われてきた含水性の素材(HEMA系)を採用しているため、
      最新素材を使う高価格帯モデルと比べて製造コストを抑えやすい構造になっている
      とされています。
    </p>
    <p>
      3つ目は、<strong>海外生産</strong>です。製造拠点が海外にあることで、
      人件費や設備コストを抑えやすくなっているとされています。
    </p>
    <p>
      4つ目は、<strong>流通のシンプルさ</strong>です。実店舗中心の販売ではなく
      ネット通販を中心に展開しているショップが多いため、店舗運営や中間流通に
      かかるコストを抑えやすい構造になっているとされています。
    </p>
    <p class="note">
      ※ 素材が違う分、装用感などの特徴も異なります。安いからといって
      品質面で劣るわけではありませんが、ご自身の目に合うかどうかは
      個人差があるため、購入前に眼科でのご相談をおすすめします。
    </p>
    <h3>価格が手頃だからこそのメリット</h3>
    <p>
      こうした理由で価格が抑えられていることは、使う側にとって複数の
      メリットにつながります。<strong>まとめ買いしやすい</strong>ことが
      挙げられます。1枚あたりの単価が抑えられている分、90枚パックや
      6箱セットのようなまとめ買いをしても、総額の負担を抑えやすくなります。
    </p>
    <p>
      1日使い捨てレンズは消耗品のため、日々の使用が積み重なるほど価格差が
      総額に響いてきます。定番のメダリストワンデープラスは、<strong>継続的な
      コストを抑えやすい</strong>選択肢と言えます。また、1箱単位の価格が
      手頃なため、<strong>初めての方でも少量から試しやすい</strong>点も
      ポイントです。
    </p>
  </div>`,

    productInfoHeading: "メダリストワンデープラスとは",
    productInfoHtml: `        <p>
          メダリストワンデープラスは、ボシュロムが展開する1日使い捨てタイプの
          コンタクトレンズです。「メダリスト」シリーズは長年展開されている
          定番ブランドで、多くのユーザーに使われてきた実績があります。
        </p>
        <h3>手に取りやすい価格帯</h3>
        <p>
          検索されている件数・取り扱いショップ数がともに多い商品のため、
          価格競争が起きやすく、まとめ買い向けの90枚パック(マキシ)も
          用意されているのが特徴です。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>コストを抑えつつ定番ブランドを使いたい方</li>
          <li>まとめ買いでコストを抑えたい方</li>
          <li>取り扱いショップが多い商品で安心して選びたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブなどの詳細仕様は変更される場合があります。
          ご購入前に、各販売店の商品ページやメーカーの公式情報で
          最新の仕様をご確認ください。コンタクトレンズは高度管理医療機器のため、
          眼科での検査・処方をふまえたうえでのご購入・ご使用をおすすめします。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 10. メダリストワンデープラス乱視用
  // ------------------------------------------------------------------
  {
    id: "medalist-ranshi-saiyasu",
    compare: {
      ids: ["seed-ranshi-saiyasu", "moist-ranshi-saiyasu", "biotrue-oneday-toric-saiyasu"],
      points: [
        { title: "UVカットはなし", html: "<p>メダリストワンデープラス乱視用にはUVカットがありません。比べた商品の中では、バイオトゥルーワンデートーリックもUVカットなしで、シード乱視用とモイスト乱視用には付いています。</p>" },
        { title: "酸素透過率は比べた中でいちばん低い", html: "<p>酸素透過率(Dk/t)は17.6で、シード乱視用(42.9)、バイオトゥルーワンデートーリック(42)、モイスト乱視用(33.3)より低い数値です。酸素透過率は、レンズをつけている間に黒目(角膜)へ届く酸素の量の目安なので、長い時間つける日が多い方は気にしておきたい数字です。</p>" },
        { title: "乱視用は「向きが安定するか」も大切", html: "<p>乱視用レンズは、まばたきをしてもレンズの向きがずれないことが見え方の安定につながります。向きを安定させる仕組みはメーカーごとに違うため、仕様の数字が近くても、合う・合わないが分かれることがあります。乱視の度数や軸(角度)の指定も必要なので、商品を変えるときは眼科で確かめてから選んでください。</p>" },
      ],
    },
    slug: "medalist-ranshi-saiyasu",
    outputDir: "docs-medalist-toric",
    siteName: "メダリストワンデープラス乱視用最安値価格情報",
    theme: { accent: "#7A5C2E", gold: "#B8892B" }, // ブロンズ系(他9サイトと見分けやすい配色)
    historyUnitKey: "box6", // 価格推移グラフで記録する比較単位（6箱が実勢価格でも最安のため）
    searchKeyword: "メダリストワンデープラス 乱視用",
    metaDescription:
      "メダリストワンデープラス乱視用の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、6箱・4箱・2箱それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「6箱」「4箱」「2箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "メダリストワンデープラス乱視用 6箱セット（180枚）",
    brandName: "Bausch + Lomb", // JSON-LD(構造化データ)のbrand.nameに使用（ボシュロム社製のため他商品と異なる）
    brand: "ボシュロム", // トップページのブランド別グルーピングに使用
    brandKey: "bausch",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "非イオン性素材",
      water: 59, // 含水率(%)
      dk: 17.6, // 酸素透過率(Dk/t)
      uv: false, // UVカットの有無
      origin: "海外",
      type: "乱視用", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "メダリストワンデープラス 乱視用", // トップページの商品カード・フッターで使う短い正式名称
    // 公式ページでは規格(度数・軸)がテキストで確認できなかったため、公式ページへの案内だけ出す
    officialProductUrl: "https://www.bausch.co.jp/our-products/contact-lenses/lenses-for-astigmatism/medalist-one-day-plus-for-astigmatism/",

    /** 商品名が「メダリストワンデープラス乱視用」（マルチフォーカルではない）であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(マルチフォーカル|遠近両用)/i.test(n)) return false;
      if (!/(乱視|トーリック|toric)/i.test(n)) return false;
      return /メダリスト/.test(n) && /ワンデー/.test(n) && /プラス/.test(n);
    },

    units: [
      {
        key: "box6",
        label: "6箱(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "メダリストワンデープラス乱視用 6箱セット(180枚)",
        // 参考価格(6箱11,580円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 10000, max: 13000 },
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 6) || /180枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box4",
        label: "4箱(120枚)",
        totalLenses: 120,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "メダリストワンデープラス乱視用 4箱セット(120枚)",
        // 参考価格(4箱8,190円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 7000, max: 9500 },
        introHtml: `    <h2 class="section-heading">4箱(単品)でも比較したい方へ</h2>
    <p>
      4箱セット(120枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 4) || /120枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box2",
        label: "2箱(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "メダリストワンデープラス乱視用 2箱セット(60枚)",
        // 参考価格(2箱4,350円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 3600, max: 5200 },
        introHtml: `    <h2 class="section-heading">2箱(単品)でも比較したい方へ</h2>
    <p>
      2箱セット(60枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱・4箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 2) || /60枚/.test(name.replace(/\s/g, ""));
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">6箱(180枚)あたりの価格を中心に比較しています</h2>
    <p>
      メダリストワンデープラス乱視用は、標準の30枚入り(1箱)を何箱まとめて
      購入するかによって、1枚あたりの単価が変わります。2箱・4箱だけの購入では、
      送料や販売手数料の比率が高く、単価が割高になりがちです。
    </p>
    <p>
      一方で、<strong>6箱(180枚・約6ヶ月分)</strong>は、まとめ買い向けに
      価格設定しているショップが多く、1枚あたりの単価がもっとも下がりやすい
      傾向があります。そのため当サイトでは、6箱(180枚)あたりの実勢価格を
      中心に比較しつつ、4箱・2箱で見つかった場合も、それぞれ別枠で
      あわせて掲載しています。
    </p>
    <p class="note">
      ※ 販売単位や内容量は、時期やショップにより変更・終了している場合があります。
      ご購入前に各販売店の商品ページで最新の内容量・価格をご確認ください。
    </p>`,

    productInfoHeading: "メダリストワンデープラス乱視用とは",
    productInfoHtml: `        <p>
          メダリストワンデープラス乱視用は、ボシュロムが展開する1日使い捨てタイプの
          コンタクトレンズで、乱視矯正に対応したラインナップです。「HDオプティクス」
          という非球面レンズデザインを採用し、輪郭や細部までシャープな見え方を
          目指した設計とされています。
        </p>
        <h3>乱視用ならではの安定した見え方</h3>
        <p>
          乱視用レンズは、瞬きのたびにレンズの向きがズレると視界がぼやけやすく
          なります。レンズの形をしっかり保つ設計により、裏表も分かりやすく、
          毎日のつけはずしがしやすいよう工夫されているとされています。
        </p>
        <h3>手に取りやすい価格帯</h3>
        <p>
          定番ブランドとして長く展開されている商品のため、他の乱視用1日使い捨て
          レンズと比べても、比較的購入しやすい価格帯で販売されている傾向があります。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>乱視があり、見え方の安定感を重視したい方</li>
          <li>コストを抑えつつ定番ブランドを使いたい方</li>
          <li>まとめ買いでコストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・乱視軸・カーブなどの詳細仕様は変更される場合があります。
          乱視用レンズは度数だけでなく乱視軸の指定も必要なため、
          ご購入前に必ず眼科での検査・処方をふまえてご確認ください。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 11. プロクリアワンデー マルチフォーカル(遠近両用)
  // ------------------------------------------------------------------
  {
    id: "proclear-multifocal-saiyasu",
    // 「本日の最安値」欄に添える短い注意書き
    mallRxNote: "※ 楽天市場・Yahoo!ショッピングのショップでは、購入後に処方箋の提出が必要です。",
    compare: {
      ids: ["moist-multifocal-saiyasu", "seed-multistage-saiyasu", "biotrue-oneday-multifocal-saiyasu"],
      points: [
        { title: "含水率は60%、UVカットはなし", html: "<p>プロクリアワンデー マルチフォーカルの含水率は60%で、モイスト マルチフォーカル・シード マルチステージ(どちらも58%)とほぼ同じ、バイオトゥルー マルチフォーカル(78%)より低い数値です。4商品の中で、UVカットが付いていないのはプロクリアだけです。</p>" },
        { title: "酸素透過率は4商品の中でいちばん低い", html: "<p>酸素透過率(Dk/t)は22.8で、シード マルチステージ(42.9)、バイオトゥルー マルチフォーカル(42)、モイスト マルチフォーカル(33.3)より低い数値です。酸素透過率は、レンズをつけている間に黒目(角膜)へ届く酸素の量の目安になるので、長い時間つける日が多い方は気にしておきたい数字です。</p>" },
        { title: "遠近両用は見え方の合う・合わないが大きい", html: "<p>遠近両用レンズは、遠く・手元の見え方の設計が商品ごとに違います。仕様の数字だけでは決められないので、商品を変えるときは眼科でお試しのレンズを使って確かめてから選んでください。</p>" },
      ],
    },
    slug: "proclear-multifocal-saiyasu",
    outputDir: "docs-proclear-multifocal",
    siteName: "プロクリアワンデー マルチフォーカル(遠近両用)最安値通販価格情報",
    theme: { accent: "#1F6FB2", gold: "#B8892B" }, // ブライトブルー系(他11サイトと見分けやすい配色)
    historyUnitKey: "box2", // 価格推移グラフで記録する比較単位（2箱が参考価格上もっとも安いため）
    searchKeyword: "プロクリアワンデー マルチフォーカル",
    metaDescription:
      "プロクリアワンデー マルチフォーカル(遠近両用)の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、処方箋不要で購入できるショップを中心に、6箱・4箱・2箱・1箱それぞれの最安値トップ3を掲載しています。",
    subtitle:
      "「6箱」「4箱」「2箱」「1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、処方箋不要で購入できるショップを中心に、それぞれのショップ別最安値トップ3を掲載しています。",
    productSchemaName: "プロクリアワンデー マルチフォーカル(遠近両用) 6箱セット（180枚）",
    brandName: "Proclear", // JSON-LD(構造化データ)のbrand.nameに使用（クーパービジョン社製のため他商品と異なる）
    brand: "クーパービジョン", // トップページのブランド別グルーピングに使用
    brandKey: "coopervision",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "omafilcon A",
      water: 60, // 含水率(%)
      dk: 22.8, // 酸素透過率(Dk/t)
      uv: false, // UVカットの有無
      origin: "海外",
      type: "遠近両用", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "プロクリアワンデー マルチフォーカル(遠近両用)", // トップページの商品カード・フッターで使う短い正式名称
    // 度数・規格(メーカー公式の製品ページで2026-12-12に確認)
    lensSpec: {
      source: { name: "クーパービジョン公式 製品ページ", url: "https://coopervision.jp/contact-lenses/proclear/proclear-1day-multifocal" },
      checkedOn: "2026年12月",
      bc: "8.7mm",
      dia: "14.2mm",
      list: [
        { label: "球面度数", value: "+5.00D〜-6.00D(0.25Dステップ)、-6.50D〜-10.00D(0.50Dステップ)" },
        { label: "加入度数", value: "+1.50D" },
      ],
    },
    // 処方箋不要ショップのセクションがある分、ページが長くなりすぎないよう
    // 楽天/Yahoo!ランキングは各ベスト3に絞る（通常版プロクリアと同じ方針）
    rankingTopN: 3,

    // 「処方箋不要」を明言している専門ショップ（通常版プロクリアと同じ2ショップ）。
    // レンズモードは、この商品では6箱セットの取り扱いが無いため、
    // 1/2/4箱のみ設定している（設定が無い箱数はカード上で「該当ありません」
    // と自動表示される）。
    rxFreeShops: {
      quantities: [1, 2, 4, 6],
      shops: [
        {
          name: "レンズモード",
          // 送料: 300円×箱数（最低1,000円）
          shippingFor: (boxes) => Math.max(300 * boxes, 1000),
          // JavaScriptで価格を表示する作りのため自動取得ができない。
          // 商品価格は固定値（staticPrice）で運用し、運営者が定期的に
          // （目安2週間ごと）手動で最新価格に更新する方針とする。
          pages: {
            1: {
              staticPrice: 2780,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCP1P%2F",
            },
            2: {
              staticPrice: 5556,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCP1P%212%2F",
            },
            4: {
              staticPrice: 11100,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FCP1P%214%2F",
            },
            // 6箱セットの取り扱いが無いため設定なし
          },
        },
        {
          name: "レンズラボ",
          // 送料: 全国一律700円
          shippingFor: () => 700,
          pages: {
            1: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0101-1",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0101-1",
            },
            2: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0101-2",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0101-2",
            },
            4: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0101-4",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0101-4",
            },
            6: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0101-6",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0101-6",
            },
          },
        },
      ],
    },

    /** 商品名が「プロクリアワンデー マルチフォーカル(遠近両用)」であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(乱視用|トーリック|toric)/i.test(n)) return false;
      if (!/(マルチフォーカル|遠近両用)/i.test(n)) return false;
      return /プロクリア/.test(n);
    },

    // この商品には90枚パックの設定が無く、標準サイズ(30枚入り)の
    // 1/2/4/6箱のみで展開されている（通常版プロクリアとは構成が異なる）。
    units: [
      {
        key: "box6",
        label: "6箱(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プロクリアワンデー マルチフォーカル 6箱セット(180枚)",
        // 参考価格(6箱14,760円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 12000, max: 18000 },
        // 「4箱」等の商品に埋もれやすいため、「6箱」を含む検索キーワードに絞り込む
        hintedKeyword: "プロクリアワンデー マルチフォーカル 6箱",
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 6) || /180枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box4",
        label: "4箱(120枚)",
        totalLenses: 120,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プロクリアワンデー マルチフォーカル 4箱セット(120枚)",
        // 参考価格(4箱9,860円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 8000, max: 12000 },
        introHtml: `    <h2 class="section-heading">4箱(単品)でも比較したい方へ</h2>
    <p>
      4箱セット(120枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 4) || /120枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box2",
        label: "2箱(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プロクリアワンデー マルチフォーカル 2箱セット(60枚)",
        // 参考価格(2箱4,900円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 4000, max: 6200 },
        introHtml: `    <h2 class="section-heading">2箱(単品)でも比較したい方へ</h2>
    <p>
      2箱セット(60枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱・4箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 2) || /60枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box1",
        label: "1箱(30枚)",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プロクリアワンデー マルチフォーカル 1箱(30枚)",
        // 参考価格(1箱2,590円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 2000, max: 3500 },
        introHtml: `    <h2 class="section-heading">1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、1箱(30枚)の価格帯も
      別枠で掲載しています。<strong>6箱・4箱・2箱とは金額の単位が異なる</strong>
      ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|60枚|120枚|180枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">処方箋不要で購入できるショップを中心に比較しています</h2>
    <p>
      プロクリアワンデー マルチフォーカル(遠近両用)は、コンタクトレンズの中でも
      「処方箋の提示が必要」なショップで取り扱われることが多い商品です。
      当サイトでは、商品名や説明文に「処方箋あり」「処方箋必要」などと明記された
      商品はあらかじめ除外していて、処方箋不要で購入できるショップを中心に
      価格を比較しています。
    </p>
    <p>
      楽天・Yahooで扱っているお店は処方箋が必要です。でも店頭で購入するよりは
      安いので処方箋を用意できる方は、ぜひ利用したいですね！
      処方箋が不要というと一般激安サイトで手にすることになりますが、安いサイトも
      ありますので、参考にしてくださいね。掲載金額はもちろん送料無料（又は込み）です。
    </p>
    <p>
      あわせて、購入する数量によって1枚あたりの単価が変わる点にも注目しています。
      1箱(30枚)だけの購入は単価が割高になりがちですが、<strong>6箱(180枚)</strong>は
      まとめ買い向けに価格設定しているショップが多く、1枚あたりの単価がもっとも
      下がりやすい傾向があります。そのため当サイトでは、6箱セットを中心に比較しつつ、
      4箱・2箱・1箱の場合も、それぞれ別枠であわせて掲載しています。
    </p>
    <p class="note">
      ※ 「処方箋不要」とは、購入時に処方箋の提示を求めないショップがある、という
      販売形態の説明であり、眼科での検査が不要という意味ではありません。
      コンタクトレンズは高度管理医療機器です。目の健康のため、定期的に眼科での
      検査を受けたうえでご購入・ご使用くださいね。
    </p>
    <p style="text-align:center; font-weight:700; color:var(--teal); margin-top:16px;">
      瞳を美しく維持するためにも…..
    </p>`,

    productInfoHeading: "プロクリアワンデー マルチフォーカル(遠近両用)とは",
    productInfoHtml: `        <p>
          プロクリアワンデー マルチフォーカル(遠近両用)は、クーパービジョン社が
          展開する、遠近両用に対応した1日使い捨てタイプのコンタクトレンズです。
          通常版と同じ独自素材「オマフィルコンA」を採用し、うるおい成分「MPC」を
          レンズに配合しているのが特徴とされています。
        </p>
        <h3>ナチュラル サメーション テクノロジー デザイン</h3>
        <p>
          レンズの中心から外側に向かって度数がなだらかに変化する設計により、
          近くから遠くまでピントを合わせやすいよう工夫されています。まばたきや
          視線移動の際の違和感を抑え、自然な見え方を目指した設計とされています。
          ADD(加入度数)は+1.50のみの展開です。
        </p>
        <h3>うるおいを保つ設計</h3>
        <p>
          通常版と同様、MPCという保水成分により、レンズ内の水分が減少しにくく、
          装用中のうるおいが続きやすいとされています。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>近くも遠くも見えづらさを感じ始めた方</li>
          <li>老眼鏡と裸眼を使い分けるのが面倒に感じる方</li>
          <li>装用中のうるおいを重視したい方</li>
          <li>まとめ買いでコストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・ADD(加入度数)・カーブなどの詳細仕様は変更される場合があります。
          遠近両用レンズは見え方の感じ方に個人差が大きいため、
          ご購入前に必ず眼科での検査・処方をふまえてご確認ください。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 12. デイリーズアクティブ
  // ------------------------------------------------------------------
  {
    id: "dailies-active-saiyasu",
    compare: {
      ids: ["medalist-saiyasu", "biotrue-oneday-saiyasu", "seed-saiyasu"],
      points: [
        { title: "値段が近いのはメダリスト", html: "<p>デイリーズアクティブとメダリストワンデープラスは、1日使い捨ての中でも1枚あたりが安い2商品です。どちらもUVカットはなく、酸素透過率(Dk/t)もデイリーズアクティブ26、メダリスト24.4とほぼ同じです。違いは含水率で、デイリーズアクティブ(69%)のほうがメダリスト(59%)より高くなっています。</p>" },
        { title: "含水率が高めのレンズについて", html: "<p>含水率が高いレンズはやわらかく、つけたときにうるおいを感じやすいといわれます。その一方で、エアコンの効いた部屋などではレンズの水分が蒸発しやすいとされています。比べた中ではバイオトゥルーワンデー(78%)がもっとも高く、デイリーズアクティブはその次です。</p>" },
        { title: "UVカットが欲しいなら", html: "<p>バイオトゥルーワンデーとシードワンデーピュアうるおいプラスにはUVカットが付いていて、酸素透過率もどちらも40を超えます。1枚あたりの差は上の表で確かめてください。</p>" },
      ],
    },
    slug: "dailies-active-saiyasu",
    outputDir: "docs-dailies-active",
    siteName: "デイリーズアクティブ最安値通販価格情報",
    theme: { accent: "#E0522F", gold: "#B8892B" }, // コーラルレッド系(他12サイトと見分けやすい配色)
    historyUnitKey: "pack100x2", // 価格推移グラフで記録する比較単位（100枚×2箱が実勢価格でも最安のため）
    searchKeyword: "デイリーズアクティブ",
    metaDescription:
      "デイリーズアクティブ(旧デイリーズアクアコンフォートプラスの後継品)の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、35枚1箱・35枚2箱・100枚パック1箱・100枚パック2箱それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「100枚パック2箱」「100枚パック1箱」「35枚2箱」「35枚1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "デイリーズアクティブ 100枚パック×2箱セット（200枚）",
    brandName: "Alcon", // JSON-LD(構造化データ)のbrand.nameに使用（アルコン社製のため他商品と異なる）
    // 楽天ランキング1位が並行輸入品(デイリーズプライム名義)になることが
    // あり、その場合パッケージ画像も実際の商品と異なってしまうため、
    // 正規品の商品画像を固定で指定している
    productInfoImageOverride:
      "https://www.opt-blanc.com/wp-content/uploads/2022/04/eyecatching_dailies-active-100_220427.jpg",
    brand: "アルコン", // トップページのブランド別グルーピングに使用
    brandKey: "alcon",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "PVA",
      water: 69, // 含水率(%)
      dk: 26, // 酸素透過率(Dk/t)
      uv: false, // UVカットの有無
      origin: "海外",
      type: "標準（近視）", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "デイリーズアクティブ", // トップページの商品カード・フッターで使う短い正式名称
    // 公式ページでは規格(度数)がテキストで確認できなかったため、公式ページへの案内だけ出す
    officialProductUrl: "https://www.myalcon.com/jp/contact-lenses/daily/dailies-active/",

    /** 商品名が「デイリーズアクティブ」（トータルワン・プレシジョンワン等の別ラインではない）であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(トータルワン|トータル1|プレシジョンワン|プレシジョン1)/i.test(n)) return false;
      if (/(マルチフォーカル|遠近両用|乱視用|トーリック|toric)/i.test(n)) return false;
      if (!/デイリーズ/.test(n)) return false;
      // 後継品化の経緯により「デイリーズアクティブ」と「デイリーズアクアコンフォートプラス」
      // (旧名称)のどちらの表記の商品も、同一商品として扱う
      return /(アクティブ|アクアコンフォートプラス|アクアコンフォート)/.test(n);
    },

    // 「35枚入り」と「100枚パック」で内容量(1箱あたりの枚数)が異なる点に注意。
    // それぞれの箱数(1箱/2箱)とあわせて、計4つの比較単位を設定する。
    units: [
      {
        key: "pack100x2",
        label: "100枚パック2箱セット(200枚)",
        totalLenses: 200,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズアクティブ 100枚パック×2箱セット(200枚)",
        // 参考価格(100枚パック2箱6,190円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 5000, max: 7800 },
        hintedKeyword: "デイリーズアクティブ 100枚 2箱",
        introHtml: "",
        /** 「100枚パックを2箱」らしきものだけを判定する */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/200枚/.test(n)) return true;
          const has100 = /100枚/.test(n);
          const has2Box =
            /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|100.{0,4}×2|100.{0,4}x2|100.{0,4}ｘ2)/i.test(n);
          const mentions1BoxOnly = /1箱/.test(n) && !has2Box;
          if (mentions1BoxOnly) return false;
          return has100 && has2Box;
        },
      },
      {
        key: "pack100x1",
        label: "100枚パック1箱",
        totalLenses: 100,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズアクティブ 100枚パック1箱",
        // 参考価格(100枚パック1箱3,580円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 2900, max: 4500 },
        hintedKeyword: "デイリーズアクティブ 100枚パック",
        introHtml: `    <h2 class="section-heading">100枚パック(単品)でも比較したい方へ</h2>
    <p>
      100枚パックを1箱(単品)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>2箱セットとは金額の単位が異なる</strong>
      ため、混同しないようご注意ください(こちらは100枚1箱分の価格です)。
    </p>`,
        /** 「100枚パックを1箱」らしきものだけを判定する（2箱を示す表記は除外） */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (!/100枚/.test(n)) return false;
          if (/200枚/.test(n)) return false;
          if (/(2箱|3箱|4箱|5箱|6箱|×2|ｘ2|x2)/i.test(n)) return false;
          return true;
        },
      },
      {
        key: "box2",
        label: "35枚入り2箱セット(70枚)",
        totalLenses: 70,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズアクティブ 35枚入り×2箱セット(70枚)",
        // 参考価格(2箱3,230円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 2600, max: 4000 },
        introHtml: `    <h2 class="section-heading">35枚入り2箱でも比較したい方へ</h2>
    <p>
      100枚パックとは別に、標準サイズ(35枚入り)を2箱で販売しているショップも
      見つかった場合は、こちらに別枠で掲載しています。<strong>100枚パックとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 100枚パック系との混同を防ぐため、「100」を含む商品は除外する
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/100枚/.test(n)) return false;
          if (/(3箱|4箱|5箱|6箱)/.test(n)) return false;
          return isBoxCount(n, 2) || /70枚/.test(n);
        },
      },
      {
        key: "box1",
        label: "35枚入り1箱",
        totalLenses: 35,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズアクティブ 35枚入り1箱",
        // 参考価格(1箱1,860円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 1500, max: 2400 },
        introHtml: `    <h2 class="section-heading">35枚入り1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、標準サイズ(35枚入り)1箱の
      価格帯も別枠で掲載しています。<strong>100枚パック・2箱セットとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 100枚パック系・他の箱数をはっきり示す表記がある商品は、こちらでは対象外にする
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(100枚|2箱|3箱|4箱|5箱|6箱|70枚|200枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">アクアコンフォートプラスの後継品として、100枚パックがお得です</h2>
    <p>
      デイリーズアクティブは、2024年9月末で販売終了となった「デイリーズ
      アクアコンフォートプラス」の後継品です。レンズの素材・設計は旧製品と
      同じまま、<strong>1箱あたりの枚数が増量</strong>されて生まれ変わりました
      (旧製品の30枚入り→35枚入り、90枚入り→100枚入りへ)。
      「アクアコンフォートプラスを使っていたけれど、今の商品名が分からず
      探していた」という方も、この商品で問題ありません。
    </p>
    <p>
      当サイトでは、なかでも<strong>100枚パック(1箱)</strong>という、まとめ買いに
      特化した大容量サイズに注目しています。1枚あたりの単価がもっとも下がり
      やすいのは、この100枚パックを2箱まとめて購入した場合です。そのため
      当サイトでは、100枚パック2箱セットを中心に比較しつつ、100枚パック1箱・
      標準サイズ(35枚入り)の2箱・1箱で見つかった場合も、それぞれ別枠であわせて
      掲載しています。
    </p>
    <p class="note">
      ※ 販売単位や内容量は、時期やショップにより変更・終了している場合があります。
      ご購入前に各販売店の商品ページで最新の内容量・価格をご確認ください。
    </p>`,

    productInfoHeading: "デイリーズアクティブとは",
    productInfoHtml: `        <p>
          デイリーズアクティブは、日本アルコンが展開する1日使い捨てタイプの
          コンタクトレンズです。2024年9月末に販売終了となった「デイリーズ
          アクアコンフォートプラス」の後継品として、同じ規格・同じ素材の
          レンズを、より多い枚数のパッケージ(35枚入り・100枚パック)で
          引き継いでいます。
        </p>
        <h3>うるおいを支えるトリプルモイスチャーテクノロジー</h3>
        <p>
          レンズの約70%を占める水分に加え、保存液中にもうるおい成分を
          配合した「トリプルモイスチャーテクノロジー」により、装用中の
          うるおいをサポートする設計とされています。
        </p>
        <h3>汚れにくい非イオン性素材</h3>
        <p>
          メイク汚れやほこり、花粉など、レンズ表面は汚れやすい環境に
          さらされます。非イオン性の素材により、汚れが付着しにくく、
          クリアな視界を保ちやすいとされています。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>これまでアクアコンフォートプラスを使っていた方</li>
          <li>装用中のうるおいを重視したい方</li>
          <li>100枚パックでまとめ買いし、コストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブなどの詳細仕様は変更される場合があります。
          ご購入前に、各販売店の商品ページやメーカーの公式情報で
          最新の仕様をご確認ください。コンタクトレンズは高度管理医療機器のため、
          眼科での検査・処方をふまえたうえでのご購入・ご使用をおすすめします。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 13. プレシジョンワン
  // ------------------------------------------------------------------
  {
    id: "precision1-saiyasu",
    compare: {
      ids: ["oasys-saiyasu", "dailies-total-one-saiyasu", "moist-saiyasu"],
      points: [
        { title: "シリコーンハイドロゲルの3商品の中で", html: "<p>プレシジョンワン、ワンデーアキュビューオアシス、デイリーズトータルワンは、どれも酸素を通しやすいシリコーンハイドロゲル素材です。酸素透過率(Dk/t)はトータルワン156、オアシス121、プレシジョンワン100の順です。含水率はプレシジョンワンが51%で、オアシス(38%)・トータルワン(33%)より水分を多く含みます。</p>" },
        { title: "UVカットの有無", html: "<p>プレシジョンワンとオアシスにはUVカットが付いていますが、トータルワンには付いていません。従来素材のワンデーアキュビューモイストはUVカット付きで、酸素透過率は33.3です。</p>" },
        { title: "同じアルコンのトータルワンとの選び方", html: "<p>プレシジョンワンとデイリーズトータルワンは、どちらもアルコンのレンズです。酸素の通しやすさはトータルワンが上ですが、1枚あたりはトータルワンのほうが高くなりやすい商品です。今日の差は上の表で確かめてください。</p>" },
      ],
    },
    slug: "precision1-saiyasu",
    outputDir: "docs-precision1",
    siteName: "プレシジョンワン最安値通販価格情報",
    theme: { accent: "#3F6C9E", gold: "#B8892B" }, // デニムブルー系(他13サイトと見分けやすい配色)
    historyUnitKey: "pack90x2", // 価格推移グラフで記録する比較単位（90枚バリューパック2箱が実勢価格でも最安のため）
    searchKeyword: "プレシジョンワン",
    metaDescription:
      "プレシジョンワンの楽天市場・Yahoo!ショッピングの価格を毎日チェックし、30枚1箱・30枚2箱・90枚バリューパック1箱・90枚バリューパック2箱それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「90枚バリューパック2箱」「90枚バリューパック1箱」「30枚2箱」「30枚1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "プレシジョンワン 90枚バリューパック×2箱セット（180枚）",
    brandName: "Alcon", // JSON-LD(構造化データ)のbrand.nameに使用（アルコン社製のため他商品と異なる）
    brand: "アルコン", // トップページのブランド別グルーピングに使用
    brandKey: "alcon",
    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "verofilcon A(シリコーンハイドロゲル)",
      water: 51, // 含水率(%)
      dk: 100, // 酸素透過率(Dk/t)
      uv: true, // UVカットの有無
      origin: "海外",
      type: "標準（近視）", // 標準（近視）/乱視用/遠近両用
    },
    shortName: "プレシジョンワン", // トップページの商品カード・フッターで使う短い正式名称
    // 公式ページでは規格(度数)がテキストで確認できなかったため、公式ページへの案内だけ出す
    officialProductUrl: "https://www.myalcon.com/jp/contact-lenses/daily/precision1/",
    // 処方箋不要ショップのセクションを新設した分、ページが長くなりすぎない
    // よう、楽天/Yahoo!ランキングは各ベスト3に絞る
    rankingTopN: 3,

    // 「処方箋不要」を明言している専門ショップ(プロクリア等と同じ2ショップ)。
    rxFreeShops: {
      quantities: [1, 2, 4, 6],
      shops: [
        {
          name: "レンズモード",
          // 送料: 300円×箱数（最低1,000円）
          shippingFor: (boxes) => Math.max(300 * boxes, 1000),
          // JavaScriptで価格を表示する作りのため自動取得ができない。
          // 商品価格は固定値（staticPrice）で運用し、運営者が定期的に
          // （目安2週間ごと）手動で最新価格に更新する方針とする。
          pages: {
            1: {
              staticPrice: 2880,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1O%2F",
            },
            2: {
              staticPrice: 5756,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1O%212%2F",
            },
            4: {
              staticPrice: 11500,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1O%214%2F",
            },
            6: {
              staticPrice: 17244,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1O%216%2F",
            },
          },
        },
        {
          name: "レンズラボ",
          // 送料: 全国一律700円
          shippingFor: () => 700,
          pages: {
            1: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0128-1",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0128-1",
            },
            2: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0128-2",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0128-2",
            },
            4: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0128-4",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0128-4",
            },
            6: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0128-6",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0128-6",
            },
          },
        },
        {
          name: "レンズゼロ",
          // 送料無料（商品ページに明記）
          shippingFor: () => 0,
          // レンズモードと同じグループのサイトのためかJavaScriptで価格を
          // 表示する作りで自動取得ができない。商品価格は固定値
          // （staticPrice）で運用し、運営者が定期的に（目安2週間ごと）
          // 手動で最新価格に更新する方針とする。
          pages: {
            1: {
              staticPrice: 3320,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZU4AP+2ZSUNM+76W+TR13N&a8ejpredirect=https%3A%2F%2Fwww.lenszero.com%2Fgoods%2Findex%2Fgc%2FC1O%2F",
            },
            2: {
              staticPrice: 6400,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZU4AP+2ZSUNM+76W+TR13N&a8ejpredirect=https%3A%2F%2Fwww.lenszero.com%2Fgoods%2Findex%2Fgc%2FC1O%212%2F",
            },
            4: {
              staticPrice: 12740,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZU4AP+2ZSUNM+76W+TR13N&a8ejpredirect=https%3A%2F%2Fwww.lenszero.com%2Fgoods%2Findex%2Fgc%2FC1O%214%2F",
            },
            6: {
              staticPrice: 19080,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZU4AP+2ZSUNM+76W+TR13N&a8ejpredirect=https%3A%2F%2Fwww.lenszero.com%2Fgoods%2Findex%2Fgc%2FC1O%216%2F",
            },
          },
        },
      ],
    },

    /** 商品名が「プレシジョンワン」（トータルワン等の別ラインではない）であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(マルチフォーカル|遠近両用|乱視用|トーリック|toric)/i.test(n)) return false;
      // 「プレシジョン」だけだと、包丁・タイムカード等の無関係商品まで
      // 誤って拾ってしまうため、「プレシジョンワン」と続けて書かれている
      // 場合のみ該当とする(ローマ字表記のPRECISION1にも対応)
      return /プレシジョンワン/.test(n) || /precision1/i.test(n);
    },

    // 標準サイズ(30枚入り)とバリューパック(90枚入り)で内容量(1箱あたりの
    // 枚数)が異なる点に注意。それぞれの箱数(1箱/2箱)とあわせて、
    // 計4つの比較単位を設定する。
    units: [
      {
        key: "pack90x2",
        label: "90枚バリューパック2箱セット(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プレシジョンワン 90枚バリューパック×2箱セット(180枚)",
        // 参考価格(90枚バリューパック2箱14,260円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 11500, max: 17500 },
        hintedKeyword: "プレシジョンワン バリューパック 90枚 2箱",
        introHtml: "",
        /** 「90枚バリューパックを2箱」らしきものだけを判定する */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/180枚/.test(n)) return true;
          const has90 = /90枚/.test(n);
          const has2Box =
            /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
          const mentions1BoxOnly = /1箱/.test(n) && !has2Box;
          if (mentions1BoxOnly) return false;
          return has90 && has2Box;
        },
      },
      {
        key: "pack90x1",
        label: "90枚バリューパック1箱",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プレシジョンワン 90枚バリューパック1箱",
        // 参考価格(90枚バリューパック1箱7,880円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 6300, max: 9800 },
        hintedKeyword: "プレシジョンワン バリューパック",
        introHtml: `    <h2 class="section-heading">90枚バリューパック(単品)でも比較したい方へ</h2>
    <p>
      90枚バリューパックを1箱(単品)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>2箱セットとは金額の単位が異なる</strong>
      ため、混同しないようご注意ください(こちらは90枚1箱分の価格です)。
    </p>`,
        /** 「90枚バリューパックを1箱」らしきものだけを判定する（2箱を示す表記は除外） */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (!/90枚/.test(n)) return false;
          if (/180枚/.test(n)) return false;
          if (/(2箱|3箱|4箱|5箱|6箱|×2|ｘ2|x2)/i.test(n)) return false;
          return true;
        },
        // 「その他のショップ」(楽天/Yahoo!以外の独自サイト)。
        // アットレンズはこの単位で他より安いことを確認済み。処方箋は必要。
        otherShops: [
          {
            shop: "アットレンズ",
            scrapeUrl: "https://www.atlens.jp/item/K_AL_PR90Z0_01_H.html",
            affiliateUrl:
              "https://px.a8.net/svt/ejp?a8mat=2C2PYA+2F4KY+20YY+ZPD5F&a8ejpredirect=https%3A%2F%2Fwww.atlens.jp%2Fitem%2FK_AL_PR90Z0_01_H.html",
            image: "https://www.atlens.jp/client_info/ATLENS_JP/itemimage/K_AL_PR90Z0_01_H.jpg",
          },
        ],
      },
      {
        key: "box2",
        label: "30枚入り2箱セット(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プレシジョンワン 30枚入り×2箱セット(60枚)",
        // 参考価格(2箱5,649円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 4500, max: 7000 },
        introHtml: `    <h2 class="section-heading">30枚入り2箱でも比較したい方へ</h2>
    <p>
      90枚バリューパックとは別に、標準サイズ(30枚入り)を2箱で販売している
      ショップも見つかった場合は、こちらに別枠で掲載しています。
      <strong>90枚バリューパックとは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 90枚バリューパック系との混同を防ぐため、「90枚」を含む商品は除外する
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/90枚/.test(n)) return false;
          if (/(3箱|4箱|5箱|6箱)/.test(n)) return false;
          return isBoxCount(n, 2) || /60枚/.test(n);
        },
      },
      {
        key: "box1",
        label: "30枚入り1箱",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プレシジョンワン 30枚入り1箱",
        // 参考価格(1箱3,000円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 2400, max: 3800 },
        introHtml: `    <h2 class="section-heading">30枚入り1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、標準サイズ(30枚入り)1箱の
      価格帯も別枠で掲載しています。<strong>90枚バリューパック・2箱セットとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 90枚バリューパック系・他の箱数をはっきり示す表記がある商品は、こちらでは対象外にする
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(90枚|2箱|3箱|4箱|5箱|6箱|60枚|180枚)/.test(n)) return false;
          return true;
        },
        // 「その他のショップ」(楽天/Yahoo!以外の独自サイト)。
        // アットレンズはこの単位で僅かに安いことを確認済み。処方箋は必要。
        otherShops: [
          {
            shop: "アットレンズ",
            scrapeUrl: "https://www.atlens.jp/item/K_AL_PR30Z0_01_H.html",
            affiliateUrl:
              "https://px.a8.net/svt/ejp?a8mat=2C2PYA+2F4KY+20YY+ZPD5F&a8ejpredirect=https%3A%2F%2Fwww.atlens.jp%2Fitem%2FK_AL_PR30Z0_01_H.html",
            image: "https://www.atlens.jp/client_info/ATLENS_JP/itemimage/K_AL_PR30Z0_01_H.jpg",
          },
        ],
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">処方箋不要で購入できるショップを中心に比較しています</h2>
    <p>
      プレシジョンワンは、コンタクトレンズの中でも「処方箋の提示が必要」な
      ショップで取り扱われることが多い商品です。当サイトでは、商品名や説明文に
      「処方箋あり」「処方箋必要」などと明記された商品はあらかじめ除外していて、
      処方箋不要で購入できるショップを中心に価格を比較しています。
    </p>
    <p>
      楽天・Yahooで扱っているお店は処方箋が必要です。でも店頭で購入するよりは
      安いので処方箋を用意できる方は、ぜひ利用したいですね！
      処方箋が不要というと一般激安サイトで手にすることになりますが、安いサイトも
      ありますので、参考にしてくださいね。掲載金額はもちろん送料無料（又は込み）です。
    </p>
    <p>
      あわせて、購入する数量によって1枚あたりの単価が変わる点にも注目しています。
      標準サイズ(30枚入り)を何箱まとめて購入するかや、まとめ買い向けの「90枚
      バリューパック」を選ぶかによっても、1枚あたりの単価が変わります。1枚あたりの
      単価がもっとも下がりやすいのは、この90枚バリューパックを2箱まとめて購入した
      場合です。そのため当サイトでは、90枚バリューパック2箱セットを中心に比較しつつ、
      90枚バリューパック1箱・標準サイズ(30枚入り)の2箱・1箱で見つかった場合も、
      それぞれ別枠であわせて掲載しています。
    </p>
    <p class="note">
      ※ 「処方箋不要」とは、購入時に処方箋の提示を求めないショップがある、という
      販売形態の説明であり、眼科での検査が不要という意味ではありません。
      コンタクトレンズは高度管理医療機器です。目の健康のため、定期的に眼科での
      検査を受けたうえでご購入・ご使用くださいね。
    </p>
    <p style="text-align:center; font-weight:700; color:var(--teal); margin-top:16px;">
      瞳を美しく維持するためにも…..
    </p>`,

    productInfoHeading: "プレシジョンワンとは",
    productInfoHtml: `        <p>
          プレシジョンワンは、日本アルコンが展開する1日使い捨てタイプの
          コンタクトレンズです。シリコーンハイドロゲル素材「verofilcon A」を
          採用し、独自の「スマートサーフェステクノロジー」により、
          レンズ表面の含水率を80%以上まで高めているのが特徴とされています。
        </p>
        <h3>スマートサーフェステクノロジーによるうるおい</h3>
        <p>
          親水性ポリマーがレンズ表面を覆うことで、レンズ表面の含水率を
          高く保ちやすい設計とされています。長時間の装用でもうるおいを
          感じやすいよう工夫されています。
        </p>
        <h3>高い酸素透過率とUVカット</h3>
        <p>
          シリコーンハイドロゲル素材により、高い酸素透過率(Dk/t=100)を
          実現しているとされています。あわせてUVカット機能も備えています
          (UVカット機能はあくまで補助的なものであり、サングラス等の
          代わりにはなりませんのでご注意ください)。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>装用中のうるおいを重視したい方</li>
          <li>シリコーンハイドロゲル素材のレンズを試したい方</li>
          <li>90枚バリューパックでまとめ買いし、コストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブなどの詳細仕様は変更される場合があります。
          ご購入前に、各販売店の商品ページやメーカーの公式情報で
          最新の仕様をご確認ください。コンタクトレンズは高度管理医療機器のため、
          眼科での検査・処方をふまえたうえでのご購入・ご使用をおすすめします。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 14. プレシジョンワン 乱視用
  // ------------------------------------------------------------------
  {
    id: "precision1-toric-saiyasu",
    compare: {
      ids: ["oasys-ranshi-saiyasu", "biotrue-oneday-toric-saiyasu", "moist-ranshi-saiyasu"],
      points: [
        { title: "オアシス乱視用と同じシリコーンハイドロゲル素材", html: "<p>プレシジョンワン乱視用とワンデーアキュビューオアシス乱視用は、どちらも酸素を通しやすいシリコーンハイドロゲル素材です。酸素透過率(Dk/t)はオアシス121、プレシジョンワン100です。含水率はプレシジョンワンが51%、オアシスが38%で、プレシジョンワンのほうが水分を多く含みます。どちらもUVカット付きです。</p>" },
        { title: "従来素材の乱視用との違い", html: "<p>モイスト乱視用(酸素透過率33.3)やバイオトゥルーワンデートーリック(42)と比べると、プレシジョンワン乱視用は酸素を2倍以上通します。バイオトゥルーワンデートーリックは含水率78%と高く、UVカットがありません。</p>" },
        { title: "乱視用は「向きが安定するか」も大切", html: "<p>乱視用レンズは、まばたきをしてもレンズの向きがずれないことが見え方の安定につながります。向きを安定させる仕組みはメーカーごとに違うため、仕様の数字が近くても、合う・合わないが分かれることがあります。乱視の度数や軸(角度)の指定も必要なので、商品を変えるときは眼科で確かめてから選んでください。</p>" },
      ],
    },
    slug: "precision1-toric-saiyasu",
    outputDir: "docs-precision1-toric",
    siteName: "プレシジョンワン 乱視用最安値通販価格情報",
    theme: { accent: "#9C5B8E", gold: "#B8892B" }, // モーブ系(他14サイトと見分けやすい配色)
    historyUnitKey: "pack90x2", // 価格推移グラフで記録する比較単位（90枚パック2箱が実勢価格でも最安のため）
    searchKeyword: "プレシジョンワン 乱視用",
    metaDescription:
      "プレシジョンワン 乱視用の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、処方箋不要で購入できるショップを中心に、30枚1箱・30枚2箱・90枚パック1箱・90枚パック2箱それぞれの最安値トップ3を掲載しています。",
    subtitle:
      "「90枚パック2箱」「90枚パック1箱」「30枚2箱」「30枚1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ3を掲載しています。",
    productSchemaName: "プレシジョンワン 乱視用 90枚パック×2箱セット（180枚）",
    brandName: "Alcon", // JSON-LD(構造化データ)のbrand.nameに使用（アルコン社製のため他商品と異なる）
    brand: "アルコン", // トップページのブランド別グルーピングに使用
    brandKey: "alcon",
    shortName: "プレシジョンワン 乱視用", // トップページの商品カード・フッターで使う短い正式名称
    // 公式ページでは規格(度数・軸)が画像のみでテキストで確認できなかったため、公式ページへの案内だけ出す
    officialProductUrl: "https://www.myalcon.com/jp/contact-lenses/daily/precision1-for-astigmatism/",
    // 処方箋不要ショップのセクションがある分、ページが長くなりすぎないよう
    // 楽天/Yahoo!ランキングは各ベスト3に絞る
    rankingTopN: 3,

    // 「処方箋不要」を明言している専門ショップ。レンズモードのみを掲載する
    // （レンズゼロは価格が高いため掲載しない方針、レンズラボは乱視用の
    // 取り扱い自体が無いため対象外）。
    rxFreeShops: {
      quantities: [1, 2, 4, 6],
      shops: [
        {
          name: "レンズモード",
          // 送料: 300円×箱数（最低1,000円）
          shippingFor: (boxes) => Math.max(300 * boxes, 1000),
          // JavaScriptで価格を表示する作りのため自動取得ができない。
          // 商品価格は固定値（staticPrice）で運用し、運営者が定期的に
          // （目安2週間ごと）手動で最新価格に更新する方針とする。
          pages: {
            1: {
              staticPrice: 2880,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1O5%2F",
            },
            2: {
              staticPrice: 5756,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1O5%212%2F",
            },
            4: {
              staticPrice: 11500,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1O5%214%2F",
            },
            6: {
              staticPrice: 17244,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1O5%216%2F",
            },
          },
        },
      ],
    },

    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "verofilcon A(シリコーンハイドロゲル)",
      water: 51, // 含水率(%)
      dk: 100, // 酸素透過率(Dk/t)
      uv: true, // UVカットの有無
      origin: "海外",
      type: "乱視用",
    },

    /** 商品名が「プレシジョンワン乱視用」であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      const isPrecision1 = /プレシジョンワン/.test(n) || /precision1/i.test(n);
      if (!isPrecision1) return false;
      return /(乱視用|トーリック|toric)/i.test(n);
    },

    // 標準サイズ(30枚入り)と90枚パックで内容量(1箱あたりの枚数)が
    // 異なる点に注意。それぞれの箱数(1箱/2箱)とあわせて、計4つの
    // 比較単位を設定する。
    units: [
      {
        key: "pack90x2",
        label: "90枚パック2箱セット(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プレシジョンワン 乱視用 90枚パック×2箱セット(180枚)",
        // 参考価格(90枚パック2箱15,390円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 12500, max: 19000 },
        hintedKeyword: "プレシジョンワン 乱視用 90枚 2箱",
        introHtml: "",
        /** 「90枚パックを2箱」らしきものだけを判定する */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/180枚/.test(n)) return true;
          const has90 = /90枚/.test(n);
          const has2Box =
            /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
          const mentions1BoxOnly = /1箱/.test(n) && !has2Box;
          if (mentions1BoxOnly) return false;
          return has90 && has2Box;
        },
      },
      {
        key: "pack90x1",
        label: "90枚パック1箱",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プレシジョンワン 乱視用 90枚パック1箱",
        // 参考価格(90枚パック1箱7,900円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 6300, max: 9800 },
        hintedKeyword: "プレシジョンワン 乱視用 90枚パック",
        introHtml: `    <h2 class="section-heading">90枚パック(単品)でも比較したい方へ</h2>
    <p>
      90枚パックを1箱(単品)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>2箱セットとは金額の単位が異なる</strong>
      ため、混同しないようご注意ください(こちらは90枚1箱分の価格です)。
    </p>`,
        /** 「90枚パックを1箱」らしきものだけを判定する（2箱を示す表記は除外） */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (!/90枚/.test(n)) return false;
          if (/180枚/.test(n)) return false;
          if (/(2箱|3箱|4箱|5箱|6箱|×2|ｘ2|x2)/i.test(n)) return false;
          return true;
        },
      },
      {
        key: "box2",
        label: "30枚入り2箱セット(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プレシジョンワン 乱視用 30枚入り×2箱セット(60枚)",
        // 参考価格(2箱5,910円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 4800, max: 7200 },
        introHtml: `    <h2 class="section-heading">30枚入り2箱でも比較したい方へ</h2>
    <p>
      90枚パックとは別に、標準サイズ(30枚入り)を2箱で販売しているショップも
      見つかった場合は、こちらに別枠で掲載しています。<strong>90枚パックとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 90枚パック系との混同を防ぐため、「90枚」を含む商品は除外する
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/90枚/.test(n)) return false;
          if (/(3箱|4箱|5箱|6箱)/.test(n)) return false;
          return isBoxCount(n, 2) || /60枚/.test(n);
        },
      },
      {
        key: "box1",
        label: "30枚入り1箱",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "プレシジョンワン 乱視用 30枚入り1箱",
        // 参考価格(1箱3,000円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 2400, max: 3800 },
        introHtml: `    <h2 class="section-heading">30枚入り1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、標準サイズ(30枚入り)1箱の
      価格帯も別枠で掲載しています。<strong>90枚パック・2箱セットとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 90枚パック系・他の箱数をはっきり示す表記がある商品は、こちらでは対象外にする
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(90枚|2箱|3箱|4箱|5箱|6箱|60枚|180枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">処方箋不要で購入できるショップを中心に比較しています</h2>
    <p>
      プレシジョンワン 乱視用は、コンタクトレンズの中でも「処方箋の提示が必要」な
      ショップで取り扱われることが多い商品です。当サイトでは、商品名や説明文に
      「処方箋あり」「処方箋必要」などと明記された商品はあらかじめ除外していて、
      処方箋不要で購入できるショップを中心に価格を比較しています。
    </p>
    <p>
      楽天・Yahooで扱っているお店は処方箋が必要です。でも店頭で購入するよりは
      安いので処方箋を用意できる方は、ぜひ利用したいですね！
      処方箋が不要というと一般激安サイトで手にすることになりますが、安いサイトも
      ありますので、参考にしてくださいね。掲載金額はもちろん送料無料（又は込み）です。
    </p>
    <p>
      あわせて、購入する数量によって1枚あたりの単価が変わる点にも注目しています。
      標準サイズ(30枚入り)を何箱まとめて購入するかや、まとめ買い向けの「90枚
      パック」を選ぶかによっても、1枚あたりの単価が変わります。1枚あたりの
      単価がもっとも下がりやすいのは、この90枚パックを2箱まとめて購入した
      場合です。そのため当サイトでは、90枚パック2箱セットを中心に比較しつつ、
      90枚パック1箱・標準サイズ(30枚入り)の2箱・1箱で見つかった場合も、
      それぞれ別枠であわせて掲載しています。
    </p>
    <p class="note">
      ※ 「処方箋不要」とは、購入時に処方箋の提示を求めないショップがある、という
      販売形態の説明であり、眼科での検査が不要という意味ではありません。
      コンタクトレンズは高度管理医療機器です。目の健康のため、定期的に眼科での
      検査を受けたうえでご購入・ご使用くださいね。
    </p>
    <p style="text-align:center; font-weight:700; color:var(--teal); margin-top:16px;">
      瞳を美しく維持するためにも…..
    </p>`,

    productInfoHeading: "プレシジョンワン 乱視用とは",
    productInfoHtml: `        <p>
          プレシジョンワン 乱視用は、日本アルコンが展開する1日使い捨てタイプの
          乱視矯正用コンタクトレンズです。近視用と同じシリコーンハイドロゲル
          素材「verofilcon A」を採用し、「スマートサーフェステクノロジー」に
          より、レンズ表面の含水率を80%以上まで高めているのが特徴とされています。
        </p>
        <h3>独自レンズデザインによる軸安定性</h3>
        <p>
          乱視用レンズは、まばたきのたびにレンズが回転してしまうと見え方が
          ぼやけてしまいます。8時・4時の方向を厚く、6時方向を薄くする独自の
          レンズデザインにより、レンズの回転を抑え、クリアな見え方を保ちやすい
          設計とされています。
        </p>
        <h3>高い酸素透過率とUVカット</h3>
        <p>
          近視用と同様、高い酸素透過率(Dk/t=100、-3.00Dの場合)を実現している
          とされています。あわせてUVカット機能も備えています(UVカット機能は
          あくまで補助的なものであり、サングラス等の代わりにはなりませんので
          ご注意ください)。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>乱視があり、装用中のうるおいを重視したい方</li>
          <li>レンズのズレ・回転による見え方のぼやけが気になる方</li>
          <li>90枚パックでまとめ買いし、コストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・乱視軸・カーブなどの詳細仕様は変更される場合があります。
          乱視用レンズは特にご自身の乱視軸に合った処方が重要なため、
          ご購入前に、眼科での検査・処方をふまえたうえでご確認ください。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 15. デイリーズトータルワン
  // ------------------------------------------------------------------
  {
    id: "dailies-total-one-saiyasu",
    compare: {
      ids: ["oasys-saiyasu", "precision1-saiyasu", "biotrue-oneday-saiyasu"],
      points: [
        { title: "酸素透過率は当サイトの商品でいちばん高い", html: "<p>デイリーズトータルワンの酸素透過率(Dk/t)は156で、当サイトで比べている商品の中でいちばん高い数値です。同じシリコーンハイドロゲル素材のオアシス(121)、プレシジョンワン(100)よりも上で、バイオトゥルーワンデー(42)の3倍以上です。</p>" },
        { title: "含水率は33%と低め", html: "<p>含水率は33%で、オアシス(38%)と並んで低めです。含水率が低いレンズは、レンズに含まれる水分が少ないぶん蒸発する量も少なく、乾燥した場所でも乾きにくい傾向があるとされています。</p>" },
        { title: "UVカットはなし", html: "<p>比べた4商品のうち、UVカットが付いていないのはトータルワンだけです。オアシス・プレシジョンワン・バイオトゥルーワンデーには付いています。</p>" },
      ],
    },
    slug: "dailies-total-one-saiyasu",
    outputDir: "docs-dailies-total-one",
    siteName: "デイリーズトータルワン最安値通販価格情報",
    theme: { accent: "#2E7D6B", gold: "#B8892B" }, // ディープティール系(他14サイトと見分けやすい配色)
    historyUnitKey: "pack90x2", // 価格推移グラフで記録する比較単位（90枚パック2箱が実勢価格でも最安のため）
    searchKeyword: "デイリーズトータルワン",
    metaDescription:
      "デイリーズトータルワンの楽天市場・Yahoo!ショッピングの価格を毎日チェックし、処方箋不要で購入できるショップを中心に、30枚1箱・30枚2箱・90枚パック1箱・90枚パック2箱それぞれの最安値トップ3を掲載しています。",
    subtitle:
      "「90枚パック2箱」「90枚パック1箱」「30枚2箱」「30枚1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ3を掲載しています。",
    productSchemaName: "デイリーズトータルワン 90枚パック×2箱セット（180枚）",
    brandName: "Alcon", // JSON-LD(構造化データ)のbrand.nameに使用（アルコン社製のため他商品と異なる）
    brand: "アルコン", // トップページのブランド別グルーピングに使用
    brandKey: "alcon",
    shortName: "デイリーズトータルワン", // トップページの商品カード・フッターで使う短い正式名称
    // 公式ページでは規格(度数)がテキストで確認できなかったため、公式ページへの案内だけ出す
    officialProductUrl: "https://www.myalcon.com/jp/contact-lenses/daily/dailies-total1/",
    // 処方箋不要ショップのセクションがある分、ページが長くなりすぎないよう
    // 楽天/Yahoo!ランキングは各ベスト3に絞る
    rankingTopN: 3,

    // 「処方箋不要」を明言している専門ショップ(レンズモード・レンズラボ)。
    // ※アフィリエイトリンクのプログラムコード(a8mat)は、以前いただいた
    // 各ショップのコードを流用しています。念のため実際のリンク先が
    // 正しいか確認をお願いします。
    rxFreeShops: {
      quantities: [1, 2, 4, 6],
      shops: [
        {
          name: "レンズモード",
          // 送料: 300円×箱数（最低1,000円）
          shippingFor: (boxes) => Math.max(300 * boxes, 1000),
          // JavaScriptで価格を表示する作りのため自動取得ができない。
          // 商品価格は固定値（staticPrice）で運用し、運営者が定期的に
          // （目安2週間ごと）手動で最新価格に更新する方針とする。
          pages: {
            1: {
              staticPrice: 3810,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1T%2F",
            },
            2: {
              staticPrice: 7656,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1T%212%2F",
            },
            4: {
              staticPrice: 15300,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1T%214%2F",
            },
            6: {
              staticPrice: 22944,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1T%216%2F",
            },
          },
        },
        {
          name: "レンズラボ",
          // 送料: 全国一律700円
          shippingFor: () => 700,
          pages: {
            1: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0039-1",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0039-1",
            },
            2: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0039-2",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0039-2",
            },
            4: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0039-4",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0039-4",
            },
            6: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0039-6",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0039-6",
            },
          },
        },
      ],
    },

    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "delefilcon A(シリコーンハイドロゲル)",
      water: 33, // 含水率(%)(レンズコア部分。レンズ表面は80%以上)
      dk: 156, // 酸素透過率(Dk/t)
      uv: false, // UVカットの有無(公式情報での明記が確認できなかったためなし扱い)
      origin: "海外",
      type: "標準（近視）",
    },

    /** 商品名が「デイリーズトータルワン」（マルチフォーカル・乱視用等の別ラインではない）であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(マルチフォーカル|遠近両用|乱視用|トーリック|toric)/i.test(n)) return false;
      if (!/デイリーズ/.test(n)) return false;
      return /(トータルワン|トータル1|トータル１)/.test(n);
    },

    // 標準サイズ(30枚入り)と90枚パックで内容量(1箱あたりの枚数)が
    // 異なる点に注意。それぞれの箱数(1箱/2箱)とあわせて、計4つの
    // 比較単位を設定する。
    units: [
      {
        key: "pack90x2",
        label: "90枚パック2箱セット(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズトータルワン 90枚パック×2箱セット(180枚)",
        // 参考価格(90枚パック2箱18,240円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 17000, max: 22500 },
        hintedKeyword: "デイリーズトータルワン 90枚 2箱",
        introHtml: "",
        /** 「90枚パックを2箱」らしきものだけを判定する */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/180枚/.test(n)) return true;
          const has90 = /90枚/.test(n);
          const has2Box =
            /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
          const mentions1BoxOnly = /1箱/.test(n) && !has2Box;
          if (mentions1BoxOnly) return false;
          return has90 && has2Box;
        },
        // 楽天APIの検索結果に、なぜか毎回出てこない4店舗を手動で救済登録。
        // ※手動登録のため価格は自動更新されない。運営者が定期的に
        // （目安2週間ごと）実際の価格を確認し、更新する方針とする。
        manualListings: {
          rakuten: [
            {
              shop: "measis(メアシス)",
              price: 18240,
              url: "https://hb.afl.rakuten.co.jp/ichiba/56792351.fc6150fe.56792352.2839bb0e/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fmeasis%2F4933370349218-1%2F&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjQwMHg0MDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
              image: "https://shop.r10s.jp/measis/cabinet/rakuten/08-alcon/dt/total190_02.jpg",
            },
            {
              shop: "ひとみにティ",
              price: 18240,
              url: "https://hb.afl.rakuten.co.jp/ichiba/56792693.c1bfab15.56792694.2a540ee0/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fhitominity%2F4933370349218-1%2F&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjQwMHg0MDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
              image: "https://shop.r10s.jp/hitominity/cabinet/hitominity/08-alcon/dt/dt90_02.jpg",
            },
            {
              shop: "アットコンタクト",
              price: 18240,
              url: "https://hb.afl.rakuten.co.jp/ichiba/5679275f.71b0765a.56792760.70c822f2/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fatcontact%2Fk_al_dt90z0_02_h%2F&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjQwMHg0MDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
              image: "https://image.rakuten.co.jp/atcontact/cabinet/thumb2021/event/al_dt90z0_02_h_p10.jpg",
            },
            {
              shop: "アットレンズ(楽天市場店)",
              price: 18240,
              url: "https://hb.afl.rakuten.co.jp/ichiba/4d268b41.ea14d16f.4d268b42.70e3f409/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Fpricon%2Fk_al_dt90z0_02_h%2F&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjQwMHg0MDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
              image: "https://shop.r10s.jp/pricon/cabinet/item-thumb/alcon/dt1/k_al_dt90z0_02_h_r.jpg",
            },
          ],
        },
      },
      {
        key: "pack90x1",
        label: "90枚パック1箱",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズトータルワン 90枚パック1箱",
        // 参考価格(90枚パック1箱9,590円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 7700, max: 11800 },
        hintedKeyword: "デイリーズトータルワン 90枚",
        introHtml: `    <h2 class="section-heading">90枚パック(単品)でも比較したい方へ</h2>
    <p>
      90枚パックを1箱(単品)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>2箱セットとは金額の単位が異なる</strong>
      ため、混同しないようご注意ください(こちらは90枚1箱分の価格です)。
    </p>`,
        /** 「90枚パックを1箱」らしきものだけを判定する（2箱を示す表記は除外） */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (!/90枚/.test(n)) return false;
          if (/180枚/.test(n)) return false;
          if (/(2箱|3箱|4箱|5箱|6箱|×2|ｘ2|x2)/i.test(n)) return false;
          return true;
        },
        // 「その他のショップ」(楽天/Yahoo!以外の独自サイト)。
        // アットレンズはこの単位で他より安いことを確認済み。処方箋は必要。
        otherShops: [
          {
            shop: "アットレンズ",
            scrapeUrl: "https://www.atlens.jp/item/K_AL_DT90Z0_01_H.html",
            affiliateUrl:
              "https://px.a8.net/svt/ejp?a8mat=2C2PYA+2F4KY+20YY+ZPD5F&a8ejpredirect=https%3A%2F%2Fwww.atlens.jp%2Fitem%2FK_AL_DT90Z0_01_H.html",
            image: "https://www.atlens.jp/client_info/ATLENS_JP/itemimage/K_AL_DT90Z0_01_H.jpg",
          },
        ],
      },
      {
        key: "box2",
        label: "30枚入り2箱セット(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズトータルワン 30枚入り×2箱セット(60枚)",
        // 参考価格(2箱7,029円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 5600, max: 8700 },
        introHtml: `    <h2 class="section-heading">30枚入り2箱でも比較したい方へ</h2>
    <p>
      90枚パックとは別に、標準サイズ(30枚入り)を2箱で販売しているショップも
      見つかった場合は、こちらに別枠で掲載しています。<strong>90枚パックとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 90枚パック系との混同を防ぐため、「90枚」を含む商品は除外する
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/90枚/.test(n)) return false;
          if (/(3箱|4箱|5箱|6箱)/.test(n)) return false;
          return isBoxCount(n, 2) || /60枚/.test(n);
        },
      },
      {
        key: "box1",
        label: "30枚入り1箱",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズトータルワン 30枚入り1箱",
        // 参考価格(1箱3,760円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 3000, max: 4700 },
        introHtml: `    <h2 class="section-heading">30枚入り1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、標準サイズ(30枚入り)1箱の
      価格帯も別枠で掲載しています。<strong>90枚パック・2箱セットとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 90枚パック系・他の箱数をはっきり示す表記がある商品は、こちらでは対象外にする
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(90枚|2箱|3箱|4箱|5箱|6箱|60枚|180枚)/.test(n)) return false;
          return true;
        },
        // 「その他のショップ」(楽天/Yahoo!以外の独自サイト)。
        // アットレンズはこの単位で他より安いことを確認済み。処方箋は必要。
        otherShops: [
          {
            shop: "アットレンズ",
            scrapeUrl: "https://www.atlens.jp/item/K_AL_DT10Z0_01_H.html",
            affiliateUrl:
              "https://px.a8.net/svt/ejp?a8mat=2C2PYA+2F4KY+20YY+ZPD5F&a8ejpredirect=https%3A%2F%2Fwww.atlens.jp%2Fitem%2FK_AL_DT10Z0_01_H.html",
            image: "https://www.atlens.jp/client_info/ATLENS_JP/itemimage/K_AL_DT10Z0_01_H.jpg",
          },
        ],
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">処方箋不要で購入できるショップを中心に比較しています</h2>
    <p>
      デイリーズトータルワンは、コンタクトレンズの中でも「処方箋の提示が必要」な
      ショップで取り扱われることが多い商品です。当サイトでは、商品名や説明文に
      「処方箋あり」「処方箋必要」などと明記された商品はあらかじめ除外していて、
      処方箋不要で購入できるショップを中心に価格を比較しています。
    </p>
    <p>
      楽天・Yahooで扱っているお店は処方箋が必要です。でも店頭で購入するよりは
      安いので処方箋を用意できる方は、ぜひ利用したいですね！
      処方箋が不要というと一般激安サイトで手にすることになりますが、安いサイトも
      ありますので、参考にしてくださいね。掲載金額はもちろん送料無料（又は込み）です。
    </p>
    <p>
      あわせて、購入する数量によって1枚あたりの単価が変わる点にも注目しています。
      標準サイズ(30枚入り)を何箱まとめて購入するかや、まとめ買い向けの「90枚
      パック」を選ぶかによっても、1枚あたりの単価が変わります。1枚あたりの
      単価がもっとも下がりやすいのは、この90枚パックを2箱まとめて購入した
      場合です。そのため当サイトでは、90枚パック2箱セットを中心に比較しつつ、
      90枚パック1箱・標準サイズ(30枚入り)の2箱・1箱で見つかった場合も、
      それぞれ別枠であわせて掲載しています。
    </p>
    <p class="note">
      ※ 「処方箋不要」とは、購入時に処方箋の提示を求めないショップがある、という
      販売形態の説明であり、眼科での検査が不要という意味ではありません。
      コンタクトレンズは高度管理医療機器です。目の健康のため、定期的に眼科での
      検査を受けたうえでご購入・ご使用くださいね。
    </p>
    <p style="text-align:center; font-weight:700; color:var(--teal); margin-top:16px;">
      瞳を美しく維持するためにも…..
    </p>`,

    productInfoHeading: "デイリーズトータルワンとは",
    productInfoHtml: `        <p>
          デイリーズトータルワンは、日本アルコンが展開する1日使い捨てタイプの
          コンタクトレンズです。シリコーンハイドロゲル素材「delefilcon A」を
          採用し、レンズの内部と表面で異なる性質を持たせる「水分三層構造」を
          特徴としています。
        </p>
        <h3>水分三層構造によるうるおい</h3>
        <p>
          レンズのコア(内部)は含水率33%でしっかりと形状を保持しつつ、レンズ
          表面は80%以上の水分を含む設計とされています。表面の水分が涙液に
          近い構造とされ、装用中のうるおいが続きやすいとされています。
        </p>
        <h3>高い酸素透過率</h3>
        <p>
          シリコーンハイドロゲル素材により、酸素透過率(Dk/t=156、-3.00Dの場合)
          を実現しているとされています。従来のアルコン製ワンデーレンズと
          比べても高い水準とされています。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>装用中のうるおい・乾燥感を特に重視したい方</li>
          <li>長時間の装用で終日の快適さを求める方</li>
          <li>90枚パックでまとめ買いし、コストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブなどの詳細仕様は変更される場合があります。
          ご購入前に、各販売店の商品ページやメーカーの公式情報で
          最新の仕様をご確認ください。コンタクトレンズは高度管理医療機器のため、
          眼科での検査・処方をふまえたうえでのご購入・ご使用をおすすめします。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // デイリーズ トータルワン マルチフォーカル(遠近両用)
  // ------------------------------------------------------------------
  {
    id: "dailies-total-one-mf-saiyasu",
    addedOn: "2026-12-22",
    slug: "dailies-total-one-mf-saiyasu",
    outputDir: "docs-dailies-total-one-mf",
    siteName: "デイリーズトータルワン マルチフォーカル最安値通販価格情報",
    theme: { accent: "#6B4F8A", gold: "#B8892B" },
    historyUnitKey: "pack90x2", // 90枚パック2箱が1枚あたり最安になりやすいため
    searchKeyword: "デイリーズトータルワン マルチフォーカル",
    metaDescription:
      "デイリーズ トータルワン マルチフォーカル(遠近両用)の楽天市場・Yahoo!ショッピングの価格を毎日調べ、90枚パック2箱・90枚パック1箱・30枚2箱・30枚1箱の最安値を1枚あたりで比較。処方箋なしで買えるショップの価格も載せています。",
    subtitle:
      "「90枚パック2箱」「90枚パック1箱」「30枚2箱」「30枚1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値を掲載しています。",
    productSchemaName: "デイリーズ トータルワン マルチフォーカル 90枚パック×2箱セット（180枚）",
    brandName: "Alcon",
    brand: "アルコン",
    brandKey: "alcon",
    // 素材・含水率・酸素透過率は近視用のデイリーズトータルワンと同じ(販売店・メーカー資料で2026-12-22確認)
    specs: {
      material: "delefilcon A(シリコーンハイドロゲル)",
      water: 33,
      dk: 156,
      uv: false,
      origin: "海外",
      type: "遠近両用",
    },
    shortName: "デイリーズトータルワン マルチフォーカル",
    mallRxNote: "※ 楽天市場・Yahoo!ショッピングのショップでは、購入後に処方箋の提出が必要です。",
    rankingTopN: 3,

    // 「処方箋不要」を明言している専門ショップ
    rxFreeShops: {
      quantities: [1, 2, 4, 6],
      shops: [
        {
          name: "レンズモード",
          // 送料: 300円×箱数（最低1,000円）
          shippingFor: (boxes) => Math.max(300 * boxes, 1000),
          // JavaScriptで価格を表示する作りのため自動取得ができない。
          // 商品価格は固定値（staticPrice、2026-12-22確認）で運用し、運営者が定期的に更新する。6箱セットはなし
          pages: {
            1: {
              staticPrice: 5380,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1T6%2F",
            },
            2: {
              staticPrice: 10756,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1T6%212%2F",
            },
            4: {
              staticPrice: 21500,
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=25PI8T+9SI0AA+76W+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lensmode.com%2Fgoods%2Findex%2Fgc%2FC1T6%214%2F",
            },
          },
        },
        {
          name: "レンズラボ",
          // 送料: 全国一律700円
          shippingFor: () => 700,
          pages: {
            1: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0096-1",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0096-1",
            },
            2: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0096-2",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0096-2",
            },
            4: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0096-4",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0096-4",
            },
            6: {
              scrapeUrl: "https://www.lens-labo.com/item/detail?itemcd=L0096-6",
              affiliateUrl:
                "https://px.a8.net/svt/ejp?a8mat=2ZH1FY+BRCL9U+3SZ4+BW0YB&a8ejpredirect=https%3A%2F%2Fwww.lens-labo.com%2Fitem%2Fdetail%3Fitemcd%3DL0096-6",
            },
          },
        },
      ],
    },

    /** 商品名が「デイリーズトータルワン マルチフォーカル(遠近両用)」であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(乱視|トーリック|toric)/i.test(n)) return false;
      if (!/デイリーズ|dailies/i.test(n)) return false;
      if (!/(トータルワン|トータル1|トータル１|total1|totalone)/i.test(n)) return false;
      return /(マルチフォーカル|遠近両用|multifocal)/i.test(n);
    },

    compare: {
      ids: ["moist-multifocal-saiyasu", "proclear-multifocal-saiyasu", "biotrue-oneday-multifocal-saiyasu"],
      points: [
        { title: "遠近両用の中で酸素透過率がいちばん高い", html: "<p>トータルワン マルチフォーカルは、近視用のデイリーズトータルワンと同じシリコーンハイドロゲル素材(delefilcon A)で、酸素透過率(Dk/t)は156です。当サイトで比べている遠近両用ワンデーの中では、ほかの商品(20〜40台)を大きく上回ります。長い時間つける日が多い方には、まず候補になるレンズです。</p>" },
        { title: "手元から遠くまで、なめらかに度数が変わる設計", html: "<p>レンズの中心に手元用、外側に遠く用の度数を配置し、そのあいだをなめらかにつなぐ設計です。加入度数(手元を見るために足す度数)は、LO・MED・HIの3種類から選びます。どの加入度数が合うかは目の状態によって違うので、眼科でお試しのレンズをつけて確かめてください。</p>" },
        { title: "UVカットはなし、値段は高め", html: "<p>比べた4商品のうち、UVカットが付いていないのはトータルワン マルチフォーカルだけです。また、1枚あたりの値段はほかの遠近両用より高くなりやすいので、上の表で今日の差を確かめてください。</p>" },
      ],
    },

    units: [
      {
        key: "pack90x2",
        label: "90枚パック2箱セット(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズトータルワン マルチフォーカル 90枚パック×2箱セット(180枚)",
        priceHint: { min: 19000, max: 27000 },
        hintedKeyword: "デイリーズトータルワン マルチフォーカル 90枚 2箱",
        introHtml: "",
        /** 「90枚パックを2箱」らしきものだけを判定する */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/180枚/.test(n)) return true;
          const has90 = /90枚/.test(n);
          const has2Box =
            /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
          const mentions1BoxOnly = /1箱/.test(n) && !has2Box;
          if (mentions1BoxOnly) return false;
          return has90 && has2Box;
        },
      },
      {
        key: "pack90x1",
        label: "90枚パック1箱",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズトータルワン マルチフォーカル 90枚パック1箱",
        priceHint: { min: 9500, max: 13500 },
        hintedKeyword: "デイリーズトータルワン マルチフォーカル 90枚",
        introHtml: "",
        /** 「90枚パックを1箱」らしきものだけを判定する（2箱を示す表記は除外） */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (!/90枚/.test(n)) return false;
          if (/180枚/.test(n)) return false;
          if (/(2箱|3箱|4箱|5箱|6箱|×2|ｘ2|x2)/i.test(n)) return false;
          return true;
        },
      },
      {
        key: "box2",
        label: "30枚入り2箱セット(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズトータルワン マルチフォーカル 30枚入り×2箱セット(60枚)",
        priceHint: { min: 6500, max: 9500 },
        hintedKeyword: "デイリーズトータルワン マルチフォーカル 2箱",
        introHtml: "",
        // 90枚パック系との混同を防ぐため、「90枚」を含む商品は除外する
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/90枚/.test(n)) return false;
          if (/(3箱|4箱|5箱|6箱)/.test(n)) return false;
          return isBoxCount(n, 2) || /60枚/.test(n);
        },
      },
      {
        key: "box1",
        label: "30枚入り1箱",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "デイリーズトータルワン マルチフォーカル 30枚入り1箱",
        priceHint: { min: 3300, max: 4900 },
        hintedKeyword: "デイリーズトータルワン マルチフォーカル",
        introHtml: "",
        // 90枚パック系・他の箱数をはっきり示す表記がある商品は、こちらでは対象外にする
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(90枚|2箱|3箱|4箱|5箱|6箱|60枚|120枚|180枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">90枚パック2箱(180枚)の価格を中心に比べています</h2>
    <p>
      デイリーズ トータルワン マルチフォーカルには、30枚入りと90枚パックがあります。90枚パックのほうが1枚あたりは安くなりやすい商品です。
      当サイトでは、<strong>90枚パック2箱(180枚)</strong>を中心に、90枚パック1箱・30枚入り2箱・30枚入り1箱でも楽天市場・Yahoo!ショッピングの価格を比べています。
    </p>
    <p class="note">
      ※ ショップによっては、購入時に処方箋の提出を求められます。購入前に各ショップの商品ページでご確認ください。
      処方箋なしで買いたい方向けに、処方箋不要のショップの価格も載せています。
      コンタクトレンズは高度管理医療機器です。購入前に眼科で検査を受け、定期的に検診を受けてください。
    </p>`,

    productInfoHeading: "デイリーズトータルワン マルチフォーカルとは",
    productInfoHtml: `        <p>
          デイリーズ トータルワン マルチフォーカルは、日本アルコンの1日使い捨ての遠近両用コンタクトレンズです。
          日本では2017年7月に発売されました。近視用のデイリーズトータルワンと同じ素材を使い、
          1枚のレンズで手元から遠くまでを見られるように作られています。
        </p>
        <h3>水分三層構造</h3>
        <p>
          レンズの芯の部分は含水率33%のシリコーンハイドロゲル素材で、酸素をよく通します(酸素透過率156)。
          一方、表面に近づくほど水分が多くなる作りで、目に触れる面はやわらかく、ゴロゴロしにくいように設計されています。
        </p>
        <h3>手元から遠くまでの見え方</h3>
        <p>
          レンズの中心から外側に向かって、手元用・中間・遠く用の度数がなめらかに変わる設計です。
          加入度数はLO・MED・HIの3種類があります。
        </p>
        <h3>こんな方に向いています</h3>
        <ul>
          <li>手元が見えにくくなってきて、遠近両用のワンデーを探している方</li>
          <li>長い時間つける日が多く、酸素を通しやすいレンズを選びたい方</li>
          <li>近視用のデイリーズトータルワンを使っていて、遠近両用に変えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブなどの詳細仕様は変更される場合があります。ご購入前に、各販売店の
          商品ページやメーカーの公式情報で最新の仕様をご確認ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 16. シードワンデーピュアマルチステージ 遠近両用
  // ------------------------------------------------------------------
  {
    id: "seed-multistage-saiyasu",
    compare: {
      ids: ["moist-multifocal-saiyasu", "proclear-multifocal-saiyasu", "biotrue-oneday-multifocal-saiyasu"],
      points: [
        { title: "遠近両用の中で、国産でいちばん枚数が多い", html: "<p>比べた4商品のうち、国内メーカーの遠近両用はシードワンデーピュアマルチステージだけです。また、ほかの3商品は1箱30枚ですが、マルチステージは32枚入りです。</p>" },
        { title: "酸素透過率は4商品の中でいちばん高い", html: "<p>酸素透過率(Dk/t)は42.9で、バイオトゥルーワンデーマルチフォーカル(42)とほぼ同じ、モイスト マルチフォーカル(33.3)やプロクリアワンデー マルチフォーカル(22.8)より高い数値です。UVカットはシード・モイスト・バイオトゥルーにあり、プロクリアにはありません。</p>" },
        { title: "遠近両用は「見え方の設計」も商品ごとに違う", html: "<p>遠近両用レンズは、遠く・手元をどう見えるようにするかの設計がメーカーや商品ごとに違います。値段や仕様の数字が近くても、合う・合わないが分かれやすいレンズです。初めて使うときや商品を変えるときは、眼科でお試しのレンズをつけて見え方を確かめてから選んでください。</p>" },
      ],
    },
    slug: "seed-multistage-saiyasu",
    outputDir: "docs-seed-multistage",
    siteName: "シードワンデーピュアマルチステージ 遠近両用最安値通販価格情報",
    theme: { accent: "#6B8E4E", gold: "#B8892B" }, // オリーブグリーン系(他16サイトと見分けやすい配色)
    historyUnitKey: "box6", // 価格推移グラフで記録する比較単位（6箱が実勢価格でも最安のため）
    searchKeyword: "シードワンデーピュアマルチステージ",
    metaDescription:
      "シードワンデーピュアマルチステージ 遠近両用の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、6箱・4箱・2箱・1箱それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「6箱」「4箱」「2箱」「1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "シードワンデーピュアマルチステージ 遠近両用 6箱セット（192枚）",
    brand: "シード(国産)", // トップページのブランド別グルーピングに使用
    brandKey: "seed",
    lensesPerBox: 32, // シードは1箱32枚入りのため、「1箱あたり」表示の基準を32枚にする
    shortName: "シードワンデーピュアマルチステージ 遠近両用", // トップページの商品カード・フッターで使う短い正式名称
    // 度数・規格(メーカー公式の製品ページで2026-12-12に確認)
    lensSpec: {
      source: { name: "シード公式 製品ページ", url: "https://www.seed.co.jp/products/contact/soft/multistage.html" },
      checkedOn: "2026年12月",
      bc: "8.80mm",
      dia: "14.2mm",
      list: [
        { label: "度数", value: "+5.00D〜-10.00D(0.25Dステップ)" },
        { label: "加入度数", value: "[A] +0.75、[B] +1.50" },
      ],
    },

    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "SIB(国産独自素材)",
      water: 58, // 含水率(%)
      dk: 42.9, // 酸素透過率(Dk/t)
      uv: true, // UVカットの有無
      origin: "国産",
      type: "遠近両用",
    },

    /** 商品名が「シードワンデーピュアマルチステージ」（2週間用ではない）であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (!/マルチステージ/.test(n)) return false;
      // 同名の2週間使い捨てタイプ(「2weekピュアマルチステージ」)が別途
      // 存在するため、こちらはワンデー(1日使い捨て)専用として明示的に除外する
      if (/(2week|2ウィーク|2週間)/i.test(n)) return false;
      // 同じシードの別商品「アイコフレ ワンデーUV M マルチステージ」(カラーレンズ)を除外する
      if (/(アイコフレ|eyecoffret)/i.test(n)) return false;
      return /(シード|seed)/i.test(n) || /ピュア/.test(n);
    },

    // この商品には90枚パック等の設定が無く、32枚入りの1/2/4/6箱のみで
    // 展開されている。
    units: [
      {
        key: "box6",
        label: "6箱(192枚)",
        totalLenses: 192,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュアマルチステージ 遠近両用 6箱セット(192枚)",
        // 参考価格(6箱13,240円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 10500, max: 16500 },
        // 「シードワンデーピュアマルチステージ」と「シードピュアマルチ
        // ステージ」(「ワンデー」の表記が無いショップがある)の両方で検索する
        hintedKeywords: ["シードワンデーピュアマルチステージ", "シードピュアマルチステージ"],
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 6) || /192枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box4",
        label: "4箱(128枚)",
        totalLenses: 128,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュアマルチステージ 遠近両用 4箱セット(128枚)",
        // 参考価格(4箱8,760円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 7000, max: 11000 },
        // 「シードワンデーピュアマルチステージ」と「シードピュアマルチ
        // ステージ」(「ワンデー」の表記が無いショップがある)の両方で検索する
        hintedKeywords: ["シードワンデーピュアマルチステージ", "シードピュアマルチステージ"],
        introHtml: `    <h2 class="section-heading">4箱(単品)でも比較したい方へ</h2>
    <p>
      4箱セット(128枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 4) || /128枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box2",
        label: "2箱(64枚)",
        totalLenses: 64,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュアマルチステージ 遠近両用 2箱セット(64枚)",
        // 参考価格(2箱4,379円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 3500, max: 5500 },
        // 「シードワンデーピュアマルチステージ」と「シードピュアマルチ
        // ステージ」(「ワンデー」の表記が無いショップがある)の両方で検索する
        hintedKeywords: ["シードワンデーピュアマルチステージ", "シードピュアマルチステージ"],
        introHtml: `    <h2 class="section-heading">2箱(単品)でも比較したい方へ</h2>
    <p>
      2箱セット(64枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱・4箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 2) || /64枚/.test(name.replace(/\s/g, ""));
        },
        // 楽天APIの検索結果になぜか出てこないショップを手動で救済登録。
        // ※手動登録のため価格は自動更新されない。運営者が定期的に
        // （目安2週間ごと）実際の価格を確認し、更新する方針とする。
        manualListings: {
          rakuten: [
            {
              shop: "コンタクト通販 レンズフリー",
              price: 4230,
              url: "https://hb.afl.rakuten.co.jp/ichiba/4d268a06.c9e06913.4d268a07.60f2a21d/?pc=https%3A%2F%2Fitem.rakuten.co.jp%2Flensfree%2Fsd1dpms32-2%2F&link_type=hybrid_url&ut=eyJwYWdlIjoiaXRlbSIsInR5cGUiOiJoeWJyaWRfdXJsIiwic2l6ZSI6IjQwMHg0MDAiLCJuYW0iOjEsIm5hbXAiOiJyaWdodCIsImNvbSI6MSwiY29tcCI6ImRvd24iLCJwcmljZSI6MCwiYm9yIjoxLCJjb2wiOjEsImJidG4iOjEsInByb2QiOjAsImFtcCI6ZmFsc2V9",
              image: "https://shop.r10s.jp/lensfree/cabinet/product/sd1dpms32p-2.jpg",
            },
          ],
        },
      },
      {
        key: "box1",
        label: "1箱(32枚)",
        totalLenses: 32,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "シードワンデーピュアマルチステージ 遠近両用 1箱(32枚)",
        // 参考価格(1箱2,420円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 1900, max: 3000 },
        // 「シードワンデーピュアマルチステージ」と「シードピュアマルチ
        // ステージ」(「ワンデー」の表記が無いショップがある)の両方で検索する
        hintedKeywords: ["シードワンデーピュアマルチステージ", "シードピュアマルチステージ"],
        introHtml: `    <h2 class="section-heading">1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、1箱(32枚)の価格帯も
      別枠で掲載しています。<strong>6箱・4箱・2箱とは金額の単位が異なる</strong>
      ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|64枚|128枚|192枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">6箱(192枚)あたりの価格を中心に比較しています</h2>
    <p>
      シードワンデーピュアマルチステージ 遠近両用は、1箱(32枚)を何箱まとめて
      購入するかによって、1枚あたりの単価が変わります。1枚あたりの単価が
      もっとも下がりやすいのは、6箱(192枚・約6ヶ月分)を購入した場合です。
      そのため当サイトでは、6箱あたりの実勢価格を中心に比較しつつ、
      4箱・2箱・1箱で見つかった場合も、それぞれ別枠であわせて掲載しています。
    </p>
    <p class="note">
      ※ 販売単位や内容量は、時期やショップにより変更・終了している場合があります。
      ご購入前に各販売店の商品ページで最新の内容量・価格をご確認ください。
    </p>`,

    productInfoHeading: "シードワンデーピュアマルチステージ 遠近両用とは",
    productInfoHtml: `        <p>
          シードワンデーピュアマルチステージ 遠近両用は、国内の医療機器
          メーカーである株式会社シードが展開する、純国産の遠近両用
          1日使い捨てタイプのコンタクトレンズです。レンズの中に遠くと
          近くそれぞれの度数が配置されており、1枚のレンズで遠近どちらも
          見られる設計とされています。
        </p>
        <h3>自然な見え方を追求した光学設計</h3>
        <p>
          通常の1日使い捨てレンズからのスムーズな移行が可能とされる光学
          設計のため、初めて遠近両用コンタクトレンズを使う方にもおすすめ
          とされています。加入度数は2種類([A]+0.75、[B]+1.50)の展開です。
        </p>
        <h3>うるおいを保つ設計</h3>
        <p>
          水分を引き寄せてとどめる力が強いシード独自の両性イオン素材
          「SIB」に加え、保存液にはアルギン酸などのうるおい成分を配合。
          UVカット機能も備えています(UVカット機能はあくまで補助的な
          ものであり、サングラス等の代わりにはなりませんのでご注意
          ください)。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>初めて遠近両用コンタクトレンズを使う方</li>
          <li>装用中のうるおいを重視したい方</li>
          <li>国内メーカーのレンズを使いたい方</li>
        </ul>
        <p class="note">
          ※ 度数・加入度数・カーブなどの詳細仕様は変更される場合があります。
          遠近両用レンズは見え方の感じ方に個人差が大きいため、
          ご購入前に必ず眼科での検査・処方をふまえてご確認ください。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 17. バイオトゥルーワンデー
  // ------------------------------------------------------------------
  {
    id: "biotrue-oneday-saiyasu",
    compare: {
      ids: ["seed-saiyasu", "medalist-saiyasu", "dailies-active-saiyasu"],
      points: [
        { title: "含水率78%は当サイトの商品でいちばん高い", html: "<p>バイオトゥルーワンデーの含水率は78%で、デイリーズアクティブ(69%)、メダリスト(59%)、シード(58%)より高い数値です。含水率が高いレンズはやわらかく、うるおいを感じやすいといわれる一方で、乾燥した場所では水分が蒸発しやすいとされています。</p>" },
        { title: "酸素透過率はシードとほぼ同じ", html: "<p>酸素透過率(Dk/t)は42で、シードワンデーピュアうるおいプラス(42.9)とほぼ同じです。メダリスト(24.4)やデイリーズアクティブ(26)よりは高い数値です。</p>" },
        { title: "同じボシュロムのメダリストとの違い", html: "<p>バイオトゥルーワンデーとメダリストワンデープラスは、どちらもボシュロムのレンズです。バイオトゥルーにはUVカットがあり、メダリストにはありません。1枚あたりはメダリストのほうが安いことが多いので、今日の差は上の表で確かめてください。</p>" },
      ],
    },
    slug: "biotrue-oneday-saiyasu",
    outputDir: "docs-biotrue-oneday",
    siteName: "バイオトゥルーワンデー最安値通販価格情報",
    theme: { accent: "#8C4A6B", gold: "#B8892B" }, // ワイン系(他17サイトと見分けやすい配色)
    historyUnitKey: "pack90x2", // 価格推移グラフで記録する比較単位（90枚バリューパック2箱が1枚あたりでも最安のため）
    searchKeyword: "バイオトゥルーワンデー",
    metaDescription:
      "バイオトゥルーワンデーの楽天市場・Yahoo!ショッピングの価格を毎日チェックし、90枚バリューパック2箱・90枚バリューパック1箱・2箱・1箱それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「90枚バリューパック2箱」「90枚バリューパック1箱」「2箱」「1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "バイオトゥルーワンデー 90枚バリューパック×2箱セット（180枚）",
    brandName: "Bausch+Lomb", // JSON-LD(構造化データ)のbrand.nameに使用
    brand: "ボシュロム", // トップページのブランド別グルーピングに使用
    brandKey: "bausch",
    shortName: "バイオトゥルーワンデー", // トップページの商品カード・フッターで使う短い正式名称
    // 公式ページでは規格(度数)がテキストで確認できなかったため、公式ページへの案内だけ出す
    officialProductUrl: "https://www.bausch.co.jp/our-products/contact-lenses/lenses-for-short-sighted/biotrue-one-day/",

    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "ハイパージェル(独自素材)",
      water: 78, // 含水率(%)
      dk: 42, // 酸素透過率(Dk/t、参考値)
      uv: true, // UVカットの有無
      origin: "海外",
      type: "標準（近視）",
    },

    /** 商品名が「バイオトゥルーワンデー」（マルチフォーカル・乱視用等の別ラインではない）であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (/(マルチフォーカル|遠近両用|乱視用|トーリック|toric)/i.test(n)) return false;
      if (!/バイオトゥルー/.test(n)) return false;
      return /ワンデー/.test(n) || /1day/i.test(n);
    },

    // 標準サイズ(30枚入り)と90枚バリューパックで内容量(1箱あたりの
    // 枚数)が異なる点に注意。それぞれの箱数(1箱/2箱)とあわせて、
    // 計4つの比較単位を設定する。
    units: [
      {
        key: "pack90x2",
        label: "90枚バリューパック2箱セット(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデー 90枚バリューパック×2箱セット(180枚)",
        // 参考価格(90枚バリューパック2箱9,255円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 7400, max: 11500 },
        hintedKeyword: "バイオトゥルーワンデー 90枚 2箱",
        introHtml: "",
        /** 「90枚バリューパックを2箱」らしきものだけを判定する */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/180枚/.test(n)) return true;
          const has90 = /90枚/.test(n);
          const has2Box =
            /(2箱|×2箱|ｘ2箱|x2箱|2箱セット|90.{0,4}×2|90.{0,4}x2|90.{0,4}ｘ2)/i.test(n);
          const mentions1BoxOnly = /1箱/.test(n) && !has2Box;
          if (mentions1BoxOnly) return false;
          return has90 && has2Box;
        },
      },
      {
        key: "pack90x1",
        label: "90枚バリューパック1箱",
        totalLenses: 90,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデー 90枚バリューパック1箱",
        // 参考価格(90枚バリューパック1箱5,998円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 4800, max: 7500 },
        hintedKeyword: "バイオトゥルーワンデー 90枚パック",
        introHtml: `    <h2 class="section-heading">90枚バリューパック(単品)でも比較したい方へ</h2>
    <p>
      90枚バリューパックを1箱(単品)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>2箱セットとは金額の単位が異なる</strong>
      ため、混同しないようご注意ください(こちらは90枚1箱分の価格です)。
    </p>`,
        /** 「90枚バリューパックを1箱」らしきものだけを判定する（2箱を示す表記は除外） */
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (!/90枚/.test(n)) return false;
          if (/180枚/.test(n)) return false;
          if (/(2箱|3箱|4箱|5箱|6箱|×2|ｘ2|x2)/i.test(n)) return false;
          return true;
        },
      },
      {
        key: "box2",
        label: "2箱(標準サイズ・60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデー 2箱セット(60枚・標準サイズ)",
        // 参考価格(2箱3,928円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 3100, max: 4900 },
        introHtml: `    <h2 class="section-heading">標準サイズ(30枚入り)の2箱でも比較したい方へ</h2>
    <p>
      90枚バリューパックとは別に、標準サイズ(30枚入り)を2箱で販売している
      ショップも見つかった場合は、こちらに別枠で掲載しています。
      <strong>90枚バリューパックとは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 90枚バリューパック系との混同を防ぐため、「90枚」を含む商品は除外する
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/単品/.test(n)) return false;
          if (/90枚/.test(n)) return false;
          if (/(3箱|4箱|5箱|6箱)/.test(n)) return false;
          return isBoxCount(n, 2) || /60枚/.test(n);
        },
      },
      {
        key: "box1",
        label: "1箱(標準サイズ・30枚)",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデー 1箱(30枚・標準サイズ)",
        // 参考価格(1箱2,148円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 1700, max: 2700 },
        introHtml: `    <h2 class="section-heading">標準サイズ(30枚入り)の1箱でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、標準サイズ(30枚入り)1箱の
      価格帯も別枠で掲載しています。<strong>90枚バリューパック・2箱セットとは
      金額の単位が異なる</strong>ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        // 90枚バリューパック系・他の箱数をはっきり示す表記がある商品は、こちらでは対象外にする
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(90枚|2箱|3箱|4箱|5箱|6箱|60枚|180枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">90枚バリューパックがお得です</h2>
    <p>
      バイオトゥルーワンデーは、標準サイズ(30枚入り)を何箱まとめて購入するかや、
      まとめ買い向けの「90枚バリューパック」を選ぶかによって、1枚あたりの
      単価が変わります。当サイトでは、実勢価格でもっとも下がりやすい傾向のある
      単位を中心に比較しつつ、90枚バリューパック1箱・標準サイズ(30枚入り)の
      2箱・1箱で見つかった場合も、それぞれ別枠であわせて掲載しています。
    </p>
    <p class="note">
      ※ 販売単位や内容量は、時期やショップにより変更・終了している場合があります。
      ご購入前に各販売店の商品ページで最新の内容量・価格をご確認ください。
    </p>`,

    productInfoHeading: "バイオトゥルーワンデーとは",
    productInfoHtml: `        <p>
          バイオトゥルーワンデーは、ボシュロムが展開する1日使い捨てタイプの
          コンタクトレンズです。生体模倣技術(バイオ・インスピレーション)から
          生まれたという独自素材「ハイパージェル」を採用し、レンズ含水率を
          ヒトの角膜と同じ水分量とされる78%まで高めているのが特徴とされています。
        </p>
        <h3>うるおいバリア機能によるうるおいキープ</h3>
        <p>
          涙が目のうるおいを保つ仕組みを応用したとされる設計により、レンズ表面に
          うるおい保持成分が結合し、水分の蒸発を抑えるバリア機能を果たすと
          されています。装用中のみずみずしさが続きやすいとされています。
        </p>
        <h3>非球面デザインとUVプロテクト機能</h3>
        <p>
          非球面レンズデザイン「HDオプティクス」により、夜間や薄暗い状況下での
          にじみ・ぼやけを軽減するとされています。あわせてUVプロテクト機能により
          UV-B波を97.8%、UV-A波を86.9%カットするとされています(UVカット機能は
          あくまで補助的なものであり、サングラス等の代わりにはなりませんので
          ご注意ください)。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>装用中のうるおいを重視したい方</li>
          <li>ドライアイや乾燥感が気になる方</li>
          <li>90枚バリューパックでまとめ買いし、コストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・カーブなどの詳細仕様は変更される場合があります。
          ご購入前に、各販売店の商品ページやメーカーの公式情報で
          最新の仕様をご確認ください。コンタクトレンズは高度管理医療機器のため、
          眼科での検査・処方をふまえたうえでのご購入・ご使用をおすすめします。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 18. バイオトゥルーワンデートーリック
  // ------------------------------------------------------------------
  {
    id: "biotrue-oneday-toric-saiyasu",
    compare: {
      ids: ["medalist-ranshi-saiyasu", "seed-ranshi-saiyasu", "precision1-toric-saiyasu"],
      points: [
        { title: "含水率78%は乱視用の中でいちばん高い", html: "<p>バイオトゥルーワンデートーリックの含水率は78%で、メダリスト乱視用(59%)、シード乱視用(58%)、プレシジョンワン乱視用(51%)より高い数値です。含水率が高いレンズはやわらかく、うるおいを感じやすい一方で、エアコンの効いた部屋のような乾燥した場所では水分が蒸発しやすいとされています。</p>" },
        { title: "酸素透過率とUVカット", html: "<p>酸素透過率(Dk/t)は42で、シード乱視用(42.9)とほぼ同じ、メダリスト乱視用(17.6)より高く、シリコーンハイドロゲル素材のプレシジョンワン乱視用(100)よりは低い数値です。UVカットはなく、比べた中で付いているのはシード乱視用とプレシジョンワン乱視用です。</p>" },
        { title: "乱視用は「向きが安定するか」も大切", html: "<p>乱視用レンズは、まばたきをしてもレンズの向きがずれないことが見え方の安定につながります。向きを安定させる仕組みはメーカーごとに違うため、仕様の数字が近くても、合う・合わないが分かれることがあります。乱視の度数や軸(角度)の指定も必要なので、商品を変えるときは眼科で確かめてから選んでください。</p>" },
      ],
    },
    slug: "biotrue-oneday-toric-saiyasu",
    outputDir: "docs-biotrue-oneday-toric",
    siteName: "バイオトゥルーワンデートーリック 乱視用最安値通販価格情報",
    theme: { accent: "#B8556B", gold: "#B8892B" }, // ローズ系(他18サイトと見分けやすい配色)
    historyUnitKey: "box6", // 価格推移グラフで記録する比較単位（6箱が実勢価格でも最安のため）
    searchKeyword: "バイオトゥルーワンデートーリック",
    metaDescription:
      "バイオトゥルーワンデートーリック 乱視用の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、6箱・4箱・2箱・1箱それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「6箱」「4箱」「2箱」「1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "バイオトゥルーワンデートーリック 乱視用 6箱セット（180枚）",
    brandName: "Bausch+Lomb", // JSON-LD(構造化データ)のbrand.nameに使用
    brand: "ボシュロム", // トップページのブランド別グルーピングに使用
    brandKey: "bausch",
    shortName: "バイオトゥルーワンデートーリック 乱視用", // トップページの商品カード・フッターで使う短い正式名称
    // 公式ページでは規格(度数・軸)がテキストで確認できなかったため、公式ページへの案内だけ出す
    officialProductUrl: "https://www.bausch.co.jp/our-products/contact-lenses/lenses-for-astigmatism/biotrue-one-day-toric/",

    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "ハイパージェル(独自素材)",
      water: 78, // 含水率(%)
      dk: 42, // 酸素透過率(Dk/t、参考値)
      uv: false, // UVカットの有無(公式情報での明記が確認できなかったためなし扱い)
      origin: "海外",
      type: "乱視用",
    },

    /** 商品名が「バイオトゥルーワンデートーリック」であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (!/バイオトゥルー/.test(n)) return false;
      return /(トーリック|toric|乱視用)/i.test(n);
    },

    // 標準サイズ(30枚入り)の1/2/4/6箱で展開されている(90枚パック等の設定は無い)。
    units: [
      {
        key: "box6",
        label: "6箱(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデートーリック 乱視用 6箱セット(180枚)",
        // 参考価格(6箱14,780円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 12000, max: 18000 },
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 6) || /180枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box4",
        label: "4箱(120枚)",
        totalLenses: 120,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデートーリック 乱視用 4箱セット(120枚)",
        // 参考価格(4箱9,900円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 8000, max: 12000 },
        introHtml: `    <h2 class="section-heading">4箱(単品)でも比較したい方へ</h2>
    <p>
      4箱セット(120枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 4) || /120枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box2",
        label: "2箱(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデートーリック 乱視用 2箱セット(60枚)",
        // 参考価格(2箱5,060円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 4000, max: 6200 },
        introHtml: `    <h2 class="section-heading">2箱(単品)でも比較したい方へ</h2>
    <p>
      2箱セット(60枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱・4箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 2) || /60枚/.test(name.replace(/\s/g, ""));
        },
      },
      {
        key: "box1",
        label: "1箱(30枚)",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデートーリック 乱視用 1箱(30枚)",
        // 参考価格(1箱2,840円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 2200, max: 3500 },
        introHtml: `    <h2 class="section-heading">1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、1箱(30枚)の価格帯も
      別枠で掲載しています。<strong>6箱・4箱・2箱とは金額の単位が異なる</strong>
      ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|60枚|120枚|180枚)/.test(n)) return false;
          return true;
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">6箱(180枚)あたりの価格を中心に比較しています</h2>
    <p>
      バイオトゥルーワンデートーリック 乱視用は、1箱(30枚)を何箱まとめて
      購入するかによって、1枚あたりの単価が変わります。1枚あたりの単価が
      もっとも下がりやすいのは、6箱(180枚・約6ヶ月分)を購入した場合です。
      そのため当サイトでは、6箱あたりの実勢価格を中心に比較しつつ、
      4箱・2箱・1箱で見つかった場合も、それぞれ別枠であわせて掲載しています。
    </p>
    <p class="note">
      ※ 販売単位や内容量は、時期やショップにより変更・終了している場合があります。
      ご購入前に各販売店の商品ページで最新の内容量・価格をご確認ください。
    </p>`,

    productInfoHeading: "バイオトゥルーワンデートーリック 乱視用とは",
    productInfoHtml: `        <p>
          バイオトゥルーワンデートーリック 乱視用は、ボシュロムが展開する
          1日使い捨てタイプの乱視矯正用コンタクトレンズです。近視用と
          同じ独自素材「ハイパージェル」を採用し、レンズ含水率78%による
          うるおいをキープする設計を継承しています。
        </p>
        <h3>オブリークプリズムデザインによる回転安定性</h3>
        <p>
          レンズ下部を薄くしたプリズムバラストデザインをさらに最適化した
          独自の「オブリークプリズムデザイン」により、4時〜8時方向の
          斜めのバラスト部分でレンズの回転を抑え、安定した乱視矯正を
          実現しているとされています(臨床試験では約97%が眼上での回転量
          10度以内と評価されています)。
        </p>
        <h3>非球面デザインによる見え方</h3>
        <p>
          非球面レンズデザイン「HDオプティクス」により、球面収差を補正し、
          夜間や薄暗い状況下でのにじみ・ぼやけを軽減するとされています。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>乱視があり、装用中のうるおいを重視したい方</li>
          <li>レンズのズレ・回転による見え方のぼやけが気になる方</li>
          <li>まとめ買いでコストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・乱視軸・カーブなどの詳細仕様は変更される場合があります。
          乱視用レンズは特にご自身の乱視軸に合った処方が重要なため、
          ご購入前に、眼科での検査・処方をふまえたうえでご確認ください。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 19. バイオトゥルーワンデーマルチフォーカル
  // ------------------------------------------------------------------
  {
    id: "biotrue-oneday-multifocal-saiyasu",
    compare: {
      ids: ["seed-multistage-saiyasu", "moist-multifocal-saiyasu", "proclear-multifocal-saiyasu"],
      points: [
        { title: "含水率78%は遠近両用の中でいちばん高い", html: "<p>バイオトゥルーワンデー マルチフォーカルの含水率は78%で、プロクリア マルチフォーカル(60%)、モイスト マルチフォーカル・シード マルチステージ(どちらも58%)より高い数値です。やわらかく、うるおいを感じやすいといわれる一方、乾燥した場所では水分が蒸発しやすいとされています。</p>" },
        { title: "酸素透過率はシードとほぼ同じ", html: "<p>酸素透過率(Dk/t)は42で、シード マルチステージ(42.9)とほぼ同じ、モイスト(33.3)・プロクリア(22.8)より高い数値です。UVカットはバイオトゥルー・シード・モイストに付いていて、プロクリアにはありません。</p>" },
        { title: "見え方は合うかどうかを確かめて", html: "<p>遠近両用レンズの見え方は、数字の仕様だけでは比べられません。今のレンズから変えるときは、眼科で試しにつけて、遠く・手元の両方が無理なく見えるかを確かめてから選んでください。</p>" },
      ],
    },
    slug: "biotrue-oneday-multifocal-saiyasu",
    outputDir: "docs-biotrue-oneday-multifocal",
    siteName: "バイオトゥルーワンデーマルチフォーカル(遠近両用)最安値通販価格情報",
    theme: { accent: "#C97A3F", gold: "#B8892B" }, // アンバーオレンジ系(他19サイトと見分けやすい配色)
    historyUnitKey: "box6", // 価格推移グラフで記録する比較単位（6箱が実勢価格でも最安のため）
    searchKeyword: "バイオトゥルーワンデー マルチフォーカル",
    metaDescription:
      "バイオトゥルーワンデーマルチフォーカル(遠近両用)の楽天市場・Yahoo!ショッピングの価格を毎日チェックし、6箱・4箱・2箱・1箱それぞれの最安値トップ5を掲載しています。",
    subtitle:
      "「6箱」「4箱」「2箱」「1箱」それぞれの単位を基準に、楽天市場・Yahoo!ショッピングの価格を毎日チェックし、それぞれのショップ別最安値トップ5を掲載しています。",
    productSchemaName: "バイオトゥルーワンデーマルチフォーカル(遠近両用) 6箱セット（180枚）",
    brandName: "Bausch+Lomb", // JSON-LD(構造化データ)のbrand.nameに使用
    brand: "ボシュロム", // トップページのブランド別グルーピングに使用
    brandKey: "bausch",
    shortName: "バイオトゥルーワンデーマルチフォーカル(遠近両用)", // トップページの商品カード・フッターで使う短い正式名称
    // 公式ページでは規格(度数)がテキストで確認できなかったため、公式ページへの案内だけ出す
    officialProductUrl: "https://www.bausch.co.jp/our-products/contact-lenses/lenses-for-presbyopia/biotrue-one-day-multifocal/",

    // トップページのスペック比較表に使用(メーカー公式・販売店情報を確認のうえ設定)
    specs: {
      material: "ハイパージェル(独自素材)",
      water: 78, // 含水率(%)
      dk: 42, // 酸素透過率(Dk/t、参考値)
      uv: true, // UVカットの有無(UV-B97.8%/UV-A86.9%カットのUVプロテクト機能あり)
      origin: "海外",
      type: "遠近両用",
    },

    /** 商品名が「バイオトゥルーワンデーマルチフォーカル」であることを確認する */
    isCorrectProduct(name) {
      if (!name) return false;
      const n = name.replace(/\s/g, "");
      if (!/バイオトゥルー/.test(n)) return false;
      return /(マルチフォーカル|遠近両用)/i.test(n);
    },

    // 標準サイズ(30枚入り)の1/2/4/6箱で展開されている(90枚パック等の設定は無い)。
    units: [
      {
        key: "box6",
        label: "6箱(180枚)",
        totalLenses: 180,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデーマルチフォーカル(遠近両用) 6箱セット(180枚)",
        // 参考価格(6箱16,680円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 13500, max: 20500 },
        introHtml: "",
        matches(name) {
          return isBoxCount(name, 6) || /180枚/.test(name.replace(/\s/g, ""));
        },
        // 楽天APIのキーワード検索に出てこないショップを、商品コード
        // (itemCode)の直接指定で救済登録する（pageUrl方式は楽天商品
        // ページ側のボット対策でブロックされ使えなかったため、確実な
        // itemCode方式に切り替えた）。
        manualListings: {
          rakuten: [
            { itemCode: "aiaimarket:10000593" },
            { itemCode: "visionstyle:10001301" },
            { itemCode: "hitominity:10001213" },
          ],
        },
      },
      {
        key: "box4",
        label: "4箱(120枚)",
        totalLenses: 120,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデーマルチフォーカル(遠近両用) 4箱セット(120枚)",
        // 参考価格(4箱12,435円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 10000, max: 15000 },
        introHtml: `    <h2 class="section-heading">4箱(単品)でも比較したい方へ</h2>
    <p>
      4箱セット(120枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 4) || /120枚/.test(name.replace(/\s/g, ""));
        },
        // 楽天APIのキーワード検索に出てこないショップを、商品コード
        // (itemCode)/pageUrlによる直接指定で救済登録する。price固定では
        // なくitemCode/pageUrlを指定しているので、毎回のワークフローで
        // 自動的に最新価格を取得する。
        manualListings: {
          rakuten: [
            { itemCode: "aiaimarket:10000594" },
            { itemCode: "visionstyle:10001302" },
          ],
        },
      },
      {
        key: "box2",
        label: "2箱(60枚)",
        totalLenses: 60,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデーマルチフォーカル(遠近両用) 2箱セット(60枚)",
        // 参考価格(2箱5,570円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 4400, max: 6900 },
        // 【試験導入→無効化済み】楽天の検索結果ページを直接読み取る機能
        // (enableSearchPageScrape)を試したが、検索結果ページ自体が
        // JavaScriptで後から商品を描画する作りのため、0件しか取得できず
        // 無効化した。同じ問題が起きた場合は、itemCode/pageUrl方式で
        // 個別に対応する。
        introHtml: `    <h2 class="section-heading">2箱(単品)でも比較したい方へ</h2>
    <p>
      2箱セット(60枚)で販売しているショップも見つかった場合は、
      こちらに別枠で掲載しています。<strong>6箱・4箱とは金額の単位が異なる</strong>ため、
      比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          return isBoxCount(name, 2) || /60枚/.test(name.replace(/\s/g, ""));
        },
        // 楽天APIのキーワード検索に出てこないショップを、商品コード
        // (itemCode)/pageUrlによる直接指定で救済登録する。
        manualListings: {
          rakuten: [
            { itemCode: "aiaimarket:10000595" },
            { itemCode: "yokohamacontact:10000149" },
            { itemCode: "visionstyle:10001235" },
          ],
        },
      },
      {
        key: "box1",
        label: "1箱(30枚)",
        totalLenses: 30,
        heroLabel: "本日の総合最安値（1枚あたり）",
        heroName: "バイオトゥルーワンデーマルチフォーカル(遠近両用) 1箱(30枚)",
        // 参考価格(1箱3,220円)をもとに、価格帯を直接指定して追加取得する
        priceHint: { min: 2600, max: 4000 },
        introHtml: `    <h2 class="section-heading">1箱(単品)でも比較したい方へ</h2>
    <p>
      「まずは1箱だけ試したい」という方向けに、1箱(30枚)の価格帯も
      別枠で掲載しています。<strong>6箱・4箱・2箱とは金額の単位が異なる</strong>
      ため、比較する際は1枚あたりの単価をご確認ください。
    </p>`,
        matches(name) {
          if (!name) return false;
          const n = stripShippingPromoText(name.replace(/\s/g, ""));
          if (/(2箱|3箱|4箱|5箱|6箱|60枚|120枚|180枚)/.test(n)) return false;
          return true;
        },
        // 楽天APIのキーワード検索に出てこないショップを、pageUrl方式で救済登録。
        manualListings: {
          rakuten: [
            { itemCode: "yokohamacontact:10000148" },
          ],
        },
      },
    ],

    productIntroHtml: `    <h2 class="section-heading">6箱(180枚)あたりの価格を中心に比較しています</h2>
    <p>
      バイオトゥルーワンデーマルチフォーカル(遠近両用)は、1箱(30枚)を
      何箱まとめて購入するかによって、1枚あたりの単価が変わります。
      1枚あたりの単価がもっとも下がりやすいのは、6箱(180枚・約6ヶ月分)を
      購入した場合です。そのため当サイトでは、6箱あたりの実勢価格を
      中心に比較しつつ、4箱・2箱・1箱で見つかった場合も、それぞれ別枠で
      あわせて掲載しています。
    </p>
    <p class="note">
      ※ 販売単位や内容量は、時期やショップにより変更・終了している場合があります。
      ご購入前に各販売店の商品ページで最新の内容量・価格をご確認ください。
    </p>`,

    productInfoHeading: "バイオトゥルーワンデーマルチフォーカル(遠近両用)とは",
    productInfoHtml: `        <p>
          バイオトゥルーワンデーマルチフォーカル(遠近両用)は、ボシュロムが
          展開する1日使い捨てタイプの遠近両用コンタクトレンズです。
          通常版と同じ独自素材「ハイパージェル」を採用し、角膜と同等の
          含水率(78%)によるうるおいをキープする設計を継承しています。
        </p>
        <h3>スリーゾーン累進デザイン</h3>
        <p>
          手元がくっきり見える「近用部」、パソコンなど中間距離が見やすい
          「中間部」、遠くの景色までクリアに見られる「遠用部」の3つの
          ゾーンをなめらかに移動できる設計とされています。加入度数は
          HIGH(MAX+2.50)・LOW(MAX+1.50)の2種類の展開です。
        </p>
        <h3>高い酸素透過率とUVプロテクト機能</h3>
        <p>
          裸眼時の93%の酸素を角膜に供給するとされる高い酸素透過率を
          実現しています。あわせてUVプロテクト機能により、UV-B波を97.8%、
          UV-A波を86.9%カットするとされています(UVカット機能はあくまで
          補助的なものであり、サングラス等の代わりにはなりませんので
          ご注意ください)。
        </p>
        <h3>こんな方におすすめ</h3>
        <ul>
          <li>近くも遠くも見えづらさを感じ始めた方</li>
          <li>装用中のうるおいを重視したい方</li>
          <li>まとめ買いでコストを抑えたい方</li>
        </ul>
        <p class="note">
          ※ 度数・加入度数・カーブなどの詳細仕様は変更される場合があります。
          遠近両用レンズは見え方の感じ方に個人差が大きいため、
          ご購入前に必ず眼科での検査・処方をふまえてご確認ください。
          本ページは購入の最終判断材料としてではなく、比較検討のための
          参考情報としてご活用ください。
        </p>`,
  },

  // ------------------------------------------------------------------
  // 20. 新しい商品を追加する場合は、ここに同じ形式でオブジェクトを追加する。
  // ------------------------------------------------------------------
];
