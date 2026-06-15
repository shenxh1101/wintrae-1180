import type { CallEvent } from '../types/game'

const callEvents: CallEvent[] = [
  {
    id: 'call_lostlove', caller: { name: '小杨', region: '城市东区', emotion: '悲伤', avatar: 'sad_young' },
    topic: '失恋倾诉', satisfactionReward: 15, reputationReward: 8, minDay: 1,
    dialogueTree: [
      { id: 'root', text: '喂……你好。我刚刚分手了，我们在一起三年。我不知道该打给谁，就拨了这个号码……', options: [
        { text: '我在听，你可以慢慢说', nextNodeId: 'listen', moodEffect: { warmth: 5 }, satisfactionChange: 5 },
        { text: '三年不算短，一定很难受吧', nextNodeId: 'empathy', moodEffect: { warmth: 8 }, satisfactionChange: 8 },
        { text: '分手后最需要的是找人倾诉', nextNodeId: 'guide', moodEffect: { warmth: 3 }, satisfactionChange: 3 }
      ]},
      { id: 'listen', text: '她说我们不合适……可我明明什么都在改，什么都在迁就。是不是我做得还不够好？', options: [
        { text: '感情不是一个人的迁就', nextNodeId: 'insight1', moodEffect: { warmth: 5 }, satisfactionChange: 6 },
        { text: '你已经很好了，不需要证明什么', nextNodeId: 'comfort1', moodEffect: { warmth: 8 }, satisfactionChange: 8 },
        { text: '不合适不是谁的错', nextNodeId: 'rational1', moodEffect: { relaxation: 3 }, satisfactionChange: 4 }
      ]},
      { id: 'empathy', text: '是啊……我总觉得是我哪里做错了。她说想要自由，可我从来没限制过她啊……', options: [
        { text: '自由是她内心的感受，不是你给不给的问题', nextNodeId: 'insight1', moodEffect: { warmth: 5 }, satisfactionChange: 6 },
        { text: '先别急着找自己的问题，照顾好自己的感受', nextNodeId: 'comfort1', moodEffect: { warmth: 8 }, satisfactionChange: 8 },
        { text: '有时候人只是需要独处的时间', nextNodeId: 'rational1', moodEffect: { relaxation: 5 }, satisfactionChange: 5 }
      ]},
      { id: 'guide', text: '嗯……我只是太难受了。房间里到处都是她的东西，我连转身都不敢……', options: [
        { text: '先把那些东西收起来，给自己一些空间', nextNodeId: 'action1', moodEffect: { relaxation: 5 }, satisfactionChange: 5 },
        { text: '那些东西也是美好的回忆，不必急着清理', nextNodeId: 'comfort1', moodEffect: { warmth: 8 }, satisfactionChange: 7 },
        { text: '你现在最需要的是一个好觉', nextNodeId: 'rational1', moodEffect: { relaxation: 3 }, satisfactionChange: 4 }
      ]},
      { id: 'insight1', text: '你说得对……我一直在想我哪里不够好，从来没想过也许这就是自然的结果。可我还是好痛啊……', options: [
        { text: '痛说明你真心爱过，这不是软弱', nextNodeId: 'deep1', moodEffect: { warmth: 10 }, satisfactionChange: 10 },
        { text: '这种痛会慢慢变成你生命的一部分，但你也会长出新的力量', nextNodeId: 'deep2', moodEffect: { warmth: 8, relaxation: 3 }, satisfactionChange: 8 }
      ]},
      { id: 'comfort1', text: '谢谢你这么说……我好像一直需要有人告诉我这句话。你真的觉得我已经够好了吗？', options: [
        { text: '你的价值不需要任何人来定义，包括她', nextNodeId: 'deep1', moodEffect: { warmth: 10 }, satisfactionChange: 10 },
        { text: '一个人认真爱过的样子本身就是最好的证明', nextNodeId: 'deep2', moodEffect: { warmth: 8, passion: 3 }, satisfactionChange: 9 }
      ]},
      { id: 'rational1', text: '也许吧……可理智告诉我该放手，心里却怎么都做不到。', options: [
        { text: '每个人都有过，这说明你是一个有温度的人', nextNodeId: 'deep1', moodEffect: { warmth: 10 }, satisfactionChange: 10 },
        { text: '不必强求自己立刻放手，给自己时间', nextNodeId: 'deep2', moodEffect: { warmth: 8, relaxation: 5 }, satisfactionChange: 9 }
      ]},
      { id: 'action1', text: '嗯，明天我会试试……今晚我只想听听声音，感觉不那么孤单。', options: [
        { text: '这个频道永远为你亮着，晚安', nextNodeId: 'end_warm', moodEffect: { warmth: 8 }, satisfactionChange: 8, endingFlag: 'lostlove_warm' },
        { text: '记住，你从不孤单', nextNodeId: 'end_warm', moodEffect: { warmth: 10 }, satisfactionChange: 10, endingFlag: 'lostlove_warm' }
      ]},
      { id: 'deep1', text: '……谢谢你。我第一次觉得，分手也许不是世界末日。明天太阳会照常升起吧？', options: [
        { text: '会的，而且你也会迎接属于你的新晨光', nextNodeId: 'end_warm', moodEffect: { warmth: 12, passion: 3 }, satisfactionChange: 12, endingFlag: 'lostlove_hope' },
        { text: '每一个黎明都是重新开始的机会', nextNodeId: 'end_warm', moodEffect: { warmth: 10, relaxation: 5 }, satisfactionChange: 10, endingFlag: 'lostlove_hope' }
      ]},
      { id: 'deep2', text: '我好像……没那么难受了。说出来之后，心里轻松了一点。今晚我也许能睡着了。', options: [
        { text: '那就好好休息，明天的你会更坚强', nextNodeId: 'end_warm', moodEffect: { warmth: 10, relaxation: 5 }, satisfactionChange: 10, endingFlag: 'lostlove_peace' },
        { text: '随时都可以再打来，我们一直在', nextNodeId: 'end_warm', moodEffect: { warmth: 12 }, satisfactionChange: 12, endingFlag: 'lostlove_peace' }
      ]},
      { id: 'end_warm', text: '嗯……晚安，谢谢你。', options: [], isEnd: true }
    ]
  },
  {
    id: 'call_insomnia', caller: { name: '陈阿姨', region: '老城区', emotion: '疲惫', avatar: 'tired_elder' },
    topic: '长期失眠', satisfactionReward: 12, reputationReward: 10, minDay: 1,
    dialogueTree: [
      { id: 'root', text: '你好啊，我又失眠了。这已经是这周第四次了，吃了药也不管用……', options: [
        { text: '阿姨您好，是什么让您睡不着呢？', nextNodeId: 'reason', moodEffect: { warmth: 5 }, satisfactionChange: 5 },
        { text: '睡不着的时候听电台，也许能帮您放松', nextNodeId: 'radio', moodEffect: { relaxation: 5 }, satisfactionChange: 4 },
        { text: '长期失眠要重视，有去看过医生吗？', nextNodeId: 'doctor', moodEffect: { warmth: 3 }, satisfactionChange: 3 }
      ]},
      { id: 'reason', text: '我也说不上来……儿子在外地工作，老伴走了两年了，家里就我一个人……', options: [
        { text: '一个人在家确实容易胡思乱想', nextNodeId: 'lonely', moodEffect: { warmth: 8 }, satisfactionChange: 7 },
        { text: '您想念老伴了吧？可以说说他的事', nextNodeId: 'memory', moodEffect: { warmth: 10 }, satisfactionChange: 8 },
        { text: '白天有出去走走吗？', nextNodeId: 'activity', moodEffect: { relaxation: 3 }, satisfactionChange: 4 }
      ]},
      { id: 'radio', text: '我就是在听你们的电台呀，声音很好听。不过听着听着又想起很多往事……', options: [
        { text: '往事虽远，回忆也是种陪伴', nextNodeId: 'memory', moodEffect: { warmth: 8 }, satisfactionChange: 7 },
        { text: '要不要跟着我们的音乐做深呼吸？', nextNodeId: 'breathe', moodEffect: { relaxation: 8 }, satisfactionChange: 6 },
        { text: '您一个人住吗？', nextNodeId: 'lonely', moodEffect: { warmth: 5 }, satisfactionChange: 5 }
      ]},
      { id: 'doctor', text: '看过了，医生说没什么大毛病，就是年纪大了觉少。可我以前不是这样的……', options: [
        { text: '也许不只是年纪的问题，心里有事也睡不好', nextNodeId: 'lonely', moodEffect: { warmth: 8 }, satisfactionChange: 7 },
        { text: '可以试试睡前听些舒缓的音乐', nextNodeId: 'breathe', moodEffect: { relaxation: 8 }, satisfactionChange: 6 },
        { text: '您生活中有什么变化吗？', nextNodeId: 'memory', moodEffect: { warmth: 5 }, satisfactionChange: 5 }
      ]},
      { id: 'lonely', text: '是啊，一个人住。晚上最安静的时候，屋子里连个说话的声音都没有……', options: [
        { text: '以后睡不着就给我们打电话，我们陪您说话', nextNodeId: 'end1', moodEffect: { warmth: 12 }, satisfactionChange: 12 },
        { text: '社区有没有老年活动中心？', nextNodeId: 'practical', moodEffect: { relaxation: 5 }, satisfactionChange: 6 },
        { text: '您老伴在的时候，你们晚上一般做什么？', nextNodeId: 'memory', moodEffect: { warmth: 8 }, satisfactionChange: 7 }
      ]},
      { id: 'memory', text: '我老伴啊……他喜欢在阳台上看星星。每次我睡不着，他就拉我一起去，说星星不睡觉，陪着我们呢……', options: [
        { text: '他现在一定也在天上某颗星星看着您呢', nextNodeId: 'end1', moodEffect: { warmth: 15 }, satisfactionChange: 12 },
        { text: '今晚您可以再去阳台看看星星，就像他还在身边一样', nextNodeId: 'end2', moodEffect: { warmth: 12, relaxation: 5 }, satisfactionChange: 11 }
      ]},
      { id: 'breathe', text: '好……我试试。吸气……呼气……嗯，好像真的平静了一点。', options: [
        { text: '慢慢来，让自己随着音乐飘起来', nextNodeId: 'end2', moodEffect: { relaxation: 12 }, satisfactionChange: 10 },
        { text: '闭上眼睛，什么都不去想', nextNodeId: 'end1', moodEffect: { relaxation: 10, warmth: 5 }, satisfactionChange: 10 }
      ]},
      { id: 'activity', text: '白天有时候去公园走走。可是到了晚上……还是一个人。', options: [
        { text: '晚上至少有我们的电波陪着您', nextNodeId: 'end1', moodEffect: { warmth: 10 }, satisfactionChange: 9 },
        { text: '也许可以试试社区的夜间兴趣班？', nextNodeId: 'practical', moodEffect: { relaxation: 5 }, satisfactionChange: 6 }
      ]},
      { id: 'practical', text: '有道理，我明天去社区看看。谢谢你们啊……', options: [
        { text: '我们很乐意陪您聊天', nextNodeId: 'end1', moodEffect: { warmth: 10 }, satisfactionChange: 10 },
        { text: '随时欢迎您打来，这里是您的深夜客厅', nextNodeId: 'end2', moodEffect: { warmth: 12 }, satisfactionChange: 12 }
      ]},
      { id: 'end1', text: '你们真好……我感觉今晚能睡着了。谢谢你们，晚安。', options: [], isEnd: true },
      { id: 'end2', text: '嗯……我现在觉得心里暖暖的。我去看星星了，晚安，好孩子。', options: [], isEnd: true }
    ]
  },
  {
    id: 'call_mystery', caller: { name: '匿名', region: '未知', emotion: '恐惧', avatar: 'mystery_caller' },
    topic: '诡异经历', satisfactionReward: 18, reputationReward: 12, minDay: 3,
    dialogueTree: [
      { id: 'root', text: '……你们好。我不确定该不该说这些。但这件事困扰我三个月了，我快疯掉了。', options: [
        { text: '别怕，慢慢说，我们都在听', nextNodeId: 'start1', moodEffect: { warmth: 5 }, satisfactionChange: 5 },
        { text: '三个月？你承受了很多', nextNodeId: 'start2', moodEffect: { warmth: 8, suspense: 3 }, satisfactionChange: 6 },
        { text: '说出来总会好一些', nextNodeId: 'start3', moodEffect: { warmth: 5, relaxation: 3 }, satisfactionChange: 4 }
      ]},
      { id: 'start1', text: '好……我住老城区旧楼。三个月前开始，每天凌晨三点，隔壁传来敲墙声。三下，停顿，再三下。', options: [
        { text: '隔壁住着什么人？', nextNodeId: 'reveal', moodEffect: { suspense: 8 }, satisfactionChange: 4 },
        { text: '有没有可能是建筑的声音？', nextNodeId: 'rational', moodEffect: { relaxation: 5 }, satisfactionChange: 3 },
        { text: '三下停顿三下……像是某种信号？', nextNodeId: 'signal', moodEffect: { suspense: 12 }, satisfactionChange: 6 }
      ]},
      { id: 'start2', text: '是的……每天凌晨三点，隔壁传来敲墙声。三下、停顿、三下，从不间断。', options: [
        { text: '你去确认过隔壁的情况吗？', nextNodeId: 'reveal', moodEffect: { suspense: 8 }, satisfactionChange: 5 },
        { text: '先别往可怕的地方想', nextNodeId: 'rational', moodEffect: { relaxation: 5, warmth: 3 }, satisfactionChange: 4 },
        { text: '这规律太精确了，像是信号', nextNodeId: 'signal', moodEffect: { suspense: 12 }, satisfactionChange: 6 }
      ]},
      { id: 'start3', text: '嗯……从搬进去的第一晚开始，每天凌晨三点，隔壁敲墙。三下、停顿、三下。风雨无阻。', options: [
        { text: '你有没有去找过物业？', nextNodeId: 'reveal', moodEffect: { suspense: 5, warmth: 3 }, satisfactionChange: 5 },
        { text: '这不像自然现象', nextNodeId: 'signal', moodEffect: { suspense: 12 }, satisfactionChange: 6 },
        { text: '也许是热胀冷缩？', nextNodeId: 'rational', moodEffect: { relaxation: 5 }, satisfactionChange: 3 }
      ]},
      { id: 'reveal', text: '这就是最可怕的地方……物业说隔壁那间房已经空置两年了，根本没有人住。', options: [
        { text: '你确定是隔壁传来的？', nextNodeId: 'investigate', moodEffect: { suspense: 10 }, satisfactionChange: 5 },
        { text: '有没有可能是别人偷偷进去的？', nextNodeId: 'investigate', moodEffect: { suspense: 8 }, satisfactionChange: 5 },
        { text: '你报警了吗？', nextNodeId: 'police', moodEffect: { warmth: 3 }, satisfactionChange: 4 }
      ]},
      { id: 'rational', text: '我也希望是这样……可是隔壁空置两年了。而且声音太有规律了。', options: [
        { text: '你有没有进去看过？', nextNodeId: 'investigate', moodEffect: { suspense: 12 }, satisfactionChange: 6 },
        { text: '也许是从更远的地方传来的？', nextNodeId: 'investigate', moodEffect: { relaxation: 5 }, satisfactionChange: 4 },
        { text: '这件事值得报警', nextNodeId: 'police', moodEffect: { warmth: 5 }, satisfactionChange: 5 }
      ]},
      { id: 'signal', text: '我也这么想过！于是我试着敲了三下墙……然后那边安静了整整一个星期。之后变成了五下。', options: [
        { text: '你回应之后它变了？这不是巧合', nextNodeId: 'escalate', moodEffect: { suspense: 15 }, satisfactionChange: 8 },
        { text: '你不能再待在那里了', nextNodeId: 'safety', moodEffect: { warmth: 10 }, satisfactionChange: 8 }
      ]},
      { id: 'investigate', text: '我上个月鼓起勇气去看了。里面全是灰尘，但地板正中间有一把椅子，椅面是干净的。后来椅子上多了一个老式收音机，调到了你们的频道。', options: [
        { text: '调到了我们的频道？有人在通过电台传递什么？', nextNodeId: 'climax', moodEffect: { suspense: 20 }, satisfactionChange: 12 },
        { text: '这已超出你能处理的范围了，请立刻搬走', nextNodeId: 'urgent', moodEffect: { warmth: 12 }, satisfactionChange: 10 }
      ]},
      { id: 'police', text: '报了，他们来查了一次就走了。可第二天凌晨三点，声音又来了，变成了五下。', options: [
        { text: '节奏变了？', nextNodeId: 'escalate', moodEffect: { suspense: 18 }, satisfactionChange: 8 },
        { text: '也许你该换个住处了', nextNodeId: 'safety', moodEffect: { warmth: 10 }, satisfactionChange: 8 }
      ]},
      { id: 'escalate', text: '昨天我又去看了。椅子移到了靠墙的位置，正对着我那面墙。收音机调到了你们的频道……', options: [
        { text: '调到了我们的频道？这太巧了……', nextNodeId: 'climax', moodEffect: { suspense: 20 }, satisfactionChange: 12 },
        { text: '请你立刻搬离那里，必须报警', nextNodeId: 'urgent', moodEffect: { warmth: 12 }, satisfactionChange: 10 }
      ]},
      { id: 'safety', text: '我……我知道。但有一种奇怪的感觉，好像如果我走了，那个声音会跟着我。谢谢你们听我说，至少今晚我不会一个人面对恐惧。', options: [
        { text: '恐惧来自未知，说出来就是战胜它的第一步', nextNodeId: 'end_brave', moodEffect: { warmth: 10, suspense: -5 }, satisfactionChange: 10, endingFlag: 'mystery_brave' },
        { text: '明天一早就搬，我们会在电波里守着你', nextNodeId: 'end_care', moodEffect: { warmth: 12 }, satisfactionChange: 12, endingFlag: 'mystery_care' }
      ]},
      { id: 'climax', text: '就在刚才……凌晨三点之前，我听到五下敲墙声，然后收音机里传出你们节目的背景音。但夹杂着一句话：谢谢你……终于有人……回应了……', options: [
        { text: '也许那只是某个孤独的灵魂在寻找连接', nextNodeId: 'end_resolve', moodEffect: { warmth: 15, suspense: -5 }, satisfactionChange: 15, endingFlag: 'mystery_resolve' },
        { text: '我们会在明天的节目里关注这件事，请保护好自己', nextNodeId: 'end_care', moodEffect: { warmth: 12 }, satisfactionChange: 12, endingFlag: 'mystery_care' }
      ]},
      { id: 'urgent', text: '我……好。明天一早我就去找朋友借住。谢谢你们，至少今晚我不是一个人在害怕。', options: [
        { text: '勇敢地迈出这一步，电波永远陪着你', nextNodeId: 'end_brave', moodEffect: { warmth: 12, relaxation: 5 }, satisfactionChange: 12, endingFlag: 'mystery_brave' },
        { text: '保重，记得明天联系我们报平安', nextNodeId: 'end_care', moodEffect: { warmth: 10 }, satisfactionChange: 10, endingFlag: 'mystery_care' }
      ]},
      { id: 'end_resolve', text: '也许吧……我会留下那台收音机，调到你们的频道。也许它只是想听一个深夜电台。晚安。', options: [], isEnd: true },
      { id: 'end_brave', text: '嗯，我会的。晚安，谢谢你们的节目。', options: [], isEnd: true },
      { id: 'end_care', text: '好的……我会保护好自己的。晚安。', options: [], isEnd: true }
    ]
  },
  {
    id: 'call_nightworker', caller: { name: '阿杰', region: '工业区', emotion: '疲惫', avatar: 'worker' },
    topic: '夜班工人的孤独', satisfactionReward: 14, reputationReward: 8, minDay: 2,
    dialogueTree: [
      { id: 'root', text: '喂，我是上夜班的，现在正在休息间。整个工厂就剩我一个人清醒，有时候觉得自己像世界上的最后一个人。', options: [
        { text: '你不是一个人，我们也在深夜醒着', nextNodeId: 'connect', moodEffect: { warmth: 8 }, satisfactionChange: 6 },
        { text: '夜班确实辛苦，做了多久了？', nextNodeId: 'work', moodEffect: { warmth: 5 }, satisfactionChange: 5 },
        { text: '深夜工作的人比你想的多', nextNodeId: 'community', moodEffect: { warmth: 3, relaxation: 3 }, satisfactionChange: 4 }
      ]},
      { id: 'connect', text: '是吗？那感觉挺好的。我做夜班五年了，生物钟早就倒不过来了。家里人总觉得我不正常……', options: [
        { text: '你靠自己的双手挣钱，没什么不正常', nextNodeId: 'validate', moodEffect: { warmth: 10, passion: 3 }, satisfactionChange: 9 },
        { text: '五年……身体还吃得消吗？', nextNodeId: 'health', moodEffect: { warmth: 8 }, satisfactionChange: 6 },
        { text: '很多行业都需要夜班，你是城市的守夜人', nextNodeId: 'hero', moodEffect: { warmth: 8, passion: 5 }, satisfactionChange: 8 }
      ]},
      { id: 'work', text: '五年了。在流水线上，重复同样的动作几千次。晚上听着你们的节目才感觉自己还活着。', options: [
        { text: '我们的节目能陪着你，是我们的荣幸', nextNodeId: 'validate', moodEffect: { warmth: 10 }, satisfactionChange: 8 },
        { text: '有没有想过换一份白天的工作？', nextNodeId: 'change', moodEffect: { relaxation: 3 }, satisfactionChange: 4 },
        { text: '流水线上可以戴耳机听更多内容', nextNodeId: 'practical', moodEffect: { relaxation: 5 }, satisfactionChange: 5 }
      ]},
      { id: 'community', text: '你们电台就是我们夜班族的灯塔啊。五年了，每个夜班都在听。有时觉得自己像个幽灵……', options: [
        { text: '你不是幽灵，你是这座城市的脊梁', nextNodeId: 'hero', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 10 },
        { text: '作息跟别人不一样而已，不代表你消失了', nextNodeId: 'validate', moodEffect: { warmth: 8 }, satisfactionChange: 8 }
      ]},
      { id: 'validate', text: '你这么一说……我心里舒服多了。其实夜班工资高一些，我想多攒点钱给女儿报个好的辅导班。', options: [
        { text: '你是个好爸爸，你女儿会为你骄傲的', nextNodeId: 'end_warm', moodEffect: { warmth: 15 }, satisfactionChange: 12, endingFlag: 'nightworker_father' },
        { text: '付出总会有回报的，加油', nextNodeId: 'end_warm', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 10, endingFlag: 'nightworker_hope' }
      ]},
      { id: 'health', text: '还行吧，就是胃不太好。夜班吃饭不规律，最近开始带饭了，好一些。', options: [
        { text: '身体最重要，一定要好好吃饭', nextNodeId: 'end_care', moodEffect: { warmth: 10 }, satisfactionChange: 9 },
        { text: '带饭是好习惯，坚持住', nextNodeId: 'end_warm', moodEffect: { warmth: 8, relaxation: 3 }, satisfactionChange: 8 }
      ]},
      { id: 'hero', text: '脊梁……哈哈，从来没人这么说过我。等天亮了，我要把这个城市叫醒。', options: [
        { text: '没错，你生产的每一件产品都是城市的脉搏', nextNodeId: 'end_warm', moodEffect: { warmth: 12, passion: 8 }, satisfactionChange: 12, endingFlag: 'nightworker_hero' },
        { text: '加油，守夜人！天亮时记得看看日出', nextNodeId: 'end_warm', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 11 }
      ]},
      { id: 'change', text: '想过，但白班工资少三分之一。女儿要上初中了……我多挣点她就少受点苦。', options: [
        { text: '你为女儿做的一切，她将来会懂的', nextNodeId: 'end_warm', moodEffect: { warmth: 12 }, satisfactionChange: 10, endingFlag: 'nightworker_father' },
        { text: '也要照顾好自己，你健康才是她最大的依靠', nextNodeId: 'end_care', moodEffect: { warmth: 10 }, satisfactionChange: 10 }
      ]},
      { id: 'practical', text: '嗯，我都是戴单耳的，安全第一嘛。你们节目够我听一个整班了。', options: [
        { text: '那我们会继续做好节目，陪你度过每一个长夜', nextNodeId: 'end_warm', moodEffect: { warmth: 10 }, satisfactionChange: 10 },
        { text: '注意安全，天亮早点休息', nextNodeId: 'end_care', moodEffect: { warmth: 8, relaxation: 5 }, satisfactionChange: 8 }
      ]},
      { id: 'end_warm', text: '跟你聊天心情好多了，该回去干活了。谢谢啊，明晚见！', options: [], isEnd: true },
      { id: 'end_care', text: '嗯，我会注意的。休息时间到了，回去干活。谢谢你们！', options: [], isEnd: true }
    ]
  },
  {
    id: 'call_writer', caller: { name: '未名', region: '大学城', emotion: '焦虑', avatar: 'writer' },
    topic: '创作困境', satisfactionReward: 16, reputationReward: 10, minDay: 2,
    dialogueTree: [
      { id: 'root', text: '你好……我是一个写作者，或者说，我曾经是。我已经六个月写不出一个字了。', options: [
        { text: '六个月……是什么样的困境？', nextNodeId: 'explore', moodEffect: { warmth: 5 }, satisfactionChange: 5 },
        { text: '写不出来的时候，也许是需要新的灵感', nextNodeId: 'inspire', moodEffect: { passion: 5 }, satisfactionChange: 4 },
        { text: '能写出过好作品的人，一定还能再写出来', nextNodeId: 'encourage', moodEffect: { warmth: 8 }, satisfactionChange: 6 }
      ]},
      { id: 'explore', text: '以前文字像泉水一样自然流淌，现在面对空白页面，脑子里也是一片空白。', options: [
        { text: '这不是不会写，是压力太大了', nextNodeId: 'pressure', moodEffect: { warmth: 8, relaxation: 3 }, satisfactionChange: 7 },
        { text: '也许你需要的不是写，而是先放下来', nextNodeId: 'letgo', moodEffect: { relaxation: 8 }, satisfactionChange: 6 },
        { text: '你最好的作品是在什么状态下写出来的？', nextNodeId: 'memory', moodEffect: { warmth: 5 }, satisfactionChange: 5 }
      ]},
      { id: 'inspire', text: '灵感……我已经很久没有感受过了。现在什么都打动不了我。', options: [
        { text: '也许不是灵感走了，是你的感受力在休息', nextNodeId: 'letgo', moodEffect: { relaxation: 8 }, satisfactionChange: 7 },
        { text: '你上次被打动是什么时候？', nextNodeId: 'memory', moodEffect: { warmth: 5 }, satisfactionChange: 5 },
        { text: '有没有试过写一些完全不同的东西？', nextNodeId: 'experiment', moodEffect: { passion: 8 }, satisfactionChange: 6 }
      ]},
      { id: 'encourage', text: '我写过一个短篇得过奖，之后所有人都期待我写出更好的。从那以后就再也写不出来了……', options: [
        { text: '原来是获奖后的压力', nextNodeId: 'pressure', moodEffect: { warmth: 8 }, satisfactionChange: 7 },
        { text: '不要跟过去的自己比', nextNodeId: 'letgo', moodEffect: { relaxation: 8 }, satisfactionChange: 7 },
        { text: '也许你应该只为自己写', nextNodeId: 'experiment', moodEffect: { passion: 10 }, satisfactionChange: 8 }
      ]},
      { id: 'pressure', text: '是啊……每坐下来想写，脑子里就有无数个声音在评判。这个不好，那个不够……', options: [
        { text: '试着关掉那个评判的声音，先让文字流出来', nextNodeId: 'experiment', moodEffect: { passion: 8, relaxation: 3 }, satisfactionChange: 8 },
        { text: '你不是在为奖杯写作，你是在为自己写作', nextNodeId: 'freedom', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 10 }
      ]},
      { id: 'letgo', text: '放下……也许你说得对。我太执着于写出来，反而忘了写作本身的快乐。', options: [
        { text: '今晚不用写任何东西，就好好听听音乐', nextNodeId: 'freedom', moodEffect: { relaxation: 10, warmth: 5 }, satisfactionChange: 9 },
        { text: '试试用完全不同的方式表达', nextNodeId: 'experiment', moodEffect: { passion: 8, relaxation: 5 }, satisfactionChange: 8 }
      ]},
      { id: 'memory', text: '最好的那篇……是在一个失眠的深夜写的。那时候没有任何期待，只是觉得故事在心里憋不住了。', options: [
        { text: '关键不是技巧，是那股忍不住的表达欲', nextNodeId: 'freedom', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 10 },
        { text: '今晚你打通这个电话，不也是一种表达吗？', nextNodeId: 'insight', moodEffect: { warmth: 12 }, satisfactionChange: 10 }
      ]},
      { id: 'experiment', text: '不同的东西……你说得对，也许我应该尝试全新的方向。', options: [
        { text: '打破自己的框架，才是真正勇敢的写作者', nextNodeId: 'freedom', moodEffect: { passion: 10, warmth: 5 }, satisfactionChange: 10 },
        { text: '今晚回去写一句最烂的句子，允许自己不完美', nextNodeId: 'insight', moodEffect: { passion: 8, relaxation: 5 }, satisfactionChange: 9 }
      ]},
      { id: 'freedom', text: '你说得对……我不需要为任何人写作。我只需要找回那个在深夜里因为一个故事而兴奋得睡不着的自己。', options: [
        { text: '那个自己一直都在，只是暂时被遮住了', nextNodeId: 'end_inspired', moodEffect: { warmth: 12, passion: 8 }, satisfactionChange: 12, endingFlag: 'writer_inspired' },
        { text: '今晚也许就是个新的开始', nextNodeId: 'end_hope', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 10, endingFlag: 'writer_hope' }
      ]},
      { id: 'insight', text: '哈……确实。打这通电话的时候，我居然觉得自己说话比写作时更真实。我想我找到方向了。', options: [
        { text: '有时候最真实的表达，就是最简单的表达', nextNodeId: 'end_inspired', moodEffect: { warmth: 12 }, satisfactionChange: 12, endingFlag: 'writer_inspired' },
        { text: '期待在书架上看到你的新书', nextNodeId: 'end_hope', moodEffect: { warmth: 10, passion: 8 }, satisfactionChange: 10, endingFlag: 'writer_hope' }
      ]},
      { id: 'end_inspired', text: '我现在就想回去写点什么……哪怕只是几行字。谢谢你们，今晚的节目对我太重要了。', options: [], isEnd: true },
      { id: 'end_hope', text: '嗯，明天开始，我不再逼迫自己，而是让文字自然来临。谢谢你们的深夜陪伴。', options: [], isEnd: true }
    ]
  },
  {
    id: 'call_oldfriend', caller: { name: '老周', region: '河对岸', emotion: '怀念', avatar: 'oldman' },
    topic: '寻找故人', satisfactionReward: 15, reputationReward: 15, minDay: 4,
    dialogueTree: [
      { id: 'root', text: '你好啊年轻人。我想通过你们的电台找一个老朋友，我们失联三十多年了。', options: [
        { text: '当然可以，您说说看', nextNodeId: 'details', moodEffect: { warmth: 5 }, satisfactionChange: 5 },
        { text: '三十多年……一定是很重要的朋友', nextNodeId: 'empathy', moodEffect: { warmth: 8 }, satisfactionChange: 6 },
        { text: '我们可以在节目里帮您呼吁', nextNodeId: 'action', moodEffect: { warmth: 5, passion: 3 }, satisfactionChange: 5 }
      ]},
      { id: 'details', text: '他叫李明远，我们年轻时一起在工厂上班。后来我调走了，就断了联系。最近老做梦梦到他。', options: [
        { text: '梦里梦到他，说明他在您心里一直没走', nextNodeId: 'bond', moodEffect: { warmth: 12 }, satisfactionChange: 8 },
        { text: '您还记得他在哪个工厂吗？', nextNodeId: 'search', moodEffect: { warmth: 5 }, satisfactionChange: 5 },
        { text: '三十多年了，他应该也老了', nextNodeId: 'time', moodEffect: { warmth: 8, relaxation: 3 }, satisfactionChange: 6 }
      ]},
      { id: 'empathy', text: '是最重要的朋友。年轻时一起下过乡、扛过枪、喝过酒。那种交情，一辈子也就那一个。', options: [
        { text: '一辈子的知己，值得去找', nextNodeId: 'bond', moodEffect: { warmth: 12 }, satisfactionChange: 8 },
        { text: '您还记得他的具体信息吗？', nextNodeId: 'search', moodEffect: { warmth: 5 }, satisfactionChange: 5 },
        { text: '有些友情不会因为时间而褪色', nextNodeId: 'time', moodEffect: { warmth: 10 }, satisfactionChange: 7 }
      ]},
      { id: 'action', text: '那太好了！他叫李明远，以前在第三机床厂。我们约好了退休后一起钓鱼，可我到现在都没兑现……', options: [
        { text: '那我们一定要帮您找到他', nextNodeId: 'search', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 8 },
        { text: '退休后一起钓鱼……这个约定很温暖', nextNodeId: 'bond', moodEffect: { warmth: 12 }, satisfactionChange: 9 }
      ]},
      { id: 'bond', text: '有一年冬天特别冷，我们俩就一件军大衣，轮着穿。他总是把大衣披在我身上，自己冻得直哆嗦还说热。', options: [
        { text: '这样的朋友，一辈子忘不了', nextNodeId: 'promise', moodEffect: { warmth: 15 }, satisfactionChange: 10 },
        { text: '他一定也很想你', nextNodeId: 'promise', moodEffect: { warmth: 12, passion: 3 }, satisfactionChange: 9 }
      ]},
      { id: 'search', text: '第三机床厂早就改制了，原来的地址现在是商场。也没有他的消息……', options: [
        { text: '别放弃，我们在节目里帮您广播', nextNodeId: 'promise', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 10 },
        { text: '也许网络上有老厂友的群', nextNodeId: 'internet', moodEffect: { relaxation: 5, warmth: 5 }, satisfactionChange: 7 }
      ]},
      { id: 'time', text: '是啊……我们都老了。就怕再不见一面，以后就没机会了。', options: [
        { text: '那我们更要抓紧时间帮您找到他', nextNodeId: 'promise', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 10 },
        { text: '有些事现在做还来得及', nextNodeId: 'promise', moodEffect: { warmth: 10 }, satisfactionChange: 9 }
      ]},
      { id: 'internet', text: '网络？我哪里懂这些。不过我孙子说帮我发过帖子，也没什么回音。', options: [
        { text: '我们电台覆盖面更广，一定有人记得他', nextNodeId: 'promise', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 10 },
        { text: '我们今晚就在节目里帮您找', nextNodeId: 'promise', moodEffect: { warmth: 12, passion: 3 }, satisfactionChange: 11 }
      ]},
      { id: 'promise', text: '你们真愿意帮忙？李明远，以前在第三机床厂，喜欢下象棋，左眉角有颗痣。如果他还记得老周，让他给我打电话。', options: [
        { text: '我们一定把话带到。老朋友之间的约定，值得被兑现', nextNodeId: 'end_hope', moodEffect: { warmth: 15, passion: 5 }, satisfactionChange: 12, endingFlag: 'oldfriend_promise' },
        { text: '今晚的节目就为您播出寻人启事', nextNodeId: 'end_broadcast', moodEffect: { warmth: 12, passion: 8 }, satisfactionChange: 15, endingFlag: 'oldfriend_broadcast' }
      ]},
      { id: 'end_hope', text: '谢谢你们……我这心里热乎乎的。不管能不能找到，至少我尽力了。晚安，好孩子。', options: [], isEnd: true },
      { id: 'end_broadcast', text: '太感谢了！我就在收音机旁等着，万一他听到了呢……晚安！', options: [], isEnd: true }
    ]
  },
  {
    id: 'call_secret', caller: { name: '小雨', region: '新城开发区', emotion: '矛盾', avatar: 'young_woman' },
    topic: '隐瞒的秘密', satisfactionReward: 17, reputationReward: 10, minDay: 3,
    dialogueTree: [
      { id: 'root', text: '你好……我有一个秘密，从来没告诉过任何人。它压得我喘不过气。', options: [
        { text: '把秘密说出来，就是放下的开始', nextNodeId: 'open', moodEffect: { warmth: 8 }, satisfactionChange: 6 },
        { text: '你不必勉强自己，想说的时候再说', nextNodeId: 'patient', moodEffect: { warmth: 10 }, satisfactionChange: 8 },
        { text: '深夜电台是安全的地方，没有人会评判你', nextNodeId: 'safe', moodEffect: { warmth: 8, relaxation: 5 }, satisfactionChange: 7 }
      ]},
      { id: 'open', text: '嗯……我不是父母亲生的。我是被领养的。我从小就知道，但从来没有人正式告诉过我。', options: [
        { text: '这种沉默比秘密本身更沉重', nextNodeId: 'understand', moodEffect: { warmth: 12 }, satisfactionChange: 10 },
        { text: '领养不重要，重要的是他们对你的爱', nextNodeId: 'love', moodEffect: { warmth: 10 }, satisfactionChange: 7 },
        { text: '你想找到亲生父母吗？', nextNodeId: 'origin', moodEffect: { suspense: 3 }, satisfactionChange: 4 }
      ]},
      { id: 'patient', text: '……好。那我慢慢说。从小家里有一些照片，没有我小时候的。后来我翻到了领养文件。', options: [
        { text: '一个人默默承受这些，太辛苦了', nextNodeId: 'understand', moodEffect: { warmth: 12 }, satisfactionChange: 10 },
        { text: '你有没有试着跟养父母谈谈？', nextNodeId: 'talk', moodEffect: { warmth: 8 }, satisfactionChange: 6 },
        { text: '你现在怎么看待这件事？', nextNodeId: 'feel', moodEffect: { warmth: 5 }, satisfactionChange: 5 }
      ]},
      { id: 'safe', text: '嗯……我是被领养的。这个秘密在我们家像一头房间里的大象，谁都装作看不见。', options: [
        { text: '你们全家人都在保护这个秘密，但也在保护彼此', nextNodeId: 'understand', moodEffect: { warmth: 12 }, satisfactionChange: 10 },
        { text: '也许他们不知道怎么开口，怕伤害你', nextNodeId: 'love', moodEffect: { warmth: 10 }, satisfactionChange: 8 },
        { text: '你有没有想过由你来打破沉默？', nextNodeId: 'talk', moodEffect: { passion: 5, warmth: 5 }, satisfactionChange: 6 }
      ]},
      { id: 'understand', text: '你说得对……也许他们不知道怎么开口。可不说，我也难过啊。我不知道自己是谁，从哪里来。', options: [
        { text: '你是谁不是由血缘定义的，而是由你的选择和经历定义的', nextNodeId: 'identity', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 10 },
        { text: '你有权利知道真相，也有权利选择怎么面对', nextNodeId: 'choice', moodEffect: { warmth: 10, passion: 3 }, satisfactionChange: 9 },
        { text: '也许你应该和家人坐下来谈谈', nextNodeId: 'talk', moodEffect: { warmth: 8 }, satisfactionChange: 7 }
      ]},
      { id: 'love', text: '他们对我是很好……可好和真话不矛盾啊。我宁愿他们告诉我真相。', options: [
        { text: '你说得对，真相比安慰更有力量', nextNodeId: 'choice', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 9 },
        { text: '也许现在就是你开口的最好时机', nextNodeId: 'talk', moodEffect: { warmth: 8, passion: 3 }, satisfactionChange: 8 }
      ]},
      { id: 'origin', text: '我想过。但万一他们不要我呢？', options: [
        { text: '寻找不是为了被接受，而是为了完整地了解自己', nextNodeId: 'identity', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 10 },
        { text: '不管结果如何，至少你不会有遗憾', nextNodeId: 'choice', moodEffect: { warmth: 10 }, satisfactionChange: 9 }
      ]},
      { id: 'talk', text: '我试过几次，话到嘴边就说不出口。我怕一旦说了，什么都会变……', options: [
        { text: '也许变化不是坏事，真相会带来更深层的连接', nextNodeId: 'choice', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 10 },
        { text: '不用急着一次说完，可以从一个小问题开始', nextNodeId: 'small_step', moodEffect: { warmth: 10, relaxation: 5 }, satisfactionChange: 9 }
      ]},
      { id: 'feel', text: '有时候觉得自己很可怜，有时候又觉得不应该这么想。养父母对我真的很好。', options: [
        { text: '感恩和困惑可以同时存在，这不矛盾', nextNodeId: 'identity', moodEffect: { warmth: 12 }, satisfactionChange: 10 },
        { text: '你的感受是合理的，不必为此自责', nextNodeId: 'choice', moodEffect: { warmth: 10, relaxation: 5 }, satisfactionChange: 9 }
      ]},
      { id: 'identity', text: '也许你说得对……我就是我，不需要任何人的定义。今晚我终于说出口了，感觉轻松好多。', options: [
        { text: '从今天起，你不再需要独自背负这个秘密', nextNodeId: 'end_free', moodEffect: { warmth: 15, relaxation: 5 }, satisfactionChange: 12, endingFlag: 'secret_free' },
        { text: '你是勇敢的人，说出口就是最勇敢的一步', nextNodeId: 'end_brave', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 12, endingFlag: 'secret_brave' }
      ]},
      { id: 'choice', text: '嗯……我想我需要一些时间，但至少我知道我有选择的权利。谢谢你听我说。', options: [
        { text: '无论你做什么选择，这里永远有人倾听', nextNodeId: 'end_free', moodEffect: { warmth: 12 }, satisfactionChange: 10, endingFlag: 'secret_free' },
        { text: '慢慢来，人生的答案不急于一时', nextNodeId: 'end_brave', moodEffect: { warmth: 10, relaxation: 5 }, satisfactionChange: 10, endingFlag: 'secret_brave' }
      ]},
      { id: 'small_step', text: '小问题……比如问他们我小时候的事？谢谢你，我有了方向。', options: [
        { text: '第一步永远是最重要的', nextNodeId: 'end_brave', moodEffect: { warmth: 12, passion: 3 }, satisfactionChange: 10, endingFlag: 'secret_brave' },
        { text: '今晚好好休息，明天也许是新的开始', nextNodeId: 'end_free', moodEffect: { warmth: 10, relaxation: 5 }, satisfactionChange: 10, endingFlag: 'secret_free' }
      ]},
      { id: 'end_free', text: '嗯……谢谢你。我终于不用一个人扛着了。晚安。', options: [], isEnd: true },
      { id: 'end_brave', text: '我会试着迈出那一步的。谢谢你们的鼓励，晚安。', options: [], isEnd: true }
    ]
  },
  {
    id: 'call_returned', caller: { name: '阿诚', region: '海外来电', emotion: '思乡', avatar: 'overseas' },
    topic: '海外游子的乡愁', satisfactionReward: 14, reputationReward: 12, minDay: 5,
    dialogueTree: [
      { id: 'root', text: '喂？能听到吗？我在地球另一边打来的，有时差……你们那边应该是深夜了吧？', options: [
        { text: '听得清清楚楚，欢迎从远方来电', nextNodeId: 'welcome', moodEffect: { warmth: 8 }, satisfactionChange: 6 },
        { text: '时差多少？你那边是白天？', nextNodeId: 'timezone', moodEffect: { warmth: 5 }, satisfactionChange: 4 },
        { text: '深夜接到远方的电话，感觉世界一下子小了', nextNodeId: 'connect', moodEffect: { warmth: 10 }, satisfactionChange: 7 }
      ]},
      { id: 'welcome', text: '太好了……我出国八年了，今天特别想听家乡的声音。我装了软件专门听你们的节目。', options: [
        { text: '八年的思乡都化成了这一通电话吧', nextNodeId: 'nostalgia', moodEffect: { warmth: 12 }, satisfactionChange: 9 },
        { text: '我们也很高兴能传到那么远的地方', nextNodeId: 'gratitude', moodEffect: { warmth: 8 }, satisfactionChange: 7 },
        { text: '你最想念家乡的什么？', nextNodeId: 'memory', moodEffect: { warmth: 8 }, satisfactionChange: 7 }
      ]},
      { id: 'timezone', text: '差十二个小时。同事都在吃午饭，我却躲到车里打电话……', options: [
        { text: '忙里偷闲打来的？一定有很重要的话想说', nextNodeId: 'nostalgia', moodEffect: { warmth: 10 }, satisfactionChange: 8 },
        { text: '午饭时间给我们打电话，思乡一定很浓', nextNodeId: 'memory', moodEffect: { warmth: 8 }, satisfactionChange: 7 }
      ]},
      { id: 'connect', text: '是啊……我在地球另一边，但听到你们的声音，就像还在那座城市一样。我妈以前每晚都听你们电台。', options: [
        { text: '妈妈现在还在听吗？', nextNodeId: 'family', moodEffect: { warmth: 10 }, satisfactionChange: 8 },
        { text: '声音是最短的回家的路', nextNodeId: 'nostalgia', moodEffect: { warmth: 12 }, satisfactionChange: 9 },
        { text: '你离开的时候，是什么感觉？', nextNodeId: 'memory', moodEffect: { warmth: 8 }, satisfactionChange: 7 }
      ]},
      { id: 'nostalgia', text: '我最想念家门口那碗馄饨，还有夏天晚上河边的风。在国外再好的餐厅也吃不到。', options: [
        { text: '味觉和触觉的记忆最深，因为它们连着心', nextNodeId: 'deep', moodEffect: { warmth: 12 }, satisfactionChange: 10 },
        { text: '那些记忆一直在那里等着你回去', nextNodeId: 'family', moodEffect: { warmth: 10 }, satisfactionChange: 8 }
      ]},
      { id: 'memory', text: '离开那天，在机场回头看了一眼，妈妈站在那里擦眼泪。我告诉自己很快就会回来的，可这一走就是八年……', options: [
        { text: '有些路走出去容易，回头却需要勇气', nextNodeId: 'deep', moodEffect: { warmth: 12 }, satisfactionChange: 10 },
        { text: '妈妈一定每天都在等你回来', nextNodeId: 'family', moodEffect: { warmth: 15 }, satisfactionChange: 12 }
      ]},
      { id: 'gratitude', text: '你们的节目让我觉得家乡没有离我远去。有时加班到深夜，打开你们的直播，就像回到了那条老街。', options: [
        { text: '那我们就继续做下去，为每一个远方的人保留回家的声音', nextNodeId: 'deep', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 10 },
        { text: '你有没有考虑过回来？', nextNodeId: 'family', moodEffect: { warmth: 8 }, satisfactionChange: 7 }
      ]},
      { id: 'family', text: '我妈去年身体不太好，我赶回去看了一次。那一个星期就在家陪她。走的时候她没哭，但我看到她背过身去擦了眼睛……', options: [
        { text: '有些爱不用说出口，一个背影已经说明了一切', nextNodeId: 'end_emotion', moodEffect: { warmth: 15 }, satisfactionChange: 12, endingFlag: 'returned_love' },
        { text: '也许下一次，你可以多留一些时间', nextNodeId: 'end_plan', moodEffect: { warmth: 12, passion: 3 }, satisfactionChange: 10, endingFlag: 'returned_plan' }
      ]},
      { id: 'deep', text: '我最近一直在想，我到底在追什么？事业、钱、身份？心里空的那块，只有家乡才能填满。', options: [
        { text: '也许你可以带着一切回去', nextNodeId: 'end_plan', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 11, endingFlag: 'returned_plan' },
        { text: '心空了是因为根不在脚下。回去看看吧', nextNodeId: 'end_emotion', moodEffect: { warmth: 15 }, satisfactionChange: 12, endingFlag: 'returned_love' }
      ]},
      { id: 'end_emotion', text: '……谢谢你。我打完这通电话就去订机票。有些事不能再等了。晚安……不，对我来说是早安！', options: [], isEnd: true },
      { id: 'end_plan', text: '嗯，我会在计划里加上回家的行程。谢谢你们，让我在异乡的午后听到了家乡的深夜。再见。', options: [], isEnd: true }
    ]
  },
  {
    id: 'call_musician', caller: { name: '林一', region: '艺术区', emotion: '迷茫', avatar: 'musician' },
    topic: '音乐梦想与现实', satisfactionReward: 16, reputationReward: 10, minDay: 3,
    dialogueTree: [
      { id: 'root', text: '嗨……我是一个独立音乐人，或者说，一个还没放弃音乐梦的人。但今天我差点把吉他卖了。', options: [
        { text: '差点卖了？什么让你犹豫了？', nextNodeId: 'hesitate', moodEffect: { warmth: 5, passion: 3 }, satisfactionChange: 5 },
        { text: '差一点就不是真的放弃了', nextNodeId: 'notyet', moodEffect: { warmth: 8 }, satisfactionChange: 6 },
        { text: '音乐人的路确实不好走', nextNodeId: 'hardship', moodEffect: { warmth: 5 }, satisfactionChange: 4 }
      ]},
      { id: 'hesitate', text: '我打开二手网站，拍了照片。点发布的那一刻，手停在按钮上按不下去。那把吉他是十八岁时爷爷送的。', options: [
        { text: '那把吉他不只是一把吉他', nextNodeId: 'meaning', moodEffect: { warmth: 10 }, satisfactionChange: 8 },
        { text: '按下和不按下，是两种人生', nextNodeId: 'crossroad', moodEffect: { warmth: 8, passion: 3 }, satisfactionChange: 7 },
        { text: '那就别按了，说明还没到时候', nextNodeId: 'notyet', moodEffect: { warmth: 8, relaxation: 3 }, satisfactionChange: 7 }
      ]},
      { id: 'notyet', text: '是啊……差一点。可我不知道这个差一点还能撑多久。房租三个月没交了。', options: [
        { text: '追梦路上，经济压力是最现实的考验', nextNodeId: 'hardship', moodEffect: { warmth: 5 }, satisfactionChange: 5 },
        { text: '有没有想过先做一份跟音乐相关的工作？', nextNodeId: 'compromise', moodEffect: { relaxation: 5 }, satisfactionChange: 5 },
        { text: '你的音乐有没有被人听到过？', nextNodeId: 'achievement', moodEffect: { warmth: 8, passion: 3 }, satisfactionChange: 6 }
      ]},
      { id: 'hardship', text: '太难了。以前一起玩乐队的人都转行了，就剩我一个。有时候觉得自己像个傻子。', options: [
        { text: '能坚持到现在，说明你是真的爱音乐', nextNodeId: 'meaning', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 10 },
        { text: '热爱从来不是傻事，放弃才是', nextNodeId: 'crossroad', moodEffect: { passion: 8, warmth: 5 }, satisfactionChange: 8 },
        { text: '你写过最好的一首歌是什么？', nextNodeId: 'achievement', moodEffect: { warmth: 8, passion: 5 }, satisfactionChange: 7 }
      ]},
      { id: 'compromise', text: '想过，给酒吧弹过唱，给广告写过歌。可那不是我的音乐。', options: [
        { text: '用音乐换饭吃不丢人，活着才能继续创作', nextNodeId: 'balance', moodEffect: { warmth: 8, relaxation: 5 }, satisfactionChange: 7 },
        { text: '白天换饭吃，晚上写自己的歌', nextNodeId: 'balance', moodEffect: { warmth: 10, relaxation: 5 }, satisfactionChange: 9 }
      ]},
      { id: 'achievement', text: '有一首，叫《深夜信号》。写的是一个人在深夜收听电台，听到了改变自己的声音。播放量超过十万。', options: [
        { text: '十万个人听过你的心声，这不是成功吗？', nextNodeId: 'realize', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 10 },
        { text: '深夜信号……这不就是我们正在做的事吗？', nextNodeId: 'connection', moodEffect: { warmth: 15, passion: 5 }, satisfactionChange: 12 }
      ]},
      { id: 'meaning', text: '对……那把吉他是爷爷省了一年的退休金买的。他去世前说，希望有一天能在收音机里听到我的歌。', options: [
        { text: '那你就更要让他的愿望实现', nextNodeId: 'connection', moodEffect: { warmth: 15, passion: 8 }, satisfactionChange: 12 },
        { text: '也许你需要换一种方式走下去', nextNodeId: 'balance', moodEffect: { warmth: 12, relaxation: 5 }, satisfactionChange: 10 }
      ]},
      { id: 'crossroad', text: '两种人生……可我真的快撑不住了。别人三十岁都成家立业了，我还在地下室写歌。', options: [
        { text: '三十岁不是终点，很多音乐人大器晚成', nextNodeId: 'realize', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 9 },
        { text: '最好的音乐都是在最艰难的时候写出来的', nextNodeId: 'connection', moodEffect: { passion: 10, warmth: 5 }, satisfactionChange: 10 }
      ]},
      { id: 'balance', text: '嗯……白天做和音乐相关的工作养活自己，晚上写自己的歌。也许这就是我现在能走的路。', options: [
        { text: '这才是真正的坚持，不是死撑，而是智慧地坚持', nextNodeId: 'end_resolve', moodEffect: { warmth: 12, passion: 3 }, satisfactionChange: 11, endingFlag: 'musician_resolve' },
        { text: '把你的歌发给我们，我们可以在节目里放', nextNodeId: 'end_airplay', moodEffect: { warmth: 15, passion: 8 }, satisfactionChange: 15, endingFlag: 'musician_airplay' }
      ]},
      { id: 'realize', text: '你说的对……十万个人听过我的歌，这已经是很多人做不到的事了。我不该只看到没得到的。', options: [
        { text: '你的音乐已经改变了十万人，这就是最大的意义', nextNodeId: 'end_airplay', moodEffect: { warmth: 12, passion: 8 }, satisfactionChange: 12, endingFlag: 'musician_airplay' },
        { text: '今晚别卖吉他了，明天说不定就会写出下一首十万播放的歌', nextNodeId: 'end_resolve', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 10, endingFlag: 'musician_resolve' }
      ]},
      { id: 'connection', text: '等等……你们真的可以在节目里放我的歌吗？那爷爷在天上也许真的能听到了……', options: [
        { text: '当然可以，把歌发给我们，今晚就安排', nextNodeId: 'end_airplay', moodEffect: { warmth: 15, passion: 8 }, satisfactionChange: 15, endingFlag: 'musician_airplay' },
        { text: '你爷爷一定会听到的', nextNodeId: 'end_airplay', moodEffect: { warmth: 18 }, satisfactionChange: 15, endingFlag: 'musician_airplay' }
      ]},
      { id: 'end_resolve', text: '嗯……我不会卖吉他的。谢谢你们，今晚我也许能写点什么了。晚安。', options: [], isEnd: true },
      { id: 'end_airplay', text: '太好了！我这就把歌发给你们。爷爷，你听到了吗？晚安！', options: [], isEnd: true }
    ]
  },
  {
    id: 'call_student', caller: { name: '小何', region: '大学城', emotion: '迷茫', avatar: 'student' },
    topic: '毕业迷茫', satisfactionReward: 13, reputationReward: 8, minDay: 2,
    dialogueTree: [
      { id: 'root', text: '你好……我快毕业了，但我不想做跟专业相关的工作。父母会很失望吧……我不知道该怎么办。', options: [
        { text: '你不想做，是因为不喜欢还是害怕？', nextNodeId: 'explore', moodEffect: { warmth: 5 }, satisfactionChange: 5 },
        { text: '父母失望还是你自己失望？', nextNodeId: 'reflect', moodEffect: { warmth: 8 }, satisfactionChange: 6 },
        { text: '毕业迷茫很正常，先别急着下结论', nextNodeId: 'comfort', moodEffect: { warmth: 5, relaxation: 3 }, satisfactionChange: 4 }
      ]},
      { id: 'explore', text: '不喜欢。我学了四年会计，可每次对账我就头疼。我真正喜欢的是烘焙，但那算什么正经工作呢？', options: [
        { text: '谁说烘焙不是正经工作？每一块面包都是创造', nextNodeId: 'validate', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 8 },
        { text: '不喜欢就别勉强自己', nextNodeId: 'encourage', moodEffect: { warmth: 8 }, satisfactionChange: 6 },
        { text: '你有没有试过把烘焙做成事业？', nextNodeId: 'plan', moodEffect: { passion: 5, relaxation: 3 }, satisfactionChange: 5 }
      ]},
      { id: 'reflect', text: '都有吧……我爸妈供我读大学不容易，他们一直觉得学了会计就能安稳。我不能让他们失望。', options: [
        { text: '孝顺不是牺牲自己的幸福', nextNodeId: 'validate', moodEffect: { warmth: 10, passion: 3 }, satisfactionChange: 8 },
        { text: '你快乐了，他们才会真正安心', nextNodeId: 'encourage', moodEffect: { warmth: 12 }, satisfactionChange: 9 },
        { text: '也许他们需要时间理解，但你需要先对自己诚实', nextNodeId: 'plan', moodEffect: { warmth: 8, passion: 5 }, satisfactionChange: 7 }
      ]},
      { id: 'comfort', text: '嗯……可是同学们都已经有offer了，就我还什么都没定。烘焙是我的爱好，但我不确定能不能当饭吃。', options: [
        { text: '所有伟大的事业都是从不确定性开始的', nextNodeId: 'validate', moodEffect: { warmth: 10, passion: 5 }, satisfactionChange: 8 },
        { text: '你有没有想过先做会计，业余时间发展烘焙？', nextNodeId: 'plan', moodEffect: { relaxation: 5 }, satisfactionChange: 5 },
        { text: '人生不是赛跑，不用跟别人比速度', nextNodeId: 'encourage', moodEffect: { warmth: 10 }, satisfactionChange: 8 }
      ]},
      { id: 'validate', text: '你说得对……我每次烤面包的时候都特别开心，那种满足感是做账从来给不了的。', options: [
        { text: '那就去追求那种满足感，人生太短不能将就', nextNodeId: 'end_brave', moodEffect: { warmth: 12, passion: 8 }, satisfactionChange: 12, endingFlag: 'student_brave' },
        { text: '也许你可以先跟父母好好谈谈', nextNodeId: 'end_plan', moodEffect: { warmth: 10, relaxation: 5 }, satisfactionChange: 10, endingFlag: 'student_plan' }
      ]},
      { id: 'encourage', text: '谢谢你……我想我需要给自己一点勇气，也对父母诚实一点。', options: [
        { text: '勇敢去追吧，我们会在深夜的电波里支持你', nextNodeId: 'end_brave', moodEffect: { warmth: 12, passion: 5 }, satisfactionChange: 12, endingFlag: 'student_brave' },
        { text: '先给自己一个尝试的机会', nextNodeId: 'end_plan', moodEffect: { warmth: 10, relaxation: 5 }, satisfactionChange: 10, endingFlag: 'student_plan' }
      ]},
      { id: 'plan', text: '也许你说得对，我可以先做一份工作稳定下来，同时发展烘焙。等烘焙成熟了再全力投入。', options: [
        { text: '循序渐进也是一种勇敢', nextNodeId: 'end_plan', moodEffect: { warmth: 10, relaxation: 5 }, satisfactionChange: 10, endingFlag: 'student_plan' },
        { text: '不管走哪条路，别忘了你热爱的事', nextNodeId: 'end_brave', moodEffect: { warmth: 12, passion: 3 }, satisfactionChange: 11, endingFlag: 'student_brave' }
      ]},
      { id: 'end_brave', text: '嗯……我决定了，我要试试看。谢谢你们，今晚的对话改变了我。晚安！', options: [], isEnd: true },
      { id: 'end_plan', text: '谢谢你帮我理清了思路。明天我就开始行动，一步一步来。晚安！', options: [], isEnd: true }
    ]
  },
  {
    id: 'call_veteran', caller: { name: '老兵张', region: '西城区', emotion: '平静', avatar: 'veteran' },
    topic: '老兵的回忆', satisfactionReward: 13, reputationReward: 15, minDay: 5,
    dialogueTree: [
      { id: 'root', text: '你好……我今天翻出了老照片，想起了很多老战友。不知道深夜电台愿不愿意听一个老兵讲故事？', options: [
        { text: '当然愿意，您的故事我们很期待', nextNodeId: 'story', moodEffect: { warmth: 8 }, satisfactionChange: 6 },
        { text: '老兵的故事值得被听见', nextNodeId: 'honor', moodEffect: { warmth: 10, passion: 3 }, satisfactionChange: 8 },
        { text: '请讲，我们都在听', nextNodeId: 'story', moodEffect: { warmth: 5 }, satisfactionChange: 5 }
      ]},
      { id: 'story', text: '四十年前的冬天，我们在边境线上巡逻。零下四十度，水壶里的水都冻成了冰。我的战友小王把最后半壶没冻的水递给我……', options: [
        { text: '他把最后的水给了你？', nextNodeId: 'detail', moodEffect: { warmth: 10 }, satisfactionChange: 8 },
        { text: '后来呢？', nextNodeId: 'continue', moodEffect: { suspense: 3, warmth: 5 }, satisfactionChange: 6 },
        { text: '那种战友情，现在很难理解了吧', nextNodeId: 'feeling', moodEffect: { warmth: 8 }, satisfactionChange: 7 }
      ]},
      { id: 'honor', text: '谢谢……那时候我们什么都没有，但有的是信任和默契。你把自己的命交给旁边的人，他也把命交给你。', options: [
        { text: '那种生死之交，一辈子也就那么几个人', nextNodeId: 'feeling', moodEffect: { warmth: 12 }, satisfactionChange: 10 },
        { text: '您还记得那个战友吗？', nextNodeId: 'detail', moodEffect: { warmth: 8 }, satisfactionChange: 7 }
      ]},
      { id: 'detail', text: '小王他……第二年的春天，在巡逻的时候遇到雪崩。他把我推开了，自己却……后来我在他的遗物里发现了一封没寄出的家书。', options: [
        { text: '那封家书写了什么？', nextNodeId: 'letter', moodEffect: { warmth: 12, suspense: 3 }, satisfactionChange: 10 },
        { text: '他救了你……', nextNodeId: 'gratitude', moodEffect: { warmth: 15 }, satisfactionChange: 12 }
      ]},
      { id: 'continue', text: '小王他第二年的春天遇到雪崩。他把我推开了，自己却没出来。我在他的遗物里发现了一封没寄出的家书。', options: [
        { text: '那封家书写了什么？', nextNodeId: 'letter', moodEffect: { warmth: 12, suspense: 3 }, satisfactionChange: 10 },
        { text: '他救了你……这份恩情你怎么回报？', nextNodeId: 'gratitude', moodEffect: { warmth: 15 }, satisfactionChange: 12 }
      ]},
      { id: 'feeling', text: '是啊……后来小王在雪崩中救了我，自己却没出来。我在他遗物里发现了一封没寄出的家书。', options: [
        { text: '那封家书写了什么？', nextNodeId: 'letter', moodEffect: { warmth: 12 }, satisfactionChange: 10 },
        { text: '他救了你……', nextNodeId: 'gratitude', moodEffect: { warmth: 15 }, satisfactionChange: 12 }
      ]},
      { id: 'letter', text: '信上写着：妈，别担心，我在这边挺好的。战友们都照顾我。等退伍了我就回来，给您做您最爱吃的红烧肉……', options: [
        { text: '他最后的心愿，不过是一顿家常饭', nextNodeId: 'legacy', moodEffect: { warmth: 15 }, satisfactionChange: 12, endingFlag: 'veteran_legacy' },
        { text: '这封信你帮他寄了吗？', nextNodeId: 'gratitude', moodEffect: { warmth: 12 }, satisfactionChange: 10 }
      ]},
      { id: 'gratitude', text: '我后来去看了他妈妈，替他做了那顿红烧肉。老人吃着吃着就哭了，我也哭了……从那以后每年我都去。', options: [
        { text: '你在替他尽孝，这就是最好的回报', nextNodeId: 'legacy', moodEffect: { warmth: 15 }, satisfactionChange: 12, endingFlag: 'veteran_legacy' },
        { text: '他看到一定会很欣慰', nextNodeId: 'end', moodEffect: { warmth: 12, passion: 3 }, satisfactionChange: 10, endingFlag: 'veteran_peace' }
      ]},
      { id: 'legacy', text: '今天是他牺牲四十周年。我想通过电台说一句：小王，我替你好好活着呢。这盛世，如你所愿。', options: [
        { text: '致敬英雄，也致敬每一个记住英雄的人', nextNodeId: 'end', moodEffect: { warmth: 18, passion: 5 }, satisfactionChange: 15, endingFlag: 'veteran_honor' }
      ]},
      { id: 'end', text: '谢谢你们听我说这些。晚安。', options: [], isEnd: true }
    ]
  }
]

export default callEvents