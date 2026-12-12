// File: app.js

"use strict";

const SITE_NAME = "キャンパス・ミッション・クイーン 2026";
const missions = window.CMQ_MISSIONS ?? [];
const app = document.getElementById("app");
const imagePath = (name) => `images/${name}.PNG`;

const finalists = [
  {
    id: "01",
    name: "白石 美月",
    reading: "しらいし みづき",
    age: 21,
    university: "桜陵大学 文学部 メディア文化学科３年",
    hometown: "石川県金沢市",
    brands: "F i.n.t、BEAMS BOY",
    photo: imagePath("finalist-01"),
    profile: "桜陵大学で写真や地域メディアについて学んでいます。休日はフィルムカメラを持って喫茶店へ。撮った写真には、場所より先に、その日の天気を書き残します。",
    appeal: "いちばんきれいに撮れた２枚より、並べると見え方が変わる２枚を選びます。１枚目で気になったところを、２枚目で探してもらえたらうれしいです。"
  },
  {
    id: "02",
    name: "一ノ瀬 凛",
    reading: "いちのせ りん",
    age: 22,
    university: "青嶺大学 経済学部 産業経済学科４年",
    hometown: "群馬県桐生市",
    brands: "STUDIOUS、Onitsuka Tiger",
    photo: imagePath("finalist-02"),
    profile: "経済を学びながら、ダンスサークル「NINTH FLOOR」で振付と公演制作を担当しています。踊っているときより、カメラの前で「そのまま止まって」と言われるほうが緊張します。",
    appeal: "私の写真は、できれば２枚目まで見てから投票するか決めてください。１枚目に写っていない動きが、２枚目から想像できるような作品を作りたいです。"
  },
  {
    id: "03",
    name: "花宮 結衣",
    reading: "はなみや ゆい",
    age: 21,
    university: "彩葉大学 教育学部 生活文化教育専攻３年",
    hometown: "岡山県倉敷市",
    brands: "minä perhonen、nest Robe",
    photo: imagePath("finalist-03"),
    profile: "彩葉大学で家庭科教育を学んでいます。古着屋さんでは、表より先に裏地やタグを見ることが多いです。最近は、母が昔着ていたスカートをほどいてバッグに作り替えました。",
    appeal: "丈を変えたり、合わせるものを替えたりすると、着なくなった服をまた着たくなる。その瞬間が好きです。写真を２枚見比べて「同じ服だったんだ」と気づくような仕掛けを入れていきます。"
  },
  {
    id: "04",
    name: "水瀬 葵",
    reading: "みなせ あおい",
    age: 20,
    university: "海明大学 地域環境学部 地域交通デザイン学科２年",
    hometown: "新潟県新潟市",
    brands: "IÉNA、無印良品",
    photo: imagePath("finalist-04"),
    profile: "海明大学で路線バスと街の暮らしについて学んでいます。休日は、行き先を調べずにバスの終点まで乗ることも。服は白や生成りが好きですが、靴だけは駅まで歩けるものを選びます。",
    appeal: "最初は「白が似合う人」と覚えてもらえたらうれしいです。でも、最後までその印象だけで終わるつもりはありません。お題ごとに、普段なら選ばない服や表情にも挑戦します。"
  },
  {
    id: "05",
    name: "橘 紗良",
    reading: "たちばな さら",
    age: 22,
    university: "星央大学 芸術学部 舞台空間デザイン学科４年",
    hometown: "長崎県佐世保市",
    brands: "POPPY、MHL.",
    photo: imagePath("finalist-05"),
    profile: "星央大学で舞台美術を学んでいます。ミニチュアの部屋を作るのが好きで、窓の明かりを決めてから家具を置きます。服を選ぶときも、座ったときや後ろを向いたときの形が気になります。",
    appeal: "写真を見たときに、「この子、ここに来る前は何をしてたんだろう」と思ってもらえたらうれしいです。２枚で全部は説明しません。見た人によって、その先の話が違ってもいいと思っています。"
  }
];

const staff = [
  { name: "神谷 遥", role: "運営責任者", university: "桜陵大学", photo: imagePath("staff-01") },
  { name: "森川 奏", role: "運営ディレクター｜制作・撮影", university: "青嶺大学", photo: imagePath("staff-02") },
  { name: "藤原 柚葉", role: "運営ディレクター｜イベント・広報", university: "彩葉大学", photo: imagePath("staff-03") }
];

const sponsors = [
  { name: "澄嶺ビバレッジ株式会社", wordmark: "SUMINE BEVERAGE", color: "#145b57", photo: imagePath("sponsor-sumine") },
  { name: "ノヴェリアグループ株式会社", wordmark: "NOVELIA GROUP", color: "#a31935", photo: imagePath("sponsor-novelia") },
  { name: "花菱エンタテインメント株式会社", wordmark: "HANABISHI ENTERTAINMENT", color: "#302724", photo: imagePath("sponsor-hanabishi") }
];

// デモ用の内部初期値。ブラウザーに配信されるため機密データには使わない。
const preVote = {
  registered: 8000,
  participated: 5600,
  pointsPerMember: 10n,
  memberPoints: {
    "01": 10600n,
    "02": 11800n,
    "03": 13200n,
    "04": 12400n,
    "05": 8000n
  },
  initialBonus: {
    "01": 10000n,
    "02": 10000n,
    "04": 10000n
  }
};

const votes = [];
const history = [];
const files = new Map();
const accounts = new Map();
const comments = [
  {
    finalistId: "01",
    nickname: "すみれ",
    text: "窓際の写真、光の入り方が素敵でした。次のお題も楽しみです。"
  }
];

let member = null;
let admin = null;
let selectedFinalistId = "01";
let voteSequence = 0;
let feedback = "";

const statuses = {
  open: "投票受付中",
  closed: "投票終了",
  upcoming: "準備中"
};

function el(tag, className = "", text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function p(text, className = "") {
  return el("p", className, text);
}

function link(text, href, className = "") {
  const node = el("a", className, text);
  node.href = href;
  return node;
}

function button(text, action, className = "") {
  const node = el("button", className, text);
  node.type = action ? "button" : "submit";
  if (action) node.addEventListener("click", action);
  return node;
}

function input(type, id, value = "") {
  const node = el("input");
  node.type = type;
  node.id = id;
  node.name = id;
  if (type !== "file") node.value = value;
  return node;
}

function field(text, control) {
  const node = el("div", "field");
  const label = el("label", "", text);
  label.htmlFor = control.id;
  node.append(label, control);
  return node;
}

function section(title, ...children) {
  const node = el("section", "section");
  node.append(el("h2", "", title), ...children);
  return node;
}

function grid(items, renderItem, className = "grid") {
  const node = el("div", className);
  items.forEach((item, index) => node.append(renderItem(item, index)));
  return node;
}

function picture(src, alt, placeholder, options = {}) {
  const frame = el("div", "portrait");
  const fallback = el("span", "", placeholder);
  frame.append(fallback);

  if (options.square) {
    frame.style.aspectRatio = "1 / 1";
    frame.style.background = "white";
    frame.style.color = options.color || "var(--gold)";
    fallback.style.fontSize = "clamp(.75rem, 2.4vw, 1.2rem)";
    fallback.style.textAlign = "center";
    fallback.style.padding = ".6rem";
  }

  if (src) {
    const image = el("img");
    image.alt = alt;
    image.loading = "lazy";
    image.decoding = "async";
    image.hidden = true;

    if (options.contain || options.square) image.style.objectFit = "contain";
    if (options.square) image.style.padding = "10%";

    image.addEventListener("load", () => {
      fallback.hidden = true;
      image.hidden = false;
    });
    image.addEventListener("error", () => image.remove());
    image.src = src;
    frame.append(image);
  }

  return frame;
}

function format(value) {
  return value.toLocaleString("ja-JP");
}

function pointText(value) {
  return `${format(value)} pt`;
}

function signedPoints(value) {
  return `${value > 0n ? "+" : ""}${pointText(value)}`;
}

function announce(text) {
  feedback = text;
  render();
  document.getElementById("feedback")?.focus();
}

function findFinalist(id) {
  return finalists.find((person) => person.id === id);
}

function activeMission() {
  return missions.find((mission) => mission.status === "open");
}

function ledgerSum(test) {
  return votes.reduce(
    (sum, vote) => sum + (test(vote) ? vote.points : 0n),
    0n
  );
}

function publicPoints(finalistId, mission) {
  const finalized = BigInt(mission.finalizedPoints?.[finalistId] ?? 0);
  return finalized + ledgerSum((vote) =>
    vote.valid && vote.finalistId === finalistId && vote.missionId === mission.id
  );
}

function internalPoints(finalistId) {
  const initial = (preVote.memberPoints[finalistId] ?? 0n)
    + (preVote.initialBonus[finalistId] ?? 0n);
  const memberPoints = missions.reduce(
    (sum, mission) => sum + publicPoints(finalistId, mission),
    0n
  );
  const adjustments = history.reduce(
    (sum, row) => sum + (row.finalistId === finalistId && row.type === "adjustment" ? row.delta : 0n),
    0n
  );
  return initial + memberPoints + adjustments;
}

function sortByPoints(rows) {
  return rows.sort((a, b) => {
    if (a.points === b.points) return a.name.localeCompare(b.name, "ja");
    return a.points > b.points ? -1 : 1;
  });
}

function supporterRanking(finalistId, missionId) {
  const totals = new Map();

  for (const vote of votes) {
    if (!vote.valid || vote.finalistId !== finalistId || vote.missionId !== missionId) continue;
    totals.set(vote.memberId, (totals.get(vote.memberId) ?? 0n) + vote.points);
  }

  return sortByPoints([...totals].map(([id, points]) => ({
    name: accounts.get(id)?.nickname ?? "会員",
    points
  }))).slice(0, 3);
}

function rankingList(rows) {
  const list = el("ol");
  let lastPoints = null;
  let rank = 0;

  rows.forEach((row, index) => {
    if (row.points !== lastPoints) rank = index + 1;
    const item = el("li", "", `${row.name}：${pointText(row.points)}`);
    item.value = rank;
    list.append(item);
    lastPoints = row.points;
  });

  return list;
}

function memberBar() {
  const bar = el("div", "account-bar");

  if (member) {
    bar.append(
      el("span", "", `デモ会員：${member.nickname}`),
      button("会員を切り替える", () => {
        member = null;
        announce("デモ会員からログアウトしました。");
      }, "secondary")
    );
    return bar;
  }

  const form = el("form", "inline");
  const nickname = input("text", "member-nickname");
  nickname.required = true;
  nickname.maxLength = 24;
  nickname.placeholder = "公開ニックネーム";
  nickname.setAttribute("aria-label", "公開ニックネーム");
  form.append(nickname, button("デモ会員として参加"));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nickname.value.trim();
    if (!name) return;
    const id = name.normalize("NFKC").toLowerCase();

    if (!accounts.has(id)) accounts.set(id, { id, nickname: name });
    member = accounts.get(id);
    announce("デモ会員として参加しました。");
  });

  bar.append(p("ニックネームはコメントと支援者ランキングに表示されます。", "muted"), form);
  return bar;
}

function finalistCard(person) {
  const card = el("article", "card");
  card.append(
    portraitOf(person),
    el("h3", "", person.name),
    p(person.university, "muted"),
    link("プロフィールを見る", `#profile/${person.id}`)
  );
  return card;
}

function portraitOf(person) {
  return picture(person.photo, `${person.name}のプロフィール写真`, `NO. ${person.id}`);
}

function missionCard(mission) {
  const card = el("article", "card");
  card.append(
    el("span", "badge", statuses[mission.status] ?? "準備中"),
    el("h3", "", mission.category),
    p(mission.title || "お題は後日発表します。"),
    link(mission.status === "closed" ? "作品・結果を見る" : "お題を見る", `#mission/${mission.id}`)
  );
  return card;
}

// File: app.js

function sponsorSection() {
  const cards = grid(sponsors, (sponsor) => {
    const card = el("article", "sponsor-card");

    const logo = picture(sponsor.photo, "", sponsor.wordmark, {
      square: true,
      color: sponsor.color
    });

    logo.classList.add("sponsor-logo");
    logo.style.background = "transparent";
    logo.setAttribute("aria-hidden", "true");

    card.append(logo, el("h3", "sponsor-name", sponsor.name));
    return card;
  }, "sponsor-grid");

  const block = el("section", "section sponsor-section");
  const heading = el("h2", "", "協賛企業");
  heading.id = "sponsors-heading";
  block.setAttribute("aria-labelledby", heading.id);
  block.append(p("OFFICIAL SPONSORS", "eyebrow"), heading, cards);

  return block;
}

// File: app.js

// File: app.js

function homeRankingSection() {
  const parts = [
    { key: "general", label: "一般投票", css: "vote-general" },
    { key: "mission", label: "ミッション投票", css: "vote-mission" },
    { key: "paid", label: "課金投票", css: "vote-paid" }
  ];

  let hasUnsplitResult = false;

  const rows = finalists.map((person) => {
    const general = preVote.memberPoints[person.id] ?? 0n;
    let mission = 0n;
    let paid = 0n;

    for (const item of missions) {
      if (item.status !== "open" && item.status !== "closed") continue;

      const finalized = BigInt(item.finalizedPoints?.[person.id] ?? 0);
      const rawPaid = item.finalizedPaidPoints?.[person.id];
      const paidText = String(rawPaid ?? "");
      const knownPaid = /^\d+$/.test(paidText) ? BigInt(paidText) : null;
      const hasBreakdown = knownPaid !== null && knownPaid <= finalized;
      const finalizedPaid = hasBreakdown ? knownPaid : 0n;

      if (finalized > 0n && !hasBreakdown) {
        hasUnsplitResult = true;
      }

      mission += finalized - finalizedPaid;
      paid += finalizedPaid;

      for (const vote of votes) {
        if (!vote.valid || vote.finalistId !== person.id || vote.missionId !== item.id) {
          continue;
        }

        if (vote.kind === "free") mission += vote.points;
        if (vote.kind === "paid") paid += vote.points;
      }
    }

    return {
      person,
      general,
      mission,
      paid,
      total: general + mission + paid
    };
  });

  rows.sort((a, b) => {
    if (a.total === b.total) return a.person.id.localeCompare(b.person.id);
    return a.total > b.total ? -1 : 1;
  });

  const block = el("section", "section home-ranking panel");
  const heading = el("h2", "", "現在の獲得票ランキング");
  heading.id = "home-ranking-title";
  block.setAttribute("aria-labelledby", heading.id);

  const legend = el("ul", "ranking-legend");
  legend.setAttribute("aria-label", "グラフの凡例");

  for (const part of parts) {
    const item = el("li");
    const key = el("span", `vote-key ${part.css}`);
    key.setAttribute("aria-hidden", "true");
    item.append(key, document.createTextNode(part.label));
    legend.append(item);
  }

  const list = el("ol", "ranking-rows");
  const max = rows[0]?.total ?? 0n;
  let previous = null;
  let rank = 0;

  rows.forEach((row, index) => {
    if (row.total !== previous) rank = index + 1;
    previous = row.total;

    const item = el("li");
    item.value = rank;

    const head = el("div", "ranking-row-head");
    head.append(
      link(row.person.name, `#profile/${row.person.id}`),
      el("strong", "", `会員票 ${pointText(row.total)}`)
    );

    const track = el("div", "ranking-track");
    track.setAttribute("aria-hidden", "true");
    const details = el("div", "ranking-breakdown muted");

    for (const part of parts) {
      const value = row[part.key];

      if (max > 0n && value > 0n) {
        const segment = el("span", `ranking-segment ${part.css}`);
        segment.style.width = `${Number((value * 10000n) / max) / 100}%`;
        track.append(segment);
      }

      details.append(el("span", "", `${part.label} ${pointText(value)}`));
    }

    item.append(head, track, details);
    list.append(item);
  });

  block.append(
    p("MEMBER VOTE RANKING", "eyebrow"),
    heading,
    p("会員票のみで集計しています。", "muted"),
    legend,
    list
  );

  if (hasUnsplitResult) {
    block.append(p(
      "※ 無料・課金の内訳が未記録の確定票は、暫定的に「ミッション投票」に含めています。",
      "ranking-note muted"
    ));
  }

  return block;
}

function homePage() {
  const hero = el("section", "hero");
  const current = activeMission();

  hero.append(
    p("2026 SEASON · 5 FINALISTS · 6 MISSIONS", "eyebrow"),
    el("h1", "", "キャンパス・ミッション・クイーン"),
    p("６つのお題、５つの個性。"),
    p(`登録会員：約${format(preVote.registered)}名`),
    current
      ? link(`投票受付中｜${current.title}`, `#mission/${current.id}`, "button")
      : link("お題・結果を見る", "#missions", "button")
  );

  const first = missions.find(
    (mission) => mission.id === "cute" && mission.finalizedPoints
  );

  if (first) {
    hero.append(
      p("第１ミッション「かわいい」１位：橘 紗良"),
      link("初デートのコーデ｜確定結果", "#mission/cute")
    );
  }

  let ranking;

  try {
    ranking = homeRankingSection();
  } catch (error) {
    console.error("ランキングの表示に失敗しました。", error);
    ranking = section(
      "現在の獲得票ランキング",
      p("ランキングを表示できませんでした。", "status")
    );
  }

  return [
    hero,
    ranking,
    section("ファイナリスト", grid(finalists, finalistCard)),
    section("お題・投票", grid(missions, missionCard)),
    sponsorSection()
  ];
}

function profileResults(person) {
  const panel = el("div", "panel");
  const list = el("ul");

  for (const mission of missions.filter((item) => item.status !== "upcoming")) {
    const suffix = mission.status === "closed" ? "確定" : "受付中";
    list.append(el("li", "", `${mission.category}（${suffix}）：${pointText(publicPoints(person.id, mission))}`));
  }

  panel.append(
    p("表示するのは、お題ごとの会員票です。"),
    list.childElementCount ? list : p("公開済みのお題はありません。", "muted")
  );

  const current = activeMission();

  if (current) {
    const ranking = supporterRanking(person.id, current.id);
    panel.append(
      el("h3", "", `${current.category}｜支援者ランキング TOP 3`),
      ranking.length ? rankingList(ranking) : p("このお題への投票はまだありません。", "muted")
    );
  }

  return panel;
}

function commentPanel(person) {
  const panel = el("div", "panel");
  const rows = comments.filter((row) => row.finalistId === person.id).reverse();

  if (!rows.length) panel.append(p("まだコメントはありません。", "muted"));

  for (const row of rows) {
    const article = el("article", "comment");
    article.append(el("strong", "", row.nickname), p(row.text, "preline"));
    panel.append(article);
  }

  if (!member) {
    panel.append(p("コメントするには、上部でデモ会員を設定してください。", "muted"));
    return panel;
  }

  const form = el("form");
  const text = el("textarea");
  text.id = "profile-comment";
  text.required = true;
  text.maxLength = 300;
  form.append(field("応援コメント（300文字まで）", text), button("投稿する"));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = text.value.trim();
    if (!member || !value) return;
    comments.push({ finalistId: person.id, nickname: member.nickname, text: value });
    announce("コメントを投稿しました。");
  });

  panel.append(form);
  return panel;
}

function profilePage(person) {
  const layout = el("div", "profile-layout");
  const details = el("article", "panel");
  details.append(
    p(`FINALIST NO. ${person.id}`, "eyebrow"),
    el("h1", "", person.name),
    p(`${person.reading} ／ ${person.age}歳 ／ ${person.hometown}`, "muted"),
    p(person.university),
    p(`好きなアパレル：${person.brands}`),
    el("h2", "", "プロフィール"),
    p(person.profile, "preline"),
    el("h2", "", "アピール"),
    p(person.appeal, "preline")
  );
  layout.append(portraitOf(person), details);

  return [
    layout,
    section("お題別の得票", profileResults(person)),
    section("応援コメント", commentPanel(person))
  ];
}

function missionEntry(mission, person) {
  const card = el("article", "card");
  const entry = mission.entries?.[person.id];
  const pair = el("div", "photo-pair");

  for (let index = 0; index < 2; index += 1) {
    const caption = entry?.photos?.[index] ?? `作品 ${index + 1}`;
    const column = el("div");
    column.append(
      picture(
        imagePath(`${mission.id}-${person.id}-${index + 1}`),
        `${person.name}：${caption}`,
        `PHOTO ${index + 1}`
      ),
      p(caption, "muted")
    );
    pair.append(column);
  }

  card.append(
    el("h3", "", person.name),
    p(entry?.title ?? mission.title),
    pair,
    link("プロフィール", `#profile/${person.id}`)
  );
  return card;
}

function missionPage(mission) {
  const header = el("section", "panel");
  header.append(
    p(`${mission.category} ／ ${statuses[mission.status] ?? "準備中"}`, "eyebrow"),
    el("h1", "", mission.title || "お題は準備中です"),
    p(mission.description || "作品と投票の詳細は公開時にお知らせします。")
  );

  if (mission.status === "upcoming") return [header];

  const page = [
    header,
    section("５人の作品", grid(finalists, (person) => missionEntry(mission, person), "grid staff-grid"))
  ];

  if (mission.status === "closed") {
    const results = sortByPoints(finalists.map((person) => ({
      name: person.name,
      points: publicPoints(person.id, mission)
    })));
    const resultPanel = el("div", "panel");
    resultPanel.append(p("このお題の会員投票・確定結果"), rankingList(results));
    if (mission.finalizedPoints) {
      resultPanel.append(p("確定得票のみ掲載しています。個別の投票者データは表示しません。", "muted"));
    }
    page.push(section("投票結果", resultPanel));
  }

  // File: app.js

if (mission.status === "open") {
  const panel = el("div", "panel");
  panel.append(p("作品は公開中です。このサイトからの新規投票は受け付けていません。"));
  page.push(section("投票について", panel));
}

  return page;
}

function freeRemaining(memberId, missionId) {
  return 10n - ledgerSum((vote) =>
    vote.valid && vote.memberId === memberId && vote.missionId === missionId && vote.kind === "free"
  );
}

function votingForm(mission) {
  const form = el("form");
  const allocation = el("div", "vote-grid");
  const voterId = member.id;
  const controls = [];
  allocation.append(el("strong", "", "投票先"), el("strong", "", "無料"), el("strong", "", "追加"));

  for (const person of finalists) {
    const free = input("text", `free-${person.id}`);
    const paid = input("text", `paid-${person.id}`);

    for (const [control, type] of [[free, "無料"], [paid, "追加"]]) {
      control.inputMode = "numeric";
      control.pattern = "[0-9]+";
      control.placeholder = "0";
      control.setAttribute("aria-label", `${person.name}への${type}ポイント`);
    }

    controls.push({ person, free, paid });
    allocation.append(el("span", "", person.name), free, paid);
  }

  const error = p("", "status");
  error.hidden = true;
  error.setAttribute("role", "alert");

  form.append(
    p(`このお題の残り無料ポイント：${pointText(freeRemaining(voterId, mission.id))}`),
    p("無料分は５名に１ポイント単位で配分できます。追加投票は１ポイント1,000円（税込）、購入上限の設定はありません。"),
    p("デモのため、決済や請求は行いません。"),
    allocation,
    error,
    el("hr"),
    button("配分と金額を確認する")
  );

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (member?.id !== voterId || mission.status !== "open") return;
    if (controls.some(({ free, paid }) => !/^\d*$/.test(free.value) || !/^\d*$/.test(paid.value))) return;

    const split = controls.map(({ person, free, paid }) => ({
      person,
      free: BigInt(free.value || "0"),
      paid: BigInt(paid.value || "0")
    }));
    const free = split.reduce((sum, row) => sum + row.free, 0n);
    const paid = split.reduce((sum, row) => sum + row.paid, 0n);

    if (free + paid === 0n || free > freeRemaining(voterId, mission.id)) {
      error.textContent = free + paid === 0n
        ? "１ポイント以上を配分してください。"
        : "無料ポイントの残りを超えています。";
      error.hidden = false;
      return;
    }

    const list = el("ul");
    for (const row of split.filter((item) => item.free + item.paid > 0n)) {
      list.append(el("li", "", `${row.person.name}：無料 ${pointText(row.free)} ／ 追加 ${pointText(row.paid)}`));
    }

    const priorPaid = ledgerSum((vote) => vote.memberId === voterId && vote.kind === "paid");

    showDialog("投票内容の確認", [
      list,
      p(`今回の表示金額：${format(paid * 1000n)}円（税込）`),
      p(`大会通算の表示金額：${format((priorPaid + paid) * 1000n)}円（税込）`),
      p("実際の決済は行いません。", "muted")
    ], "デモ投票を確定", () => {
      if (member?.id !== voterId || mission.status !== "open" || free > freeRemaining(voterId, mission.id)) {
        announce("投票条件が変わりました。配分を確認してください。");
        return;
      }

      for (const row of split) {
        for (const [kind, points] of [["free", row.free], ["paid", row.paid]]) {
          if (points === 0n) continue;
          votes.push({
            id: ++voteSequence,
            memberId: voterId,
            finalistId: row.person.id,
            missionId: mission.id,
            kind,
            points,
            valid: true
          });
        }
      }
      announce("投票を受け付けました。");
    });
  });

  return form;
}

function showDialog(title, children, confirmLabel, confirmAction) {
  const dialog = el("dialog", "panel");
  const heading = el("h2", "", title);
  heading.id = "cmq-dialog-title";
  dialog.setAttribute("aria-labelledby", heading.id);
  const actions = el("div", "inline");

  actions.append(
    button("戻る", () => dialog.close(), "secondary"),
    button(confirmLabel, () => {
      dialog.close();
      confirmAction();
    })
  );

  dialog.append(heading, ...children, actions);
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}

function aboutPage() {
  const header = el("section", "hero");
  header.append(
    p("ORGANIZING TEAM", "eyebrow"),
    el("h1", "", "運営について"),
    p("撮影・配信・投票集計を運営チームが担当します。")
  );

  return [
    header,
    section("運営メンバー", grid(staff, (person, index) => {
      const card = el("article", "card");
      card.append(
        picture(person.photo, `${person.name}の写真`, `STAFF ${index + 1}`),
        el("h3", "", person.name),
        p(person.role),
        p(person.university, "muted")
      );
      return card;
    }, "grid staff-grid"))
  ];
}

function openDemoSso() {
  const dialog = el("dialog", "panel");
  const title = el("h2", "", "組織アカウントを選択");
  title.id = "demo-sso-title";
  dialog.setAttribute("aria-labelledby", title.id);
  const status = p("デモ用のアカウントを選択してください。");
  status.setAttribute("role", "status");
  const choices = el("div", "inline");

  staff.forEach((person, index) => {
    choices.append(button(person.name, () => {
      choices.querySelectorAll("button").forEach((node) => {
        node.disabled = true;
      });
      status.textContent = "組織アカウントを確認しています…";

      window.setTimeout(() => {
        if (!dialog.open || location.hash !== "#admin") {
          if (dialog.open) dialog.close();
          return;
        }
        admin = { id: `demo-sso-${index + 1}`, name: person.name, method: "SSOデモ" };
        dialog.close();
        announce(`${person.name}としてデモログインしました。`);
      }, 600);
    }));
  });

  dialog.append(
    title,
    p("外部の認証サービスには接続しません。実際の認証情報は入力しないでください。", "muted"),
    status,
    choices,
    button("キャンセル", () => dialog.close(), "secondary")
  );
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  document.body.append(dialog);
  dialog.showModal();
}

function adminLogin() {
  const panel = el("section", "panel");
  const form = el("form");
  const user = input("text", "admin-user");
  const password = input("password", "admin-password");
  user.required = true;
  user.autocomplete = "off";
  password.required = true;
  password.autocomplete = "off";

  form.append(field("デモ管理者ID", user), field("デモパスワード", password), button("ログイン"));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (user.value !== "admin" || password.value !== "demo2026") {
      announce("デモ用のIDまたはパスワードが違います。");
      return;
    }
    admin = { id: "demo-admin", name: "デモ管理者", method: "ID・パスワードデモ" };
    announce("デモ管理画面を開きました。");
  });

  panel.append(
    el("h1", "", "管理者ログイン"),
    button("組織アカウントでログイン（SSOデモ）", openDemoSso),
    el("hr"),
    p("デモ用：admin ／ demo2026", "muted"),
    form
  );

  return [panel];
}

function validPng(file) {
  return file.type === "image/PNG" && file.size <= 5 * 1024 * 1024;
}

function imageSlot(person, kind, title, options = {}) {
  const key = `${person.id}:${kind}`;
  const panel = el("article", "card");
  const saved = files.get(key);
  const preview = picture(
    saved?.url ?? (kind === "photo" ? person.photo : ""),
    title,
    "PNG",
    { contain: options.contain }
  );
  preview.classList.add("preview");

  const form = el("form");
  const upload = input("file", `upload-${kind}`);
  upload.accept = ".PNG,image/PNG";
  upload.required = true;
  form.append(field(title, upload), button(saved ? "差し替える" : "保存する"));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!admin) return;
    const file = upload.files[0];
    if (!file || !validPng(file)) {
      announce("５MB以下のPNG画像を選択してください。");
      return;
    }

    const url = URL.createObjectURL(file);
    if (saved) URL.revokeObjectURL(saved.url);
    files.set(key, { url, name: file.name });
    if (kind === "photo") person.photo = url;
    announce(`${title}をこのタブのデモ内に保存しました。`);
  });

  panel.append(el("h3", "", title), preview, form);

  if (saved) {
    panel.append(
      p(saved.name, "muted preline"),
      button(kind === "photo" ? "元の掲載写真に戻す" : "プレビューを削除", () => {
        if (!admin || !window.confirm(`${title}を取り消しますか？`)) return;
        if (kind === "photo") person.photo = imagePath(`finalist-${person.id}`);
        URL.revokeObjectURL(saved.url);
        files.delete(key);
        announce(`${title}のアップロードを取り消しました。`);
      }, "secondary")
    );
  }

  return panel;
}

function adminProfile(person) {
  const panel = el("div", "panel");
  const select = el("select");
  select.id = "admin-finalist";

  for (const item of finalists) {
    const option = el("option", "", `${item.id}｜${item.name}`);
    option.value = item.id;
    select.append(option);
  }

  select.value = person.id;
  select.addEventListener("change", () => {
    selectedFinalistId = select.value;
    render();
    document.getElementById("admin-finalist")?.focus();
  });

  const form = el("form");
  const fields = [
    ["name", "名前"],
    ["reading", "ふりがな"],
    ["age", "年齢"],
    ["hometown", "出身地"],
    ["university", "大学・所属"],
    ["brands", "好きなアパレル"],
    ["profile", "プロフィール文"],
    ["appeal", "アピール文"]
  ].map(([key, title]) => {
    const longText = key === "profile" || key === "appeal";
    const control = longText
      ? el("textarea")
      : input(key === "age" ? "number" : "text", `edit-${key}`, String(person[key]));

    control.id = `edit-${key}`;
    control.value = String(person[key]);
    control.required = true;
    if (key === "age") {
      control.min = "20";
      control.step = "1";
    }

    form.append(field(title, control));
    return { key, control };
  });

  form.append(button("プロフィールを保存"));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!admin) return;
    if (fields.some(({ control }) => !control.value.trim())) {
      announce("すべての項目に入力してください。");
      return;
    }
    for (const { key, control } of fields) {
      person[key] = key === "age" ? Number(control.value) : control.value.trim();
    }
    announce("プロフィールを保存しました。");
  });

  panel.append(field("編集する出場者", select), form);
  return panel;
}

function adminSummary(person) {
  const panel = el("div", "panel");
  const membersTotal = Object.values(preVote.memberPoints).reduce((sum, points) => sum + points, 0n);
  const leadership = sortByPoints(finalists.map((item) => ({
    name: item.name,
    points: internalPoints(item.id)
  })));

  panel.append(
    p(`事前投票：${format(preVote.participated)}名 × ${format(preVote.pointsPerMember)}点 ＝ ${pointText(membersTotal)}`),
    el("h3", "", "内部累計ランキング"),
    rankingList(leadership),
    el("hr"),
    p(`${person.name}：事前会員票 ${pointText(preVote.memberPoints[person.id] ?? 0n)}`),
    p(`事前評価の初期加点：${signedPoints(preVote.initialBonus[person.id] ?? 0n)}`),
    p("事前票と第１ミッションの確定票は集計値です。個票としての無効化はできません。", "muted")
  );
  return panel;
}

function logOperation(person, type, label, reason, before, voteId = null, adjustment = 0n) {
  const row = {
    finalistId: person.id,
    type,
    label,
    reason,
    before,
    after: null,
    delta: adjustment,
    voteId,
    actorId: admin.id,
    actorName: admin.name,
    actorMethod: admin.method,
    timestamp: new Date().toISOString()
  };

  history.push(row);
  row.after = internalPoints(person.id);
  row.delta = row.after - before;
}

function operationHistory(person) {
  const panel = el("div");
  const rows = history.filter((item) => item.finalistId === person.id).reverse();
  panel.append(el("h3", "", "ポイント操作履歴"));

  if (!rows.length) panel.append(p("初期集計後の操作はありません。", "muted"));

  for (const row of rows) {
    const article = el("article", "vote-log");
    const time = new Date(row.timestamp).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" });
    const voteLabel = row.voteId === null ? "" : ` ／ 票番号 #${row.voteId}`;
    article.append(
      el("strong", "", `${row.label}｜${signedPoints(row.delta)}${voteLabel}`),
      p(`${pointText(row.before)} → ${pointText(row.after)}`),
      p(`理由：${row.reason}`, "preline"),
      p(`${time} JST｜${row.actorName}（${row.actorMethod}）`, "muted")
    );
    panel.append(article);
  }

  return panel;
}

function adminVotes(person) {
  const panel = el("div", "panel");
  const form = el("form");
  const direction = el("select");
  direction.id = "adjustment-direction";

  for (const [value, label] of [["add", "加点"], ["subtract", "減点"]]) {
    const option = el("option", "", label);
    option.value = value;
    direction.append(option);
  }

  const points = input("text", "adjustment-points");
  points.inputMode = "numeric";
  points.pattern = "[1-9][0-9]*";
  points.required = true;
  const reason = input("text", "adjustment-reason");
  reason.required = true;
  reason.maxLength = 200;

  form.append(
    field("操作", direction),
    field("ポイント数", points),
    field("理由", reason),
    button("ポイント調整を記録")
  );

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!admin || !/^[1-9][0-9]*$/.test(points.value) || !reason.value.trim()) return;

    const delta = BigInt(points.value) * (direction.value === "subtract" ? -1n : 1n);
    const before = internalPoints(person.id);
    if (before + delta < 0n) {
      announce("内部累計がマイナスになる調整はできません。");
      return;
    }
    if (!window.confirm(`${person.name}：${signedPoints(delta)} を記録しますか？`)) return;

    logOperation(person, "adjustment", delta > 0n ? "運営加点" : "運営減点", reason.value.trim(), before, null, delta);
    announce("ポイントを調整し、操作履歴を記録しました。");
  });

  panel.append(
    p(`${person.name}の内部累計：${pointText(internalPoints(person.id))}`, "count"),
    p("運営の手動調整は内部累計のみに反映します。", "muted"),
    form,
    el("hr"),
    el("h3", "", "会員票の確認・無効化")
  );

  const records = votes.filter((vote) => vote.finalistId === person.id).slice().reverse();
  if (!records.length) panel.append(p("無効化できる個票はまだありません。", "muted"));

  for (const vote of records) {
    const article = el("article", "vote-log");
    const mission = missions.find((item) => item.id === vote.missionId);
    const nickname = accounts.get(vote.memberId)?.nickname ?? "会員";
    article.append(el(
      "strong",
      "",
      `#${vote.id}｜${mission?.category ?? vote.missionId}｜${nickname}｜${vote.kind === "free" ? "無料" : "追加"} ${pointText(vote.points)}｜${vote.valid ? "有効" : "無効"}`
    ));

    if (vote.valid) {
      const invalidForm = el("form", "inline");
      const note = input("text", `invalidate-${vote.id}`);
      note.required = true;
      note.maxLength = 200;
      note.placeholder = "無効化の理由";
      note.setAttribute("aria-label", `票番号${vote.id}を無効化する理由`);
      invalidForm.append(note, button("無効化", null, "secondary"));

      invalidForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!admin || !vote.valid || !note.value.trim()) return;
        const before = internalPoints(person.id);

        if (before < vote.points) {
          announce("無効化すると内部累計がマイナスになります。先に手動減点を確認してください。");
          return;
        }
        if (!window.confirm(`票番号 #${vote.id} を無効化しますか？ この操作に返金は含まれません。`)) return;

        vote.valid = false;
        vote.invalidReason = note.value.trim();
        logOperation(person, "invalidation", "会員票の無効化", vote.invalidReason, before, vote.id);
        announce("個票を無効化し、操作履歴を記録しました。");
      });

      article.append(invalidForm);
    } else {
      article.append(p(`無効理由：${vote.invalidReason}`, "preline"));
    }
    panel.append(article);
  }

  panel.append(el("hr"), operationHistory(person));
  return panel;
}

function adminPage() {
  if (!admin) return adminLogin();

  const person = findFinalist(selectedFinalistId) ?? finalists[0];
  const header = el("section", "panel");
  header.append(
    el("h1", "", "運営管理画面"),
    p(`ログイン中：${admin.name} ／ ${admin.method}`),
    p("変更・画像・操作履歴はこのタブ内のみで保持し、再読み込みで消えます。実物の学生証や機密画像はアップロードしないでください。", "muted"),
    button("ログアウト", () => {
      admin = null;
      announce("管理画面からログアウトしました。");
    }, "secondary")
  );

  return [
    header,
    section("出場者プロフィール", adminProfile(person)),
    section("掲載写真・本人確認書類",
      imageSlot(person, "photo", "公開プロフィール写真"),
      imageSlot(person, "verification", "非公開の学生証画像", { contain: true })
    ),
    section("非公開メモ画像",
      p("出場者ごとに３枚まで。PNG形式・各５MB以下。"),
      grid([1, 2, 3], (slot) => imageSlot(
        person,
        `memo-${slot}`,
        `メモ画像 ${slot}`,
        { contain: true }
      ), "grid staff-grid")
    ),
    section("事前投票・内部累計", adminSummary(person)),
    section("ポイント調整・無効票・操作履歴", adminVotes(person))
  ];
}

function render() {
  const [route, id] = (location.hash.slice(1) || "home").split("/");
  const person = findFinalist(id);
  const mission = missions.find((item) => item.id === id);
  let page;
  let title = "";

  if (route === "home" || route === "main-content") {
    page = homePage();
  } else if (route === "finalists") {
    title = "ファイナリスト";
    page = [el("h1", "", title), grid(finalists, finalistCard)];
  } else if (route === "profile" && person) {
    title = person.name;
    page = profilePage(person);
  } else if (route === "missions") {
    title = "お題・投票";
    page = [el("h1", "", title), grid(missions, missionCard)];
  } else if (route === "mission" && mission) {
    title = mission.title || mission.category;
    page = missionPage(mission);
  } else if (route === "about") {
    title = "運営について";
    page = aboutPage();
  } else if (route === "admin") {
    title = "運営管理";
    page = adminPage();
  } else {
    title = "ページが見つかりません";
    page = [el("h1", "", title), link("トップへ戻る", "#home")];
  }

  document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  const content = [];

// File: app.js

if (!member) {
  panel.append(p("コメントは閲覧のみです。", "muted"));
  return panel;
}

  if (feedback) {
    const status = p(feedback, "status");
    status.id = "feedback";
    status.tabIndex = -1;
    status.setAttribute("role", "status");
    content.push(status);
  }

  app.replaceChildren(...content, ...page);
}

window.addEventListener("hashchange", () => {
  document.querySelectorAll("dialog[open]").forEach((dialog) => dialog.close());
  feedback = "";
  render();
  window.scrollTo(0, 0);
});

document.querySelector(".skip")?.addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("main-content")?.focus();
})

render();