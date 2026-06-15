import type { Task } from '../types/game'

const tasks: Task[] = [
  {
    id: 'task_rating_50',
    title: '初露锋芒',
    description: '单晚收听率达到50',
    type: '收听率',
    target: 50,
    reward: 'funds_500',
    rewardDesc: '获得500元资金奖励',
    completed: false
  },
  {
    id: 'task_rating_80',
    title: '深夜之星',
    description: '单晚收听率达到80',
    type: '收听率',
    target: 80,
    reward: 'unlock_program',
    rewardDesc: '解锁新节目"午夜档案"',
    completed: false
  },
  {
    id: 'task_reputation_50',
    title: '初获认可',
    description: '口碑值达到50',
    type: '口碑',
    target: 50,
    reward: 'unlock_host',
    rewardDesc: '解锁新主持人"白鹿"',
    completed: false
  },
  {
    id: 'task_reputation_80',
    title: '口碑载道',
    description: '口碑值达到80',
    type: '口碑',
    target: 80,
    reward: 'unlock_music',
    rewardDesc: '解锁音乐包"深夜低保真"',
    completed: false
  },
  {
    id: 'task_calls_5',
    title: '倾听者',
    description: '成功处理5通来电',
    type: '来电处理',
    target: 5,
    reward: 'reputation_10',
    rewardDesc: '口碑值提升10点',
    completed: false
  },
  {
    id: 'task_calls_15',
    title: '心灵港湾',
    description: '成功处理15通来电',
    type: '来电处理',
    target: 15,
    reward: 'unlock_event',
    rewardDesc: '解锁特殊事件"年度评选"',
    completed: false
  },
  {
    id: 'task_calls_perfect_3',
    title: '金牌倾听',
    description: '达成3次完美来电处理',
    type: '来电处理',
    target: 3,
    reward: 'unlock_program',
    rewardDesc: '解锁新节目"心语信箱"',
    completed: false
  },
  {
    id: 'task_day_7',
    title: '一周守夜',
    description: '连续播出7天',
    type: '天数',
    target: 7,
    reward: 'funds_1000',
    rewardDesc: '获得1000元资金奖励',
    completed: false
  },
  {
    id: 'task_day_15',
    title: '半月坚守',
    description: '连续播出15天',
    type: '天数',
    target: 15,
    reward: 'unlock_equipment',
    rewardDesc: '免费获得一台信号放大器',
    completed: false
  },
  {
    id: 'task_day_30',
    title: '月光守望者',
    description: '连续播出30天',
    type: '天数',
    target: 30,
    reward: 'ending_flag',
    rewardDesc: '解锁特殊结局"永恒电波"',
    completed: false
  },
  {
    id: 'task_funds_5000',
    title: '小有积蓄',
    description: '累计资金达到5000元',
    type: '资金',
    target: 5000,
    reward: 'unlock_music',
    rewardDesc: '解锁音乐包"凯尔特晨曦"',
    completed: false
  },
  {
    id: 'task_funds_10000',
    title: '财力雄厚',
    description: '累计资金达到10000元',
    type: '资金',
    target: 10000,
    reward: 'unlock_equipment',
    rewardDesc: '免费获得流媒体服务器',
    completed: false
  },
  {
    id: 'task_consecutive_high',
    title: '稳定输出',
    description: '连续5晚收听率超过60',
    type: '收听率',
    target: 5,
    reward: 'reputation_15',
    rewardDesc: '口碑值提升15点',
    completed: false
  }
]

export default tasks
