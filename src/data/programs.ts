import type { Program } from '../types/game'

const programs: Program[] = [
  {
    id: 'prog_qgss',
    name: '深夜情感热线',
    type: '情感',
    moodEffect: { warmth: 12, relaxation: 5 },
    ratingBase: 65,
    description: '接听听众的深夜倾诉，用温暖的话语抚慰每一颗孤独的心。那些在白天无法说出口的话，都在这里找到了出口。',
    unlocked: true
  },
  {
    id: 'prog_qgds',
    name: '午夜情书',
    type: '情感',
    moodEffect: { warmth: 15, passion: 5 },
    ratingBase: 60,
    description: '朗读听众写下的情书与心事，让文字在电波中化为最动人的低语。每一封情书背后，都有一段刻骨铭心的故事。',
    unlocked: true
  },
  {
    id: 'prog_xyms',
    name: '暗夜迷踪',
    type: '悬疑',
    moodEffect: { suspense: 18, warmth: -3 },
    ratingBase: 70,
    description: '层层递进的悬疑故事，让听众在安全之中体验心跳加速的刺激。每一个线索都是通往真相的钥匙，而你永远不知道下一个转折在哪里。',
    unlocked: true
  },
  {
    id: 'prog_xysl',
    name: '都市传说解密',
    type: '悬疑',
    moodEffect: { suspense: 15, warmth: -5 },
    ratingBase: 68,
    description: '深入调查城市中流传的诡异故事，用理性的声音拨开迷信的迷雾。有些传说背后是真相，而有些真相比传说更令人不寒而栗。',
    unlocked: false
  },
  {
    id: 'prog_yydm',
    name: '午夜点唱机',
    type: '音乐',
    moodEffect: { passion: 10, relaxation: 8 },
    ratingBase: 55,
    description: '为听众播放他们点播的歌曲，每首歌都承载着一段独特的记忆。在旋律中，我们找到彼此的共鸣。',
    unlocked: true
  },
  {
    id: 'prog_yyyj',
    name: '音乐夜游记',
    type: '音乐',
    moodEffect: { relaxation: 12, warmth: 5 },
    ratingBase: 58,
    description: '带领听众踏上一段音乐之旅，从经典到前卫，从东方到西方。在深夜的频道里，音符是最好的旅伴。',
    unlocked: false
  },
  {
    id: 'prog_zxjb',
    name: '深宵资讯站',
    type: '资讯',
    moodEffect: { relaxation: 8, warmth: 3 },
    ratingBase: 50,
    description: '整理一天的重要新闻与趣事，用轻松的方式为听众扫除信息疲劳。知识不必沉重，深夜也能轻松获取。',
    unlocked: true
  },
  {
    id: 'prog_zxyr',
    name: '午夜预言家',
    type: '资讯',
    moodEffect: { suspense: 8, relaxation: 5 },
    ratingBase: 55,
    description: '解读社会热点背后的深层逻辑，预测未来趋势。深夜的思考者，总能看到白天忽略的真相。',
    unlocked: false
  },
  {
    id: 'prog_ftsk',
    name: '深夜会客厅',
    type: '访谈',
    moodEffect: { warmth: 8, passion: 5 },
    ratingBase: 62,
    description: '邀请各行各业的深夜工作者，聆听他们不一样的人生故事。当城市沉睡时，有些人依然在守护着什么。',
    unlocked: true
  },
  {
    id: 'prog_ftxl',
    name: '星空对话',
    type: '访谈',
    moodEffect: { warmth: 10, relaxation: 8 },
    ratingBase: 60,
    description: '与来自远方的嘉宾进行深度对话，探讨人生、梦想与宇宙。在星光下，每个灵魂都变得更加坦诚。',
    unlocked: false
  },
  {
    id: 'prog_gsdj',
    name: '灯下故事集',
    type: '故事',
    moodEffect: { warmth: 10, suspense: 5, relaxation: 5 },
    ratingBase: 72,
    description: '精心讲述一个个完整的短篇故事，或温馨或惊悚，让听众在想象的世界中自由遨游。好故事是深夜最好的陪伴。',
    unlocked: true
  },
  {
    id: 'prog_gslc',
    name: '老城茶话',
    type: '故事',
    moodEffect: { warmth: 12, relaxation: 10 },
    ratingBase: 65,
    description: '讲述这座城市百年来的传奇与轶事，在茶香与旧时光中，发现那些被遗忘的角落里隐藏的温情。',
    unlocked: false
  },
  {
    id: 'prog_qgxn',
    name: '心语信箱',
    type: '情感',
    moodEffect: { warmth: 18, relaxation: 8 },
    ratingBase: 58,
    description: '拆阅听众寄来的匿名信件，在字里行间感受人间真情。有些话只能写给陌生人，有些心事只愿被陌生人看见。',
    unlocked: false
  },
  {
    id: 'prog_xymj',
    name: '午夜档案',
    type: '悬疑',
    moodEffect: { suspense: 20, warmth: -8 },
    ratingBase: 75,
    description: '还原真实案件的始末，在冷静的叙述中追寻正义的光芒。真相不会因为黑夜的笼罩而消失，它只是在等待被揭开。',
    unlocked: false
  },
  {
    id: 'prog_yysj',
    name: '声音实验室',
    type: '音乐',
    moodEffect: { passion: 12, suspense: 5 },
    ratingBase: 52,
    description: '探索声音的边界，从环境音到实验音乐，重新定义听觉体验。在这里，一切声音都可能成为艺术。',
    unlocked: false
  }
]

export default programs
