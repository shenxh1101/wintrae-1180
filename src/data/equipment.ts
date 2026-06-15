import type { Equipment } from '../types/game'

const equipment: Equipment[] = [
  {
    id: 'equip_mic',
    name: '专业麦克风',
    type: '麦克风',
    cost: 800,
    ratingBonus: 3,
    effect: 'voice_quality',
    effectDesc: '提升人声清晰度和温暖感，让主持人的声音更具穿透力',
    owned: true,
    level: 1,
    maxLevel: 5,
    upgradeCost: 400
  },
  {
    id: 'equip_mixer',
    name: '数字调音台',
    type: '调音台',
    cost: 2000,
    ratingBonus: 5,
    effect: 'mix_control',
    effectDesc: '精确控制各路音源平衡，节目音质专业度大幅提升',
    owned: true,
    level: 1,
    maxLevel: 5,
    upgradeCost: 800
  },
  {
    id: 'equip_antenna',
    name: '高增益天线',
    type: '天线',
    cost: 1500,
    ratingBonus: 8,
    effect: 'signal_range',
    effectDesc: '扩大信号覆盖范围，让更多区域的听众能够收听',
    owned: false,
    level: 0,
    maxLevel: 5,
    upgradeCost: 600
  },
  {
    id: 'equip_soundproof',
    name: '隔音墙板',
    type: '隔音板',
    cost: 1200,
    ratingBonus: 4,
    effect: 'noise_reduction',
    effectDesc: '隔绝外部噪音，确保录音环境纯净无干扰',
    owned: false,
    level: 0,
    maxLevel: 3,
    upgradeCost: 500
  },
  {
    id: 'equip_recorder',
    name: '多轨录音机',
    type: '录音机',
    cost: 1800,
    ratingBonus: 5,
    effect: 'recording_quality',
    effectDesc: '支持多轨同时录制，后期制作空间更大，节目品质更高',
    owned: false,
    level: 0,
    maxLevel: 4,
    upgradeCost: 600
  },
  {
    id: 'equip_amplifier',
    name: '信号放大器',
    type: '信号放大器',
    cost: 2500,
    ratingBonus: 10,
    effect: 'signal_boost',
    effectDesc: '增强发射信号强度，覆盖偏远地区，听众数量显著增加',
    owned: false,
    level: 0,
    maxLevel: 4,
    upgradeCost: 1000
  },
  {
    id: 'equip_reverb',
    name: '数字混响器',
    type: '混响器',
    cost: 1000,
    ratingBonus: 3,
    effect: 'audio_depth',
    effectDesc: '为声音添加空间感和深度，让节目更具氛围和沉浸感',
    owned: false,
    level: 0,
    maxLevel: 3,
    upgradeCost: 400
  },
  {
    id: 'equip_headphone',
    name: '监听耳机',
    type: '耳机',
    cost: 600,
    ratingBonus: 2,
    effect: 'monitor_accuracy',
    effectDesc: '精确监听节目输出效果，及时发现并修正音频问题',
    owned: true,
    level: 1,
    maxLevel: 3,
    upgradeCost: 300
  },
  {
    id: 'equip_server',
    name: '流媒体服务器',
    type: '服务器',
    cost: 3000,
    ratingBonus: 7,
    effect: 'online_stream',
    effectDesc: '支持网络同步直播，触达互联网听众群体，收听渠道多元化',
    owned: false,
    level: 0,
    maxLevel: 5,
    upgradeCost: 1200
  },
  {
    id: 'equip_generator',
    name: '备用发电机',
    type: '备用发电机',
    cost: 3500,
    ratingBonus: 6,
    effect: 'power_backup',
    effectDesc: '停电时自动切换供电，确保直播永不中断，应对突发状况',
    owned: false,
    level: 0,
    maxLevel: 3,
    upgradeCost: 1500
  }
]

export default equipment
