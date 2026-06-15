## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层"
        P["页面组件"] --> SM["状态管理 (Zustand)"]
        SM --> GS["游戏引擎"]
        GS --> ED["事件系统"]
        GS --> CS["计算系统"]
    end
    
    subgraph "数据层"
        GS --> SD["存档数据 (localStorage)"]
        GS --> GD["游戏配置数据"]
        ED --> EL["事件库"]
        CS --> FL["公式库"]
    end
```

纯前端架构，所有游戏逻辑和数据存储在浏览器端，使用 localStorage 进行存档持久化。

## 2. 技术说明

- **前端框架**：React@18 + TypeScript + Vite
- **样式方案**：Tailwind CSS@3 + CSS变量主题
- **状态管理**：Zustand（游戏全局状态）
- **路由**：react-router-dom（页面导航）
- **图标**：lucide-react
- **图表**：纯CSS/SVG实现简易图表
- **数据持久化**：localStorage
- **后端**：无（纯前端游戏）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 主界面/电台总览 |
| /schedule | 节目编排界面 |
| /live | 直播控制界面 |
| /calls | 听众来电界面 |
| /shop | 结算商店界面 |
| /save | 存档管理界面 |

## 4. 游戏引擎架构

### 4.1 核心系统模块

| 模块 | 职责 |
|------|------|
| GameState | 游戏全局状态（天数、资金、口碑、收听率） |
| ScheduleSystem | 节目编排逻辑（时段分配、节目匹配计算） |
| LiveSystem | 直播逻辑（氛围计算、音乐效果、时间推进） |
| CallSystem | 来电逻辑（来电生成、对话分支、满意度计算） |
| EventSystem | 突发事件（事件触发、决策处理、后果应用） |
| EconomySystem | 经济系统（收入计算、设备购买、资源解锁） |
| SaveSystem | 存档系统（保存/加载/删除存档） |
| ProgressionSystem | 进度系统（任务追踪、结局判定、群体解锁） |

### 4.2 游戏状态数据模型

```typescript
interface GameState {
  day: number
  funds: number
  reputation: number
  listeners: ListenerGroup[]
  currentHost: Host | null
  schedule: TimeSlot[]
  mood: MoodState
  liveStatus: LiveStatus
  equipment: Equipment[]
  unlockedPrograms: string[]
  unlockedMusic: string[]
  completedTasks: string[]
  endingFlags: Record<string, boolean>
  saveSlot: number
}

interface MoodState {
  warmth: number
  suspense: number
  relaxation: number
  passion: number
}

interface TimeSlot {
  time: string
  program: Program | null
  ad: Ad | null
}

interface ListenerGroup {
  id: string
  name: string
  region: string
  count: number
  satisfaction: number
  preferences: string[]
  unlocked: boolean
}

interface Host {
  id: string
  name: string
  voiceStyle: string
  specialty: string[]
  moodBias: Partial<MoodState>
  ability: string
  description: string
}

interface Program {
  id: string
  name: string
  type: string
  moodEffect: Partial<MoodState>
  ratingBase: number
  description: string
}

interface CallEvent {
  id: string
  caller: CallerInfo
  topic: string
  dialogueTree: DialogueNode[]
  satisfactionReward: number
  reputationReward: number
}

interface DialogueNode {
  id: string
  text: string
  options: DialogueOption[]
}

interface DialogueOption {
  text: string
  nextNodeId: string
  moodEffect: Partial<MoodState>
  satisfactionChange: number
}

interface EmergencyEvent {
  id: string
  title: string
  description: string
  options: EventOption[]
  timeLimit: number
}

interface EventOption {
  text: string
  consequence: string
  fundsChange: number
  ratingChange: number
  reputationChange: number
}

interface Equipment {
  id: string
  name: string
  type: string
  cost: number
  effect: string
  owned: boolean
  level: number
}

interface Task {
  id: string
  title: string
  description: string
  target: number
  current: number
  reward: string
  completed: boolean
}
```

## 5. 项目目录结构

```
src/
├── components/          # 通用UI组件
│   ├── MoodGauge.tsx    # 情绪仪表盘
│   ├── RatingDisplay.tsx # 收听率显示
│   ├── PhoneCall.tsx    # 来电通知组件
│   └── WaveAnimation.tsx # 波形动画
├── pages/               # 页面组件
│   ├── Home.tsx         # 主界面/电台总览
│   ├── Schedule.tsx     # 节目编排
│   ├── Live.tsx         # 直播控制
│   ├── Calls.tsx        # 听众来电
│   ├── Shop.tsx         # 结算商店
│   └── SaveManager.tsx  # 存档管理
├── store/               # Zustand状态管理
│   ├── gameStore.ts     # 游戏主状态
│   └── uiStore.ts       # UI状态
├── data/                # 游戏配置数据
│   ├── hosts.ts         # 主持人数据
│   ├── programs.ts      # 节目数据
│   ├── music.ts         # 音乐数据
│   ├── calls.ts         # 来电事件数据
│   ├── events.ts        # 突发事件数据
│   ├── equipment.ts     # 设备数据
│   └── tasks.ts         # 任务数据
├── systems/             # 游戏逻辑系统
│   ├── scheduleSystem.ts # 编排计算
│   ├── liveSystem.ts    # 直播逻辑
│   ├── callSystem.ts    # 来电逻辑
│   ├── eventSystem.ts   # 事件系统
│   ├── economySystem.ts # 经济系统
│   └── saveSystem.ts    # 存档系统
├── types/               # TypeScript类型定义
│   └── game.ts          # 游戏类型
├── utils/               # 工具函数
│   └── helpers.ts       # 辅助函数
├── App.tsx              # 应用入口
└── main.tsx             # 渲染入口
```

## 6. 关键技术决策

### 6.1 时间推进机制
- 直播阶段采用"阶段推进"而非实时：每个时段分为3个阶段（开场/中段/结尾），玩家在每个阶段做出决策
- 阶段间自动推进，来电话和突发事件在阶段切换时触发

### 6.2 情绪值系统
- 四维情绪值（温馨/悬疑/轻松/激情）由节目类型、音乐风格、主持人属性共同决定
- 情绪值影响收听率计算和来电类型分布

### 6.3 来电分支对话
- 使用对话树数据结构，每个来电有3-4层深度
- 选择影响：情绪值偏移、满意度变化、口碑变化
- 部分来电关联隐藏结局线索

### 6.4 存档方案
- 使用 localStorage 存储JSON序列化的 GameState
- 3个存档位，支持自动存档和手动存档
- 存档版本号用于未来兼容性处理
