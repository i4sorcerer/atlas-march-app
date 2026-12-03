/* =========================================================================
 *  全科启蒙 · 分类目录配置（三级结构）
 *  结构：一级学科(category) → 二级子类(sub) → 三级知识点(topic)
 *
 *  后续拓展只需在这里增加数据即可：
 *    - 新增一级学科：往 CATEGORIES 数组里加一项
 *    - 新增二级子类：往对应学科的 subs 里加一项
 *    - 新增知识点：往对应子类的 topics 里加一项，填好 url 即可
 *
 *  topic 字段说明：
 *    id       唯一标识（用于路由/记录测验成绩）
 *    title    知识点名称
 *    emoji    小图标
 *    desc     一句话简介
 *    url      内容页地址（相对门户根目录）；留空 "" 表示"敬请期待"占位
 *    ready    true=已完成可点击   false=占位待补充
 * ========================================================================= */

window.CATEGORIES = [
  {
    id: "insights",
    name: "个人洞察",
    emoji: "🧭",
    color: "#1f5ec9",
    desc: "我关心的主题最新研判（AI 每日自动更新）",
    url: "../insights/index.html"
  },
  {
    id: "webnav",
    name: "网址导航",
    emoji: "🌐",
    color: "#5B7CFA",
    desc: "好玩又安全的网站，按分类逛一逛！",
    url: "../webnav/index.html"
  },
  {
    id: "space",
    name: "航天探索",
    emoji: "🚀",
    color: "#5B7CFA",
    desc: "冲出地球，飞向星辰大海！",
    subs: [
      {
        id: "rocket",
        name: "火箭",
        emoji: "🚀",
        refs: { title: "参考资源库", emoji: "📚", desc: "双语航天科普素材库（视频 / 纪录片 / 播客）", url: "../changzheng/resources.html" },
        topics: [
          { id: "falcon9", title: "猎鹰9号", emoji: "🚀", desc: "会自己飞回来的可回收火箭", url: "../falcon9/falcon9.html", ready: true },
          { id: "falcon9-3d", title: "猎鹰9号 3D 发射实验室", emoji: "🛰️", desc: "手动拆解火箭，观看分级发射与一级回收", url: "../falcon9/falcon9-3d.html", ready: true },
          { id: "starship", title: "星舰 Starship（IFT-14）", emoji: "🚀", desc: "首次入轨！2026-09-28 第14次试飞全记录", url: "../starship/starship.html", ready: true }
        ]
      },
      {
        id: "changzheng",
        name: "长征系列火箭",
        emoji: "🇨🇳",
        topics: [
          { id: "cz10", title: "长征十号", emoji: "🚀", desc: "中国载人登月的大力士火箭", url: "../changzheng/cz10.html", ready: true },
          { id: "cz5", title: "长征五号", emoji: "🚀", desc: "中国的大火箭胖五", url: "../changzheng/cz5.html", ready: true },
          { id: "cz2f", title: "长征二号F", emoji: "🚀", desc: "送神舟飞船上太空的火箭", url: "../changzheng/cz2f.html", ready: true }
        ]
      },
      {
        id: "zhuque",
        name: "朱雀系列火箭",
        emoji: "🐦",
        refs: { title: "朱雀火箭家族", emoji: "🚀", desc: "蓝箭航天朱雀一号 / 二号 / 三号，一张图看全", url: "../zhuque/zhuque.html" },
        topics: [
          { id: "zhuque1", title: "朱雀一号", emoji: "🚀", desc: "中国民营首次轨道发射尝试（2018）", url: "../zhuque/zhuque.html#zhuque1", ready: true },
          { id: "zhuque2", title: "朱雀二号", emoji: "🚀", desc: "全球首枚入轨液氧甲烷火箭（2023）", url: "../zhuque/zhuque.html#zhuque2", ready: true },
          { id: "zhuque3", title: "朱雀三号", emoji: "🛸", desc: "可回收·中国首次火箭陆地回收（2026）", url: "../zhuque/zhuque.html#zhuque3", ready: true }
        ]
      },
      {
        id: "missile",
        name: "导弹",
        emoji: "🛡️",
        refs: { title: "东风导弹家族", emoji: "🇨🇳", desc: "东风系列导弹，一张图看全", url: "../dongfeng/dongfeng.html" },
        topics: [
          { id: "df5c", title: "东风5C", emoji: "🛡️", desc: "液体洲际战略核导弹·2025阅兵压轴亮相", url: "../dongfeng/dongfeng.html#df5c", ready: true },
          { id: "df5", title: "东风5", emoji: "🚀", desc: "中国第一代洲际导弹（1980首飞成功）", url: "../dongfeng/dongfeng.html#df5", ready: true },
          { id: "df5a", title: "东风5A", emoji: "🚀", desc: "东风五号升级版·射程1.5万公里", url: "../dongfeng/dongfeng.html#df5a", ready: true },
          { id: "df41", title: "东风41", emoji: "🚚", desc: "公路机动洲际导弹（2019阅兵亮相）", url: "../dongfeng/dongfeng.html#df41", ready: true },
          { id: "df31", title: "东风31", emoji: "🚀", desc: "新型陆基洲际导弹", url: "../dongfeng/dongfeng.html#df31", ready: true },
          { id: "df17", title: "东风17", emoji: "⚡", desc: "高超声速导弹·飞得极快", url: "../dongfeng/dongfeng.html#df17", ready: true },
          { id: "df26", title: "东风26", emoji: "🎯", desc: "中远程弹道导弹", url: "../dongfeng/dongfeng.html#df26", ready: true }
        ]
      },
      {
        id: "mars",
        name: "火星探测",
        emoji: "🔴",
        refs: { title: "火星探测器全家福", emoji: "🛰️", desc: "登录过火星的所有探测器与飞行器，一张图看全", url: "../zhurong-hao/mars-missions.html" },
        topics: [
          { id: "zhurong", title: "祝融号火星车（互动版）", emoji: "🔥", desc: "在火星上开车的中国探测车，可拆解、可驾驶", url: "../zhurong-hao/index.html", ready: true },
          { id: "mars3", title: "火星3号", emoji: "🛰️", desc: "苏联·人类首次火星软着陆（1971）", url: "../zhurong-hao/mars-missions.html#mars3", ready: true },
          { id: "viking1", title: "海盗1号", emoji: "🤖", desc: "美国·首个长期工作的着陆器（1976）", url: "../zhurong-hao/mars-missions.html#viking1", ready: true },
          { id: "viking2", title: "海盗2号", emoji: "🤖", desc: "美国·海盗1号的双胞胎着陆器（1976）", url: "../zhurong-hao/mars-missions.html#viking2", ready: true },
          { id: "pathfinder", title: "探路者 + 旅居者", emoji: "🚗", desc: "美国·首辆火星车（1997）", url: "../zhurong-hao/mars-missions.html#pathfinder", ready: true },
          { id: "spirit", title: "勇气号", emoji: "🚙", desc: "美国·双胞胎火星车哥哥（2004）", url: "../zhurong-hao/mars-missions.html#spirit", ready: true },
          { id: "opportunity", title: "机遇号", emoji: "🚙", desc: "美国·火星马拉松冠军（2004）", url: "../zhurong-hao/mars-missions.html#opportunity", ready: true },
          { id: "phoenix", title: "凤凰号", emoji: "⛏️", desc: "美国·挖到火星水冰（2008）", url: "../zhurong-hao/mars-missions.html#phoenix", ready: true },
          { id: "curiosity", title: "好奇号", emoji: "🚜", desc: "美国·核动力火星车，至今在岗（2012）", url: "../zhurong-hao/mars-missions.html#curiosity", ready: true },
          { id: "insight", title: "洞察号", emoji: "👂", desc: "美国·火星地震听诊器（2018）", url: "../zhurong-hao/mars-missions.html#insight", ready: true },
          { id: "perseverance", title: "毅力号", emoji: "🛰️", desc: "美国·带首架外星直升机机智号（2021）", url: "../zhurong-hao/mars-missions.html#perseverance", ready: true }
        ]
      },
      {
        id: "solar-system",
        name: "太阳系",
        emoji: "🪐",
        topics: [
          { id: "planets", title: "八大行星", emoji: "🌍", desc: "太阳系里的行星兄弟们", url: "../topics/topic.html?id=planets", ready: true },
          { id: "sun", title: "太阳", emoji: "☀️", desc: "给我们光和热的大火球", url: "../topics/topic.html?id=sun", ready: true },
          { id: "moon", title: "月球", emoji: "🌕", desc: "地球最亲密的小伙伴", url: "../topics/topic.html?id=moon", ready: true }
        ]
      },
      {
        id: "station",
        name: "空间站",
        emoji: "🛰️",
        topics: [
          { id: "tiangong", title: "天宫空间站", emoji: "🛰️", desc: "航天员在太空里的家", url: "../topics/topic.html?id=tiangong", ready: true }
        ]
      }
    ]
  },
  {
    id: "history",
    name: "历史人文",
    emoji: "🏛️",
    color: "#E8A33D",
    desc: "穿越时空，看看古人的故事！",
    subs: [
      {
        id: "mario-time-travel",
        name: "Mario 时空绘本",
        emoji: "🧭",
        refs: { title: "Mario 的中华五千年", emoji: "🗺️", desc: "黄铜时空罗盘 · 按时间线更新的互动历史绘本", url: "../history-adventures/index.html" },
        topics: [
          { id: "mario-history-01-01", title: "你听过这些传说吗？", emoji: "🥚", desc: "第一章第 1 节：盘古开天 · 女娲造人 · 传说与考古线索", url: "../history-adventures/chapter-01/section-01.html", ready: true },
          { id: "mario-history-01-02", title: "涿鹿之战", emoji: "🔥", desc: "第一章第 2 节：炎帝、黄帝和蚩尤的传说 · 炎黄子孙", url: "../history-adventures/episode.html?id=01-02", ready: true },
          { id: "mario-history-01-03", title: "大禹治水", emoji: "🌊", desc: "第一章第 3 节：观察水流 · 开渠疏导 · 治水传说", url: "../history-adventures/episode.html?id=01-03", ready: true },
          { id: "mario-history-02-01", title: "青铜与礼乐", emoji: "🏺", desc: "第二章：甲骨文 · 青铜器 · 夏商西周", url: "../history-adventures/episode.html?id=02-01", ready: true },
          { id: "mario-history-03-01", title: "百家争鸣", emoji: "📜", desc: "第三章：铁器牛耕 · 都江堰 · 孔子、老子和墨子", url: "../history-adventures/episode.html?id=03-01", ready: true },
          { id: "mario-history-04-01", title: "大一统", emoji: "🐉", desc: "第四章：秦的统一 · 丝绸之路 · 造纸术", url: "../history-adventures/episode.html?id=04-01", ready: true },
          { id: "mario-history-05-01", title: "分裂与交融", emoji: "🪷", desc: "第五章：石窟艺术 · 胡床与胡饼 · 文化交流", url: "../history-adventures/episode.html?id=05-01", ready: true },
          { id: "mario-history-06-01", title: "盛世长安", emoji: "🏯", desc: "第六章：大运河 · 科举 · 唐诗", url: "../history-adventures/episode.html?id=06-01", ready: true },
          { id: "mario-history-07-01", title: "风雅与发明", emoji: "🍵", desc: "第七章：活字印刷 · 指南针 · 交子与夜市", url: "../history-adventures/episode.html?id=07-01", ready: true },
          { id: "mario-history-08-01", title: "辽阔的交流", emoji: "🐎", desc: "第八章：大都 · 驿站 · 元曲与棉布", url: "../history-adventures/episode.html?id=08-01", ready: true },
          { id: "mario-history-09-01", title: "远航与市井", emoji: "⛵", desc: "第九章：郑和下西洋 · 紫禁城 · 城市阅读", url: "../history-adventures/episode.html?id=09-01", ready: true },
          { id: "mario-history-10-01", title: "最后一个王朝", emoji: "🏮", desc: "第十章：康乾时期 · 鸦片战争 · 帝制结束", url: "../history-adventures/episode.html?id=10-01", ready: true },
          { id: "mario-history-11-01", title: "历史还在继续", emoji: "🚄", desc: "尾声：从近代到今天 · 五千年里什么变了、什么没变", url: "../history-adventures/episode.html?id=11-01", ready: true }
        ]
      },
      {
        id: "china-dynasty",
        name: "中华朝代",
        emoji: "🐉",
        refs: { title: "明朝完整历史", emoji: "🏯", desc: "十六帝 + 核心人物 + 大事年表（1368–1644）", url: "../history-kids/ming.html" },
        topics: [
          { id: "dynasties", title: "中华历史朝代", emoji: "🐉", desc: "从夏商周到现代的五千年", url: "../history-kids/index.html", ready: true },
          { id: "ming-history", title: "明朝完整历史", emoji: "🏯", desc: "1368–1644：16 位皇帝 + 核心人物 + 大事年表", url: "../history-kids/ming.html", ready: true }
        ]
      },
      {
        id: "world-civil",
        name: "世界文明",
        emoji: "🌏",
        topics: [
          { id: "egypt", title: "古埃及", emoji: "🔺", desc: "金字塔与法老的神秘国度", url: "../history-kids/egypt.html", ready: true },
          { id: "rome", title: "古罗马", emoji: "🏟️", desc: "斗兽场与角斗士的时代", url: "../history-kids/rome.html", ready: true }
        ]
      },
      {
        id: "invention-old",
        name: "古代发明",
        emoji: "🧭",
        topics: [
          { id: "four-inventions", title: "四大发明", emoji: "📜", desc: "造纸、印刷、火药、指南针", url: "../history-kids/four-inventions.html", ready: true }
        ]
      }
    ]
  },
  {
    id: "animals",
    name: "动物世界",
    emoji: "🦁",
    color: "#3DBE8B",
    desc: "认识地球上有趣的小伙伴们！",
    subs: [
      {
        id: "land",
        name: "陆地动物",
        emoji: "🐘",
        topics: [
          { id: "lion", title: "狮子", emoji: "🦁", desc: "草原之王", url: "../topics/topic.html?id=lion", ready: true },
          { id: "elephant", title: "大象", emoji: "🐘", desc: "陆地上最大的动物", url: "../topics/topic.html?id=elephant", ready: true }
        ]
      },
      {
        id: "ocean",
        name: "海洋动物",
        emoji: "🐋",
        topics: [
          { id: "whale", title: "鲸鱼", emoji: "🐋", desc: "海里的巨无霸", url: "../topics/topic.html?id=whale", ready: true },
          { id: "dolphin", title: "海豚", emoji: "🐬", desc: "聪明的海洋精灵", url: "../topics/topic.html?id=dolphin", ready: true }
        ]
      },
      {
        id: "dinosaur",
        name: "恐龙",
        emoji: "🦖",
        topics: [
          { id: "trex", title: "霸王龙", emoji: "🦖", desc: "远古最凶猛的猎手", url: "../topics/topic.html?id=trex", ready: true },
          { id: "triceratops", title: "三角龙", emoji: "🦕", desc: "头上有三只角的恐龙", url: "../topics/topic.html?id=triceratops", ready: true }
        ]
      }
    ]
  },
  {
    id: "science",
    name: "自然科学",
    emoji: "🔬",
    color: "#C05CE8",
    desc: "做个小小科学家，探索世界的奥秘！",
    subs: [
      {
        id: "physics",
        name: "物理现象",
        emoji: "🔭",
        topics: [
          { id: "magnet", title: "磁铁的秘密", emoji: "🧲", desc: "为什么磁铁能吸东西", url: "../topics/topic.html?id=magnet", ready: true },
          { id: "light", title: "光和影子", emoji: "🌈", desc: "彩虹是怎么来的", url: "../topics/topic.html?id=light", ready: true }
        ]
      },
      {
        id: "chemistry",
        name: "化学反应",
        emoji: "⚗️",
        topics: [
          { id: "volcano", title: "小苏打火山", emoji: "🌋", desc: "厨房里的化学魔法", url: "../topics/topic.html?id=volcano", ready: true }
        ]
      },
      {
        id: "weather",
        name: "天气气象",
        emoji: "🌦️",
        topics: [
          { id: "rain", title: "下雨的秘密", emoji: "🌧️", desc: "水的旅行故事", url: "../topics/topic.html?id=rain", ready: true },
          { id: "rainbow", title: "彩虹", emoji: "🌈", desc: "天空中的七色桥", url: "../topics/topic.html?id=rainbow", ready: true }
        ]
      }
    ]
  },
  {
    id: "body",
    name: "人体奥秘",
    emoji: "🧑‍⚕️",
    color: "#EF6F8B",
    desc: "认识我们自己的身体！",
    subs: [
      {
        id: "organs",
        name: "身体器官",
        emoji: "❤️",
        topics: [
          { id: "heart", title: "心脏", emoji: "❤️", desc: "身体里不停工作的小马达", url: "../topics/topic.html?id=heart", ready: true },
          { id: "brain", title: "大脑", emoji: "🧠", desc: "指挥全身的总司令", url: "../topics/topic.html?id=brain", ready: true }
        ]
      },
      {
        id: "senses",
        name: "五种感觉",
        emoji: "👁️",
        topics: [
          { id: "eyes", title: "眼睛", emoji: "👁️", desc: "我们怎么看见东西", url: "../topics/topic.html?id=eyes", ready: true }
        ]
      },
      {
        id: "health",
        name: "健康习惯",
        emoji: "🦷",
        topics: [
          { id: "teeth", title: "刷牙的学问", emoji: "🦷", desc: "怎么保护小牙齿", url: "../topics/topic.html?id=teeth", ready: true }
        ]
      }
    ]
  },
  {
    id: "earth",
    name: "地球家园",
    emoji: "🌍",
    color: "#4FB6C4",
    desc: "我们生活的蓝色星球！",
    subs: [
      {
        id: "geography",
        name: "地理地貌",
        emoji: "⛰️",
        topics: [
          { id: "mountain", title: "高山", emoji: "⛰️", desc: "世界最高的山在哪里", url: "../topics/topic.html?id=mountain", ready: true }
        ]
      },
      {
        id: "ocean-earth",
        name: "海洋",
        emoji: "🌊",
        topics: [
          { id: "sea", title: "神奇的大海", emoji: "🌊", desc: "海水为什么是咸的", url: "../topics/topic.html?id=sea", ready: true }
        ]
      },
      {
        id: "disaster",
        name: "火山地震",
        emoji: "💥",
        topics: [
          { id: "earthquake", title: "地震", emoji: "🌐", desc: "大地为什么会摇晃", url: "../topics/topic.html?id=earthquake", ready: true }
        ]
      }
    ]
  },
  {
    id: "math",
    name: "数学思维",
    emoji: "🔢",
    color: "#F2994A",
    desc: "玩转数字，锻炼小脑筋！",
    subs: [
      {
        id: "number-shape",
        name: "数与形",
        emoji: "📐",
        topics: [
          { id: "counting", title: "有趣的数数", emoji: "🔢", desc: "从1数到无穷大", url: "../topics/topic.html?id=counting", ready: true },
          { id: "shapes", title: "认识图形", emoji: "🔷", desc: "圆形方形三角形", url: "../topics/topic.html?id=shapes", ready: true }
        ]
      },
      {
        id: "logic",
        name: "逻辑推理",
        emoji: "🧩",
        topics: [
          { id: "puzzle", title: "找规律", emoji: "🧩", desc: "训练小小侦探脑", url: "../topics/topic.html?id=puzzle", ready: true }
        ]
      }
    ]
  },
  {
    id: "tech",
    name: "科技发明",
    emoji: "💡",
    color: "#7A7CF0",
    desc: "看看聪明人发明了什么！",
    subs: [
      {
        id: "vehicle",
        name: "交通工具",
        emoji: "🚗",
        topics: [
          { id: "train", title: "高铁", emoji: "🚄", desc: "跑得飞快的地面火箭", url: "../topics/topic.html?id=train", ready: true },
          { id: "plane", title: "飞机", emoji: "✈️", desc: "在天上飞的大铁鸟", url: "../topics/topic.html?id=plane", ready: true },
          { id: "mario-helicopter", title: "马里奥直升机（2D）", emoji: "🚁", desc: "按住上升，躲开砖块和炮弹", url: "../tech/mario-helicopter.html", ready: true },
          { id: "mario-helicopter-3d", title: "马里奥直升机（3D）", emoji: "🚁", desc: "驾驶 3D 直升机穿越中国地标，收集闪闪文物", url: "../tech/mario-helicopter-3d.html", ready: true }
        ]
      },
      {
        id: "car",
        name: "汽车",
        emoji: "🚙",
        refs: { title: "纯电动汽车全车拆解", emoji: "🔧", desc: "整车 → 系统 → 总成 → 零件，一层层拆开（双语）", url: "../car/car.html" },
        topics: [
          { id: "car-structure", title: "纯电动汽车全车拆解", emoji: "🔧", desc: "以纯电车为例：4 大系统 / 21 总成 / 100+ 零件，逐层拆解（双语）", url: "../car/car.html#breakdown", ready: true }
        ]
      },
      {
        id: "robot",
        name: "机器人与AI",
        emoji: "🤖",
        topics: [
          { id: "robot-basic", title: "机器人", emoji: "🤖", desc: "会帮人干活的机器朋友", url: "../topics/topic.html?id=robot-basic", ready: true }
        ]
      },
      {
        id: "daily",
        name: "日常发明",
        emoji: "💡",
        topics: [
          { id: "electricity", title: "电从哪里来", emoji: "⚡", desc: "点亮灯泡的神奇力量", url: "../topics/topic.html?id=electricity", ready: true }
        ]
      }
    ]
  },
  {
    id: "maker",
    name: "创客手工 · DIY",
    emoji: "🛠️",
    color: "#F2662B",
    desc: "动手做起来！自己造一个小发明！",
    subs: [
      {
        id: "diy-car",
        name: "手搓小车",
        emoji: "🚗",
        refs: { title: "参考资源库", emoji: "📚", desc: "手搓小车教程 / 开源项目 / 社群 / 飞控进阶", url: "../balance-car/resources.html" },
        topics: [
          { id: "balance-car", title: "手搓平衡小车", emoji: "⚖️", desc: "父子车库计划：方案 / 路线图 / 采购清单", url: "../balance-car/index.html", ready: true },
          { id: "race-car", title: "手搓竞速小车", emoji: "🏎️", desc: "用纸盒和橡皮筋做的风火轮", url: "../topics/topic.html?id=race-car", ready: true }
        ]
      },
      {
        id: "diy-robot",
        name: "手搓机器人",
        emoji: "🤖",
        topics: [
          { id: "robot-arm", title: "手搓机械臂", emoji: "🦾", desc: "能抓东西的小机械手", url: "../topics/topic.html?id=robot-arm", ready: true },
          { id: "walking-robot", title: "手搓行走机器人", emoji: "🚶", desc: "会自己走路的小机器人", url: "../topics/topic.html?id=walking-robot", ready: true }
        ]
      },
      {
        id: "diy-rocket",
        name: "手搓火箭",
        emoji: "🚀",
        topics: [
          { id: "water-rocket", title: "手搓水火箭", emoji: "💦", desc: "用饮料瓶和打气筒做能飞上天的火箭", url: "../topics/topic.html?id=water-rocket", ready: true },
          { id: "solid-rocket", title: "手搓模型火箭", emoji: "🎆", desc: "用纸筒和回收材料做的小火箭模型", url: "../topics/topic.html?id=solid-rocket", ready: true }
        ]
      },
      {
        id: "diy-tools",
        name: "创客工具箱",
        emoji: "🧰",
        topics: [
          { id: "arduino", title: "认识 Arduino", emoji: "🔌", desc: "小创客都爱的迷你电脑板", url: "../topics/topic.html?id=arduino", ready: true },
          { id: "esp32", title: "认识 ESP32", emoji: "📡", desc: "能连 WiFi 和蓝牙的迷你电脑板", url: "../topics/topic.html?id=esp32", ready: true },
          { id: "safety", title: "安全小课堂", emoji: "⚠️", desc: "用剪刀、胶枪、电池的安全守则", url: "../topics/topic.html?id=safety", ready: true }
        ]
      }
    ]
  },
  {
    id: "english",
    name: "英语启蒙",
    emoji: "🔤",
    color: "#FFB703",
    desc: "用喜欢的故事学英语！",
    subs: [
      {
        id: "disney",
        name: "迪士尼世界",
        emoji: "🏰",
        topics: [
          { id: "disney-world", title: "迪士尼漫游", emoji: "🏰", desc: "米老鼠、冰雪奇缘…边玩边学英语", url: "../english/disney.html", ready: true }
        ]
      },
      {
        id: "english-series",
        name: "英文系列",
        emoji: "📚",
        topics: [
          { id: "dragon-masters-series", title: "驯龙大师 · 30册故事图谱", emoji: "🐉", desc: "完整30册书库 / 六个故事阶段 / 人物与龙档案 / 知识图谱 / 配对游戏 / 双语朗读", url: "../english/dragon-masters-series.html", ready: true },
          { id: "dragon-masters-01-01", title: "驯龙大师 · 第一册互动绘本", emoji: "📖", desc: "第一册第1章 To the Castle · 互动绘本 / 双语朗读 / 人物与龙档案 / 知识图谱", url: "../english/dragon-masters.html", ready: true }
        ]
      },
      {
        id: "basics",
        name: "基础词汇",
        emoji: "🔡",
        topics: [
          { id: "animals-en", title: "动物单词", emoji: "🐶", desc: "cat, dog, lion…", url: "../topics/topic.html?id=animals-en", ready: true },
          { id: "colors-en", title: "颜色单词", emoji: "🌈", desc: "red, blue, green…", url: "../topics/topic.html?id=colors-en", ready: true },
          { id: "numbers-en", title: "数字单词", emoji: "🔢", desc: "one, two, three…", url: "../topics/topic.html?id=numbers-en", ready: true }
        ]
      },
      {
        id: "phonics",
        name: "自然拼读",
        emoji: "🔠",
        topics: [
          { id: "abc", title: "字母 A–Z", emoji: "🔤", desc: "字母发音启蒙", url: "../topics/topic.html?id=abc", ready: true }
        ]
      },
      {
        id: "songs",
        name: "儿歌童谣",
        emoji: "🎵",
        topics: [
          { id: "nursery", title: "英文儿歌", emoji: "🎶", desc: "Twinkle Twinkle…", url: "../topics/topic.html?id=nursery", ready: true }
        ]
      },
      {
        id: "daily",
        name: "日常对话",
        emoji: "💬",
        topics: [
          { id: "greet", title: "问候用语", emoji: "👋", desc: "Hello! Thank you!", url: "../topics/topic.html?id=greet", ready: true }
        ]
      }
    ]
  }
];
