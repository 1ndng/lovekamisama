/* =========================================================
 * LOVE KAMISAMA（結緣神的六個月姻緣任務）
 *   程式和 RIIIIZE 一樣；設定的寫法可以參考 RIIIIZE 的 js/data.js 裡的註解
 *   大部分內容都可以在 SORT 改：手機模擬、劇情、月曆、設定
 * ========================================================= */
window.SITE_DATA = {
  "notUpdatedText": "尚未更新",
  "cast": [
    {
      "id": "m1",
      "no": 1,
      "name": "大﨑将太郎",
      "short": "將太郎",
      "emoji": "🧋",
      "birthday": "11-25",
      "activities": [],
      "avatar": "images/cast/m1.jpg"
    },
    {
      "id": "m2",
      "no": 2,
      "name": "宋恩奭",
      "short": "恩奭",
      "emoji": "🪨",
      "birthday": "03-19",
      "activities": [],
      "avatar": "images/cast/m2.jpg"
    },
    {
      "id": "m3",
      "no": 3,
      "name": "鄭成燦",
      "short": "成燦",
      "emoji": "🦌",
      "birthday": "09-13",
      "activities": [],
      "avatar": "images/cast/m3.jpg"
    },
    {
      "id": "m4",
      "no": 4,
      "name": "朴元彬",
      "short": "元彬",
      "emoji": "🎸",
      "birthday": "03-02",
      "activities": [],
      "avatar": "images/cast/m4.jpg"
    },
    {
      "id": "m5",
      "no": 5,
      "name": "李炤熙",
      "short": "炤熙",
      "emoji": "💂",
      "birthday": "11-21",
      "activities": [],
      "avatar": "images/cast/m5.jpg"
    },
    {
      "id": "m6",
      "no": 6,
      "name": "李燦榮",
      "short": "燦榮",
      "emoji": "🦕",
      "birthday": "03-21",
      "activities": [],
      "avatar": "images/cast/m6.jpg"
    }
  ],
  "profiles": {},
  "posters": [],
  "reactions": [],
  "title": { "endAsk": true, "preloadFirst": true,
    "endAskText": "你已經看過結局了。\n重新開始：從頭玩起，CG 圖鑑和劇情回想會保留。\n繼續遊玩：回到剛才的進度。",
    "restartText": "存檔會保留",
    "name": "LOVE KAMISAMA",
    "subtitle": "",
    "credit": "dng",
    "creditBottom": 7.6,
    "bg": "images/ui/title.jpg",
    "fill": true,
    "center": true,
    "stack": true,
    "loadStyle": "glass",
    "btnImg": "images/ui/title-btn.png",
    "btnStart": "開始遊戲",
    "btnLoad": "讀檔",
    "box": {
      "left": 51,
      "top": 40,
      "width": 42,
      "height": 33
    }
  },
  "theme": {
    "skin": "glass",
    "glass": {
      "type": true,
      "unify": true,
      "bg": "#ffffff",
      "alpha": 0.72,
      "frame": { "image": "images/ui/frame-box.png", "w": 900, "h": 540, "slice": [205, 195, 295, 172], "shape": [103, 80, 97, 80], "scale": 2.367 },
      "round": { "image": "images/ui/frame-round.png", "size": 230, "circle": 125 }
    },
    "box": {
      "image": "images/ui/lk-dialog.png?v=2",
      "narration": "images/ui/lk-narration.png?v=2",
      "w": 1500,
      "h": 760,
      "text": { "left": 7, "right": 7, "top": 23, "height": 60 },
      "who": { "left": 4.7, "width": 27.3, "top": 5.3, "height": 14.5 }
    },
    "choice": {
      "image": "images/ui/title-btn.png",
      "w": 501,
      "h": 269,
      "slice": 30,
      "height": 84,
      "wrap": true
    },
    "tools": {
      "style": "glass",
      "bg": "#ffffff"
    }
  },
  "introVideos": {},
  "storyGap": 700,
  "storySpeed": 22,
  "storyBg": "",
  "hub": {
    "hints": false,
    "titleBtn": true,
    "inSettings": ["save", "title"],
    "settingsHide": ["gallery"],
    "replayList": [{"title": "初見委託人", "scene": "op_01"}, {"title": "適合的對象", "scene": "talk_01"}, {"title": "男嘉賓出場", "scene": "school_01"}, {"title": "喜歡或愛", "scene": "talk_02"}, {"title": "深夜談話", "scene": "talk_03"}, {"title": "校慶活動", "scene": "fest", "parts": [[null, "afterparty"]], "seen": ["fest#fest_day", "fest"]}, {"title": "告白・宋恩奭", "scene": "fest", "parts": [["confess_m2", "after_m2"]]}, {"title": "告白・鄭成燦", "scene": "fest", "parts": [["confess_m3", "after_m3"]]}, {"title": "告白・朴元彬", "scene": "fest", "parts": [["confess_m4", "after_m4"]]}, {"title": "告白・李炤熙", "scene": "fest", "parts": [["confess_m5", "after_m5"]]}, {"title": "告白・李燦榮", "scene": "fest", "parts": [["confess_m6", "after_m6"]]}, {"title": "道別", "scene": "fest", "variants": [{"seen": "fest#bond_yes_hi", "parts": [["after_m6", "bond_yes_lo"]]}, {"seen": "fest#bond_yes_lo", "parts": [["after_m6", "bond_yes_hi"], ["bond_yes_lo", "bond_single"]]}, {"seen": "fest#bond_no_hi", "parts": [["after_m6", "bond_yes"], ["bond_single", "bond_no_lo"]]}, {"seen": "fest#bond_no_lo", "parts": [["after_m6", "bond_yes"], ["bond_single", "bond_no_hi"], ["bond_no_lo", "to_end"]]}]}],
    "tasksEnd": "fest_end",
    "gates": [{"id": "postgame", "forever": true, "if": {"any": [{"flag": "fest_end"}, {"flag": "ending_end_m1"}, {"flag": "ending_end_m2"}, {"flag": "ending_end_m3"}, {"flag": "ending_end_m4"}, {"flag": "ending_end_m5"}, {"flag": "ending_end_m6"}]}, "title": "★ 致想全圖鑑/結局收集的人 ★", "lines": ["現在兌換商店的好感度/親密值可無上限兌換了。若達成結局條件，可直接去學校，無須從頭玩。"], "buttons": [{"text": "OK"}]}],
    "endingGrid": true,
    "actDot": true, "formMapDot": true, "phoneDot": true,
    "phoneMusic": false,
    "wishNoTitle": true,
    "closeBelow": true,
    "askBox": true,
    "barNumNear": true, "noPull": true, "fade": 1400, "noneCenter": true,
    "text": { "bday": "", "wishNone": "你什麼都沒聽到。", "map": "打開地圖" },
    "cgGlass": true,
    "talkName": "將太郎",
    "talk": [
      {"text": "嗯嗯，怎麼了~"},
      {"text": "卡咪撒嗎⋯⋯我畢業前真的有機會脫單嗎TT"},
      {"text": "你的光環可以拆卸嗎？"},
      {"text": "你會不會很無聊呀，要不要教你跳舞？"},
      {"text": "別看元彬那樣，他可喜歡我了~", "if": {"flag": "scene_school_01", "not": {"flag": "scene_talk_03"}}},
      {"text": "下次炤熙再未經我同意闖進我房間，你一定要神力欺負他知道嗎！", "if": {"flag": "scene_school_01", "not": {"flag": "scene_talk_03"}}},
      {"text": "燦榮常常讓人誤以為已經跟他交往了呢。", "if": {"flag": "scene_school_01", "not": {"flag": "scene_talk_03"}}},
      {"text": "因為恩奭是個溫柔的人，讓人好想惹他生氣看看哦。", "if": {"flag": "scene_school_01", "not": {"flag": "scene_talk_03"}}},
      {"text": "成燦嗎⋯⋯我沒辦法想像身邊沒有他。", "if": {"flag": "scene_school_01", "not": {"flag": "scene_talk_03"}}},
      {"text": "校慶快到了，好緊張⋯⋯", "if": {"flag": "scene_talk_03", "not": {"flag": "scene_fest"}}},
      {"text": "你要來看我表演嗎？", "if": {"flag": "scene_talk_03", "not": {"flag": "scene_fest"}}},
      {"text": "貓耳跟兔耳哪個比較可愛？⋯⋯沒有要戴的意思！", "if": {"flag": "scene_talk_03", "not": {"flag": "scene_fest"}}},
      {"text": "如果我交到男朋友了，你就會消失嗎？", "if": {"vars": {"close": ">=5"}}},
      {"text": "如果你不在的話，我會很孤單⋯⋯沒事啦嘿嘿。", "if": {"vars": {"close": ">=5"}}}
    ],
    "map": { "image": "images/hub/map.svg", "sheetBelow": true, "sheetH": 168, "shopBtn": "兌換商店", "places": {
      "p1": { "miniScenes": { "run": [{ "id": "dog_p1", "memo": "李炤熙和將太郎從校門口走出來後，我邊汪汪叫邊跑去蹭將太郎的小腿。將太郎蹲下把我抱在懷裡，輕柔地撫摸我；李炤熙在旁邊邊喊著好可愛，邊小心翼翼地摸（戳）我。" }] }, "name": "學校", "x": 25, "y": 17, "text": "男高放肆之處。", "scenes": [ { "id": "school_01", "if": "op_done" }, { "id": "post_fest", "repeat": true, "toHub": true, "form": ["human", "angel"], "if": [{"any": [{"flag": "fest_end"}, {"flag": "ending_end_m1"}, {"flag": "ending_end_m2"}, {"flag": "ending_end_m3"}, {"flag": "ending_end_m4"}, {"flag": "ending_end_m5"}, {"flag": "ending_end_m6"}]}, {"any": [{"aff": {"m2": ">=5"}, "pair": {"m1-m2": ">=6"}, "not": {"seen": ["fest#yes_m2", "fest#no_m2"]}}, {"aff": {"m3": ">=5"}, "pair": {"m1-m3": ">=6"}, "not": {"seen": ["fest#yes_m3", "fest#no_m3"]}}, {"aff": {"m4": ">=5"}, "pair": {"m1-m4": ">=6"}, "not": {"seen": ["fest#yes_m4", "fest#no_m4"]}}, {"aff": {"m5": ">=5"}, "pair": {"m1-m5": ">=6"}, "not": {"seen": ["fest#yes_m5", "fest#no_m5"]}}, {"aff": {"m6": ">=5"}, "pair": {"m1-m6": ">=6"}, "not": {"seen": ["fest#yes_m6", "fest#no_m6"]}}]}] }, { "id": "fest", "toHub": true, "form": ["human", "angel"], "if": {"flag": "scene_talk_03", "any": [{"aff": {"m2": ">=5"}, "pair": {"m1-m2": ">=6"}}, {"aff": {"m3": ">=5"}, "pair": {"m1-m3": ">=6"}}, {"aff": {"m4": ">=5"}, "pair": {"m1-m4": ">=6"}}, {"aff": {"m5": ">=5"}, "pair": {"m1-m5": ">=6"}}, {"aff": {"m6": ">=5"}, "pair": {"m1-m6": ">=6"}}, {"flag": ["t3_m2", "forumc_f1"], "notFlag": ["t1_m2", "fo_m2"]}, {"flag": ["t3_m3", "forumc_f1"], "notFlag": ["t1_m3", "fo_m3"]}, {"flag": ["t3_m4", "forumc_f1"], "notFlag": ["t1_m4", "fo_m4"]}, {"flag": ["t3_m5", "forumc_f1"], "notFlag": ["t1_m5", "fo_m5"]}, {"flag": ["t3_m6", "forumc_f1"], "notFlag": ["t1_m6", "fo_m6"]}]} } ], "bg": "images/bg/courtyard_day.jpg" },
      "p2": { "miniScenes": { "run": [{ "id": "dog_p2", "memo": "在神社吸收神力時，居然看到將太郎獨自一人在祈禱著，嘴裡喃喃自語：「⋯⋯希望卡咪撒嗎和我身邊的人都能幸福。」" }] }, "name": "神社", "x": 75, "y": 17, "bg": "images/bg/shrine_day.jpg", "text": "人外有人，天外有天。" },
      "p3": { "miniScenes": { "run": [{ "id": "dog_p3", "memo": "在公園看到朴元彬和將太郎。我朝著朴元彬汪汪叫，他以喵喵叫回擊，但身體不爭氣地往將太郎身上貼去。將太郎牽著朴元彬離開了。（為了這兩位，我也是犧牲自己當反派狗了⋯⋯）" }] }, "name": "公園", "x": 30, "y": 50, "bg": "images/bg/kiosk_day.jpg", "text": "適合來場溫情且曖昧的巧遇。" },
      "p4": { "miniScenes": { "run": [{ "id": "dog_p4", "memo": "透過落地窗看著店內，看到李燦榮和將太郎在服飾店試衣。他們注意到我後，隔著窗戶跟我玩起比手畫腳。此時此刻此畫面中有三隻狗。" }] }, "name": "商店街", "x": 75, "y": 50, "bg": "images/bg/street_day.jpg", "text": "不會幫將太郎拎包的不是好男人！" },
      "p5": { "miniScenes": { "run": [{ "id": "dog_p5", "memo": "在河堤邊散步時遇到了鄭成燦和將太郎，聽到鄭成燦說：「⋯⋯下次跟燦榮約跑步前，跟我說吧。不，下次你要跑步時先約我吧。」" }] }, "name": "河堤", "x": 28, "y": 84, "bg": "images/bg/bank_day.jpg", "text": "約會聖地。" },
      "p6": { "miniScenes": { "run": [{ "id": "dog_p6", "memo": "在車站外曬太陽時遇到了宋恩奭。他蹲下來，以極為專業的手法把我嚕得很舒服，同時聽到他低聲說：「dog，你能告訴我怎麼做將太郎才會愛上我嗎。」" }] }, "name": "車站", "x": 75, "y": 80, "bg": "images/bg/station.jpg", "text": "就算私奔，也別想逃離神的視線。" },
      "p7": { "name": "委託人所在地", "x": 50, "y": 33, "text": "委託人現在在這裡。", "if": "never_show_on_hub" }
    } },
    "mini": {
      "run": { "form": "dog", "bg": "images/bg/bank_day.jpg", "cost": 15, "max": 3, "cgCost": 5, "storyCard": true, "memo": { "title": "狗狗日記", "place": "地點：", "text": "紀錄：" }, "stat": { "kind": "vars", "id": "close" }, "doneFlag": "run_all", "sceneSlots": 3, "cgs": ["photo1", "photo2", "photo3", "photo4", "photo5", "photo6", "photo8", "photo9", "photo10", "photo11", "photo12", "photo13", "photo14", "photo15", "photo16", "photo17", "photo18", "photo19", "photo20", "photo21"] },
      "hide": { "form": "human", "bg": "images/bg/street_eve.jpg", "npc": "images/hub/m1-walk.png", "npcTurn": "images/hub/m1-turn.png", "onePlace": true, "cgNoWin": true, "cgs": ["follow1", "follow2", "follow3"] },
      "catch": { "form": "angel", "bg": "images/bg/heaven.png", "cost": 15, "max": 3, "doneFlag": "catch_all", "noMaxIf": {"any": [{"flag": "fest_end"}, {"flag": "ending_end_m1"}, {"flag": "ending_end_m2"}, {"flag": "ending_end_m3"}, {"flag": "ending_end_m4"}, {"flag": "ending_end_m5"}, {"flag": "ending_end_m6"}]} },
      "helpMarks": true,
      "text": { "cgGotLine": "{title}（{n}/{max}）", "hideCgLine": "{got}", "catchTop": "接住 ★，不要接到 💧，接到就結束", "catchHelp": "左右拖曳移動天使\n接住 ★，不要接到 💧，接到就結束", "runSheet": " ", "runBest": " " }
    },
    "bg": "images/hub/home.jpg",
    "preBg": "images/wallpaper.jpg",
    "btnImg": "images/ui/title-btn.png",
    "intro": ["op_01"],
    "introCards": [
      { "title": "★ 說明 ★", "lines": [
        "這裡是主畫面，你可以在這裡執行你的委託。",
        "「任務」可以讓你確認目前的進度。"
      ] }
    ],
    "forms": [
      { "id": "human", "name": "人類", "image": "images/hub/form-human.png", "label": "★ 人類 ★", "say": [ { "text": "視間人類的時刻到了。", "when": "phone" }, { "text": "是時候行動了⋯⋯", "when": "map" }, { "text": "人類⋯⋯很有趣⋯⋯" } ],
        "acts": [ { "label": "查看手機", "sub": "訊息・照片・社群", "do": "phone", "open": "phone_open", "closed": "你還無法使用手機。" }, { "label": "打開地圖", "sub": "到處走走・找人", "do": "map" } ] },
      { "id": "dog", "name": "狗", "image": "images/hub/form-dog.png", "open": "dog_open", "lockText": "神力不足", "label": "★ 狗 ★", "say": [ { "text": "汪！出去玩出去玩", "when": "map" }, { "text": "汪汪你想當舔狗還是單身狗。" } ],
        "acts": [ { "label": "打開地圖", "sub": "到處閒晃・找人", "do": "map" } ] },
      { "id": "angel", "name": "天使", "image": "images/hub/form-angel.png", "label": "★ 天使 ★", "say": [ { "text": "將太郎好像欲言又止。", "when": "talk" }, { "text": "好像聽到了誰的聲音⋯⋯", "when": "wish" }, { "text": "在下是！卡咪撒嗎！" } ], "short": "對話・祈願",
        "acts": [ { "label": "與他對話", "sub": "在天界說說話", "do": "scene", "scenes": [ { "id": "talk_01", "if": "op_done" }, { "id": "talk_02", "if": "scene_school_01" }, { "id": "talk_03", "if": { "vars": { "close": ">=4" }, "any": [ { "aff": { "m2": ">=4" }, "pair": { "m1-m2": ">=4" } }, { "aff": { "m3": ">=4" }, "pair": { "m1-m3": ">=4" } }, { "aff": { "m4": ">=4" }, "pair": { "m1-m4": ">=4" } }, { "aff": { "m5": ">=4" }, "pair": { "m1-m5": ">=4" } }, { "aff": { "m6": ">=4" }, "pair": { "m1-m6": ">=4" } } ] } } ], "empty": ["將太郎睡著了。", "將太郎出門了。", "將太郎看了你一眼，沒有理你。", "將太郎在認真練舞中。", "將太郎在死命地趕作業。"] },
                  { "label": "結緣業務", "sub": "傾聽祈願・蒐集祈願", "do": "menu", "side": true, "items": [ { "label": "傾聽祈願", "do": "wish" }, { "label": "蒐集祈願", "do": "catch" } ] } ] }
    ],
    "people": {
      "m1": {
        "sec": "委託人",
        "card": "images/hub/people/m1.jpg",
        "cardY": 26,
        "cardZoom": 64,
        "mem": false,
        "memories": ["dog_p2"],
        "full": "ショウタロウ",
        "tags": "",
        "intro": "",
        "stats": [
          {
            "label": "親近值",
            "max": 8,
            "kind": "vars",
            "id": "close",
            "color": "mint"
          }
        ]
      },
      "m2": {
        "card": "images/hub/people/m2.jpg",
        "cardY": 28,
        "cardZoom": 64,
        "sec": "心動男嘉賓",
        "title": "將太郎 × 恩奭",
        "full": "송은석",
        "tags": "",
        "intro": "",
        "stats": [
          {
            "label": "好感度",
            "max": 7,
            "kind": "aff",
            "id": "m2"
          },
          {
            "label": "親密值",
            "max": 7,
            "kind": "pair",
            "id": "m1-m2",
            "color": "mint"
          }
        ],
        "mem": false,
        "memories": ["dog_p6"]
      },
      "m3": {
        "card": "images/hub/people/m3.jpg",
        "cardY": 13,
        "cardZoom": 64,
        "sec": "心動男嘉賓",
        "title": "將太郎 × 成燦",
        "full": "정성찬",
        "tags": "",
        "intro": "",
        "stats": [
          {
            "label": "好感度",
            "max": 7,
            "kind": "aff",
            "id": "m3"
          },
          {
            "label": "親密值",
            "max": 7,
            "kind": "pair",
            "id": "m1-m3",
            "color": "mint"
          }
        ],
        "mem": false,
        "memories": ["dog_p5"]
      },
      "m4": {
        "card": "images/hub/people/m4.jpg",
        "cardY": 37,
        "cardZoom": 64,
        "sec": "心動男嘉賓",
        "title": "將太郎 × 元彬",
        "full": "박원빈",
        "tags": "",
        "intro": "",
        "stats": [
          {
            "label": "好感度",
            "max": 7,
            "kind": "aff",
            "id": "m4"
          },
          {
            "label": "親密值",
            "max": 7,
            "kind": "pair",
            "id": "m1-m4",
            "color": "mint"
          }
        ],
        "mem": false,
        "memories": ["dog_p3"]
      },
      "m5": {
        "card": "images/hub/people/m5.jpg",
        "cardY": 46,
        "cardZoom": 64,
        "sec": "心動男嘉賓",
        "title": "將太郎 × 炤熙",
        "full": "이소희",
        "tags": "",
        "intro": "",
        "stats": [
          {
            "label": "好感度",
            "max": 7,
            "kind": "aff",
            "id": "m5"
          },
          {
            "label": "親密值",
            "max": 7,
            "kind": "pair",
            "id": "m1-m5",
            "color": "mint"
          }
        ],
        "mem": false,
        "memories": ["dog_p1"]
      },
      "m6": {
        "card": "images/hub/people/m6.jpg",
        "cardY": 30,
        "cardZoom": 72,
        "sec": "心動男嘉賓",
        "title": "將太郎 × 燦榮",
        "full": "Anton Lee",
        "tags": "",
        "intro": "",
        "stats": [
          {
            "label": "好感度",
            "max": 7,
            "kind": "aff",
            "id": "m6"
          },
          {
            "label": "親密值",
            "max": 7,
            "kind": "pair",
            "id": "m1-m6",
            "color": "mint"
          }
        ],
        "mem": false,
        "memories": ["dog_p4"]
      }
    },
    "tasks": [ { "id": "core", "title": "協助將太郎脫單", "pin": true, "if": "core_task", "fail": { "not": { "flag": "fest_yes" } } }, { "id": "t1", "title": "物色身邊男人", "hint": "去學校看看吧！", "if": { "flag": "op_done", "notFlag": "scene_school_01" } }, { "id": "t2", "title": "再更了解委託人一點", "hint": "試著提升與委託人的親近值吧！可以多玩玩小遊戲。", "if": "scene_school_01", "done": "run_all" }, { "id": "t3", "also": true, "title": "助攻時刻！", "hint": "試著提升委託人與你認為的好男人的親密值/好感度吧！可以多玩玩小遊戲，也可以看看哪裡有事情發生。", "if": "scene_school_01", "done": "fest_start" }, { "id": "t4", "also": true, "title": "深夜談話", "hint": "將太郎好像有什麼話想跟你說⋯⋯", "if": { "vars": { "close": ">=4" }, "any": [ { "aff": { "m2": ">=4" }, "pair": { "m1-m2": ">=4" } }, { "aff": { "m3": ">=4" }, "pair": { "m1-m3": ">=4" } }, { "aff": { "m4": ">=4" }, "pair": { "m1-m4": ">=4" } }, { "aff": { "m5": ">=4" }, "pair": { "m1-m5": ">=4" } }, { "aff": { "m6": ">=4" }, "pair": { "m1-m6": ">=4" } } ] }, "done": "scene_talk_03" }, { "id": "t5a", "also": true, "title": "校慶活動", "hint": "校慶快到了！在此之前多和心動男嘉賓們培養感情吧。", "if": { "flag": "scene_talk_03", "not": { "any": [ { "aff": { "m2": ">=5" }, "pair": { "m1-m2": ">=6" } }, { "aff": { "m3": ">=5" }, "pair": { "m1-m3": ">=6" } }, { "aff": { "m4": ">=5" }, "pair": { "m1-m4": ">=6" } }, { "aff": { "m5": ">=5" }, "pair": { "m1-m5": ">=6" } }, { "aff": { "m6": ">=5" }, "pair": { "m1-m6": ">=6" } } ] } } }, { "id": "t5", "also": true, "title": "校慶活動", "hint": "學校舉辦校慶，趕緊去看看吧！去了之後故事會往結局走，還沒達標的人不會告白。", "if": { "flag": "scene_talk_03", "any": [ { "aff": { "m2": ">=5" }, "pair": { "m1-m2": ">=6" } }, { "aff": { "m3": ">=5" }, "pair": { "m1-m3": ">=6" } }, { "aff": { "m4": ">=5" }, "pair": { "m1-m4": ">=6" } }, { "aff": { "m5": ">=5" }, "pair": { "m1-m5": ">=6" } }, { "aff": { "m6": ">=5" }, "pair": { "m1-m6": ">=6" } } ] } } ],
    "wishGame": {"right": "你頭上的天使光環散發著耀眼的金色光芒。", "wrong": "你腳下踩著的那片雲搖搖欲墜。", "dunno": "不知道", "ask": "這是誰的祈願？", "actAsk": "要怎麼做？", "noMore": true, "random": true, "buttons": true, "mustAct": true, "next": "繼續聽", "end": "好", "guess": ["m2", "m3", "m4", "m5", "m6"], "goal": 5, "goalBy": "answered", "doneFlag": "dog_open", "doneCard": {"title": "★ 神力恢復 ★", "lines": ["你可以化身為狗型態了。"], "ok": "OK"}, "doneScene": "dog_open", "memo": {"title": "祈願筆記"}, "dot": true},
    "wishes": [
      {
        "id": "w1",
        "cast": "m2",
        "text": "希望明天換座位後能跟他當鄰桌。",
        "if": "scene_school_01",
        "hint": "",
        "acts": [
          {
            "text": "用神力讓他如願。",
            "stat": "aff", "n": 1,
            "result": "至此，他們兩個不只下課，連上課都要纏綿在一塊，不知道被老師點名了幾次。"
          },
          {
            "text": "讓他們坐前後桌。",
            "stat": "pair", "n": 1,
            "result": "他經常看著將太郎如蠟筆小新一般鼓起的臉頰發呆，偶爾會忍不住拿筆戳幾下。"
          },
          {
            "text": "什麼都不做。"
          }
        ]
      },
      {
        "id": "w2",
        "cast": "m3",
        "text": "希望他能將注意力多放在我身上一點。",
        "if": "scene_school_01",
        "hint": "",
        "acts": [
          {
            "text": "用神力讓他如願。",
            "stat": "aff", "n": 1,
            "result": "將太郎發現，自己好像只要看向他，就一定能與他對到眼。不知是偶然、默契還是⋯⋯。"
          },
          {
            "text": "製造點小意外。",
            "stat": "pair", "n": 1,
            "result": "在經過轉角處時，沒看路的將太郎整個人疊進他懷裡。將太郎雖然很感謝被他扶住，但同時感覺被吃豆腐了。"
          },
          {
            "text": "什麼都不做。"
          }
        ]
      },
      {
        "id": "w3",
        "cast": "m4",
        "text": "希望他答應我的事都會做到。",
        "if": "scene_school_01",
        "hint": "",
        "acts": [
          {
            "text": "用神力讓他如願。",
            "stat": "pair", "n": 1,
            "result": "這幾天意外都沒有其他人來找將太郎，他理所應當地霸佔了將太郎的所有課餘時間。"
          },
          {
            "text": "讓將太郎反過來要求他做一些事。",
            "stat": "aff", "n": 1,
            "result": "他感到意外，但也同時覺得被依賴了。他把事情做到近乎完美，得到了將太郎的大力誇讚。"
          },
          {
            "text": "什麼都不做。"
          }
        ]
      },
      {
        "id": "w4",
        "cast": "m5",
        "text": "希望他不要對別人像對我一樣好。",
        "if": "scene_school_01",
        "hint": "",
        "acts": [
          {
            "text": "用神力讓他如願。",
            "stat": "pair", "n": 1,
            "result": "他發現最近將太郎很常主動黏著自己，即便自己假裝嫌棄，他也只會笑笑地，然後繼續貼近。"
          },
          {
            "text": "讓他得到一點偏愛。",
            "stat": "aff", "n": 1,
            "result": "當他對將太郎進行邀約時，看到將太郎先是露出苦惱的表情，而後拿出手機打了些什麼，最後跟他說：「現在可以了~走吧。」"
          },
          {
            "text": "什麼都不做。"
          }
        ]
      },
      {
        "id": "w5",
        "cast": "m6",
        "text": "希望我能成為他願意依靠的人。",
        "if": "scene_school_01",
        "hint": "",
        "acts": [
          {
            "text": "用神力讓他如願。",
            "stat": "pair", "n": 1,
            "result": "將太郎不小心靠在他肩上睡著了。他小心翼翼地在不驚醒將太郎的情況下做自己的事，姿勢彆扭得很。"
          },
          {
            "text": "讓將太郎向他傾訴。",
            "stat": "aff", "n": 1,
            "result": "他和將太郎徹夜聊了一整晚。隔了一天後，感覺將太郎在他面前更活潑了。"
          },
          {
            "text": "什麼都不做。"
          }
        ]
      }
    ]
  },
  "cg": [ { "id": "cg0", "title": "委託人照片", "image": "images/story/client.jpg" }, { "id": "cg1", "title": "與委託人的初見", "image": "images/cg/cg1.jpg" }, { "id": "cg2", "title": "學院風小芋子", "image": "images/cg/cg2_card.jpg" }, { "id": "cg3", "title": "被抓包了！", "image": "images/cg/cg3_card.jpg" }, { "id": "cg6", "title": "戀愛的條件", "image": "images/cg/cg6.jpg" }, { "id": "cg8", "title": "喜歡/愛？", "image": "images/cg/cg8.jpg" }, { "id": "cg7", "title": "深夜談話", "image": "images/cg/cg7.jpg" }, { "id": "cg4", "title": "讓我們喊出那三個神祕數字", "image": "images/cg/cg4.jpg" }, { "id": "cg5", "title": "萌え萌えキュン♡", "image": "images/cg/cg5.jpg" }, { "id": "photo1", "title": "呀吼～", "image": "images/cg/photo1.jpg" }, { "id": "photo2", "title": "誰家銀耳", "image": "images/cg/photo2.jpg" }, { "id": "photo3", "title": "能在鎖骨裡游泳", "image": "images/cg/photo3.jpg" }, { "id": "photo4", "title": "不只前夜想每夜", "image": "images/cg/photo4.jpg" }, { "id": "photo5", "title": "回眸一笑百媚生", "image": "images/cg/photo5.jpg" }, { "id": "photo6", "title": "shy shy shy", "image": "images/cg/photo6.jpg" }, { "id": "photo8", "title": "讓我試試！", "image": "images/cg/photo8.jpg" }, { "id": "photo9", "title": "好矇好萌呀", "image": "images/cg/photo9.jpg" }, { "id": "photo10", "title": "你想先吃哪個？", "image": "images/cg/photo10.jpg" }, { "id": "photo11", "title": "宇宙都買給你", "image": "images/cg/photo11.jpg" }, { "id": "photo12", "title": "kiss cam一個給吧", "image": "images/cg/photo12.jpg" }, { "id": "photo13", "title": "ctwk", "image": "images/cg/photo13.jpg" }, { "id": "photo14", "title": "你比什麼都美", "image": "images/cg/photo14.jpg" }, { "id": "photo15", "title": "請轉身", "image": "images/cg/photo15.jpg" }, { "id": "photo16", "title": "123報備", "image": "images/cg/photo16.jpg" }, { "id": "photo17", "title": "馬麻不喝沒關係", "image": "images/cg/photo17.jpg" }, { "id": "photo18", "title": "2次有點不夠", "image": "images/cg/photo18.jpg" }, { "id": "photo19", "title": "誰想被電了？", "image": "images/cg/photo19.jpg" }, { "id": "photo20", "title": "粉長髮求你返場", "image": "images/cg/photo20.jpg" }, { "id": "photo21", "title": "我還滿足不了你嗎", "image": "images/cg/photo21.jpg" }, { "id": "follow1", "title": "很受動物喜歡呢", "got": "在路上遇到貓咪的將太郎，和他玩了好一陣子。", "image": "images/cg/follow1.jpg" }, { "id": "follow2", "title": "審美積累ing", "got": "看到好看的街景、衣服、任何，都要拍起來的將太郎。", "image": "images/cg/follow2.jpg" }, { "id": "follow3", "title": "全知心動視角", "got": "看著他專注於欣賞表演的樣子，你悄悄許願，希望時間能停在這一刻。", "image": "images/cg/follow3.jpg" }, { "id": "end_m5", "title": "不只是鄰居弟弟", "image": "images/cg/end_m5.jpg" }, { "id": "end_m4", "title": "名正言順盯著你", "image": "images/cg/end_m4.jpg" }, { "id": "end_m6", "title": "靠著彼此肩膀住在彼此心房", "image": "images/cg/end_m6.jpg" }, { "id": "end_m3", "title": "小火慢熬出橙子醬", "image": "images/cg/end_m3.jpg" }, { "id": "end_m1", "title": "單身獨立新芋頭（我的！）", "image": "images/cg/end_m1.jpg" }, { "id": "end_m2", "title": "是玩伴是男伴", "image": "images/cg/end_m2.jpg" }, { "id": "cg_all", "title": "六椅子長長久久吧！", "image": "images/cg/cg_all.jpg", "allCG": true } ],
  "intro": {
    "skip": ["name", "birthday", "photo", "start"],
    "notice": { "title": "★ 警告 ★", "text": "本作為all醬cp向。\n作者ego很大。\n不保證任何，被雷到請自行退出。", "ok": "OK", "back": false },
    "seeMs": 1000,
    "dayTime": "7:58",
    "endWait": 2000
  },
  "scenes": {},
  "story": [],
  "clues": {},
  "hideScenes": [],
  "plan": {
    "activities": [],
    "weekdays": {},
    "perWeek": 0,
    "meet": {},
    "meetGain": 0,
    "specials": [],
    "gift": false
  },
  "romance": {
    "lover": {
      "aff": 130,
      "flag": "confess_{id}"
    },
    "couple": {
      "pair": 50,
      "flag": "couple_{pair}"
    },
    "awake": false
  },
  "endings": {
    "end_m2": { "title": "是玩伴是男伴", "text": "結局1：是玩伴是男伴", "cg": "end_m2", "after": "title", "full": true, "titleTop": true, "music": "farewell" },
    "end_m3": { "title": "小火慢熬出橙子醬", "text": "結局2：小火慢熬出橙子醬", "cg": "end_m3", "after": "title", "full": true, "titleTop": true, "music": "farewell" },
    "end_m4": { "title": "名正言順盯著你", "text": "結局3：名正言順盯著你", "cg": "end_m4", "after": "title", "full": true, "titleTop": true, "music": "farewell" },
    "end_m5": { "title": "不只是鄰居弟弟", "text": "結局4：不只是鄰居弟弟", "cg": "end_m5", "after": "title", "full": true, "titleTop": true, "music": "farewell" },
    "end_m6": { "title": "靠著彼此肩膀住在彼此心房", "text": "結局5：靠著彼此肩膀住在彼此心房", "cg": "end_m6", "after": "title", "full": true, "titleTop": true, "music": "farewell" },
    "end_m1": { "title": "單身獨立新芋頭（我的！）", "text": "結局6：單身獨立新芋頭（我的！）", "cg": "end_m1", "after": "title", "full": true, "titleTop": true, "music": "farewell" }
  },
  "endingText": {
    "end": "",
    "tap": "點一下畫面回到標題頁"
  },
  "game": {
    "version": "0.1.0",
    "links": [],
    "startDate": "2045-01-01",
    "endDate": "2045-06-30",
    "saveSlots": 10,
    "debug": false,
    "hideCollect": true,
    "hidePeopleStats": true,
    "pairBlock": false,
    "music": { "all": "audio/bgm.mp3", "romantic": "audio/romantic.mp3", "farewell": "audio/farewell.mp3", "school": "audio/school.mp3" },
    "sounds": { "click": "audio/click.wav", "message": "audio/message.mp3", "type": "audio/sfx/type.wav", "choice": "audio/sfx/choice.wav", "card": "audio/sfx/card.wav", "pop": "audio/sfx/pop.wav", "form": "audio/sfx/form.wav", "map": "audio/sfx/map.wav", "wish": "audio/sfx/wish.wav", "right": "audio/sfx/right.wav", "wrong": "audio/sfx/wrong.wav", "power": "audio/sfx/power.wav", "count": "audio/sfx/count.wav", "go": "audio/sfx/go.wav", "star": "audio/sfx/star.wav", "jump": "audio/sfx/jump.wav", "jump2": "audio/sfx/jump2.wav", "duck": "audio/sfx/duck.wav", "hit": "audio/sfx/hit.wav", "best": "audio/sfx/best.wav", "hidein": "audio/sfx/hidein.wav", "soon": "audio/sfx/soon.wav", "turn": "audio/sfx/turn.wav", "caught": "audio/sfx/caught.wav", "win": "audio/sfx/win.wav", "drop": "audio/sfx/drop.wav", "level": "audio/sfx/level.wav", "buy": "audio/sfx/buy.wav", "no": "audio/sfx/no.wav",
      "volume": { "click": 0.5, "message": 0.6, "type": 0.35, "choice": 0.18, "card": 0.18, "pop": 0.16, "form": 0.2, "map": 0.18, "wish": 0.2, "right": 0.23, "wrong": 0.23, "power": 0.23, "count": 0.2, "go": 0.23, "star": 0.2, "jump": 0.18, "jump2": 0.18, "duck": 0.16, "hit": 0.23, "best": 0.23, "hidein": 0.16, "soon": 0.2, "turn": 0.23, "caught": 0.23, "win": 0.23, "drop": 0.23, "level": 0.23, "buy": 0.23, "no": 0.23 } },
    "sleepLabel": "睡覺",
    "sleepTitle": "要睡覺了嗎？",
    "sleepText": "今天就會結束，接著會照安排往後過日子，直到下一個有事的日子。",
    "cancelLabel": "取消",
    "features": {
      "plan": false
    },
    "hideMe": true,
    "peopleStats": {
      "focus": "m1",
      "aff": "好感度",
      "pair": "親密值",
      "note": "對將太郎",
      "close": "close",
      "closeLabel": "和你的親近值"
    }
  },
  "lock": {
    "wallpaper": "images/wallpaper.jpg",
    "passcode": "birthday",
    "title": "輸入密碼",
    "deleteLabel": "刪除",
    "cancelLabel": "取消",
    "swipeText": "滑動以解鎖"
  },
  "home": {
    "wallpaper": "images/wallpaper.jpg",
    "calendar": {
      "hidden": true,
      "events": []
    },
    "icons": [
      {
        "id": "photos",
        "label": "相簿",
        "icon": "images/icon_photos.png",
        "hidden": true
      },
      {
        "id": "notes",
        "label": "備忘錄",
        "icon": "images/icon_notes.png"
      },
      {
        "id": "kakao",
        "label": "KakaoTalk",
        "icon": "images/icon_kakao.png"
      },
      {
        "id": "ig",
        "label": "Instagram",
        "icon": "images/icon_insta.png",
        "hidden": true
      },
      {
        "id": "x",
        "label": "X",
        "icon": "images/icon_x.png",
        "hidden": true
      },
      {
        "id": "forum",
        "label": "RCARD",
        "icon": "images/icon_forum.png"
      },
      {
        "id": "phone",
        "label": "電話",
        "icon": "images/icon_phone.png",
        "hidden": true
      },
      {
        "id": "sms",
        "label": "訊息",
        "icon": "images/icon_sms.png",
        "hidden": true
      },
      {
        "id": "map",
        "label": "地圖",
        "icon": "images/icon_map.png",
        "hidden": true
      },
      {
        "id": "music",
        "label": "音樂",
        "icon": "images/icon_music.png",
        "hidden": true
      },
      {
        "id": "browser",
        "label": "瀏覽器",
        "icon": "images/icon_browser.png",
        "hidden": true
      },
      {
        "id": "shop",
        "label": "購物",
        "icon": "images/icon_shop.png",
        "hidden": true
      },
      {
        "id": "items",
        "label": "道具",
        "icon": "images/icon_items.png",
        "hidden": true
      },
      {
        "id": "settings",
        "label": "設定",
        "icon": "images/icon_settings.png",
        "hidden": true
      }
    ]
  },
  "instagram": {
    "defaultAccount": "me",
    "username": "me",
    "private": false,
    "followersCount": 0,
    "followingCount": 0,
    "name": "我",
    "following": [],
    "closeFriendsList": [],
    "postsLabel": "貼文",
    "followersLabel": "位粉絲",
    "followingLabel": "追蹤中",
    "bio": [],
    "editProfileLabel": "編輯個人檔案",
    "shareProfileLabel": "分享個人檔案",
    "highlights": [],
    "posts": [],
    "reposts": [],
    "text": {
      "commentsTitle": "留言",
      "commentPlaceholder": "為 {user} 新增留言⋯⋯",
      "postButton": "發佈",
      "reply": "回覆",
      "noComments": "還沒有留言",
      "justNow": "剛剛",
      "linkCopied": "已複製連結",
      "reposted": "已轉發到你的個人檔案",
      "unreposted": "已取消轉發",
      "savedTitle": "已儲存",
      "noSaved": "還沒有儲存任何貼文",
      "noReposts": "還沒有轉發任何貼文",
      "noTagged": "還沒有被標註的相片",
      "storyMessageSent": "訊息已傳送",
      "editTitle": "編輯個人檔案",
      "nameLabel": "名稱",
      "bioLabel": "個人簡介",
      "cancelLabel": "取消",
      "doneLabel": "完成",
      "closeFriendsTitle": "摯友",
      "noCloseFriends": "還沒有摯友",
      "archiveTitle": "典藏",
      "archiveStories": "限時動態",
      "archivePosts": "貼文",
      "noArchive": "沒有典藏的內容",
      "privateTitle": "此帳號不公開",
      "privateDesc": "追蹤這個帳號即可查看相片和影片。",
      "requestedLabel": "已要求"
    },
    "postTitle": "貼文",
    "likedBySuffix": "說讚",
    "storyMessagePlaceholder": "傳送訊息⋯⋯",
    "followLabel": "追蹤",
    "followingButtonLabel": "追蹤中",
    "settings": {
      "title": "設定和動態",
      "sections": [
        {
          "title": "功能",
          "items": [
            {
              "icon": "saved",
              "label": "已儲存"
            },
            {
              "icon": "archive",
              "label": "典藏"
            }
          ]
        },
        {
          "title": "隱私",
          "items": [
            {
              "icon": "lock",
              "label": "帳號隱私設定"
            },
            {
              "icon": "star",
              "label": "摯友"
            }
          ]
        }
      ]
    },
    "otherAccounts": [],
    "searchOnlyAccounts": [],
    "story": []
  },
  "photos": {
    "photos": [],
    "albums": []
  },
  "x": {
    "me": "me",
    "accounts": [
      {
        "handle": "me",
        "name": "我",
        "avatar": "images/default_avatar.png"
      }
    ],
    "tweets": []
  },
  "notes": {
    "passcode": "0000",
    "rich": true,
    "dateOnly": true,
    "notes": [
      {"id": "memo2", "if": "scene_school_01", "date": "2045年2月3日", "time": "下午 10:30", "text": "五位心動男嘉賓\n宋恩奭：高三，同班同學。優勢是臉是將太郎的菜，敗筆是不太會直球表達喜歡。\n鄭成燦：高三，同班同學。優勢是擅長讓將太郎順從，敗筆是讓人摸不著頭緒。\n朴元彬：高二，熱舞社學弟。優勢是有共同興趣，且喜歡將太郎的很明顯，敗筆是這份喜歡有點太沉重黏著了。\n李炤熙：高一，鄰居弟弟。優勢是情同手足，敗筆是情同手足。\n李燦榮：高一，以李炤熙為媒介認識了將太郎。優勢是高富帥個性又好，敗筆是不夠勇敢。\n紀錄：委託人單身的核心原因就是他自己，身邊全都是虎視眈眈覬覦他的人，大概只有他自己沒發現吧。工作方向從物色男人轉為助攻隨便一位。\n備註：下次記得切型態⋯⋯⋯⋯"},
      {"id": "memo1b", "if": "op_done", "date": "2045年1月1日", "time": "上午 2:00", "text": "初見委託人\n紀錄：委託人外在條件滿分且給我的初印象極好，尚未找到多年單身的核心原因。\n備註：我主觀猜測原因是他身邊的人都眼瞎了都心盲了。"},
      {"id": "memo1a", "if": "op_done", "date": "2045年1月1日", "time": "上午 1:00", "text": "★ 委託 ★\n委託人：將太郎\n委託時限：六個月\n委託方式：跨年夜吞了12顆大葡萄。\n委託事項：協助委託人在高三畢業前脫單。\n委託難度：？？？", "image": "images/story/client.jpg"}
    ]
  },
  "forum": {
    "name": "RCARD",
    "noGuess": true,
    "posts": [
      {"id": "f2", "if": "scene_talk_03", "title": "大膽預言將太郎校慶活動日造型", "author": "匿名", "time": "03/13 23:01", "text": "貓耳女僕。", "likes": 72, "comments": [{"by": "匿名", "text": "💐", "time": "23:07"}, {"by": "匿名", "text": "💐", "time": "23:10"}, {"by": "匿名", "text": "💐", "time": "23:13"}, {"by": "匿名", "text": "你別在這許願！", "time": "23:16"}, {"by": "匿名", "text": "鮮花。", "time": "23:19"}, {"by": "匿名", "text": "只有我想看執事裝嗎？", "time": "23:22"}, {"by": "匿名", "text": "對只有你。貓兒女僕💐", "time": "23:25"}, {"by": "匿名", "text": "在下想看麻辣女教師⋯⋯", "time": "23:28"}, {"by": "匿名", "text": "這個是否太奢侈⋯⋯不敢顯化⋯⋯", "time": "23:31"}, {"by": "匿名", "text": "想看他不穿", "time": "23:34"}, {"by": "管理員", "text": "//樓上因違反論壇版規，現已被禁言。//", "time": "23:37"}, {"by": "匿名", "text": "又來！", "time": "23:40"}, {"by": "匿名", "text": "已檢舉樓主。你們到底把我心肝寶貝將太郎當作什麼了？我恨不得他穿花花大棉襖一寸肌膚都不能露在外面^^", "time": "23:43"}, {"by": "匿名", "text": "樓上你是他的誰🙄", "time": "23:46"}, {"by": "匿名", "text": "我是他素未謀面的老媽。", "time": "23:49"}, {"by": "匿名", "text": "我是他素未謀面的老嬤。", "time": "23:52"}, {"by": "匿名", "text": "。。。討論將太郎學長的文怎麼總是歪樓", "time": "23:55"}, {"by": "匿名", "text": "但看了樓主說的話後覺得還是歪樓好了hhh", "time": "23:58"}]},
      {"id": "f1", "if": "scene_school_01", "title": "將太郎學長有喜歡的人了嗎？", "author": "匿名", "time": "02/03 19:47", "text": "如題。", "likes": 45, "meTime": "21:38", "comments": [{"by": "匿名", "text": "你又來了。", "time": "19:50"}, {"by": "匿名", "text": "你又來了。", "time": "19:53"}, {"by": "匿名", "text": "你又來了。這根本是月經文了吧？你們確定將太郎有要喜歡人的意思嗎？說不定他想專注課業呢⋯⋯🫪", "time": "19:56"}, {"by": "匿名", "text": "前一句同意但後一句應該不可能哈哈哈（來自同班同學的觀察）", "time": "19:59"}, {"by": "匿名", "text": "既然是同班同學，還請你匯報最新進度。", "time": "20:02"}, {"by": "匿名", "text": "同求！！尤其是跟恩奭學長的互動，我還記得上個月他們吵架又和好的故事🥺將太郎學長一下課，就拉著恩奭學長到樓梯間想把話說開，結果莫名其妙說著說著就抱上了，恩奭學長還在他耳邊說了什麼悄悄話⋯⋯差點以為和好後兩人就要交往的說⋯⋯TT", "time": "20:05"}, {"by": "匿名", "text": "比起宋恩奭，我還是覺得鄭成燦更有機會跟將太郎交往吧。至少他跟將太郎看起來比較有共同話題，而且他的喜歡實在是太明顯，將太郎都沒有拒絕的話，原因很顯而易見吧？", "time": "20:08"}, {"by": "匿名", "text": "樓上你是不是遊戲打輸過宋恩奭。但我支持你因為我打輸過。", "time": "20:11"}, {"by": "匿名", "text": "⋯⋯你們忘記朴元彬了嗎我覺得他才是最有可能的 另兩位都同班幾年了還沒在一起就代表一輩子都不會在一起", "time": "20:14"}, {"by": "匿名", "text": "dnys", "time": "20:17"}, {"by": "匿名", "text": "dnys是什麼？朴元彬又是誰？", "time": "20:20"}, {"by": "匿名", "text": "dnys是得能勇志，朴元彬他是現任熱舞社的頂梁柱、將太郎珍貴的直屬學弟。", "time": "20:23"}, {"by": "匿名", "text": "wbxl", "time": "20:26"}, {"by": "匿名", "text": "後面簡介得精闢👍🏼恩奭和成燦都對將太郎很好無庸置疑，但元彬可是將太郎反過來對他很好的人啊！完全是珍貴的！學弟！必須在一起！", "time": "20:29"}, {"by": "匿名", "text": "捷報‼️‼️‼️今天我目睹到一個金毛男從朴元彬那攔截走將太郎學長", "time": "20:32"}, {"by": "匿名", "text": "？？？何方神聖", "time": "20:35"}, {"by": "匿名", "text": "是誰是誰 我今天沒得到答案睡不著><終於有淺毛競爭者了嗎這才是完整的galgame世界觀", "time": "20:38"}, {"by": "匿名", "text": "⋯⋯學姊學長們我猜你們說的是我們班的炤熙同學👉🏻👈🏻雖然我跟他不熟，但我有聽到他跟朋友聊到將太郎學長⋯⋯說是將太郎（學長）總是對他裝可愛什麼的⋯⋯", "time": "20:41"}, {"by": "匿名", "text": "裝貨out。", "time": "20:44"}, {"by": "匿名", "text": "樓上不要這麼決絕啊，人家才是情竇初開的年紀，看喜歡的人做什麼都嘛是裝可愛🥰學弟我懂你🫱🏻‍🫲🏼", "time": "20:47"}, {"by": "匿名", "text": "捷報2來了啊啊啊這個你們肯定會嚇死。", "time": "20:50"}, {"by": "匿名", "text": "別賣關子了快說！", "time": "20:53"}, {"by": "匿名", "text": "現主時將太郎和一個帥哥在河堤邊慢跑。而且我認識這個帥哥，是傳說中剛入學的星二代李燦榮。", "time": "20:56"}, {"by": "匿名", "text": "納尼居然有這號人物？！", "time": "20:59"}, {"by": "匿名", "text": "納尼將太郎學長你到底人脈有多廣。", "time": "21:02"}, {"by": "匿名", "text": "你們都不知道、他和前面幾位都不一樣、很紳士之餘看將太郎的眼神簡直要流出蜜了都、、、", "time": "21:05"}, {"by": "匿名", "text": "新學期還是太多采多姿了🙂‍↕️競爭者從三位躍升至五位", "time": "21:08"}, {"by": "匿名", "text": "區區五根", "time": "21:11"}, {"by": "管理員", "text": "//樓上因違反論壇版規，現已被禁言。//", "time": "21:14"}, {"by": "匿名", "text": "我笑死了", "time": "21:17"}, {"by": "匿名", "text": "現在到底討論到哪啊？問題不是將太郎有喜歡的人了嗎？所以到底有沒有啊本新生想吃瓜😳", "time": "21:20"}, {"by": "匿名", "text": "新生滾去旁邊玩 將太郎是我們的寶貝^^我們可不是出於吃瓜的心態而是真的關心寶貝的感情狀況好嗎^^", "time": "21:23"}, {"by": "匿名", "text": "好啦樓上息怒。相信大家都只是好奇到底誰能擄獲將太郎芳心而已啦～", "time": "21:26"}, {"by": "匿名", "text": "所以還有人有什麼論點嗎？與樓樓上同為將太郎老母的我，目前竟毫無頭緒。", "time": "21:29"}, {"by": "匿名", "text": "+1", "time": "21:32"}, {"by": "匿名", "text": "+1", "time": "21:35"}], "choices": [{"text": "宋恩奭吧，既能給予安全感又足夠有趣，還長得帥，完全是將太郎的菜啊。", "effects": {"aff": {"m2": 1}, "flag": "fo_m2"}, "replies": [{"by": "匿名", "text": "樓上你是我知己。", "replyTo": "", "time": "21:41", "wait": 15}, {"by": "匿名", "text": "你怎麼知道他是將太郎的菜？", "replyTo": "", "time": "21:44", "wait": 35}, {"by": "匿名", "text": "⋯⋯合理懷疑是宋恩奭本人來留言了🤣", "replyTo": "", "time": "21:47", "wait": 55}]}, {"text": "鄭成燦吧，畢竟是最了解將太郎的人。", "effects": {"aff": {"m3": 1}, "flag": "fo_m3"}, "replies": [{"by": "匿名", "text": "同意！！！", "replyTo": "", "time": "21:41", "wait": 15}, {"by": "匿名", "text": "可是太彼此了解、太熟悉的兩個人，真的能談戀愛嗎？", "replyTo": "", "time": "21:44", "wait": 35}, {"by": "匿名", "text": "我哭了。", "replyTo": "", "time": "21:47", "wait": 55}]}, {"text": "朴元彬吧，應該沒人能反駁朴元彬就是與將太郎最要好的那個人。", "effects": {"aff": {"m4": 1}, "flag": "fo_m4"}, "replies": [{"by": "匿名", "text": "元彬+1😭永支直屬學弟*學長⋯⋯", "replyTo": "", "time": "21:41", "wait": 15}, {"by": "匿名", "text": "永支美人攻*傻白甜受⋯⋯", "replyTo": "", "time": "21:44", "wait": 35}, {"by": "匿名", "text": "樓上幾位你們在看耽美還是在認真站隊？", "replyTo": "", "time": "21:47", "wait": 55}, {"by": "匿名", "text": "這兩個有衝突嗎", "replyTo": "", "time": "21:50", "wait": 75}]}, {"text": "李炤熙吧，感覺將太郎會喜歡這種能不斷給予新鮮感的人。", "effects": {"aff": {"m5": 1}, "flag": "fo_m5"}, "replies": [{"by": "匿名", "text": "以將太郎同時展現的個性的話，確實是這樣了！", "replyTo": "", "time": "21:41", "wait": 15}, {"by": "匿名", "text": "但我感覺將太郎喜歡高壯肌肉男⋯⋯別噴我這只是我感覺⋯⋯", "replyTo": "", "time": "21:44", "wait": 35}, {"by": "匿名", "text": "樓上我懂你意思hhh但聽說李炤熙最近有在練肌肉😳", "replyTo": "", "time": "21:47", "wait": 55}]}, {"text": "李燦榮吧，課後時間還膩在一起，怎麼輸？", "effects": {"aff": {"m6": 1}, "flag": "fo_m6"}, "replies": [{"by": "匿名", "text": "心機小狗味都溢出來了><勢必要做最特別的那個人（那隻狗）吧", "replyTo": "", "time": "21:41", "wait": 15}, {"by": "匿名", "text": "如果沒有跟將太郎有什麼特殊連結，那就自己創造連結，好那個🥺🥺", "replyTo": "", "time": "21:44", "wait": 35}, {"by": "匿名", "text": "可是將太郎真的是年上派的。", "replyTo": "", "time": "21:47", "wait": 55}]}]}
    ]
  },
  "kakao": {
    "noHeart": true,
    "dropOldChoices": true,
    "live": [
      { "id": "m1_hello1", "room": "m1", "when": "kakao_m1", "delay": 1500, "text": "哈囉～" },
      { "id": "m1_hello2", "room": "m1", "when": "kakao_m1", "delay": 3500, "text": "今後還請多多指教！有什麼問題都可以找我～", "flag": "kk_m1_hello" },
      { "id": "m1_fest1", "room": "m1", "when": ["kakao_m1", "kk_m1_hello", "scene_talk_03"], "if": { "not": { "flag": "scene_fest" } }, "delay": 1500, "text": "{name}同學～校慶擺攤你排到什麼工作？", "flag": "kk_m1_fest" },
      { "id": "m1_dog1", "room": "m1", "when": ["kakao_m1", "kk_m1_hello", "scene_dog_open"], "delay": 1500, "text": "{name}～" },
      { "id": "m1_dog2", "room": "m1", "when": ["kakao_m1", "kk_m1_hello", "scene_dog_open"], "delay": 3500, "text": "最近學校附近有一隻特別可愛的狗☺️" },
      { "id": "m1_dog3", "room": "m1", "when": ["kakao_m1", "kk_m1_hello", "scene_dog_open"], "delay": 5500, "text": "感覺他很喜歡我 ㅎㅎ", "flag": "kk_m1_dog" }
    ],
    "incoming": [],
    "dayChats": [],
    "shareReplies": {},
    "noAnswerMs": 8000,
    "friends": [
      {
        "id": "m1",
        "if": "kakao_m1",
        "cast": "m1",
        "name": "タロウ",
        "avatar": "images/cast/m1_kakao.jpg",
        "status": "",
        "unread": 0,
        "messages": [],
        "replies": [],
        "defaultReply": [],
        "choices": [ { "id": "m1_hello", "if": "kk_m1_hello", "options": [ { "text": "好！請多多指教", "effects": { "vars": { "close": 1 } }, "reply": ["☺️"] } ] },
          { "id": "m1_fest", "if": "kk_m1_fest", "options": [ { "text": "模擬顧客", "effects": { "vars": { "close": 1 } }, "reply": ["原來有這個工作嗎ㅎㅎ那我就要服務你了呢~"] }, { "text": "我也不清楚", "reply": ["也是呢..畢竟你很少來學校🥺", "希望{name}能再健康一點、幸福一點！"] } ] },
          { "id": "m1_dog", "if": "kk_m1_dog", "options": [ { "text": "我是那隻狗", "reply": ["納尼"] }, { "text": "我也喜歡你", "effects": { "vars": { "close": 1 } }, "reply": ["😳"] } ] } ]
      },
      {
        "id": "m2",
        "if": "kakao_m2",
        "cast": "m2",
        "name": "은석",
        "avatar": "images/cast/kakao_default.jpg",
        "status": "",
        "unread": 0,
        "messages": [],
        "replies": [],
        "defaultReply": []
      },
      {
        "id": "m3",
        "if": "kakao_m3",
        "cast": "m3",
        "name": "성찬",
        "avatar": "images/cast/kakao_default.jpg",
        "status": "",
        "unread": 0,
        "messages": [],
        "replies": [],
        "defaultReply": []
      },
      {
        "id": "m4",
        "if": "kakao_m4",
        "cast": "m4",
        "name": "원빈",
        "avatar": "images/cast/kakao_default.jpg",
        "status": "",
        "unread": 0,
        "messages": [],
        "replies": [],
        "defaultReply": []
      },
      {
        "id": "m5",
        "if": "kakao_m5",
        "cast": "m5",
        "name": "소희",
        "avatar": "images/cast/kakao_default.jpg",
        "status": "",
        "unread": 0,
        "messages": [],
        "replies": [],
        "defaultReply": []
      },
      {
        "id": "m6",
        "if": "kakao_m6",
        "cast": "m6",
        "name": "Anton",
        "avatar": "images/cast/kakao_default.jpg",
        "status": "",
        "unread": 0,
        "messages": [],
        "replies": [],
        "defaultReply": []
      }
    ],
    "groups": [],
    "text": {
      "olderHiddenText": "無法顯示更早的訊息",
      "chatsTitle": "聊天",
      "inputPlaceholder": "輸入訊息",
      "choicePlaceholder": "選擇要回覆的內容",
      "ampm": [
        "上午",
        "下午"
      ],
      "photoLabel": "照片",
      "videoLabel": "影片",
      "recalledText": "已收回訊息",
      "expiredText": "照片已過期",
      "expiredVideoText": "影片已過期",
      "voiceCall": "語音通話",
      "cancelledCall": "已取消",
      "missedCall": "未接",
      "yesterday": "昨天",
      "now": "現在",
      "linkNotice": "傳送了一條連結",
      "meTag": "我"
    }
  },
  "vars": [
    {
      "id": "close",
      "name": "將太郎對小天使的親近值",
      "start": 0
    }
  ]
};

/* js/story/ 的劇情檔用這個把內容併進 SITE_DATA */
function RIIIZE_ADD(part) {
  var D = window.SITE_DATA;
  if (part.scenes) Object.keys(part.scenes).forEach(function (k) { D.scenes[k] = part.scenes[k]; });
  if (part.story) D.story = D.story.concat(part.story);
  if (part.dayChats) D.kakao.dayChats = D.kakao.dayChats.concat(part.dayChats);
  if (part.tweets) D.x.tweets = D.x.tweets.concat(part.tweets);
  if (part.specials) D.plan.specials = (D.plan.specials || []).concat(part.specials);
}
var RIIIZE_STORY_FILES = ["day"];
