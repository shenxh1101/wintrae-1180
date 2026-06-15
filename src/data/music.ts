import type { MusicPack } from '../types/game'

const musicPacks: MusicPack[] = [
  {
    id: 'music_jazz',
    name: '蓝调爵士夜',
    style: '爵士',
    moodEffect: { relaxation: 12, warmth: 8 },
    description: '经典爵士乐精选，萨克斯风的低吟与钢琴的流转交织成最迷人的夜色。让灵魂在即兴的旋律中自由起舞。',
    unlocked: true
  },
  {
    id: 'music_ambient',
    name: '星际氛围',
    style: '氛围',
    moodEffect: { relaxation: 15, suspense: 5 },
    description: '空灵的环境音乐，仿佛置身于浩瀚宇宙之中。没有边界的声音景观，让意识在星际间漫游。',
    unlocked: true
  },
  {
    id: 'music_classical',
    name: '月下古典',
    style: '古典',
    moodEffect: { relaxation: 10, warmth: 10 },
    description: '精选古典音乐名作，从巴赫到德彪西，跨越数百年的优雅在深夜回响。伟大的灵魂从不因时间而褪色。',
    unlocked: true
  },
  {
    id: 'music_electronic',
    name: '赛博脉冲',
    style: '电子',
    moodEffect: { passion: 15, suspense: 5 },
    description: '前卫电子音乐合集，合成器的脉动与数字的节拍编织出未来之城的声景。在代码与电流中，找到新的节奏。',
    unlocked: false
  },
  {
    id: 'music_folk',
    name: '篝火民谣',
    style: '民谣',
    moodEffect: { warmth: 15, relaxation: 8 },
    description: '质朴的民谣旋律，木吉他的温暖与沙哑的嗓音述说着平凡而动人的故事。在篝火旁，每个人都是吟游诗人。',
    unlocked: true
  },
  {
    id: 'music_rock',
    name: '暗夜摇滚',
    style: '摇滚',
    moodEffect: { passion: 18, warmth: -3 },
    description: '深夜摇滚精选，失真吉他的嘶吼与鼓点的轰鸣释放着压抑的激情。在黑暗中呐喊，是最诚实的反抗。',
    unlocked: false
  },
  {
    id: 'music_blues',
    name: '密西西比蓝调',
    style: '蓝调',
    moodEffect: { warmth: 8, relaxation: 10, passion: 5 },
    description: '纯正蓝调音乐，口琴的呜咽与吉他的叹息诉说着生活的苦涩与甘甜。蓝调不是悲伤，而是穿越悲伤的力量。',
    unlocked: false
  },
  {
    id: 'music_piano',
    name: '黑白键独白',
    style: '钢琴',
    moodEffect: { relaxation: 14, warmth: 8 },
    description: '纯净的钢琴独奏曲集，黑白键上的指尖舞蹈演绎着最真挚的情感。在寂静中，每一个音符都格外清晰。',
    unlocked: true
  },
  {
    id: 'music_lofi',
    name: '深夜低保真',
    style: '氛围',
    moodEffect: { relaxation: 18, warmth: 3 },
    description: '慵懒的低保真节拍，带着磁带的温暖质感和黑胶的轻柔噪点。这是属于深夜工作者的专属频率。',
    unlocked: false
  },
  {
    id: 'music_celtic',
    name: '凯尔特晨曦',
    style: '民谣',
    moodEffect: { warmth: 12, passion: 5, relaxation: 5 },
    description: '凯尔特传统音乐，风笛与竖琴的古老旋律穿越千年的时光。在薄雾笼罩的清晨之前，聆听大地的歌声。',
    unlocked: false
  }
]

export default musicPacks
