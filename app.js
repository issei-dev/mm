// File: app.js

"use strict";

const finalists = [
  {
    id: "01",
    name: "白石 美月",
    university: "桜陵大学 文学部3年",
    age: 21,
    photo: "images/finalist-01.PNG",
    profile: "喫茶店巡りとフィルム写真が好きです。休日は街を歩きながら撮影しています。",
    appeal: "色と小物の組み合わせで、毎回違う雰囲気をお届けします。"
  },
  {
    id: "02",
    name: "一ノ瀬 凛",
    university: "青嶺大学 経済学部4年",
    age: 22,
    photo: "images/finalist-02.PNG",
    profile: "大学ではダンスサークルに所属。普段はモノトーンの服をよく着ます。",
    appeal: "静止画でも、動きのあるステージでも、自分らしい見せ方に挑戦します。"
  },
  {
    id: "03",
    name: "花宮 結衣",
    university: "彩葉大学 教育学部3年",
    age: 21,
    photo: "images/finalist-03.PNG",
    profile: "趣味は古着探しと手芸。気に入った服は自分で少しずつ手を加えています。",
    appeal: "何気ない服の組み合わせにも、私ならではの工夫を見つけてもらえたらうれしいです。"
  },
  {
    id: "04",
    name: "水瀬 葵",
    university: "海明大学 国際学部2年",
    age: 20,
    photo: "images/finalist-04.PNG",
    profile: "旅行先で市場をのぞくのが楽しみです。最近は旅先で出会った色を服に取り入れています。",
    appeal: "普段の私を知る友人にも驚かれるような、新しい一面を見せたいです。"
  },
  {
    id: "05",
    name: "橘 紗良",
    university: "星央大学 芸術学部4年",
    age: 22,
    photo: "images/finalist-05.PNG",
    profile: "舞台美術を学んでいます。衣装だけでなく、背景や光との組み合わせも好きです。",
    appeal: "写真2枚を並べたときに、小さな物語が見えるような作品を目指します。"
  }
];

const staff = [
  {
    name: "神谷 遥",
    role: "運営責任者",
    university: "桜陵大学",
    photo: "images/staff-01.jpg"
  },
  {
    name: "森川 奏",
    role: "運営ディレクター｜制作・撮影",
    university: "青嶺大学",
    photo: "images/staff-02.jpg"
  },
  {
    name: "藤原 柚葉",
    role: "運営ディレクター｜イベント・広報",
    university: "彩葉大学",
    photo: "images/staff-03.jpg"
  }
];

const missions = window.CMQ_MISSIONS || [];
const app = document.getElementById("app");
const votes = [];
const comments = [
  {
    finalistId: "01",
    nickname: "すみれ",
    text: "小物の色合わせが素敵でした。次のお題も楽しみにしています。"
  }
];

const accounts = new Map();
const files = new Map();
let account = null;
let adminSession = false;
let selectedFinalistId = "01";
let sequence = 0;
let notice = "";

function el(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function link(text, href, className) {
  const element = el("a", className, text);
  element.href = href;
  return element;
}

function button(text, handler, className) {
  const element = el("button", className, text);
  element.type = handler ? "button" : "submit";
  if (handler) element.addEventListener("click", handler);
  return element;
}

function input(type, name, value = "") {
  const element = el("input");
  element.type = type;
  element.name = name;
  element.id = name;
  element.value = value;
  return element;
}

function field(labelText, control) {
  const wrapper = el("div", "field");
  const label = el("label", "", labelText);
  label.htmlFor = control.id;
  wrapper.append(label, control);
  return wrapper;
}

function paragraph(text, className) {
  return el("p", className, text);
}

function section(title, ...children) {
  const element = el("section", "section");
  element.append(el("h2", "", title), ...children);
  return element;
}

function portrait(src, description, placeholder) {
  const frame = el("div", "portrait");
  const fallback = el("span", "", placeholder);
  fallback.setAttribute("aria-label", `${description}：準備中`);
  frame.append(fallback);

  if (src) {
    const image = el("img");
    image.alt = description;
    image.loading = "lazy";
    image.addEventListener("load", () => {
      fallback.hidden = true;
    });
    image.addEventListener("error", () => {
      image.remove();
      fallback.hidden = false;
    });
    image.src = src;
    frame.append(image);
  }

  return frame;
}

function grid(items, build, className = "grid") {
  const element = el("div", className);
  items.forEach((item) => element.append(build(item)));
  return element;
}

function format(value) {
  return value.toLocaleString("ja-JP");
}

function finalistName(id) {
  return finalists.find((person) => person.id === id)?.name ?? "不明";
}

function addVote(record) {
  votes.push({ ...record, id: ++sequence, valid: true });
}

function countFinalist(id) {
  return votes.reduce(
    (total, vote) => total + (vote.valid && vote.finalistId === id ? vote.points : 0n),
    0n
  );
}

function usedFree(id, missionId) {
  return votes.reduce((total, vote) => {
    const matches = vote.valid && vote.accountId === id
      && vote.missionId === missionId && vote.kind === "free";
    return total + (matches ? vote.points : 0n);
  }, 0n);
}

function topSupporters(finalistId) {
  const totals = new Map();

  for (const vote of votes) {
    if (!vote.valid || vote.finalistId !== finalistId || vote.kind === "bonus") continue;
    totals.set(vote.accountId, (totals.get(vote.accountId) ?? 0n) + vote.points);
  }

  return [...totals.entries()]
    .map(([id, points]) => ({ nickname: accounts.get(id)?.nickname ?? id, points }))
    .sort((a, b) => {
      if (a.points === b.points) return a.nickname.localeCompare(b.nickname, "ja");
      return a.points > b.points ? -1 : 1;
    })
    .slice(0, 3);
}

function announce(text) {
  notice = text;
  render();
  document.getElementById("feedback")?.focus();
}

function accountBar() {
  const bar = el("div", "account-bar");
  if (account) {
    bar.append(
      el("span", "", `会員：${account.nickname}`),
      button("デモ会員を切り替える", () => {
        account = null;
        announce("会員を切り替えました。");
      }, "secondary")
    );
    return bar;
  }

  const form = el("form", "inline");
  const nickname = input("text", "member-nickname");
  nickname.required = true;
  nickname.maxLength = 24;
  nickname.placeholder = "公開ニックネーム";
  nickname.setAttribute("aria-label", "会員の公開ニックネーム");

  form.append(nickname, button("デモ会員として使う"));
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nickname.value.trim();
    if (!name) return;

    const id = name.normalize("NFKC").toLowerCase();
    if (!accounts.has(id)) accounts.set(id, { id, nickname: name });
    account = accounts.get(id);
    announce("会員表示に切り替えました。");
  });

  bar.append(
    el("span", "muted", "ニックネームはコメント・支援者ランキングに表示されます。"),
    form
  );
  return bar;
}

function finalistCard(person) {
  const card = el("article", "card");
  card.append(
    portrait(person.photo, `${person.name}のプロフィール写真`, `NO. ${person.id}`),
    el("h3", "", person.name),
    paragraph(person.university, "muted"),
    link("プロフィールを見る", `#profile/${person.id}`)
  );
  return card;
}

function missionCard(mission) {
  const card = el("article", "card");
  const labels = { open: "投票受付中", closed: "投票終了", upcoming: "準備中" };
  card.append(
    el("span", "badge", labels[mission.status] ?? "準備中"),
    el("h3", "", mission.category),
    paragraph(mission.title || "お題は後日発表します。"),
    link("お題ページを見る", `#mission/${mission.id}`)
  );
  return card;
}

function homePage() {
  const hero = el("section", "hero");
  hero.append(
    paragraph("2026 SEASON · 5 FINALISTS · 6 MISSIONS", "eyebrow"),
    el("h1", "", "キャンパス・ミッション・クイーン"),
    paragraph("6つのお題、5つの個性。あなたの一票が、グランプリを決める。"),
    link("お題・投票へ", "#missions", "button")
  );

  return [
    hero,
    section("ファイナリスト", grid(finalists, finalistCard)),
    section("お題・投票", grid(missions, missionCard))
  ];
}

function profilePage(person) {
  const layout = el("div", "profile-layout");
  const details = el("article", "panel");
  const supporters = topSupporters(person.id);
  const ranking = el("ol");

  supporters.forEach((supporter) => {
    ranking.append(el("li", "", `${supporter.nickname}：${format(supporter.points)} pt`));
  });

  details.append(
    paragraph(`FINALIST NO. ${person.id}`, "eyebrow"),
    el("h1", "", person.name),
    paragraph(`${person.university} ／ ${person.age}歳`, "muted"),
    el("h2", "", "プロフィール"),
    paragraph(person.profile, "preline"),
    el("h2", "", "アピール"),
    paragraph(person.appeal, "preline"),
    el("h2", "", "現在の投票数"),
    paragraph(`${format(countFinalist(person.id))} pt`, "count"),
    el("h2", "", "支援者ランキング TOP 3"),
    supporters.length ? ranking : paragraph("まだ投票はありません。", "muted")
  );

  layout.append(
    portrait(person.photo, `${person.name}のプロフィール写真`, `NO. ${person.id}`),
    details
  );

  const commentPanel = el("div", "panel");
  const posted = comments.filter((comment) => comment.finalistId === person.id).reverse();

  if (!posted.length) commentPanel.append(paragraph("まだコメントはありません。", "muted"));
  posted.forEach((comment) => {
    const item = el("article", "comment");
    item.append(el("strong", "", comment.nickname), paragraph(comment.text, "preline"));
    commentPanel.append(item);
  });

  if (account) {
    const form = el("form");
    const text = el("textarea");
    text.id = "profile-comment";
    text.required = true;
    text.maxLength = 300;
    form.append(field("応援コメント（300文字まで）", text), button("投稿する"));

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const message = text.value.trim();
      if (!message) return;
      comments.push({ finalistId: person.id, nickname: account.nickname, text: message });
      announce("コメントを投稿しました。");
    });

    commentPanel.append(form);
  } else {
    commentPanel.append(paragraph("コメントするにはデモ会員を設定してください。", "muted"));
  }

  return [layout, section("応援コメント", commentPanel)];
}

function missionPage(mission) {
  const header = el("div", "panel");
  header.append(
    paragraph(mission.category, "eyebrow"),
    el("h1", "", mission.title || "お題は準備中です"),
    paragraph(mission.description || "公開時に、出場者ごとの作品と投票欄が表示されます。")
  );

  if (mission.status === "upcoming") return [header];

  const entries = grid(finalists, (person) => {
    const card = el("article", "card");
    const photos = el("div", "photo-pair");

    for (let number = 1; number <= 2; number += 1) {
      photos.append(portrait(
        `images/${mission.id}-${person.id}-${number}.jpg`,
        `${person.name}の作品 ${number}枚目`,
        `0${number}`
      ));
    }

    card.append(photos, el("h3", "", person.name), link("プロフィール", `#profile/${person.id}`));
    return card;
  }, "grid staff-grid");

  const voting = el("div", "panel");
  if (mission.status !== "open") {
    voting.append(paragraph("このお題の投票受付は終了しました。"));
  } else if (!account) {
    voting.append(paragraph("ページ上部でデモ会員を設定すると投票できます。"));
  } else {
    voting.append(votingForm(mission));
  }

  return [header, section("出場者の作品", entries), section("このお題に投票", voting)];
}

function votingForm(mission) {
  const form = el("form");
  const remaining = 10n - usedFree(account.id, mission.id);
  const allocation = el("div", "vote-grid");
  const controls = [];

  allocation.append(
    el("strong", "", "投票先"),
    el("strong", "", "無料ポイント"),
    el("strong", "", "追加ポイント")
  );

  finalists.forEach((person) => {
    const free = input("text", `free-${person.id}`);
    const paid = input("text", `paid-${person.id}`);

    for (const [control, label] of [[free, "無料"], [paid, "追加"]]) {
      control.inputMode = "numeric";
      control.pattern = "[0-9]+";
      control.placeholder = "0";
      control.setAttribute("aria-label", `${person.name}への${label}ポイント`);
    }

    controls.push({ finalistId: person.id, free, paid });
    allocation.append(el("span", "", person.name), free, paid);
  });

  const error = paragraph("", "status");
  error.hidden = true;
  error.setAttribute("role", "alert");

  form.append(
    paragraph(`残り無料ポイント：${format(remaining)} pt`),
    paragraph("追加1ポイント1,000円（税込）・購入上限なし。購入分も総合順位に反映されます。"),
    paragraph("この画面で実際の請求は発生しません。", "muted"),
    allocation,
    error,
    el("hr"),
    button("配分と金額を確認する")
  );

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const split = controls.map(({ finalistId, free, paid }) => ({
      finalistId,
      free: BigInt(free.value || "0"),
      paid: BigInt(paid.value || "0")
    }));
    const freeTotal = split.reduce((total, row) => total + row.free, 0n);
    const paidTotal = split.reduce((total, row) => total + row.paid, 0n);

    if (freeTotal > remaining || freeTotal + paidTotal === 0n) {
      error.textContent = freeTotal > remaining
        ? "無料ポイントの配分が残りポイントを超えています。"
        : "1ポイント以上を配分してください。";
      error.hidden = false;
      return;
    }

    const dialog = el("dialog", "panel");
    dialog.setAttribute("aria-labelledby", "vote-confirmation-title");
    const title = el("h2", "", "投票内容の確認");
    title.id = "vote-confirmation-title";
    const list = el("ul");

    split.filter((row) => row.free + row.paid > 0n).forEach((row) => {
      list.append(el("li", "", (
        `${finalistName(row.finalistId)}：無料 ${format(row.free)} pt / 追加 ${format(row.paid)} pt`
      )));
    });

    const alreadyPaid = votes.reduce((total, vote) => {
      const matches = vote.valid && vote.accountId === account.id && vote.kind === "paid";
      return total + (matches ? vote.points : 0n);
    }, 0n);
    const actions = el("div", "inline");

    actions.append(
      button("戻る", () => dialog.close(), "secondary"),
      button("デモ投票を確定する", () => {
        for (const row of split) {
          for (const [kind, points] of [["free", row.free], ["paid", row.paid]]) {
            if (points === 0n) continue;
            addVote({
              kind,
              points,
              missionId: mission.id,
              finalistId: row.finalistId,
              accountId: account.id
            });
          }
        }

        dialog.close();
        announce("投票を受け付けました。個別ページの得票数に反映されています。");
      })
    );

    dialog.append(
      title,
      list,
      paragraph(`今回の表示金額：${format(paidTotal * 1000n)}円（税込）`),
      paragraph(`大会通算の表示金額：${format((alreadyPaid + paidTotal) * 1000n)}円（税込）`),
      paragraph("デモのため決済は行われません。", "muted"),
      actions
    );

    dialog.addEventListener("close", () => dialog.remove(), { once: true });
    document.body.append(dialog);
    dialog.showModal();
  });

  return form;
}

function aboutPage() {
  const header = el("section", "hero");
  header.append(
    paragraph("ORGANIZING TEAM", "eyebrow"),
    el("h1", "", "運営について"),
    paragraph("撮影・配信・投票集計を運営チームが担当します。")
  );

  return [
    header,
    section("運営メンバー", grid(staff, (person, index) => {
      const card = el("article", "card");
      card.append(
        portrait(person.photo, `${person.name}の写真`, `STAFF ${index + 1}`),
        el("h3", "", person.name),
        paragraph(person.role),
        paragraph(person.university, "muted")
      );
      return card;
    }, "grid staff-grid"))
  ];
}

function adminLogin() {
  const panel = el("section", "panel");
  const form = el("form");
  const username = input("text", "admin-user");
  const password = input("password", "admin-password");
  username.required = true;
  username.autocomplete = "username";
  password.required = true;
  password.autocomplete = "current-password";

  form.append(
    field("管理者ID", username),
    field("パスワード", password),
    button("デモ管理画面を開く")
  );

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (username.value !== "admin" || password.value !== "demo2026") {
      announce("デモ用のIDまたはパスワードが違います。");
      return;
    }
    adminSession = true;
    announce("デモ管理画面を開きました。");
  });

  panel.append(
    el("h1", "", "管理者ログイン"),
    paragraph("デモ専用：ID admin ／ パスワード demo2026", "muted"),
    form
  );
  return [panel];
}

function savePreview(personId, kind, file) {
  if (!file) return;
  const key = `${personId}:${kind}`;
  const old = files.get(key);
  if (old) URL.revokeObjectURL(old.url);
  files.set(key, { name: file.name, url: URL.createObjectURL(file) });
}

function adminProfile(person) {
  const panel = el("div", "panel");
  const select = el("select");
  select.id = "admin-finalist";

  finalists.forEach((candidate) => {
    const option = el("option", "", `${candidate.id}｜${candidate.name}`);
    option.value = candidate.id;
    select.append(option);
  });

  select.value = person.id;
  select.addEventListener("change", () => {
    selectedFinalistId = select.value;
    render();
    document.getElementById("admin-finalist")?.focus();
  });

  const form = el("form");
  const name = input("text", "edit-name", person.name);
  const university = input("text", "edit-university", person.university);
  const age = input("number", "edit-age", String(person.age));
  const profile = el("textarea");
  const appeal = el("textarea");
  const photo = input("file", "edit-photo");
  const verification = input("file", "edit-verification");

  age.min = "20";
  age.step = "1";
  profile.id = "edit-profile";
  profile.value = person.profile;
  appeal.id = "edit-appeal";
  appeal.value = person.appeal;

  for (const control of [name, university, age, profile, appeal]) control.required = true;
  for (const control of [photo, verification]) control.accept = "image/jpeg,image/png,image/webp";

  const photoFrame = portrait(person.photo, "現在の掲載写真", "PHOTO");
  photoFrame.classList.add("preview");
  const savedDocument = files.get(`${person.id}:verification`);

  form.append(
    field("名前", name),
    field("所属大学・学部", university),
    field("年齢", age),
    field("プロフィール", profile),
    field("アピール文", appeal),
    field("掲載写真（公開枠）", photo),
    photoFrame,
    field("本人確認書類・学生証の画像（管理画面のみ）", verification),
    paragraph("動作確認用です。実物の書類は選択しないでください。", "muted")
  );

  if (savedDocument) {
    const preview = portrait(savedDocument.url, "本人確認書類のダミープレビュー", "ID");
    preview.classList.add("preview");
    form.append(
      paragraph(`選択済み：${savedDocument.name}`, "muted"),
      preview,
      button("確認書類のプレビューを削除", () => {
        URL.revokeObjectURL(savedDocument.url);
        files.delete(`${person.id}:verification`);
        announce("確認書類のプレビューを削除しました。");
      }, "secondary")
    );
  }

  form.append(el("hr"), button("デモ内で変更を保存"));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

    if (![name, university, profile, appeal].every((control) => control.value.trim())) {
      announce("プロフィールの必須項目を入力してください。");
      return;
    }

    for (const file of [photo.files[0], verification.files[0]]) {
      if (file && (!allowedTypes.has(file.type) || file.size > 5 * 1024 * 1024)) {
        announce("画像はJPEG・PNG・WebP形式の5MB以下を選択してください。");
        return;
      }
    }

    person.name = name.value.trim();
    person.university = university.value.trim();
    person.age = Number(age.value);
    person.profile = profile.value.trim();
    person.appeal = appeal.value.trim();

    if (photo.files[0]) {
      savePreview(person.id, "photo", photo.files[0]);
      person.photo = files.get(`${person.id}:photo`).url;
    }

    savePreview(person.id, "verification", verification.files[0]);
    announce(`${person.name}の変更をこの画面のセッション内に保存しました。`);
  });

  panel.append(field("編集する出場者", select), form);
  return panel;
}

function adminVotes(person) {
  const panel = el("div", "panel");
  const form = el("form");
  const points = input("text", "bonus-points");
  const reason = input("text", "bonus-reason");

  points.inputMode = "numeric";
  points.pattern = "[1-9][0-9]*";
  points.required = true;
  reason.required = true;
  reason.maxLength = 200;

  form.append(
    field("ボーナスポイント", points),
    field("付与理由", reason),
    button(`${person.name}に付与する`)
  );

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!reason.value.trim()) return;

    addVote({
      finalistId: person.id,
      kind: "bonus",
      points: BigInt(points.value),
      reason: reason.value.trim(),
      timestamp: new Date().toLocaleString("ja-JP")
    });
    announce("ボーナスを付与しました。得票数と操作履歴に反映されています。");
  });

  panel.append(
    paragraph(`${person.name}の現在の得票数：${format(countFinalist(person.id))} pt`, "count"),
    form,
    el("hr"),
    el("h3", "", "投票・操作履歴"),
    paragraph("無効化した票は得票数から除外し、理由と履歴を残します。", "muted")
  );

  const records = votes.filter((vote) => vote.finalistId === person.id).slice().reverse();
  const kinds = { free: "無料", paid: "追加", bonus: "運営ボーナス" };

  if (records.length === 0) panel.append(paragraph("まだ対象の票はありません。", "muted"));

  for (const record of records) {
    const row = el("article", "vote-log");
    const source = record.missionId
      ? missions.find((mission) => mission.id === record.missionId)?.category ?? record.missionId
      : "全体";
    const nickname = accounts.get(record.accountId)?.nickname;

    row.append(el("strong", "", (
      `#${record.id}｜${source}｜${kinds[record.kind]} ${format(record.points)} pt｜`
      + `${record.valid ? "有効" : "無効"}${nickname ? `｜${nickname}` : ""}`
    )));

    if (record.reason) row.append(paragraph(`付与理由：${record.reason}（${record.timestamp}）`));
    if (record.invalidReason) {
      row.append(paragraph(`無効理由：${record.invalidReason}（${record.invalidatedAt}）`));
    }

    if (record.valid) {
      const invalidForm = el("form", "inline");
      const invalidReason = input("text", `invalid-reason-${record.id}`);
      invalidReason.placeholder = "無効化の理由";
      invalidReason.setAttribute("aria-label", `票番号${record.id}の無効化理由`);
      invalidReason.required = true;
      invalidReason.maxLength = 200;

      invalidForm.append(invalidReason, button("票を無効化", null, "secondary"));
      invalidForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (!invalidReason.value.trim()) return;
        record.valid = false;
        record.invalidReason = invalidReason.value.trim();
        record.invalidatedAt = new Date().toLocaleString("ja-JP");
        announce(`票番号${record.id}を無効化しました。`);
      });
      row.append(invalidForm);
    }

    panel.append(row);
  }

  return panel;
}

function adminPage() {
  if (!adminSession) return adminLogin();

  const person = finalists.find((candidate) => candidate.id === selectedFinalistId);
  const header = el("section", "panel");
  header.append(
    el("h1", "", "運営管理画面"),
    paragraph("プロフィール・画像・投票を操作できます。変更はこのタブ内の動作確認に限られます。", "muted"),
    button("管理画面からログアウト", () => {
      adminSession = false;
      announce("デモ管理画面からログアウトしました。");
    }, "secondary")
  );

  return [
    header,
    section("出場者プロフィール・本人確認", adminProfile(person)),
    section("票の無効化・ボーナス付与", adminVotes(person))
  ];
}

function render() {
  const [route = "home", id] = (location.hash.slice(1) || "home").split("/");
  const finalist = finalists.find((person) => person.id === id);
  const mission = missions.find((item) => item.id === id);
  let page;
  let title;

  if (route === "home") {
    page = homePage();
    title = "";
  } else if (route === "finalists") {
    page = [el("h1", "", "ファイナリスト"), grid(finalists, finalistCard)];
    title = "ファイナリスト";
  } else if (route === "profile" && finalist) {
    page = profilePage(finalist);
    title = finalist.name;
  } else if (route === "missions") {
    page = [el("h1", "", "お題・投票"), grid(missions, missionCard)];
    title = "お題・投票";
  } else if (route === "mission" && mission) {
    page = missionPage(mission);
    title = mission.title || mission.category;
  } else if (route === "about") {
    page = aboutPage();
    title = "運営について";
  } else if (route === "admin") {
    page = adminPage();
    title = "運営管理";
  } else {
    page = [el("h1", "", "ページが見つかりません"), link("トップへ戻る", "#home")];
    title = "ページが見つかりません";
  }

  document.title = [title, "キャンパス・ミッション・クイーン 2026"].filter(Boolean).join(" | ");
  const content = [];
  if (route !== "admin") content.push(accountBar());

  if (notice) {
    const feedback = paragraph(notice, "status");
    feedback.id = "feedback";
    feedback.tabIndex = -1;
    feedback.setAttribute("role", "status");
    content.push(feedback);
  }

  app.replaceChildren(...content, ...page);
}

const sampleMission = missions.find((mission) => mission.status === "open");
if (sampleMission) {
  for (const [nickname, points, kind] of [
    ["すみれ", 10n, "free"],
    ["Luna", 14n, "paid"],
    ["こはく", 6n, "free"]
  ]) {
    const id = nickname.normalize("NFKC").toLowerCase();
    accounts.set(id, { id, nickname });
    addVote({ accountId: id, finalistId: "01", missionId: sampleMission.id, kind, points });
  }
}

window.addEventListener("hashchange", () => {
  notice = "";
  render();
  if (location.hash !== "#main-content") window.scrollTo(0, 0);
});

document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("main-content").focus();
});

render();