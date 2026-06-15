import type { EmergencyEvent } from '../types/game'

const emergencyEvents: EmergencyEvent[] = [
  {
    id: 'event_blackout',
    title: '全城停电',
    description: '突然之间，整栋大楼陷入黑暗。电力系统全面瘫痪，备用电源只能维持十五分钟。你的直播正在播出，成千上万的听众正在收听。必须立刻做出决定！',
    options: [
      { text: '启动备用发电机，继续直播', consequence: '发电机轰鸣着启动了，灯光重新亮起。直播仅中断了两分钟，听众纷纷打来电话称赞你们的专业精神。', fundsChange: -200, ratingChange: 8, reputationChange: 10 },
      { text: '用手机录音继续节目', consequence: '虽然音质大打折扣，但你坚持完成了直播。听众被你的敬业精神打动，但收听率因为音质问题有所下降。', fundsChange: 0, ratingChange: -3, reputationChange: 8 },
      { text: '暂停直播，先确保设备安全', consequence: '你关掉了所有设备等待电力恢复。虽然保护了昂贵的器材，但中断的直播让很多听众失望。', fundsChange: 0, ratingChange: -10, reputationChange: -5 }
    ],
    timeLimit: 60,
    minDay: 3
  },
  {
    id: 'event_storm',
    title: '暴风来袭',
    description: '气象台发布了罕见暴风预警，大风已经切断了城市北区的供电。很多听众被困在家中，正需要你们的声音。但天线摇摇欲坠，继续直播可能损坏设备。',
    options: [
      { text: '坚守岗位继续直播，成为暴风中唯一的声音', consequence: '暴风肆虐了一整夜，但你们的声音从未中断。天亮后，社交媒体上满是听众的感谢——你们是那夜唯一的温暖。', fundsChange: -500, ratingChange: 15, reputationChange: 20 },
      { text: '降低发射功率保护设备', consequence: '发射功率降低后只有部分区域能收到信号，但至少设备和人员都安全了。损失了一些收听率，但也算稳妥之策。', fundsChange: -100, ratingChange: -5, reputationChange: 5 },
      { text: '暂停广播，等暴风过去', consequence: '暴风持续了四个小时，你们白白浪费了黄金时段。设备完好，但听众们失去了那个夜晚唯一的陪伴。', fundsChange: 0, ratingChange: -12, reputationChange: -8 }
    ],
    timeLimit: 45,
    minDay: 5
  },
  {
    id: 'event_scoop',
    title: '独家爆料',
    description: '一个匿名线人声称掌握了某位知名人士的惊人秘密，愿意只给你们电台独家。这个消息一旦播出，收听率会暴涨，但真实性未经核实，可能面临法律风险。',
    options: [
      { text: '先核实再决定，不播未经证实的消息', consequence: '经过调查，发现这条消息是伪造的。你避免了巨大的法律风险和信誉损失，虽然错过了一个可能的爆款，但做得对。', fundsChange: 0, ratingChange: 3, reputationChange: 15 },
      { text: '播出消息，但标注为"待证实"', consequence: '消息播出后收听率飙升，但随后证实消息有误。虽然你做了标注，但公众仍然质疑你们的专业性。短期利益换来长期隐患。', fundsChange: 300, ratingChange: 10, reputationChange: -10 },
      { text: '拒绝播出，坚守新闻底线', consequence: '线人恼羞成怒去了别家电台，对方播了出去结果被告上法庭。你们因为坚守底线赢得了业界尊重。', fundsChange: 0, ratingChange: 5, reputationChange: 18 }
    ],
    timeLimit: 90,
    minDay: 7
  },
  {
    id: 'event_competitor',
    title: '强劲对手',
    description: '一家资金雄厚的新电台在同一频段开播，以高薪挖走了你们的技术骨干，还模仿了你们最火的节目形式。听众开始分流，广告商也在犹豫。',
    options: [
      { text: '创新节目内容，走差异化路线', consequence: '你带领团队开发了两档全新形式的节目，独特的风格让对手无法复制。虽然前期投入不小，但听众逐渐回归，还吸引了新的受众群。', fundsChange: -800, ratingChange: 10, reputationChange: 12 },
      { text: '提升节目质量，用实力正面对决', consequence: '你们加班加点打磨每一期节目，质量明显提升。听众虽然增长缓慢，但忠诚度更高了。这是一场持久战，但你选择了正确的方向。', fundsChange: -300, ratingChange: 5, reputationChange: 8 },
      { text: '打价格战，降低广告费留住客户', consequence: '价格战虽然保住了部分广告商，但利润大幅缩水。对手也开始降价，陷入了恶性循环。短期有效，但不是长久之计。', fundsChange: -600, ratingChange: -2, reputationChange: -3 }
    ],
    timeLimit: 120,
    minDay: 10
  },
  {
    id: 'event_caller_crisis',
    title: '热线危机',
    description: '一通来电中，对方声称自己正在天台上想要轻生。直播正在播出，数万听众正在收听。你必须在保护当事人和维持直播之间做出艰难选择。',
    options: [
      { text: '保持通话，用温暖的语言安抚对方', consequence: '你用了整整二十分钟耐心倾听、温柔劝导，最终对方从天台走了下来。这段直播被无数人收听，成为了那个夜晚最温暖的力量。', fundsChange: 0, ratingChange: 20, reputationChange: 25 },
      { text: '转接专业心理热线，继续正常直播', consequence: '你迅速将电话转给了专业机构，对方得到了专业帮助。直播恢复正常，但部分听众觉得你太冷处理了。', fundsChange: 0, ratingChange: -3, reputationChange: 5 },
      { text: '中断直播，全身心处理危机', consequence: '你切断了直播信号，全力与对方沟通。虽然直播中断了，但你救了一个生命。听众理解你的选择，但收听率受到了影响。', fundsChange: 0, ratingChange: -8, reputationChange: 15 }
    ],
    timeLimit: 30,
    minDay: 6
  },
  {
    id: 'event_sponsor',
    title: '金主条件',
    description: '一家大企业愿意以三倍价格赞助你们的节目，但条件是在每档节目中植入大量广告，并且要求你们取消一档他们"不喜欢"的节目。那档节目收听率不高，但深受一小群忠实听众喜爱。',
    options: [
      { text: '拒绝赞助，保留所有节目', consequence: '你拒绝了金主，那档小众节目继续播出。虽然资金紧张了一阵子，但忠实听众的口碑传播反而带来了更多关注。', fundsChange: -500, ratingChange: 5, reputationChange: 15 },
      { text: '接受赞助，取消那档节目', consequence: '资金问题解决了，但那群忠实听众愤怒地离开了。他们在网上发声，指责你们出卖灵魂。短期获利，长期口碑受损。', fundsChange: 1500, ratingChange: 3, reputationChange: -15 },
      { text: '谈判，保留节目但增加广告', consequence: '经过艰难的谈判，你保住了那档节目，但广告时间增加了。双方都不太满意，但至少没有人被彻底抛弃。', fundsChange: 800, ratingChange: -2, reputationChange: 3 }
    ],
    timeLimit: 90,
    minDay: 8
  },
  {
    id: 'event_host_scandal',
    title: '主播风波',
    description: '你的当家主播在社交媒体上发表了争议性言论，引发了轩然大波。广告商威胁撤资，听众群体分裂。主播是你的老友，也是电台的核心人物。',
    options: [
      { text: '让主播公开道歉，暂时停职反省', consequence: '主播虽然不情愿但接受了安排。停职期间收听率下滑，但风波逐渐平息。三周后主播回归，变得更加谨慎成熟。', fundsChange: -400, ratingChange: -5, reputationChange: 10 },
      { text: '力挺主播，强调言论自由', consequence: '你的坚定态度赢得了一批忠实粉丝的支持，但也激怒了另一批人。广告商撤走了一半，电台陷入了财务困境。', fundsChange: -1000, ratingChange: 8, reputationChange: -10 },
      { text: '让主播辞职，与争议切割', consequence: '主播含泪离开，你失去了一位好友和核心人物。虽然风波迅速平息，但节目质量明显下降，需要很长时间恢复。', fundsChange: -200, ratingChange: -10, reputationChange: 5 }
    ],
    timeLimit: 60,
    minDay: 12
  },
  {
    id: 'event_technology',
    title: '技术升级',
    description: '一家科技公司提出为你们免费升级全套数字化设备，条件是试用他们尚在测试阶段的新系统。升级后音质和互动性大幅提升，但系统不稳定，可能随时崩溃。',
    options: [
      { text: '接受升级，趁热打铁', consequence: '新系统在第二天就崩溃了，整整两小时的直播变成了静默。但修复后的系统确实强大，一个月后收听率创新高。值得冒险吗？至少现在是了。', fundsChange: 200, ratingChange: 12, reputationChange: -5 },
      { text: '拒绝，保持现有稳定系统', consequence: '你选择了稳妥。竞争对手先一步接受了升级，暂时领先了一截。但三个月后他们的系统出了大故障，而你始终稳如磐石。', fundsChange: 0, ratingChange: -3, reputationChange: 8 },
      { text: '只升级部分非核心设备', consequence: '你只接受了录音和后期设备的升级，直播系统保持原样。音质有所提升，互动功能没变。一个折中方案，不算惊艳但足够安全。', fundsChange: 100, ratingChange: 5, reputationChange: 3 }
    ],
    timeLimit: 120,
    minDay: 9
  },
  {
    id: 'event_community',
    title: '社区求援',
    description: '附近老旧小区突发火灾，数十户家庭受灾。社区负责人来电请求你们帮忙广播求援信息。现在是黄金时段，原本安排了高收听率的悬疑节目。',
    options: [
      { text: '立刻中断节目，全力播报求援信息', consequence: '你的广播为受灾居民送去了急需的物资和帮助。虽然收听率受了影响，但整个社区都在感谢你们。这是电台存在的真正意义。', fundsChange: -100, ratingChange: 5, reputationChange: 25 },
      { text: '在节目间隙插播求援信息', consequence: '你一边保持正常节目，一边在间隙播报求援信息。两种需求都兼顾了，但求援信息的传播效果打了折扣。', fundsChange: 0, ratingChange: 0, reputationChange: 8 },
      { text: '调整为特别直播，将求援与节目结合', consequence: '你把悬疑节目改成了"深夜守望"特别直播，一边播报求援信息，一边接听志愿者来电。收听率不降反升，还募集了大量物资。完美的解决方案。', fundsChange: -50, ratingChange: 15, reputationChange: 20 }
    ],
    timeLimit: 45,
    minDay: 4
  },
  {
    id: 'event_award',
    title: '年度评选',
    description: '年度最佳深夜电台评选开始了，你们被提名了。组委会要求提交一段最能代表电台精神的直播录音参赛。你需要选择提交哪一段。',
    options: [
      { text: '提交那次安抚轻生来电的录音', consequence: '那段录音感动了所有评委，你们毫无悬念地获得了年度大奖。领奖时，你在台上说：电台不只是声音，它是深夜里的一盏灯。', fundsChange: 500, ratingChange: 15, reputationChange: 20 },
      { text: '提交那期最高收听率的节目', consequence: '虽然制作精良，但评委觉得缺乏灵魂。你们获得了提名奖，虽然没有夺冠，但也算是一种认可。', fundsChange: 200, ratingChange: 5, reputationChange: 8 },
      { text: '提交暴风夜坚守直播的录音', consequence: '暴风夜的坚持打动了评委，你们获得了"最佳职业精神"特别奖。虽然没有拿到大奖，但这个称号更贴合你们的初心。', fundsChange: 300, ratingChange: 10, reputationChange: 15 }
    ],
    timeLimit: 120,
    minDay: 15
  }
]

export default emergencyEvents
