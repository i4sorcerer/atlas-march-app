/* =========================================================================
 *  百变魔尺 · 实物折法手册数据
 *  start: 起点格子 [x, y]
 *  moves: 每一节在示意图上的朝向 R=右 / L=左 / U=上 / D=下
 *  坐标统一放在 9 × 9 网格里，用来画成品轮廓和折叠顺序。
 *  页面不要求孩子在屏幕上走格子，而是对着图折手里的实物魔尺。
 * ========================================================================= */
window.MAGIC_SNAKE_DATA = {
  boardSize: 9,

  levels: [
    {
      id: "easy",
      name: "小试身手",
      emoji: "🌱",
      stars: "⭐",
      desc: "转弯少、步骤短，我会把每一节都标出来。",
      showNumbers: true
    },
    {
      id: "medium",
      name: "百变高手",
      emoji: "🌟",
      stars: "⭐⭐",
      desc: "关节多了一点，跟着步骤慢慢数、慢慢折。",
      showNumbers: true
    },
    {
      id: "hard",
      name: "魔尺大师",
      emoji: "🏆",
      stars: "⭐⭐⭐",
      desc: "路线更长，适合已经会数关节的小小魔尺手。",
      showNumbers: true
    }
  ],

  shapes: [
    {
      id: "snake",
      level: "easy",
      name: "扭扭小蛇",
      emoji: "🐍",
      tagline: "弯一弯，像一条会跳舞的小蛇",
      intro: "我是 Mario！先来一条扭扭小蛇。把魔尺拉直，从红头开始数关节，跟着我一次折一个弯。",
      finish: "小蛇扭起来啦！摸一摸它的三个弯，再和屏幕上的成品图比一比。",
      start: [1, 2],
      moves: "RRDDRRUU"
    },
    {
      id: "stairs",
      level: "easy",
      name: "小楼梯",
      emoji: "🪜",
      tagline: "几个直角弯，一步一步爬高高",
      intro: "小楼梯要一步一步爬高。先让前几节排直，再在关节处转 90 度，不要着急。",
      finish: "小楼梯搭好啦！从下往上数一数，每一级台阶都一样高。",
      start: [1, 5],
      moves: "RURURUR"
    },
    {
      id: "lightning",
      level: "easy",
      name: "小闪电",
      emoji: "⚡",
      tagline: "转个弯，再转个弯，闪电出发",
      intro: "小闪电喜欢拐弯。看着图找到每个关节，折一下，再折一下，闪电就出现了。",
      finish: "噼里啪啦！小闪电折好啦！把作品举起来，看看它像不像一道闪电。",
      start: [2, 1],
      moves: "RRDLLDRR"
    },
    {
      id: "dog",
      level: "medium",
      name: "摇尾小狗",
      emoji: "🐶",
      tagline: "长耳朵、短尾巴，一只好奇的小狗",
      intro: "轮到小狗出场啦！先把魔尺拉直，从小狗的头开始数关节，耳朵和尾巴要最后检查。",
      finish: "汪汪！摇尾小狗来找你玩啦。你耐心折过了好几个关节，真棒！",
      start: [2, 6],
      moves: "UURRDRRDLLDL"
    },
    {
      id: "heart",
      level: "medium",
      name: "爱心礼物",
      emoji: "💛",
      tagline: "把魔尺折成一颗暖暖的爱心",
      intro: "我要折一颗爱心送给喜欢的人。爱心有几个弯，先看成品图，再从一个红头开始折。",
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
      intro: "小火箭要出发啦！先把魔尺拉直，从火箭尖尖的头开始，一节一节折出身体和尾翼。",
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
      intro: "长颈鹿的脖子很长。折的时候先折身体，再折高高的脖子，最后检查四条腿。",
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
      intro: "皇冠有很多尖尖的转角。先数清关节，再一个一个折，别把方向转反哦。",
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
      intro: "最后一关是魔法宝石。它的路线会绕大圈，折错了就退回一个关节，看清楚再试一次。",
      finish: "叮！魔法宝石亮起来啦。你把整条长路线都折完了，真了不起！",
      start: [3, 0],
      moves: "RRDRRDDLLDDLLUULUURR"
    }
  ]
};
