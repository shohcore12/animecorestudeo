// ============================================================
// ANIMECORE STUDIO
// SCRIPT.JS — 1-QISM
// ASOSIY SOZLAMALAR + ANIME MA'LUMOTLARI
// ============================================================

"use strict";


// ============================================================
// SITE CONFIG
// ============================================================

const SITE_CONFIG = {
  heroImage: "photo_2026-07-11_16-47-36.jpg",

  introVideo: "video_2026-07-11_16-47-57.mp4",

  introMaxSeconds: 19,

  introOncePerSession: true,

  musicTracks: [
    {
      src: "Soviet_WW2_Song_-_Dark_is_the_Night_77376859.mp3"
    }
  ]
};


// ============================================================
// ANIME DATA
// ============================================================

const ANIME_DATA = [
  {
    id: "zulmat-farzandi",

    title: "Zulmat Farzandi",

    jp: "闇の子 — Yami no Ko",

    kanji: "闇",

    hue: 270,

    genres: [
      "fantasy",
      "action"
    ],

    genreLabel: "Fantaziya · Jangari",

    year: 2023,

    status: "Yakunlangan",

    rating: "8.7",

    badge: null,

    synopsis:
      "Zulmat qa'ridan kelib chiqqan bolaning insonlar dunyosida o'z o'rnini topish va taqdiri bilan yuzma-yuz kelish hikoyasi.",

    seasons: [
      {
        name: "Fasl",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "https://streamable.com/e/famy2u?"
          },

          {
            num: 2,
            title: "2-qism",
            src: "https://ok.ru/videoembed/16064085166686"
          },

          {
            num: 3,
            title: "3-qism",
            src: "@AniDonUz.mp4"
          },

          {
            num: 4,
            title: "4-qism",
            src: "@AniDonUz (2).mp4"
          },

          {
            num: 5,
            title: "5-qism",
            src: "@AniDonUz (3).mp4"
          },

          {
            num: 6,
            title: "6-qism",
            src: "@AniDonUz (4).mp4"
          },

          {
            num: 7,
            title: "7-qism",
            src: "7-qism.mp4"
          },

          {
            num: 8,
            title: "8-qism",
            src: "@AniDonUz (7).mp4"
          },

          {
            num: 9,
            title: "9-qism",
            src: "@AniDonUz (8).mp4"
          },

          {
            num: 10,
            title: "10-qism",
            src: "@AniDonUz (9).mp4"
          },

          {
            num: 11,
            title: "11-qism",
            src: "@AniDonUz (10).mp4"
          },

          {
            num: 12,
            title: "12-qism",
            src: "@AniDonUz (11).mp4"
          },

          {
            num: 13,
            title: "13-qism",
            src: "@AniDonUz (13).mp4"
          },

          {
            num: 14,
            title: "14-qism",
            src: "@AniDonUz (12).mp4"
          },

          {
            num: 15,
            title: "15-qism",
            src: "@AniDonUz (14).mp4"
          },

          {
            num: 16,
            title: "16-qism",
            src: "@AniDonUz (15).mp4"
          },

          {
            num: 17,
            title: "17-qism",
            src: "@AniDonUz (16).mp4"
          },

          {
            num: 18,
            title: "18-qism",
            src: "@AniDonUz (17).mp4"
          },

          {
            num: 19,
            title: "19-qism",
            src: "@AniDonUz (18).mp4"
          },

          {
            num: 20,
            title: "20-qism",
            src: "@AniDonUz (19).mp4"
          },

          {
            num: 21,
            title: "21-qism",
            src: "@AniDonUz (20).mp4"
          },

          {
            num: 22,
            title: "22-qism",
            src: "@AniDonUz (23).mp4"
          },

          {
            num: 23,
            title: "23-qism",
            src: "@AniDonUz (21).mp4"
          },

          {
            num: 24,
            title: "24-qism",
            src: "@AniDonUz (22).mp4"
          }
        ]
      }
    ],

    poster: "photo_2026-07-12_23-33-01.jpg",

    hasCharacters: false
  },


  // ==========================================================
  // YUGURENI ABADIYLIGI
  // ==========================================================

  {
    id: "yugureni-abadiyligi",

    title: "Yugureni Abadiyligi",

    jp: "夕暮れの永遠 — Yūgure no Eien",

    kanji: "夕",

    hue: 25,

    genres: [
      "drama",
      "fantasy"
    ],

    genreLabel: "Drama · Fantaziya",

    year: 2022,

    status: "Yakunlangan",

    rating: "8.5",

    badge: null,

    synopsis:
      "Kunbotarda muzlab qolgan olam va u yerda abadiylikni izlayotgan qahramon haqidagi qisqa, ammo chuqur hikoya.",

    seasons: [
      {
        name: "Fasl",

        episodes: [
          {
            num: 0,
            title: "0-qism",
            src: "@AniDonUz (24).mp4"
          },

          {
            num: 1,
            title: "1-qism",
            src: "https://shoakem077.wistia.com/s/uq6dg1vmuxau9j3"
          },

          {
            num: 2,
            title: "2-qism",
            src: "video_2026-06-28_09-12-12.mp4"
          },

          {
            num: 3,
            title: "3-qism",
            src: "video_2026-06-28_09-12-18.mp4"
          },

          {
            num: 4,
            title: "4-qism",
            src: "video.mp4"
          },

          {
            num: 5,
            title: "5-qism",
            src: "video (2).mp4"
          },

          {
            num: 6,
            title: "6-qism",
            src: "@AniDonUz (26).mp4"
          },

          {
            num: 7,
            title: "7-qism",
            src: "@AniDonUz (27).mp4"
          },

          {
            num: 8,
            title: "8-qism",
            src: "@AniDonUz (28).mp4"
          },

          {
            num: 9,
            title: "9-qism",
            src: "@AniDonUz (29).mp4"
          },

          {
            num: 10,
            title: "10-qism",
            src: "@AniDonUz (30).mp4"
          },

          {
            num: 11,
            title: "11-qism",
            src: "@AniDonUz (32).mp4"
          },

          {
            num: 12,
            title: "12-qism",
            src: "@AniDonUz (31).mp4"
          }
        ]
      }
    ],

    poster: "OIP (7).webp",

    hasCharacters: false
  },


  // ==========================================================
  // YOLG'IZLIKDA DARAJA KO'TARISH
  // ==========================================================

  {
    id: "yolgizlikda-daraja-kotarish",

    title: "Yolg'izlikda Daraja Ko'tarish",

    jp: "俺だけレベルアップな件 — Solo Leveling",

    kanji: "級",

    hue: 250,

    genres: [
      "action",
      "fantasy"
    ],

    genreLabel: "Jangari · Fantaziya",

    year: 2024,

    status: "Davom etmoqda",

    rating: "9.3",

    badge: "HOT",

    synopsis:
      "Eng zaif ovchi bo'lgan Jin-Vu, sirli tizim orqali cheksiz kuchayish imkoniyatiga ega bo'ladi va yolg'iz o'zi eng kuchli ovchiga aylanadi.",

    seasons: [
      {
        name: "1-fasl",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "solo leviling 1-qism.mp4"
          },

          {
            num: 2,
            title: "2-qism",
            src: "solo leviling 2-qism.mp4"
          },

          {
            num: 3,
            title: "3-qism",
            src: "solo leviling 3-qism.mp4"
          },

          {
            num: 4,
            title: "4-qism",
            src: "solo leviling 4-qism.mp4"
          },

          {
            num: 5,
            title: "5-qism",
            src: "solo leviling 5-qism.mp4"
          },

          {
            num: 6,
            title: "6-qism",
            src: "solo leviling 6-qism.mp4"
          },

          {
            num: 7,
            title: "7-qism",
            src: "solo leviling 7-qism.mp4"
          },

          {
            num: 8,
            title: "8-qism",
            src: "solo leviling 8-qism.mp4"
          },

          {
            num: 9,
            title: "9-qism",
            src: "solo leviling 9-qism.mp4"
          },

          {
            num: 10,
            title: "10-qism",
            src: "solo leviling 10-qism.mp4"
          },

          {
            num: 11,
            title: "11-qism",
            src: "solo leviling 11-qism.mp4"
          },

          {
            num: 12,
            title: "12-qism",
            src: "solo leviling 12-qism.mp4"
          }
        ]
      },

      {
        name: "2-fasl",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "solo lefiling 2-fasl 1-qism.mp4"
          },

          {
            num: 2,
            title: "2-qism",
            src: "solo lefiling 2-fasl 2-qism.mp4"
          },

          {
            num: 3,
            title: "3-qism",
            src: "solo lefiling 2-fasl 3-qism.mp4"
          },

          {
            num: 4,
            title: "4-qism",
            src: "solo lefiling 2-fasl 4-qism.mp4"
          },

          {
            num: 5,
            title: "5-qism",
            src: "solo lefiling 2-fasl 5-qism.mp4"
          },

          {
            num: 6,
            title: "6-qism",
            src: "solo lefiling 2-fasl 6-qism.mp4"
          },

          {
            num: 7,
            title: "7-qism",
            src: "solo lefiling 2-fasl 7-qism.mp4"
          },

          {
            num: 8,
            title: "8-qism",
            src: "solo lefiling 2-fasl 8-qism.mp4"
          },

          {
            num: 9,
            title: "9-qism",
            src: "solo lefiling 2-fasl 9-qism.mp4"
          },

          {
            num: 10,
            title: "10-qism",
            src: "solo lefiling 2-fasl 10-qism.mp4"
          },

          {
            num: 11,
            title: "11-qism",
            src: "solo lefiling 2-fasl 11-qism.mp4"
          },

          {
            num: 12,
            title: "12-qism",
            src: "solo lefiling 2-fasl 12-qism.mp4"
          },

          {
            num: 13,
            title: "13-qism",
            src: "solo lefiling 2-fasl 13-qism.mp4"
          }
        ]
      }
    ],

    poster: "solo-leveling.gif",

    hasCharacters: false
  },


  // ==========================================================
  // TAMAKO SEVGI HIKOYASI
  // ==========================================================

  {
    id: "tamako-sevgi-hikoyasi",

    title: "Tamako Sevgi Hikoyasi",

    jp: "たまこラブストーリー — Tamako Love Story",

    kanji: "恋",

    hue: 340,

    genres: [
      "romance",
      "drama"
    ],

    genreLabel: "Romantika · Drama",

    year: 2014,

    status: "Film",

    rating: "8.4",

    badge: null,

    synopsis:
      "Bozor ko'chasida o'sgan Tamako va bolalikdan do'sti Mochizo o'rtasidagi nozik, samimiy sevgi hikoyasi.",

    seasons: [
      {
        name: "Film",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "tamako-sevgi-hikoyasi.mp4"
          }
        ]
      }
    ],

    poster: "Anime-Гифки-Anime-Tamako-Love-Story-Tamako-Market-1846936.gif",

    hasCharacters: false
  },


  // ==========================================================
  // TABIAT FARZANDI
  // ==========================================================

  {
    id: "tabiat-farzandi",

    title: "Tabiat Farzandi",

    jp: "自然の子 — Shizen no Ko",

    kanji: "然",

    hue: 140,

    genres: [
      "adventure",
      "drama"
    ],

    genreLabel: "Sarguzasht · Drama",

    year: 2021,

    status: "Film",

    rating: "8.2",

    badge: null,

    synopsis:
      "Tabiat bilan tenglashib yashagan yosh qahramonning inson dunyosiga qadam qo'yishi haqidagi film.",

    seasons: [
      {
        name: "Film",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "Tabiat farzandi [13+].mp4"
          }
        ]
      }
    ],

    poster: "aniyuki-oshi-no-ko-gif-31.gif",

    hasCharacters: false
  },


  // ==========================================================
  // SUZUME
  // ==========================================================

  {
    id: "suzume",

    title: "Suzume",

    jp: "すずめの戸締まり — Suzume no Tojimari",

    kanji: "扉",

    hue: 200,

    genres: [
      "fantasy",
      "drama"
    ],

    genreLabel: "Fantaziya · Drama",

    year: 2022,

    status: "Film",

    rating: "9.1",

    badge: "HOT",

    synopsis:
      "Yaponiya bo'ylab ochilib qolgan sirli eshiklarni yopib yurgan Suzumening halokat va umid haqidagi sayohati.",

    seasons: [
      {
        name: "Film",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "suzume.mp4"
          }
        ]
      }
    ],

    poster: "tumblr_1baa4faf369ef89cec6d9df6ba5d461e_785755af_540.webp",

    hasCharacters: false
  },


  // ==========================================================
  // QILICH SAN'ATI ONLAYN
  // ==========================================================

  {
    id: "qilich-sanati-onlayn-ordinal-scale",

    title: "Qilich San'ati Onlayn: Ordinal Scale",

    jp: "ソードアート・オンライン -オーディナル・スケール-",

    kanji: "剣",

    hue: 15,

    genres: [
      "scifi",
      "action"
    ],

    genreLabel: "Fantastika · Jangari",

    year: 2017,

    status: "Film",

    rating: "8.6",

    badge: null,

    synopsis:
      "Yangi AR o'yin — Ordinal Scale — orqali haqiqiy dunyoga xavf soluvchi sirni ochish uchun Kirito va do'stlari yana jangga kirishadi.",

    seasons: [
      {
        name: "Film",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "qilich-sanati-onlayn-ordinal-scale.mp4"
          }
        ]
      }
    ],

    poster: "sao-ordinal-scale.gif",

    hasCharacters: false
  },


  // ==========================================================
  // O'LIM DAFTARI
  // ==========================================================

  {
    id: "olim-daftari",

    title: "O'lim Daftari",

    jp: "デスノート — Death Note",

    kanji: "死",

    hue: 0,

    genres: [
      "psychological",
      "drama"
    ],

    genreLabel: "Psixologik · Triller",

    year: 2006,

    status: "Yakunlangan",

    rating: "9.5",

    badge: "HOT",

    synopsis:
      "Qo'liga tushgan daftarga ism yozilgan har bir inson o'ladi — bu qudratni topgan Layt Yagami adolat va vahima orasidagi chegarani kesib o'tadi.",

    seasons: [
      {
        name: "Fasl",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "olim daftari 1-qism.mp4"
          },

          {
            num: 2,
            title: "2-qism",
            src: "olim daftari 2-qism.mp4"
          },

          {
            num: 3,
            title: "3-qism",
            src: "olim daftari 3-qism.mp4"
          },

          {
            num: 4,
            title: "4-qism",
            src: "olim daftari 4-qism.mp4"
          },

          {
            num: 5,
            title: "5-qism",
            src: "olim daftari 5-qism.mp4"
          },

          {
            num: 6,
            title: "6-qism",
            src: "olim daftari 6-qism.mp4"
          },

          {
            num: 7,
            title: "7-qism",
            src: "olim daftari 7-qism.mp4"
          },

          {
            num: 8,
            title: "8-qism",
            src: "olim daftari 8-qism.mp4"
          },

          {
            num: 9,
            title: "9-qism",
            src: "olim daftari 9-qism.mp4"
          },

          {
            num: 10,
            title: "10-qism",
            src: "olim daftari 10-qism.mp4"
          },

          {
            num: 11,
            title: "11-qism",
            src: "olim daftari 11-qism.mp4"
          },

          {
            num: 12,
            title: "12-qism",
            src: "olim daftari 12-qism.mp4"
          },

          {
            num: 13,
            title: "13-qism",
            src: "olim daftari 13-qism.mp4"
          },

          {
            num: 14,
            title: "14-qism",
            src: "olim daftari 14-qism.mp4"
          }
        ]
      }
    ],

    poster: "death-note-light-yagami.gif",

    hasCharacters: false
  },


  // ==========================================================
  // GACHIAKUTA
  // ==========================================================

  {
    id: "gachiakuta",

    title: "Gachiakuta",

    jp: "ガチアクタ",

    kanji: "屑",

    hue: 95,

    genres: [
      "action",
      "fantasy"
    ],

    genreLabel: "Jangari · Fantaziya",

    year: 2025,

    status: "Davom etmoqda",

    rating: "8.3",

    badge: "NEW",

    synopsis:
      "Chiqindilar dunyosiga tashlab yuborilgan Rudo, o'zining haqiqatini va kurash yo'lini topishga urinadi.",

    seasons: [
      {
        name: "Fasl",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "gachiakutura 1-qism.mp4"
          },

          {
            num: 2,
            title: "2-qism",
            src: "gachiakutura 2-qism.mp4"
          },

          {
            num: 3,
            title: "3-qism",
            src: "gachiakutura 3-qism.mp4"
          },

          {
            num: 4,
            title: "4-qism",
            src: "gachiakutura 4-qism.mp4"
          },

          {
            num: 5,
            title: "5-qism",
            src: "gachiakutura 5-qism.mp4"
          },

          {
            num: 6,
            title: "6-qism",
            src: "gachiakutura 6-qism.mp4"
          },

          {
            num: 7,
            title: "7-qism",
            src: "gachiakutura 7-qism.mp4"
          },

          {
            num: 8,
            title: "8-qism",
            src: "gachiakutura 8-qism.mp4"
          },

          {
            num: 9,
            title: "9-qism",
            src: "gachia kutura 9-qism.mp4"
          },

          {
            num: 10,
            title: "10-qism",
            src: ""
          },

          {
            num: 11,
            title: "11-qism",
            src: ""
          },

          {
            num: 12,
            title: "12-qism",
            src: ""
          },

          {
            num: 13,
            title: "13-qism",
            src: ""
          },

          {
            num: 14,
            title: "14-qism",
            src: ""
          },

          {
            num: 15,
            title: "15-qism",
            src: ""
          },

          {
            num: 16,
            title: "16-qism",
            src: ""
          }
        ]
      }
    ],

    poster: "gachiakuta-manga.gif",

    hasCharacters: false
  },


  // ==========================================================
  // DUNYODAGI ENG KUCHLI HUNARMAND
  // ==========================================================

  {
    id: "eng-kuchli-hunarmand",

    title: "Dunyodagi Eng Kuchli Hunarmand",

    jp: "ありふれた職業で世界最強 — Arifureta",

    kanji: "職",

    hue: 205,

    genres: [
      "fantasy",
      "action"
    ],

    genreLabel: "Fantaziya · Jangari",

    year: 2019,

    status: "Yakunlangan",

    rating: "8.0",

    badge: null,

    synopsis:
      "Zaif hunarmandlik qobiliyati bilan boshqa olamga tushib qolgan Xajime, eng zaifdan eng kuchli qahramonga aylanadi.",

    seasons: [
      {
        name: "1-fasl",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "arifureta 1-fasl 1-qism.mp4"
          },

          {
            num: 2,
            title: "2-qism",
            src: "arifureta 1-fasl 2-qism.mp4"
          },

          {
            num: 3,
            title: "3-qism",
            src: "arifureta 1-fasl 3-qism.mp4"
          },

          {
            num: 4,
            title: "4-qism",
            src: "arifureta 1-fasl 4-qism.mp4"
          },

          {
            num: 5,
            title: "5-qism",
            src: "arifureta 1-fasl 5-qism.mp4"
          },

          {
            num: 6,
            title: "6-qism",
            src: "arifureta 1-fasl 6-qism.mp4"
          },

          {
            num: 7,
            title: "7-qism",
            src: "arifureta 1-fasl 7-qism.mp4"
          },

          {
            num: 8,
            title: "8-qism",
            src: "arifureta 1-fasl 8-qism.mp4"
          },

          {
            num: 9,
            title: "9-qism",
            src: "arifureta 1-fasl 9-qism.mp4"
          },

          {
            num: 10,
            title: "10-qism",
            src: "arifureta 1-fasl 10-qism.mp4"
          },

          {
            num: 11,
            title: "11-qism",
            src: "arifureta 1-fasl 11-qism.mp4"
          },

          {
            num: 12,
            title: "12-qism",
            src: "arifureta 1-fasl 12-qism.mp4"
          },

          {
            num: 13,
            title: "13-qism",
            src: "arifureta 1-fasl 13-qism.mp4"
          }
        ]
      },

      {
        name: "2-fasl",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: ""
          },

          {
            num: 2,
            title: "2-qism",
            src: ""
          },

          {
            num: 3,
            title: "3-qism",
            src: ""
          },

          {
            num: 4,
            title: "4-qism",
            src: ""
          },

          {
            num: 5,
            title: "5-qism",
            src: ""
          },

          {
            num: 6,
            title: "6-qism",
            src: ""
          },

          {
            num: 7,
            title: "7-qism",
            src: ""
          },

          {
            num: 8,
            title: "8-qism",
            src: ""
          },

          {
            num: 9,
            title: "9-qism",
            src: ""
          },

          {
            num: 10,
            title: "10-qism",
            src: ""
          },

          {
            num: 11,
            title: "11-qism",
            src: ""
          },

          {
            num: 12,
            title: "12-qism",
            src: ""
          }
        ]
      }
    ],

    poster: "arifureta-shokugyou-de-sekaisaikyou-平凡職業.gif",

    hasCharacters: false
  },


  // ==========================================================
  // ARRA ODAM
  // ==========================================================

  {
    id: "arra-odam",

    title: "Arra Odam",

    jp: "チェンソーマン — Chainsaw Man",

    kanji: "鋸",

    hue: 350,

    genres: [
      "action",
      "fantasy"
    ],

    genreLabel: "Jangari · Dahshat",

    year: 2022,

    status: "Yakunlangan",

    rating: "8.9",

    badge: "HOT",

    synopsis:
      "Qarzlarga botgan Denji, shaytoni Pochita bilan birlashib, Arra Odamga aylanadi va Davlat Xavfsizligi tarkibida shaytonlarga qarshi kurashadi.",

    seasons: [
      {
        name: "1-fasl",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "ARRA-ODAM {1-qism} [anibla.uz].mp4"
          },

          {
            num: 2,
            title: "2-qism",
            src: "ARRA-ODAM {2-qism} [anibla.uz].mp4"
          },

          {
            num: 3,
            title: "3-qism",
            src: "ARRA-ODAM {3-qism} [anibla.uz].mp4"
          },

          {
            num: 4,
            title: "4-qism",
            src: "ARRA-ODAM {4-qism} [anibla.uz].mp4"
          },

          {
            num: 5,
            title: "5-qism",
            src: "ARRA-ODAM {5-qism} [anibla.uz].mp4"
          },

          {
            num: 6,
            title: "6-qism",
            src: "ARRA-ODAM {6-qism} [anibla.uz].mp4"
          },

          {
            num: 7,
            title: "7-qism",
            src: "ARRA-ODAM {7-qism} [anibla.uz].mp4"
          },

          {
            num: 8,
            title: "8-qism",
            src: "Arra-odam [17+].mp4"
          },

          {
            num: 9,
            title: "9-qism",
            src: "ARRA-ODAM {9-qism} [anibla.uz].mp4"
          },

          {
            num: 10,
            title: "10-qism",
            src: "ARRA-ODAM {10-qism} [anibla.uz].mp4"
          },

          {
            num: 11,
            title: "11-qism",
            src: "ARRA-ODAM {11-qism} [anibla.uz].mp4"
          },

          {
            num: 12,
            title: "12-qism",
            src: "ARRA-ODAM {12-qism} [anibla.uz].mp4"
          }
        ]
      },

      {
        name: "2-fasl",

        episodes: [
          {
            num: 1,
            title: "1-qism",
            src: "Arra odam.mp4"
          }
        ]
      }
    ],

    poster: "222812.gif",

    hasCharacters: true
  }
];


// ============================================================
// 1-QISM TUGADI
// ============================================================

// ============================================================
// ANIMECORE STUDIO
// SCRIPT.JS — 2-QISM
// CHARACTERS + GENRES + YORDAMCHI FUNKSIYALAR
// ============================================================


// ============================================================
// CHARACTERS BY ANIME
// ============================================================

const CHARACTERS_BY_ANIME = {

  "zulmat-farzandi": [
    {
      id: "shiki",
      name: "Shiki",
      avatar: "4fa1adebf4884afcf4c0dbd3e96141fa.jpg"
    },
    {
      id: "mudano",
      name: "Mudano",
      avatar: "00b5660b315f6eb4ab3a8bf3e2c71b7b.jpg"
    }
  ],

  "yugureni-abadiyligi": [
    {
      id: "yuki",
      name: "Yuki",
      avatar: ""
    },
    {
      id: "kaze",
      name: "Kaze",
      avatar: ""
    },
    {
      id: "rin",
      name: "Rin",
      avatar: ""
    },
    {
      id: "sora",
      name: "Sora",
      avatar: ""
    },
    {
      id: "tsuki",
      name: "Tsuki",
      avatar: ""
    }
  ],

  "yolgizlikda-daraja-kotarish": [
    {
      id: "jinvu",
      name: "Jinvu",
      avatar: ""
    },
    {
      id: "xeyin",
      name: "Xeyin",
      avatar: ""
    },
    {
      id: "jinchul",
      name: "Jinchul",
      avatar: ""
    },
    {
      id: "yunxo",
      name: "Yunxo",
      avatar: ""
    },
    {
      id: "andre",
      name: "Andre",
      avatar: ""
    }
  ],

  "tamako-sevgi-hikoyasi": [
    {
      id: "tamako",
      name: "Tamako",
      avatar: ""
    },
    {
      id: "mochizo",
      name: "Mochizo",
      avatar: ""
    },
    {
      id: "kanna",
      name: "Kanna",
      avatar: ""
    },
    {
      id: "dela",
      name: "Dela",
      avatar: ""
    },
    {
      id: "choy",
      name: "Choy",
      avatar: ""
    }
  ],

  "tabiat-farzandi": [
    {
      id: "rin",
      name: "Rin",
      avatar: ""
    },
    {
      id: "kaze",
      name: "Kaze",
      avatar: ""
    },
    {
      id: "mori",
      name: "Mori",
      avatar: ""
    },
    {
      id: "tsuki",
      name: "Tsuki",
      avatar: ""
    },
    {
      id: "hotaru",
      name: "Hotaru",
      avatar: ""
    }
  ],

  "suzume": [
    {
      id: "suzume",
      name: "Suzume",
      avatar: ""
    },
    {
      id: "souta",
      name: "Souta",
      avatar: ""
    },
    {
      id: "daijin",
      name: "Daijin",
      avatar: ""
    },
    {
      id: "serizava",
      name: "Serizava",
      avatar: ""
    },
    {
      id: "tamaki",
      name: "Tamaki",
      avatar: ""
    }
  ],

  "qilich-sanati-onlayn-ordinal-scale": [
    {
      id: "kirito",
      name: "Kirito",
      avatar: ""
    },
    {
      id: "asuna",
      name: "Asuna",
      avatar: ""
    },
    {
      id: "eiji",
      name: "Eiji",
      avatar: ""
    },
    {
      id: "yuna",
      name: "Yuna",
      avatar: ""
    },
    {
      id: "kleyn",
      name: "Kleyn",
      avatar: ""
    }
  ],

  "olim-daftari": [
    {
      id: "layt",
      name: "Layt",
      avatar: ""
    },
    {
      id: "el",
      name: "El",
      avatar: ""
    },
    {
      id: "misa",
      name: "Misa",
      avatar: ""
    },
    {
      id: "ryuk",
      name: "Ryuk",
      avatar: ""
    },
    {
      id: "nir",
      name: "Nir",
      avatar: ""
    }
  ],

  "gachiakuta": [
    {
      id: "rudo",
      name: "Rudo",
      avatar: "fb36d9f30e116798ce925a169bcc424f.jpg"
    },
    {
      id: "enjin",
      name: "Enjin",
      avatar: ""
    },
    {
      id: "zanka",
      name: "Zanka",
      avatar: ""
    },
    {
      id: "riguto",
      name: "Riguto",
      avatar: ""
    },
    {
      id: "xakuri",
      name: "Xakuri",
      avatar: ""
    }
  ],

  "eng-kuchli-hunarmand": [
    {
      id: "xajime",
      name: "Xajime",
      avatar: ""
    },
    {
      id: "yue",
      name: "Yue",
      avatar: ""
    },
    {
      id: "shia",
      name: "Shia",
      avatar: ""
    },
    {
      id: "kaori",
      name: "Kaori",
      avatar: ""
    },
    {
      id: "tio",
      name: "Tio",
      avatar: ""
    }
  ],

  "arra-odam": [
    {
      id: "denji",
      name: "Denji",
      avatar: "b7040e39730f95576874cde30fe4ac46.jpg"
    },
    {
      id: "makima",
      name: "Makima",
      avatar: "4322f1f8580c078af5442cf9c56b1e0e.jpg"
    },
    {
      id: "reze",
      name: "Reze",
      avatar: "fc26314228565349131a6024ef9ea6da.jpg"
    },
    {
      id: "pover",
      name: "Pover",
      avatar: "1ee58a14f9d0883b3c8dae10a1e3d2d2.jpg"
    },
    {
      id: "aki",
      name: "Aki",
      avatar: "b38a3bb40dd8f3377ebb1aca6ac4b5d1.jpg"
    }
  ]
};


// ============================================================
// GENRES
// ============================================================

const GENRES = [
  {
    key: "all",
    label: "Barchasi"
  },

  {
    key: "action",
    label: "Jangari"
  },

  {
    key: "fantasy",
    label: "Fantaziya"
  },

  {
    key: "scifi",
    label: "Fantastika"
  },

  {
    key: "drama",
    label: "Drama"
  },

  {
    key: "romance",
    label: "Romantika"
  },

  {
    key: "adventure",
    label: "Sarguzasht"
  },

  {
    key: "psychological",
    label: "Psixologik"
  }
];


// ============================================================
// UMUMIY YORDAMCHI FUNKSIYALAR
// ============================================================

function totalEpisodes(anime) {
  if (!anime || !Array.isArray(anime.seasons)) {
    return 0;
  }

  return anime.seasons.reduce(
    (sum, season) => sum + season.episodes.length,
    0
  );
}


function seasonCount(anime) {
  if (!anime || !Array.isArray(anime.seasons)) {
    return 0;
  }

  return anime.seasons.length;
}


function safeLocalGet(key) {
  try {
    const value = localStorage.getItem(key);

    if (!value) {
      return null;
    }

    return JSON.parse(value);

  } catch (error) {
    console.warn("localStorage o'qishda xatolik:", error);
    return null;
  }
}


function safeLocalSet(key, value) {
  try {
    localStorage.setItem(
      key,
      JSON.stringify(value)
    );

  } catch (error) {
    console.warn("localStorage yozishda xatolik:", error);
  }
}


function safeLocalRemove(key) {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.warn("localStorage o'chirishda xatolik:", error);
  }
}


// ============================================================
// TEMA
// ============================================================

function applyTheme(theme) {

  const selectedTheme =
    theme === "light"
      ? "light"
      : "dark";

  document.documentElement.setAttribute(
    "data-theme",
    selectedTheme
  );

  const button =
    document.getElementById("themeToggle");

  if (button) {

    button.textContent =
      selectedTheme === "light"
        ? "☾"
        : "☀";
  }

  safeLocalSet(
    "animecore-theme",
    selectedTheme
  );
}


function initTheme() {

  const savedTheme =
    safeLocalGet("animecore-theme");

  applyTheme(
    savedTheme === "light"
      ? "light"
      : "dark"
  );

  const button =
    document.getElementById("themeToggle");

  if (!button) {
    return;
  }

  button.addEventListener(
    "click",
    () => {

      const currentTheme =
        document.documentElement
          .getAttribute("data-theme");

      applyTheme(
        currentTheme === "light"
          ? "dark"
          : "light"
      );
    }
  );
}


// ============================================================
// HERO REVEAL
// ============================================================

function revealHeroContent() {

  const elements =
    document.querySelectorAll(".reveal-up");

  elements.forEach(element => {

    requestAnimationFrame(() => {

      element.classList.add("in");

    });

  });
}


// ============================================================
// INTRO YASHIRISH
// ============================================================

function hideIntro(overlay) {

  if (!overlay) {

    revealHeroContent();

    return;
  }

  overlay.classList.add("hide");

  revealHeroContent();

  setTimeout(() => {

    overlay.remove();

  }, 950);
}


// ============================================================
// INTRO VIDEO
// ============================================================
function initIntro() {
  const overlay = document.getElementById("introOverlay");

  // Intro elementi bo'lmasa, saytni normal ochamiz
  if (!overlay) {
    revealHeroContent();
    return;
  }

  // SITE_CONFIG mavjud bo'lmasa ham sayt qotib qolmasin
  const config =
    typeof SITE_CONFIG !== "undefined"
      ? SITE_CONFIG
      : {};

  const introVideo =
    typeof config.introVideo === "string"
      ? config.introVideo.trim()
      : "";

  const introOnce =
    config.introOncePerSession !== false;

  const introMaxSeconds =
    Number(config.introMaxSeconds) > 0
      ? Number(config.introMaxSeconds)
      : 8;

  // Intro video sozlanmagan bo'lsa
  if (!introVideo) {
    hideIntro(overlay);
    return;
  }

  let alreadySeen = false;

  try {
    alreadySeen =
      introOnce &&
      sessionStorage.getItem("animecore-intro-seen") === "1";
  } catch (error) {
    console.warn("sessionStorage ishlamadi:", error);
  }

  if (alreadySeen) {
    hideIntro(overlay);
    return;
  }

  try {
    sessionStorage.setItem(
      "animecore-intro-seen",
      "1"
    );
  } catch (error) {
    console.warn("sessionStorage yozilmadi:", error);
  }

  const video =
    document.getElementById("introVideo");

  const soundHint =
    document.getElementById("introSoundHint");

  const skipButton =
    document.getElementById("introSkip");

  // Video elementi bo'lmasa ham intro saytni bloklamasin
  if (!video) {
    hideIntro(overlay);
    return;
  }

  let finished = false;

  function finishIntro() {
    if (finished) return;

    finished = true;

    hideIntro(overlay);
  }

  // Video manzilini beramiz
  video.src = introVideo;

  // Ovozli autoplay bloklanishi mumkin
  video.muted = false;

  const playPromise =
    video.play();

  if (playPromise) {

    playPromise.catch(() => {

      video.muted = true;

      video.play().catch(() => {});

      if (soundHint) {
        soundHint.classList.add("show");
      }

      const unmute = () => {

        video.muted = false;

        if (soundHint) {
          soundHint.classList.remove("show");
        }

        overlay.removeEventListener(
          "click",
          unmute
        );
      };

      overlay.addEventListener(
        "click",
        unmute
      );

    });

  }

  // Video tugasa
  video.addEventListener(
    "ended",
    finishIntro
  );

  // Video xato bersa
  video.addEventListener(
    "error",
    finishIntro
  );

  // Eng muhim qism:
  // SKIP tugmasi doim ishlaydi
  if (skipButton) {

    skipButton.onclick = function(event) {

      event.preventDefault();
      event.stopPropagation();

      finishIntro();

    };

  }

  // Video juda uzoq qolib ketmasin
  setTimeout(
    finishIntro,
    introMaxSeconds * 1000
  );
}
  video.src =
    SITE_CONFIG.introVideo;

  video.muted = false;


  video.play().catch(() => {

    video.muted = true;

    video.play().catch(() => {});


    if (soundHint) {
      soundHint.classList.add("show");
    }


    const unmuteOnce = () => {

      video.muted = false;

      if (soundHint) {
        soundHint.classList.remove("show");
      }

      overlay.removeEventListener(
        "click",
        unmuteOnce
      );
    };


    overlay.addEventListener(
      "click",
      unmuteOnce
    );

  });


  let finished = false;


  const finish = () => {

    if (finished) {
      return;
    }

    finished = true;

    hideIntro(overlay);

  };


  video.addEventListener(
    "ended",
    finish
  );


  video.addEventListener(
    "error",
    finish
  );


  setTimeout(
    finish,
    SITE_CONFIG.introMaxSeconds * 1000
  );


  const skipButton =
    document.getElementById("introSkip");


  if (skipButton) {

    skipButton.addEventListener(
      "click",
      (event) => {

        event.stopPropagation();

        finish();

      }
    );

  }
}


// ============================================================
// 2-QISM TUGADI
// ============================================================
// ============================================================
// ANIMECORE STUDIO
// SCRIPT.JS — 3-QISM
// VIDEO PLAYER
// ============================================================


// ============================================================
// PLAYER HOLATLARI
// ============================================================

const playerState = {
  animeId: null,
  seasonIndex: 0,
  episodeIndex: 0,
  currentSource: "",
  currentType: "empty"
};


// ============================================================
// VIDEO MANBASINI ANIQLASH
// ============================================================

function detectVideoType(src) {

  if (!src || typeof src !== "string") {
    return "empty";
  }

  const url = src.trim().toLowerCase();


  // Streamable
  if (
    url.includes("streamable.com/")
  ) {
    return "streamable";
  }


  // OK.ru
  if (
    url.includes("ok.ru/videoembed") ||
    url.includes("ok.ru/video/")
  ) {
    return "okru";
  }


  // Wistia
  if (
    url.includes("wistia.com") ||
    url.includes("wistia.net")
  ) {
    return "wistia";
  }


  // YouTube
  if (
    url.includes("youtube.com/") ||
    url.includes("youtu.be/")
  ) {
    return "youtube";
  }


  // Vimeo
  if (
    url.includes("vimeo.com/")
  ) {
    return "vimeo";
  }


  // Oddiy video fayllar
  if (
    /\.(mp4|webm|ogg|mov|m4v)(\?.*)?$/.test(url)
  ) {
    return "html5";
  }


  // Agar http/https bo'lsa,
  // embed sifatida ko'ramiz
  if (
    url.startsWith("http://") ||
    url.startsWith("https://")
  ) {
    return "iframe";
  }


  // Lokal fayl
  return "html5";
}


// ============================================================
// PLAYER ELEMENTLARINI OLISH
// ============================================================

function getPlayerElements() {

  return {
    frame: document.getElementById("playerFrame"),
    video: document.getElementById("mainVideo"),
    empty: document.getElementById("playerEmpty"),
    error: document.getElementById("playerError"),
    retry: document.getElementById("retryBtn")
  };

}


// ============================================================
// PLAYERNI TOZALASH
// ============================================================

function clearPlayer() {

  const {
    frame,
    video,
    empty,
    error
  } = getPlayerElements();


  if (video) {

    try {
      video.pause();
    } catch (e) {}

    video.removeAttribute("src");

    video.load();

    video.style.display = "none";
  }


  // Eski iframe bo'lsa o'chiramiz
  if (frame) {

    const oldIframe =
      frame.querySelector(".external-player");

    if (oldIframe) {
      oldIframe.remove();
    }
  }


  if (empty) {
    empty.style.display = "none";
  }


  if (error) {
    error.style.display = "none";
  }

}


// ============================================================
// EMPTY PLAYER
// ============================================================

function showEmptyPlayer(message) {

  const {
    video,
    empty,
    error
  } = getPlayerElements();


  if (video) {
    video.style.display = "none";
  }


  if (error) {
    error.style.display = "none";
  }


  if (empty) {

    empty.style.display = "flex";


    const text =
      empty.querySelector(".player-empty-text");


    if (text && message) {
      text.textContent = message;
    }

    else if (message) {
      empty.textContent = message;
    }

  }

}


// ============================================================
// PLAYER ERROR
// ============================================================

function showPlayerError(message) {

  const {
    video,
    empty,
    error
  } = getPlayerElements();


  if (video) {
    video.style.display = "none";
  }


  if (empty) {
    empty.style.display = "none";
  }


  if (error) {

    error.style.display = "flex";


    const text =
      error.querySelector(".player-error-text");


    if (text && message) {
      text.textContent = message;
    }

    else if (message) {
      error.textContent = message;
    }

  }

}


// ============================================================
// HTML5 VIDEO YUKLASH
// ============================================================

function loadHtml5Video(src) {

  const {
    video,
    empty,
    error
  } = getPlayerElements();


  if (!video) {
    console.error("mainVideo topilmadi.");
    return;
  }


  if (empty) {
    empty.style.display = "none";
  }


  if (error) {
    error.style.display = "none";
  }


  video.style.display = "block";


  video.pause();


  video.removeAttribute("src");


  video.src = src;


  video.load();


  // Video ishlamasa
  video.onerror = () => {

    console.error(
      "Video yuklanmadi:",
      src
    );

    showPlayerError(
      "Videoni yuklashda xatolik yuz berdi."
    );

  };


  // Avtomatik boshlash
  video.play().catch(() => {
    // Brauzer autoplayni bloklashi mumkin.
    // Bu xato hisoblanmaydi.
  });

}


// ============================================================
// IFRAME YARATISH
// ============================================================

function createExternalIframe(src) {

  const frame =
    document.getElementById("playerFrame");


  if (!frame) {
    console.error("playerFrame topilmadi.");
    return null;
  }


  const iframe =
    document.createElement("iframe");


  iframe.className =
    "external-player";


  iframe.src = src;


  iframe.width = "100%";


  iframe.height = "100%";


  iframe.frameBorder = "0";


  iframe.allow =
    "autoplay; fullscreen; encrypted-media; picture-in-picture";


  iframe.allowFullscreen = true;


  iframe.setAttribute(
    "loading",
    "lazy"
  );


  iframe.setAttribute(
    "referrerpolicy",
    "strict-origin-when-cross-origin"
  );


  frame.appendChild(iframe);


  return iframe;

}


// ============================================================
// STREAMABLE
// ============================================================

function loadStreamable(src) {

  const {
    empty,
    error
  } = getPlayerElements();


  if (empty) {
    empty.style.display = "none";
  }


  if (error) {
    error.style.display = "none";
  }


  createExternalIframe(src);

}


// ============================================================
// OK.RU
// ============================================================

function loadOKru(src) {

  const {
    empty,
    error
  } = getPlayerElements();


  if (empty) {
    empty.style.display = "none";
  }


  if (error) {
    error.style.display = "none";
  }


  createExternalIframe(src);

}


// ============================================================
// WISTIA
// ============================================================

function loadWistia(src) {

  const {
    empty,
    error
  } = getPlayerElements();


  if (empty) {
    empty.style.display = "none";
  }


  if (error) {
    error.style.display = "none";
  }


  createExternalIframe(src);

}


// ============================================================
// YOUTUBE
// ============================================================

function loadYouTube(src) {

  let embedUrl = src;


  // youtu.be/ID
  const shortMatch =
    src.match(
      /youtu\.be\/([^?&/]+)/i
    );


  if (shortMatch) {

    embedUrl =
      `https://www.youtube.com/embed/${shortMatch[1]}`;

  }


  // youtube.com/watch?v=ID
  const watchMatch =
    src.match(
      /[?&]v=([^?&]+)/i
    );


  if (watchMatch) {

    embedUrl =
      `https://www.youtube.com/embed/${watchMatch[1]}`;

  }


  createExternalIframe(embedUrl);

}


// ============================================================
// VIMEO
// ============================================================

function loadVimeo(src) {

  let embedUrl = src;


  const match =
    src.match(
      /vimeo\.com\/(?:video\/)?(\d+)/i
    );


  if (match) {

    embedUrl =
      `https://player.vimeo.com/video/${match[1]}`;

  }


  createExternalIframe(embedUrl);

}


// ============================================================
// UMUMIY EMBED
// ============================================================

function loadGenericIframe(src) {

  createExternalIframe(src);

}


// ============================================================
// ASOSIY LOAD EPISODE
// ============================================================
//
// DIQQAT:
// BU FAYLDA FAQAT BIRTA loadEpisode() BO'LADI.
//
// Streamable -> iframe
// OK.ru      -> iframe
// Wistia     -> iframe
// YouTube    -> iframe
// Vimeo      -> iframe
// MP4        -> video
// bosh       -> empty
//
// ============================================================

function loadEpisode(
  seasonIndex,
  episodeIndex
) {

  const animeId =
    playerState.animeId ||
    getAnimeIdFromPage();


  if (!animeId) {

    showPlayerError(
      "Anime aniqlanmadi."
    );

    return;

  }


  const anime =
    ANIME_DATA.find(
      anime => anime.id === animeId
    );


  if (!anime) {

    showPlayerError(
      "Anime topilmadi."
    );

    return;

  }


  const season =
    anime.seasons[seasonIndex];


  if (!season) {

    showPlayerError(
      "Fasl topilmadi."
    );

    return;

  }


  const episode =
    season.episodes[episodeIndex];


  if (!episode) {

    showPlayerError(
      "Qism topilmadi."
    );

    return;

  }


  const src =
    typeof episode.src === "string"
      ? episode.src.trim()
      : "";


  // Player holatini saqlaymiz
  playerState.animeId =
    anime.id;

  playerState.seasonIndex =
    seasonIndex;

  playerState.episodeIndex =
    episodeIndex;

  playerState.currentSource =
    src;


  // Eski playerni tozalash
  clearPlayer();


  // Manba bo'lmasa
  if (!src) {

    playerState.currentType =
      "empty";


    showEmptyPlayer(
      "Bu qism hali yuklanmagan."
    );


    updateEpisodeUI(
      anime,
      seasonIndex,
      episodeIndex
    );


    return;

  }


  // Manba turini aniqlaymiz
  const type =
    detectVideoType(src);


  playerState.currentType =
    type;


  console.log(
    "Anime:",
    anime.title
  );

  console.log(
    "Qism:",
    episode.title
  );

  console.log(
    "Video turi:",
    type
  );

  console.log(
    "Manba:",
    src
  );


  // ==========================================================
  // VIDEO TURIGA QARAB YUKLASH
  // ==========================================================

  switch (type) {

    case "streamable":

      loadStreamable(src);

      break;


    case "okru":

      loadOKru(src);

      break;


    case "wistia":

      loadWistia(src);

      break;


    case "youtube":

      loadYouTube(src);

      break;


    case "vimeo":

      loadVimeo(src);

      break;


    case "iframe":

      loadGenericIframe(src);

      break;


    case "html5":

      loadHtml5Video(src);

      break;


    default:

      showPlayerError(
        "Video manbasi tanilmadi."
      );

      break;

  }


  // Qism UI'sini yangilaymiz
  updateEpisodeUI(
    anime,
    seasonIndex,
    episodeIndex
  );


  // Ko'rilgan qismni saqlaymiz
  saveWatchedEpisode(
    anime.id,
    seasonIndex,
    episodeIndex
  );

}


// ============================================================
// SAHIFADAGI ANIME ID NI OLISH
// ============================================================

function getAnimeIdFromPage() {

  const page =
    document.body.dataset.animeId;


  if (page) {
    return page;
  }


  const url =
    new URL(window.location.href);


  const queryId =
    url.searchParams.get("anime");


  if (queryId) {
    return queryId;
  }


  const path =
    window.location.pathname;


  const match =
    path.match(
      /anime\/([^/]+)/i
    );


  if (match) {
    return match[1];
  }


  return null;

}


// ============================================================
// EPISODE UI YANGILASH
// ============================================================

function updateEpisodeUI(
  anime,
  seasonIndex,
  episodeIndex
) {

  const season =
    anime.seasons[seasonIndex];


  if (!season) {
    return;
  }


  const episode =
    season.episodes[episodeIndex];


  if (!episode) {
    return;
  }


  // Hozirgi qism nomi
  const currentTitle =
    document.getElementById(
      "currentEpisodeTitle"
    );


  if (currentTitle) {

    currentTitle.textContent =
      `${season.name} — ${episode.title}`;

  }


  // Qism tugmalari
  document
    .querySelectorAll(
      "[data-episode-index]"
    )
    .forEach(button => {

      const index =
        Number(
          button.dataset.episodeIndex
        );


      const buttonSeason =
        Number(
          button.dataset.seasonIndex ||
          seasonIndex
        );


      button.classList.toggle(
        "active",
        buttonSeason === seasonIndex &&
        index === episodeIndex
      );

    });

}


// ============================================================
// 3-QISM TUGADI
// ============================================================
