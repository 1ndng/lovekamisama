/* LOVE KAMISAMA：劇情。在 SORT 的「劇情」改；格式見 RIIIIZE 的 js/data.js 註解 */
RIIIZE_ADD({
  "story": [
    {
      "date": "01-01",
      "phase": "morning",
      "scene": "d0101_morning"
    },
    {
      "date": "06-30",
      "phase": "night",
      "scene": "d0630_night"
    }
  ],
  "scenes": {
    "intro_wake": [
      {
        "bg": "phone-dim"
      },
      {
        "text": "跨年夜。午夜的鐘聲一響，大﨑將太郎把十二顆大得離譜的綠葡萄一顆一顆塞進嘴裡。"
      },
      {
        "who": "m1",
        "text": "（一顆一個月……拜託拜託，讓我在畢業以前交到男朋友！）"
      },
      {
        "text": "這個願望，剛好在結緣神的業務範圍裡。於是你被召喚到了人間。"
      }
    ],
    "intro_end": [
      {
        "bg": "phone-dim"
      },
      {
        "text": "六個月的姻緣任務，從今天開始。"
      }
    ],
    "d0101_morning": [
      {
        "text": "（1/1 早上：第一天的劇情。在 SORT 的「劇情」改這裡。）"
      },
      {
        "who": "m1",
        "text": "你、你就是結緣神？"
      },
      {
        "choices": [
          {
            "text": "對，是你的葡萄把我叫來的",
            "effects": {
              "vars": {
                "close": 1
              }
            }
          },
          {
            "text": "……先說好，我不負責保固",
            "effects": {}
          }
        ]
      }
    ],
    "d0630_night": [
      {
        "text": "（6/30 晚上：任務的最後一天。播完進入結局。）"
      },
      {
        "ending": "end"
      }
    ],
    "ending": [
      {
        "text": "（結局的劇情。）"
      }
    ]
  }
});
