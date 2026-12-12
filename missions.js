// File: missions.js

"use strict";

window.CMQ_REGISTERED_MEMBERS = 11776;

window.CMQ_MISSIONS = [
  {
    id: "cute",
    category: "かわいい",
    title: "初デートのコーデ",
    description: "最初の待ち合わせに、何を着ていく？ ５人が選んだ場所で、全身の着こなしと、相手に気づいた瞬間を２枚で届けます。",
    status: "closed",
    entries: {
      "01": {
        title: "喫茶店の窓側席",
        photos: ["先に席を取っておく", "カメラを置く"]
      },
      "02": {
        title: "駅前広場の時計台",
        photos: ["時間どおりに着いた人", "笑うつもりはなかった"]
      },
      "03": {
        title: "公園の花壇前",
        photos: ["自分で直した服で出かける", "ブローチに気づいてもらえた"]
      },
      "04": {
        title: "バス通り沿いのカフェ",
        photos: ["店に入る前", "相手を見つけた直後"]
      },
      "05": {
        title: "旧劇場のチケット窓口",
        photos: ["始まる前の劇場で", "窓の向こうを指さす"]
      }
    },
    finalizedPoints: {
      "01": 5400,
      "02": 12400,
      "03": 14600,
      "04": 7200,
      "05": 16400
    }
  },
  {
    id: "cool",
    category: "クール",
    title: "クール",
    description: "第２ミッションの投票は終了しました。一般投票１位は一ノ瀬凛、２位は花宮結衣、３位は水瀬葵。下の投票結果には課金票も含まれます。",
    status: "closed",
    entries: {
      "01": {
        title: "ガラス越しではなく",
        photos: ["閉館した映画館の前", "顔を戻さず、目だけを戻す"]
      },
      "02": {
        title: "一拍目の前",
        photos: ["動く前の静止", "振り向いた先にレンズ"]
      },
      "03": {
        title: "工房で見せる、凛とした笑顔",
        photos: ["工房の入り口で迎える", "袖口から顔を上げて笑う"]
      },
      "04": {
        title: "帰り道を知っている",
        photos: ["夕方のアーケード", "交差点の向こうを見る"]
      },
      "05": {
        title: "窓の外に立つ",
        photos: ["窓枠の中心を外す", "こちら側にいる人"]
      }
    },
    finalizedPoints: {
      "01": 8679,
      "02": 31084,
      "03": 30217,
      "04": 29461,
      "05": 8816
    },
    finalizedPaidPoints: {
      "01": 400,
      "02": 0,
      "03": 0,
      "04": 0,
      "05": 0
    },
    publicPaidSupporters: {
      "01": [
        {
          nickname: "ねこじた@自由",
          points: 300
        },
        {
          nickname: "ももん",
          points: 100
        }
      ]
    }
  },
  {
    id: "sexy",
    category: "セクシー",
    status: "upcoming"
  },
  {
    id: "gap",
    category: "ギャップ",
    status: "upcoming"
  },
  {
    id: "original",
    category: "個性",
    status: "upcoming"
  },
  {
    id: "swimwear",
    category: "水着",
    status: "upcoming"
  }
];