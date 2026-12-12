// File: app.js

"use strict";

(() => {
  const siteName = "キャンパス・ミッション・クイーン 2026";
  const app = document.getElementById("app");
  const hasMissions = Array.isArray(window.CMQ_MISSIONS)
    && window.CMQ_MISSIONS.length > 0;
  const missions = hasMissions ? window.CMQ_MISSIONS : [];
  const imagePath = (name) => `images/${name}.PNG`;

  if (!app) {
    console.error("index.html に id=\"app\" の表示枠がありません。");
    return;
  }

  const finalists = [
    {
      id: "01",
      name: "白石 美月",
      reading: "しらいし みづき",
      age: 21,
      university: "桜陵大学 文学部 メディア文化学科３年",
      hometown: "石川県金沢市",
      brands: "F i.n.t、BEAMS BOY",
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
      profile: "星央大学で舞台美術を学んでいます。ミニチュアの部屋を作るのが好きで、窓の明かりを決めてから家具を置きます。服を選ぶときも、座ったときや後ろを向いたときの形が気になります。",
      appeal: "写真を見たときに、「この子、ここに来る前は何をしてたんだろう」と思ってもらえたらうれしいです。２枚で全部は説明しません。見た人によって、その先の話が違ってもいいと思っています。"
    }
  ];

  const staff = [
    {
      name: "神谷 遥",
      role: "運営責任者",
      university: "桜陵大学",
      image: "staff-01"
    },
    {
      name: "森川 奏",
      role: "運営ディレクター｜制作・撮影",
      university: "青嶺大学",
      image: "staff-02"
    },
    {
      name: "藤原 柚葉",
      role: "運営ディレクター｜イベント・広報",
      university: "彩葉大学",
      image: "staff-03"
    }
  ];

  const sponsors = [
    {
      name: "澄嶺ビバレッジ株式会社",
      mark: "SUMINE BEVERAGE",
      image: "sponsor-sumine"
    },
    {
      name: "ノヴェリアグループ株式会社",
      mark: "NOVELIA GROUP",
      image: "sponsor-novelia"
    },
    {
      name: "花菱エンタテインメント株式会社",
      mark: "HANABISHI ENTERTAINMENT",
      image: "sponsor-hanabishi"
    }
  ];

  const generalPoints = {
    "01": 10600n,
    "02": 11800n,
    "03": 13200n,
    "04": 12400n,
    "05": 8000n
  };

  // 架空大会のデモ値。公開JavaScriptに含まれるため機密保存には使わない。
  const initialBonus = {
    "01": 10000n,
    "02": 10000n,
    "04": 10000n
  };

  const statuses = {
    open: "作品公開中",
    closed: "投票終了",
    upcoming: "準備中"
  };

  const files = new Map();
  const history = [];
  let admin = null;
  let selectedId = "01";
  let feedback = "";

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

  function field(labelText, control) {
    const wrapper = el("div", "field");
    const label = el("label", "", labelText);
    label.htmlFor = control.id;
    wrapper.append(label, control);
    return wrapper;
  }

  function section(title, ...children) {
    const node = el("section", "section");
    node.append(el("h2", "", title), ...children);
    return node;
  }

  function grid(items, makeCard, className = "grid") {
    const node = el("div", className);
    items.forEach((item, index) => node.append(makeCard(item, index)));
    return node;
  }

  function picture(src, alt, placeholder, options = {}) {
    const frame = el("div", options.square ? "portrait sponsor-logo" : "portrait");
    const fallback = el("span", "", placeholder);
    frame.append(fallback);

    if (options.square) {
      frame.style.aspectRatio = "1 / 1";
      frame.style.background = "transparent";
      frame.style.border = "0";
      fallback.style.fontSize = "clamp(.65rem, 2vw, 1rem)";
    }

    if (!src) return frame;

    const image = el("img");
    image.alt = alt;
    image.decoding = "async";
    image.loading = "eager";
    image.hidden = true;

    if (options.square || options.contain) image.style.objectFit = "contain";
    if (options.square) image.style.padding = "10%";

    image.addEventListener("load", () => {
      image.hidden = false;
      fallback.hidden = true;
    });
    image.addEventListener("error", () => image.remove());
    frame.append(image);
    image.src = src;
    return frame;
  }

  function points(value) {
    return `${value.toLocaleString("ja-JP")} pt`;
  }

  function readPoints(value) {
    const text = String(value ?? "").trim();
    return /^\d+$/.test(text) ? BigInt(text) : 0n;
  }

  function readableMissions() {
    return missions.filter((mission) =>
      mission && (mission.status === "open" || mission.status === "closed")
    );
  }

  function publishedPoints(mission, id) {
    return readPoints(mission.finalizedPoints?.[id]);
  }

  function breakdown(id) {
    const general = generalPoints[id] ?? 0n;
    let mission = 0n;
    let paid = 0n;
    let unsplit = false;

    for (const item of readableMissions()) {
      const total = publishedPoints(item, id);
      const rawPaid = String(item.finalizedPaidPoints?.[id] ?? "").trim();
      const paidCount = readPoints(rawPaid);
      const known = /^\d+$/.test(rawPaid) && paidCount <= total;
      if (!known && total > 0n) unsplit = true;
      paid += known ? paidCount : 0n;
      mission += total - (known ? paidCount : 0n);
    }

    return { general, mission, paid, total: general + mission + paid, unsplit };
  }

  function sortRows(rows) {
    return rows.sort((a, b) => {
      if (a.total === b.total) return a.person.id.localeCompare(b.person.id);
      return a.total > b.total ? -1 : 1;
    });
  }

  function rankedList(rows, makeItem, className = "") {
    const list = el("ol", className);
    let rank = 0;
    let previous = null;

    rows.forEach((row, index) => {
      if (row.total !== previous) rank = index + 1;
      previous = row.total;
      const item = makeItem(row);
      item.value = rank;
      list.append(item);
    });

    return list;
  }

  function rankingSection() {
    const block = el("section", "section home-ranking panel");
    const legend = el("ul", "ranking-legend");
    const parts = [
      ["general", "一般投票", "vote-general"],
      ["mission", "ミッション投票", "vote-mission"],
      ["paid", "課金投票", "vote-paid"]
    ];

    for (const [, label, css] of parts) {
      const item = el("li");
      const key = el("span", `vote-key ${css}`);
      key.setAttribute("aria-hidden", "true");
      item.append(key, document.createTextNode(label));
      legend.append(item);
    }

    const rows = sortRows(finalists.map((person) => ({
      person,
      ...breakdown(person.id)
    })));

    const max = rows[0].total;
    const list = rankedList(rows, (row) => {
      const item = el("li");
      const head = el("div", "ranking-row-head");
      head.append(
        link(row.person.name, `#profile/${row.person.id}`),
        el("strong", "", `会員票 ${points(row.total)}`)
      );

      const track = el("div", "ranking-track");
      track.setAttribute("aria-hidden", "true");
      const details = el("div", "ranking-breakdown muted");

      for (const [key, label, css] of parts) {
        const value = row[key];

        if (max > 0n && value > 0n) {
          const segment = el("span", `ranking-segment ${css}`);
          segment.style.width = `${Number((value * 10000n) / max) / 100}%`;
          track.append(segment);
        }

        details.append(el("span", "", `${label} ${points(value)}`));
      }

      item.append(head, track, details);
      return item;
    }, "ranking-rows");

    block.append(
      p("MEMBER VOTE RANKING", "eyebrow"),
      el("h2", "", "現在の獲得票ランキング"),
      p("会員票のみで集計しています。", "muted"),
      legend,
      list
    );

    if (rows.some((row) => row.unsplit)) {
      block.append(p(
        "※ 無料・課金の内訳が未記録の確定票は、暫定的に「ミッション投票」に含めています。",
        "ranking-note muted"
      ));
    }

    return block;
  }

  function portrait(person) {
    return picture(
      files.get(`${person.id}:photo`)?.url ?? imagePath(`finalist-${person.id}`),
      `${person.name}のプロフィール写真`,
      `NO. ${person.id}`
    );
  }

  function finalistCard(person) {
    const card = el("article", "card");
    card.append(
      portrait(person),
      el("h3", "", person.name),
      p(person.university, "muted"),
      link("プロフィールを見る", `#profile/${person.id}`)
    );
    return card;
  }

  function missionCards() {
    if (!hasMissions) {
      return p("お題を読み込めませんでした。missions.js の配置と読み込み順を確認してください。", "status");
    }

    return grid(missions.filter(Boolean), (mission) => {
      const card = el("article", "card");
      card.append(
        el("span", "badge", statuses[mission.status] ?? "準備中"),
        el("h3", "", mission.category),
        p(mission.title || "お題は後日発表します。"),
        link(mission.status === "closed" ? "作品・結果を見る" : "お題を見る", `#mission/${mission.id}`)
      );
      return card;
    });
  }

  function sponsorsSection() {
    const block = el("section", "section sponsor-section");
    block.append(
      p("OFFICIAL SPONSORS", "eyebrow"),
      el("h2", "", "協賛企業"),
      grid(sponsors, (sponsor) => {
        const card = el("article", "sponsor-card");
        const logo = picture(imagePath(sponsor.image), "", sponsor.mark, { square: true });
        logo.setAttribute("aria-hidden", "true");
        card.append(logo, el("h3", "sponsor-name", sponsor.name));
        return card;
      }, "sponsor-grid")
    );
    return block;
  }

  function homePage() {
    const hero = el("section", "hero");
    const current = missions.find((mission) => mission?.status === "open");
    const first = missions.find((mission) => mission?.id === "cute" && mission.finalizedPoints);

    hero.append(
      p("2026 SEASON · 5 FINALISTS · 6 MISSIONS", "eyebrow"),
      el("h1", "", "キャンパス・ミッション・クイーン"),
      p("６つのお題、５つの個性。"),
      // File: app.js

      p(`登録会員：${(window.CMQ_REGISTERED_MEMBERS ?? 8000).toLocaleString("ja-JP")}名`),
      current
        ? link(`作品公開中｜${current.title || current.category}`, `#mission/${current.id}`, "button")
        : link("お題・結果を見る", "#missions", "button")
    );

    if (first) {
      const winner = sortRows(finalists.map((person) => ({
        person,
        total: publishedPoints(first, person.id)
      })))[0];

      hero.append(
        p(`第１ミッション「かわいい」１位：${winner.person.name}`),
        link("初デートのコーデ｜確定結果", "#mission/cute")
      );
    }

    return [
      hero,
      rankingSection(),
      section("ファイナリスト", grid(finalists, finalistCard)),
      section("お題・投票", missionCards()),
      sponsorsSection()
    ];
  }

  function profilePage(person) {
    const layout = el("div", "profile-layout");
    const detail = el("article", "panel");

    detail.append(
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
    layout.append(portrait(person), detail);

    const scores = el("div", "panel");
    const list = el("ul");

    for (const mission of readableMissions()) {
      list.append(el("li", "", `${mission.category}：${points(publishedPoints(mission, person.id))}`));
    }

    scores.append(list.childElementCount ? list : p("公開済みのお題はありません。"));
    // File: app.js

    const paidSupporters = readableMissions().flatMap((mission) =>
      (mission.publicPaidSupporters?.[person.id] ?? []).map((supporter) => ({
        category: mission.category,
        nickname: supporter.nickname,
        points: readPoints(supporter.points)
      }))
    );

    if (paidSupporters.length > 0) {
      const supporters = el("ul");

      for (const supporter of paidSupporters) {
        supporters.append(
          el("li", "", `${supporter.nickname}さん：${points(supporter.points)}`)
        );
      }

      scores.append(
        el("h3", "", `${paidSupporters[0].category}｜公開されている課金支援`),
        supporters,
        p("公開ニックネームが確認できる課金票のみ掲載しています。", "muted")
      );
    } else {
      scores.append(p("個別の投票者データは掲載していません。", "muted"));
    }

    const comments = el("div", "panel");
    if (person.id === "01") {
      const comment = el("article", "comment");
      comment.append(
        el("strong", "", "すみれ"),
        p("窓際の写真、光の入り方が素敵でした。次のお題も楽しみです。")
      );
      comments.append(comment);
    } else {
      comments.append(p("まだコメントはありません。", "muted"));
    }

    comments.append(p("コメントは閲覧のみです。", "muted"));
    return [layout, section("お題別の得票", scores), section("応援コメント", comments)];
  }

  function missionPage(mission) {
    const header = el("section", "panel");
    header.append(
      p(`${mission.category} ／ ${statuses[mission.status] ?? "準備中"}`, "eyebrow"),
      el("h1", "", mission.title || "お題は準備中です"),
      p(mission.description || "作品は公開時にお知らせします。")
    );

    if (mission.status === "upcoming") return [header];

    const gallery = grid(finalists, (person) => {
      const entry = mission.entries?.[person.id];
      const card = el("article", "card");
      const pair = el("div", "photo-pair");

      for (let i = 0; i < 2; i += 1) {
        const caption = entry?.photos?.[i] || `作品 ${i + 1}`;
        const column = el("div");
        column.append(
          picture(
            imagePath(`${mission.id}-${person.id}-${i + 1}`),
            `${person.name}：${caption}`,
            `PHOTO ${i + 1}`
          ),
          p(caption, "muted")
        );
        pair.append(column);
      }

      card.append(
        el("h3", "", person.name),
        p(entry?.title || mission.title),
        pair,
        link("プロフィール", `#profile/${person.id}`)
      );
      return card;
    }, "grid staff-grid");

    const page = [header, section("５人の作品", gallery)];

    if (mission.status === "closed") {
      const rows = sortRows(finalists.map((person) => ({
        person,
        total: publishedPoints(mission, person.id)
      })));

      const results = el("div", "panel");
      results.append(rankedList(rows, (row) =>
        el("li", "", `${row.person.name}：${points(row.total)}`)
      ));
      page.push(section("投票結果", results));
    } else {
      page.push(section("投票について",
        p("作品は公開中です。このサイトからの新規投票は受け付けていません。", "status")
      ));
    }

    return page;
  }

  function aboutPage() {
    return [
      el("h1", "", "運営について"),
      section("運営メンバー", grid(staff, (person) => {
        const card = el("article", "card");
        card.append(
          picture(imagePath(person.image), `${person.name}の写真`, "STAFF"),
          el("h3", "", person.name),
          p(person.role),
          p(person.university, "muted")
        );
        return card;
      }, "grid staff-grid"))
    ];
  }

  function announce(text) {
    feedback = text;
    render();
    document.getElementById("feedback")?.focus();
  }

  function adminLogin() {
    const panel = el("section", "panel");
    const form = el("form");
    const user = el("input");
    const password = el("input");
    user.id = "admin-user";
    password.id = "admin-password";
    password.type = "password";
    user.required = true;
    password.required = true;

    form.append(
      field("デモ管理者ID", user),
      field("デモパスワード", password),
      button("ログイン")
    );

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (user.value !== "admin" || password.value !== "demo2026") {
        announce("デモ用のIDまたはパスワードが違います。");
        return;
      }
      admin = "デモ管理者";
      announce("デモ管理画面を開きました。");
    });

    panel.append(
      el("h1", "", "管理者ログイン"),
      p("確認用の画面です。実際の認証は行いません。", "muted"),
      p("デモ用：admin ／ demo2026"),
      form,
      el("hr"),
      el("h2", "", "組織アカウントを選択（SSOデモ）")
    );

    const choices = el("div", "inline");
    for (const person of staff) {
      choices.append(button(person.name, () => {
        admin = person.name;
        announce(`${person.name}としてデモログインしました。`);
      }, "secondary"));
    }

    panel.append(choices);
    return [panel];
  }

  function adminProfile(person) {
    const panel = el("div", "panel");
    const select = el("select");
    select.id = "admin-finalist";

    for (const finalist of finalists) {
      const option = el("option", "", `${finalist.id}｜${finalist.name}`);
      option.value = finalist.id;
      select.append(option);
    }

    select.value = person.id;
    select.addEventListener("change", () => {
      selectedId = select.value;
      render();
      document.getElementById("admin-finalist")?.focus();
    });

    const form = el("form");
    const controls = [];

    for (const [key, label] of [
      ["name", "名前"],
      ["reading", "ふりがな"],
      ["age", "年齢"],
      ["university", "大学・所属"],
      ["hometown", "出身地"],
      ["brands", "好きなアパレル"],
      ["profile", "プロフィール文"],
      ["appeal", "アピール文"]
    ]) {
      const control = el(key === "profile" || key === "appeal" ? "textarea" : "input");
      control.id = `edit-${key}`;
      control.value = person[key];
      control.required = true;

      if (key === "age") {
        control.type = "number";
        control.min = "20";
        control.step = "1";
      }

      controls.push([key, control]);
      form.append(field(label, control));
    }

    form.append(button("プロフィールを保存"));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!admin || controls.some(([, control]) => !control.value.trim())) return;

      for (const [key, control] of controls) {
        person[key] = key === "age" ? Number(control.value) : control.value.trim();
      }

      announce("プロフィールをこのタブ内に保存しました。");
    });

    panel.append(field("編集する出場者", select), form);
    return panel;
  }

  function imageSlot(person, kind, label) {
    const key = `${person.id}:${kind}`;
    const saved = files.get(key);
    const fallback = kind === "photo" ? imagePath(`finalist-${person.id}`) : "";
    const card = el("article", "card");
    const preview = picture(saved?.url ?? fallback, label, "PNG", {
      contain: kind !== "photo"
    });
    preview.classList.add("preview");

    const form = el("form");
    const upload = el("input");
    upload.id = `image-${kind}`;
    upload.type = "file";
    upload.accept = ".PNG,image/png";
    upload.required = true;
    form.append(field(label, upload), button(saved ? "差し替える" : "保存する"));

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!admin) return;

      const file = upload.files[0];

      if (!file || file.type !== "image/png" || file.size > 5 * 1024 * 1024) {
        announce("５MB以下のPNG画像を選択してください。");
        return;
      }

      if (saved) URL.revokeObjectURL(saved.url);
      files.set(key, { url: URL.createObjectURL(file), name: file.name });
      announce(`${label}をこのタブ内に保存しました。`);
    });

    card.append(preview, form);

    if (saved) {
      card.append(
        p(saved.name, "muted preline"),
        button(kind === "photo" ? "元の掲載写真に戻す" : "画像を削除", () => {
          if (!admin || !window.confirm(`${label}を取り消しますか？`)) return;
          URL.revokeObjectURL(saved.url);
          files.delete(key);
          announce(`${label}を取り消しました。`);
        }, "secondary")
      );
    }

    return card;
  }

  function internalTotal(id) {
    return history.reduce(
      (sum, row) => sum + (row.id === id ? row.delta : 0n),
      breakdown(id).total + (initialBonus[id] ?? 0n)
    );
  }

  function adminPoints(person) {
    const panel = el("div", "panel");
    const rows = sortRows(finalists.map((finalist) => ({
      person: finalist,
      total: internalTotal(finalist.id)
    })));
    const form = el("form");
    const direction = el("select");
    const amount = el("input");
    const reason = el("input");

    direction.id = "adjustment-direction";
    amount.id = "adjustment-points";
    amount.inputMode = "numeric";
    amount.pattern = "[1-9][0-9]*";
    amount.required = true;
    reason.id = "adjustment-reason";
    reason.required = true;
    reason.maxLength = 200;

    for (const [value, label] of [["add", "加点"], ["subtract", "減点"]]) {
      const option = el("option", "", label);
      option.value = value;
      direction.append(option);
    }

    form.append(
      field("操作", direction),
      field("ポイント数", amount),
      field("理由", reason),
      button("ポイント調整を記録")
    );

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const note = reason.value.trim();
      if (!admin || !note || !/^[1-9][0-9]*$/.test(amount.value)) return;

      const delta = BigInt(amount.value) * (direction.value === "subtract" ? -1n : 1n);
      const before = internalTotal(person.id);
      const after = before + delta;

      if (after < 0n) {
        announce("内部累計がマイナスになる調整はできません。");
        return;
      }

      if (!window.confirm(`${person.name}：${points(before)} → ${points(after)}`)) return;

      history.push({
        id: person.id,
        delta,
        before,
        after,
        reason: note,
        actor: admin,
        timestamp: new Date().toISOString()
      });

      announce("ポイントを調整し、操作履歴に記録しました。");
    });

    panel.append(
      p("事前投票：5,600名 × 10点 ＝ 56,000 pt"),
      el("h3", "", "内部累計ランキング"),
      rankedList(rows, (row) => el("li", "", `${row.person.name}：${points(row.total)}`)),
      el("hr"),
      p(`${person.name}の初期加点：${points(initialBonus[person.id] ?? 0n)}`),
      p("事前票と確定票は集計値のみのため、個票の無効化はできません。", "muted"),
      form,
      el("hr"),
      el("h3", "", "ポイント操作履歴")
    );

    const records = history.filter((row) => row.id === person.id).reverse();
    if (!records.length) panel.append(p("初期集計後の操作はありません。", "muted"));

    for (const row of records) {
      const item = el("article", "vote-log");
      const time = new Date(row.timestamp).toLocaleString("ja-JP", { timeZone: "Asia/Tokyo" });
      item.append(
        el("strong", "", `${row.delta > 0n ? "+" : ""}${points(row.delta)}｜${row.actor}`),
        p(`${points(row.before)} → ${points(row.after)}`),
        p(`理由：${row.reason}`),
        p(`${time} JST`, "muted")
      );
      panel.append(item);
    }

    return panel;
  }

  function adminPage() {
    if (!admin) return adminLogin();

    const person = finalists.find((item) => item.id === selectedId) ?? finalists[0];
    const header = el("section", "panel");
    header.append(
      el("h1", "", "運営管理画面"),
      p(`ログイン中：${admin}`),
      p("デモです。変更内容は再読み込みで消えます。実物の学生証や機密画像はアップロードしないでください。", "muted"),
      button("ログアウト", () => {
        admin = null;
        announce("ログアウトしました。");
      }, "secondary")
    );

    return [
      header,
      section("出場者プロフィール", adminProfile(person)),
      section("掲載写真・本人確認書類",
        grid([
          ["photo", "公開プロフィール写真"],
          ["verification", "非公開の学生証画像"]
        ], ([kind, label]) => imageSlot(person, kind, label))
      ),
      section("非公開メモ画像",
        grid([1, 2, 3], (slot) => imageSlot(person, `memo-${slot}`, `メモ画像 ${slot}`), "grid staff-grid")
      ),
      section("事前投票・内部累計・操作履歴", adminPoints(person))
    ];
  }

  function render() {
    const [route, id] = (location.hash.slice(1) || "home").split("/");
    let title = "";
    let page;

    try {
      if (route === "home" || route === "main-content") {
        page = homePage();
      } else if (route === "finalists") {
        title = "ファイナリスト";
        page = [el("h1", "", title), grid(finalists, finalistCard)];
      } else if (route === "profile") {
        const person = finalists.find((item) => item.id === id);
        if (person) {
          title = person.name;
          page = profilePage(person);
        }
      } else if (route === "missions") {
        title = "お題・投票";
        page = [el("h1", "", title), missionCards()];
      } else if (route === "mission") {
        const mission = missions.find((item) => item?.id === id);
        if (mission) {
          title = mission.title || mission.category;
          page = missionPage(mission);
        } else if (!hasMissions) {
          title = "お題を読み込めませんでした";
          page = [el("h1", "", title), missionCards()];
        }
      } else if (route === "about") {
        title = "運営について";
        page = aboutPage();
      } else if (route === "admin") {
        title = "運営管理";
        page = adminPage();
      }

      if (!page) {
        title = "ページが見つかりません";
        page = [el("h1", "", title), link("トップへ戻る", "#home")];
      }

      document.title = title ? `${title} | ${siteName}` : siteName;

      if (feedback) {
        const notice = p(feedback, "status");
        notice.id = "feedback";
        notice.tabIndex = -1;
        notice.setAttribute("role", "status");
        app.replaceChildren(notice, ...page);
      } else {
        app.replaceChildren(...page);
      }
    } catch (error) {
      console.error("ページ描画エラー:", error);
      app.replaceChildren(
        p("このページの表示に失敗しました。", "status"),
        link("出場者一覧を開く", "#finalists")
      );
    }
  }

  window.addEventListener("hashchange", () => {
    feedback = "";
    render();
    window.scrollTo(0, 0);
  });

  document.querySelector(".skip")?.addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("main-content")?.focus();
  });

  render();
})();