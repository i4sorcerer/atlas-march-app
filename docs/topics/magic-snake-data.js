/* =========================================================================
 *  百变魔尺 · 关卡与造型数据
 *  start: 起点格子 [x, y]
 *  moves: 每一节前进方向 R=右 / L=左 / U=上 / D=下
 *  坐标统一放在 9 × 9 棋盘里，方便 5 岁小朋友点大按钮闯关。
 * ========================================================================= */
window.MAGIC_SNAKE_DATA = {
  boardSize: 9,

  levels: [
    {
      id: "easy",
      name: "小试身手",
      emoji: "🌱",
      stars: "⭐",
      desc: "我会把下一格照亮，先带你折三个小造型。",
      autoHintAfter: 1,
      showNumbers: true,
      ghostClass: "ghost-strong"
    },
    {
      id: "medium",
      name: "百变高手",
      emoji: "🌟",
      stars: "⭐⭐",
      desc: "路线会变长。你先想一想，卡住了再叫我帮忙。",
      autoHintAfter: 2,
      showNumbers: false,
      ghostClass: "ghost-medium"
    },
    {
      id: "hard",
      name: "魔尺大师",
      emoji: "🏆",
      stars: "⭐⭐⭐",
      desc: "长路线没有数字啦！我会在你看不清时偷偷提示。",
      autoHintAfter: 3,
      showNumbers: false,
      ghostClass: "ghost-soft"
    }
  ],

  shapes: [
    {
      id: "snake",
      level: "easy",
      name: "扭扭小蛇",
      emoji: "🐍",
      tagline: "弯一弯，像一条会跳舞的小蛇",
      intro: "我是 Mario！先来一条扭扭小蛇。点方向键，让小魔尺沿着虚线一节一节长出来。",
      finish: "哇，小蛇扭起来啦！它好像在说：谢谢你帮我找到路。",
      start: [1, 2],
      moves: "RRDDRRUU"
    },
    {
      id: "stairs",
      level: "easy",
      name: "小楼梯",
      emoji: "🪜",
      tagline: "右一格、上一格，一步一步爬高高",
      intro: "小楼梯最喜欢一步一步往上走。每次先向右，再向上，看看你能不能找到节奏。",
      finish: "小楼梯搭好啦！我们一格一格爬到顶端，真稳！",
      start: [1, 5],
      moves: "RURURUR"
    },
    {
      id: "lightning",
      level: "easy",
      name: "小闪电",
      emoji: "⚡",
      tagline: "转个弯，再转个弯，闪电出发",
      intro: "小闪电走路不直直走，它喜欢拐弯。跟着闪光的格子，把每一节接起来吧。",
      finish: "噼里啪啦！小闪电折好啦，今天的能量满满！",
      start: [2, 1],
      moves: "RRDLLDRR"
    },
    {
      id: "dog",
      level: "medium",
      name: "摇尾小狗",
      emoji: "🐶",
      tagline: "长耳朵、短尾巴，一只好奇的小狗",
      intro: "轮到小狗出场啦！路线比刚才长一点，先看看虚线形状，再决定第一格往哪里走。",
      finish: "汪汪！摇尾小狗来找你玩啦。你耐心走过了一条长路线！",
      start: [2, 6],
      moves: "UURRDRRDLLDL"
    },
    {
      id: "heart",
      level: "medium",
      name: "爱心礼物",
      emoji: "💛",
      tagline: "把魔尺折成一颗暖暖的爱心",
      intro: "我要折一颗爱心送给喜欢的人。它的路会拐好几个弯，慢慢来，不着急。",
      finish: "爱心完成！这颗爱心送给你，因为你认真又勇敢。",
      start: [2, 2],
      moves: "RRDRDLLDLLULUU"
    },
    {
      id: "rocket",
      level: "medium",
      name: "冲天小火箭",
      emoji: "🚀",
      tagline: "长长的身体，尖尖的头，准备发射",
      intro: "小火箭要出发啦！这一关格子更多，先观察整条路线，再一节一节铺出火箭身体。",
      finish: "三、二、一，发射！你折出的火箭已经冲向星星啦。",
      start: [4, 7],
      moves: "UULULURURURDRDRURD"
    },
    {
      id: "giraffe",
      level: "hard",
      name: "高个长颈鹿",
      emoji: "🦒",
      tagline: "脖子高高的，能看到很远很远",
      intro: "长颈鹿的路线很长，而且没有数字提示。先找一找整条淡淡的路，我会在你需要时帮忙。",
      finish: "长颈鹿把脖子伸得高高的，看到了整片草原！你太有耐心啦。",
      start: [1, 8],
      moves: "UUURRURRRUULUULLLLDDDR"
    },
    {
      id: "crown",
      level: "hard",
      name: "闪亮皇冠",
      emoji: "👑",
      tagline: "尖尖的皇冠，送给最会坚持的小朋友",
      intro: "皇冠有很多尖尖的转角。看仔细，再转弯。每走对一步，皇冠就会亮一点。",
      finish: "皇冠完成！你专注又坚持，今天就是魔尺小大师！",
      start: [1, 6],
      moves: "URURURRDDLLDDRR"
    },
    {
      id: "gem",
      level: "hard",
      name: "魔法宝石",
      emoji: "💎",
      tagline: "绕来绕去，藏着一颗亮晶晶的宝石",
      intro: "最后一关是魔法宝石。它的路会绕大圈，记住：走错也没关系，停下来看看再试一次。",
      finish: "叮！魔法宝石亮起来啦。你把整条长路线都走完了，真了不起！",
      start: [3, 0],
      moves: "RRDRRDDLLDDLLUULUURR"
    }
  ]
};
