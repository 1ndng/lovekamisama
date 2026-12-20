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
  "title": {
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
      "frame": { "image": "images/ui/frame-box.png", "w": 900, "h": 540, "slice": [205, 195, 295, 172], "shape": [103, 80, 97, 80], "scale": 2.367 },
      "round": { "image": "images/ui/frame-round.png", "size": 230, "circle": 125 }
    },
    "box": {
      "image": "images/ui/lk-dialog.png",
      "narration": "images/ui/lk-narration.png",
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
      "height": 84
    },
    "tools": {
      "style": "glass"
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
    "settingsHide": ["replay", "gallery"],
    "phoneMusic": false,
    "wishNoTitle": true,
    "closeBelow": true,
    "askBox": true,
    "barNumNear": true, "noPull": true, "noneCenter": true,
    "text": { "wishNone": "你什麼都沒聽到。", "map": "打開地圖" },
    "cgGlass": true,
    "talkName": "將太郎",
    "talk": "嗯嗯，怎麼了~\n卡咪撒嗎⋯⋯我畢業前真的有機會脫單嗎TT\n你的光環可以拆卸嗎？\n你會不會很無聊呀，要不要教你跳舞？",
    "map": { "places": {
      "p1": { "name": "學校", "x": 50, "y": 18, "text": "男高放肆之處。", "scenes": [ { "id": "school_01", "if": "op_done", "thenCard": true } ], "card": { "bg": "images/bg/classroom_day.jpg", "title": "★ 施工中 ★", "lines": ["尚未更新後續，敬請期待！"] } },
      "p2": { "name": "神社", "x": 82, "y": 22, "text": "人外有人，天外有天。" },
      "p3": { "name": "公園", "x": 25, "y": 54, "text": "適合來場溫情且曖昧的巧遇。" },
      "p4": { "name": "商店街", "x": 76, "y": 52, "text": "不會幫將太郎拎包的不是好男人！" },
      "p5": { "name": "河堤", "x": 40, "y": 78, "text": "約會聖地。" },
      "p6": { "name": "車站", "x": 82, "y": 72, "text": "就算私奔，也別想逃離神的視線。" },
      "p7": { "name": "委託人所在地", "x": 30, "y": 36, "text": "委託人將太郎現在在這裡。", "if": "never_show_on_hub" }
    } },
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
      { "id": "dog", "name": "狗", "image": "images/hub/form-dog.png", "open": "dog_open", "lockText": "神力不足", "label": "★ 狗 ★", "say": [ { "text": "汪！出去玩出去玩", "when": "map" }, { "text": "汪汪汪你想當舔狗還是單身狗。" } ],
        "acts": [ { "label": "打開地圖", "sub": "到處閒晃・找人", "do": "map" } ] },
      { "id": "angel", "name": "天使", "image": "images/hub/form-angel.png", "label": "★ 天使 ★", "say": [ { "text": "將太郎好像欲言又止。", "when": "talk" }, { "text": "好像聽到了誰的聲音⋯⋯", "when": "wish" }, { "text": "在下是！卡咪撒嗎！" } ], "short": "對話・祈願",
        "acts": [ { "label": "與他對話", "sub": "在天界說說話", "do": "scene", "scenes": [ { "id": "talk_01", "if": "op_done" } ], "empty": ["將太郎睡著了。", "將太郎出門了。", "將太郎看了你一眼，沒有理你。", "將太郎在認真練舞中。", "將太郎在死命地趕作業。"] },
                  { "label": "傾聽祈願", "sub": "煩惱・數值", "do": "wish" } ] }
    ],
    "people": {
      "m1": {
        "sec": "委託人",
        "card": "images/hub/people/m1.jpg",
        "cardY": 26,
        "cardZoom": 64,
        "full": "ショウタロウ",
        "tags": "",
        "intro": "",
        "stats": [
          {
            "label": "親近值",
            "max": 10,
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
            "max": 10,
            "kind": "aff",
            "id": "m2"
          },
          {
            "label": "親密值",
            "max": 10,
            "kind": "pair",
            "id": "m1-m2",
            "color": "mint"
          }
        ],
        "mem": true,
        "memories": []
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
            "max": 10,
            "kind": "aff",
            "id": "m3"
          },
          {
            "label": "親密值",
            "max": 10,
            "kind": "pair",
            "id": "m1-m3",
            "color": "mint"
          }
        ],
        "mem": true,
        "memories": []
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
            "max": 10,
            "kind": "aff",
            "id": "m4"
          },
          {
            "label": "親密值",
            "max": 10,
            "kind": "pair",
            "id": "m1-m4",
            "color": "mint"
          }
        ],
        "mem": true,
        "memories": []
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
            "max": 10,
            "kind": "aff",
            "id": "m5"
          },
          {
            "label": "親密值",
            "max": 10,
            "kind": "pair",
            "id": "m1-m5",
            "color": "mint"
          }
        ],
        "mem": true,
        "memories": []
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
            "max": 10,
            "kind": "aff",
            "id": "m6"
          },
          {
            "label": "親密值",
            "max": 10,
            "kind": "pair",
            "id": "m1-m6",
            "color": "mint"
          }
        ],
        "mem": true,
        "memories": []
      }
    },
    "tasks": [ { "id": "core", "title": "協助將太郎脫單", "pin": true, "if": "core_task" }, { "id": "t1", "title": "物色身邊男人", "hint": "多去探索各種地方吧！", "if": "op_done" } ],
    "wishes": []
  },
  "cg": [ { "id": "cg1", "title": "與委託人的初見", "image": "images/cg/cg1.jpg" }, { "id": "cg2", "title": "學院芋", "image": "images/cg/cg2.jpg" } ],
  "intro": {
    "skip": ["name", "birthday", "photo", "start"],
    "notice": { "title": "★ 警告 ★", "text": "本作為all醬cp向，除外的成員互動皆為cb。\n不保證任何，若有雷到您的部分請自行退出。", "ok": "OK", "back": false },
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
    "end": {
      "title": "END",
      "text": "",
      "scene": "ending",
      "after": "explore"
    }
  },
  "endingText": {
    "end": ""
  },
  "game": {
    "version": "0.1.0",
    "links": [],
    "startDate": "2026-01-01",
    "endDate": "2026-06-30",
    "saveSlots": 10,
    "debug": false,
    "hideCollect": true,
    "hidePeopleStats": true,
    "pairBlock": false,
    "music": { "all": "audio/bgm.mp3" },
    "sounds": { "click": "audio/click.wav", "volume": { "click": 0.5 } },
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
      "pair": "親密度",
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
        "icon": "images/icon_browser.png"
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
      "commentPlaceholder": "為 {user} 新增留言……",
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
    "storyMessagePlaceholder": "傳送訊息……",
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
    "hiddenPasscode": "0904",
    "hiddenAlwaysWrong": false,
    "wrongHint": "？？？？？生日",
    "wrongHintAfter": 5,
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
    "notes": []
  },
  "forum": {
    "name": "RCARD",
    "posts": []
  },
  "kakao": {
    "noHeart": true,
    "live": [],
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
        "defaultReply": []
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
    },
    {
      "id": "shinkaku",
      "name": "神格",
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
