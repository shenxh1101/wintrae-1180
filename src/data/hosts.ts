import type { Host } from '../types/game'

const hosts: Host[] = [
  {
    id: 'host_wenrou',
    name: '林晚秋',
    voiceStyle: '温柔低沉',
    specialty: ['情感', '故事'],
    moodBias: { warmth: 15, relaxation: 10 },
    ability: '夜色呢喃',
    abilityDesc: '每档情感类节目额外提升温暖值5点，听众满意度小幅增加',
    description: '曾是深夜情感热线志愿者，声音如同秋夜的晚风，让每个孤独的灵魂找到归属。她相信每一通深夜来电背后，都藏着一颗渴望被听见的心。'
  },
  {
    id: 'host_shensui',
    name: '顾深渊',
    voiceStyle: '深邃冷静',
    specialty: ['悬疑', '资讯'],
    moodBias: { suspense: 15, warmth: -5 },
    ability: '暗线追踪',
    abilityDesc: '悬疑类节目收听率额外提升10%，紧急事件中获得额外信息提示',
    description: '前调查记者转型主播，擅长用冷静的叙述揭开层层迷雾。他的声音里藏着无数未解之谜，每个深夜都在电波中追寻真相的回响。'
  },
  {
    id: 'host_huopo',
    name: '苏小燃',
    voiceStyle: '活泼清亮',
    specialty: ['音乐', '访谈'],
    moodBias: { passion: 15, warmth: 5 },
    ability: '燃情时刻',
    abilityDesc: '音乐类节目热情值额外提升8点，来电互动中更容易获得高满意度',
    description: '独立音乐人出身的电台女孩，对音乐有着近乎执着的热爱。她相信一首好歌可以照亮整个黑夜，用旋律连接每一个不眠的灵魂。'
  },
  {
    id: 'host_chenwen',
    name: '沈静远',
    voiceStyle: '沉稳磁性',
    specialty: ['资讯', '访谈'],
    moodBias: { relaxation: 12, warmth: 5 },
    ability: '深宵观察',
    abilityDesc: '资讯类节目口碑额外提升8点，每日结算时获得额外资金奖励',
    description: '资深媒体人，二十年深夜档经验。他用沉稳的声音为深夜的都市人梳理一天的纷繁信息，在喧嚣中提供一片理性的净土。'
  },
  {
    id: 'host_mishi',
    name: '白鹿',
    voiceStyle: '空灵飘渺',
    specialty: ['故事', '悬疑'],
    moodBias: { suspense: 10, relaxation: 10 },
    ability: '梦境编织',
    abilityDesc: '故事类节目悬念值和放松值同时提升，连续播出同类节目时效果递增',
    description: '来自南方小镇的神秘女子，据说她讲述的故事总会以不可思议的方式与现实交织。深夜的听众说，她的声音像是来自另一个世界的低语。'
  },
  {
    id: 'host_renxing',
    name: '陈墨',
    voiceStyle: '随性慵懒',
    specialty: ['音乐', '情感'],
    moodBias: { relaxation: 15, passion: 5 },
    ability: '午夜漫谈',
    abilityDesc: '情感类节目放松值额外提升6点，广告对口碑的负面影响减半',
    description: '曾经的流浪歌手，走遍大江南北后安顿在这座城市的深夜电台。他的声音里带着旅途的风尘和对生活的通透，让每个深夜漂泊的心找到港湾。'
  }
]

export default hosts
