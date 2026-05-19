/**
 * MBTI 16型人格融入报告数据
 * 可直接嵌入HTML <script>标签使用
 * 生成日期: 2026-05-18
 */

const ONBOARD_REPORTS = {

  // ==================== NT 分析师 ====================

  INTJ: {
    energy: {
      chargeMode: "独处深度思考 > 小规模逻辑讨论 > 结构化学习",
      drainScenes: "连续即兴会议、情绪化争论、重复性事务打断、无框架头脑风暴、社交寒暄",
      states: [
        { name: "满电模式", signal: "主动提出系统性方案、连环追问、逻辑推演", teamAction: "抓住窗口推进关键决策" },
        { name: "正常模式", signal: "安静高效、按节点交付、邮件简洁精准", teamAction: "尊重节奏，减少打断" },
        { name: "低电量预警", signal: "沉默加剧、回复变短、对模糊需求不耐", teamAction: "给空间，不要逼当场表态" },
        { name: "过载信号", signal: "直接指出'这没有意义'、退出群聊、延迟回复", teamAction: "暂停追加任务，1对1沟通确认负荷" }
      ]
    },
    roles: {
      belbin: [
        { role: "智多星", match: "⭐⭐⭐⭐⭐", desc: "提出突破性思路、发现系统漏洞、制定长期策略" },
        { role: "专业师", match: "⭐⭐⭐⭐⭐", desc: "深度钻研型，在垂直领域建立知识壁垒" },
        { role: "完成者", match: "⭐⭐⭐⭐", desc: "高标准收尾，但过度追求完美可能拖deadline" },
        { role: "协调者", match: "⭐⭐", desc: "不擅长调和人际冲突，不热衷主动分配任务" },
        { role: "凝聚者", match: "⭐⭐", desc: "对维系团队情绪氛围投入度偏低" }
      ],
      suggest: {
        main: "战略规划、方案架构、流程设计、难题攻坚",
        support: "数据分析报告、竞品深度研究、系统性文档建设",
        avoid: "客户破冰拜访、团队士气动员、跨部门关系维护"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：每周结构化书面同步 > 每日口头更新", advice: "提交方案前先给框架，再补细节" },
        { pref: "反馈接收：能接受直接批评，但希望附带改进方向", advice: "只批评不给路径会内耗" },
        { pref: "决策参与：先理解全局再表态", advice: "不要在会上突然逼即兴回答" }
      ],
      peer: [
        { scene: "同步沟通", best: "提前约15分钟给议题清单，会上直奔主题" },
        { scene: "异步协作", best: "飞书/邮件 > 微信轰炸，文字留痕便于回顾" },
        { scene: "冲突处理", best: "与F型争执时提醒：INTJ在争逻辑不是争人" }
      ],
      infoStyle: "结构化文档（带目录、分点、结论前置）> 数据图表 > 录屏讲解 > 未整理语音"
    },
    onboarding: {
      month1: {
        goal: "建立安全区——让ta知道环境允许安静做事",
        actions: [
          "指定逻辑型搭档作为日常答疑入口",
          "第一次1on1聊业务逻辑理解而非感受",
          "安排小而完整的独立任务",
          "明确告知不需要马上融入社交"
        ],
        pitfalls: ["不要安排主持跨部门会议", "不要逼参加纯社交团建"]
      },
      month2: {
        goal: "建立贡献感——让团队看到价值，让ta确认来对了",
        actions: [
          "给有挑战性但边界清晰的任务",
          "公开肯定逻辑严谨性/框架感",
          "安排小范围专业分享",
          "引入互补协作项目"
        ],
        pitfalls: ["不要让ta频繁切换任务", "多线并行是消耗战"]
      },
      month3: {
        goal: "融入团队流——从独立贡献者向团队一员过渡",
        actions: [
          "参与需要与不同角色协作的中型项目",
          "鼓励在知识库留下系统化输出",
          "1on1询问流程改进建议",
          "让ta负责复盘会的问题归因环节"
        ],
        pitfalls: ["若依然显得独，先确认是不是负荷问题", "不要急于定性为不合群"]
      }
    },
    tension: {
      conflicts: [
        { with: "ESFP/ESTP", scenario: "即兴提案 vs 系统规划", buffer: "约定即兴想法先在私聊区过一轮，整理成要点再拉会" },
        { with: "INFP/ISFP", scenario: "情感表达被'这没逻辑'刺伤", buffer: "发言前加'我对事不对人'，团队理解其字面意思" },
        { with: "ENTJ", scenario: "两位J型+T型都想主导方向", buffer: "提前划定决策边界——谁对什么有最终拍板权" },
        { with: "ISTJ", scenario: "INTJ关注未来优化 vs ISTJ关注现在稳定", buffer: "ISTJ守运营底线，INTJ攻改进方向" }
      ],
      minefields: [
        { name: "模糊需求陷阱", trigger: "你先随便做个方案看看", solution: "给需求时同步边界（预算、时间、红线）" },
        { name: "反复变阵疲劳", trigger: "方案已定每周改方向", solution: "变阵时解释原因并给新框架" },
        { name: "社交绩效误解", trigger: "团建不活跃被解读为孤僻", solution: "融入质量看交付和深度协作，不看饭局参与度" }
      ]
    },
    value: {
      assets: [
        { title: "系统性防盲", desc: "团队陷入惯性执行时，第一个指出路径假设已变" },
        { title: "长期主义锚", desc: "被短期KPI推着跑时追问三个月后决策还成立吗" },
        { title: "标准提升器", desc: "拉高团队输出质量基准线，对流程和文档是正向压力" },
        { title: "问题翻译机", desc: "把混乱业务现状翻译成问题树/决策树" }
      ],
      gapFill: ["战略视角缺失", "系统性复盘能力缺失", "高标准质量把控缺失"]
    },
    growth: {
      advantages: [
        { area: "战略分析", action: "承担年度/季度规划主笔，建立团队大脑标签" },
        { area: "方法论建设", action: "把个人工作习惯沉淀为团队可复用SOP" },
        { area: "复杂问题解决", action: "主动认领跨部门协作中的疑难杂症" }
      ],
      blindspots: [
        { area: "情感感知", signal: "同事情绪波动后知后觉", action: "每月主动1次coffee chat，阅读非暴力沟通" },
        { area: "表达直接", signal: "好意提醒被听成批评", action: "发言前强制加肯定前缀" },
        { area: "完美主义拖延", signal: "追求100分导致deadline前高压", action: "设定80分交付线，先完成再优化" },
        { area: "排斥即兴变动", signal: "计划打乱时情绪低落", action: "预留20%缓冲时间，把变化重新框架为优化机会" }
      ]
    },
    managerCard: {
      quickTrust: "给ta一个有挑战、有边界、能独立完成的第一个任务",
      triggerState: "提前给议题+允许独处思考时间+一对一深度讨论战略",
      avoid: "逼即兴发言、频繁变阵不给解释、以活跃程度衡量融入度、安排纯社交任务",
      bestPartner: "ENFP（创意补充）、ISTJ（执行互补）、ENFJ（对外缓冲）",
      first1on1: "你对这个业务的第一直觉是什么？如果有机会重构，你会从哪里开始？",
      emergency: "如果连续2天沉默+延迟交付，优先1on1确认是不是任务边界不清"
    }
  },

  INTP: {
    energy: {
      chargeMode: "深度独立思考 > 小规模知识探讨 > 自由探索时间",
      drainScenes: "强制社交活动、重复性执行、情感化会议、被催赶deadline、规则没有逻辑解释",
      states: [
        { name: "满电模式", signal: "连环追问为什么、提出反直觉洞察、进入心流", teamAction: "提供足够探索空间，别催进度" },
        { name: "正常模式", signal: "安静钻研、偶尔分享有趣发现、邮件有深度", teamAction: "尊重其探索节奏" },
        { name: "低电量预警", signal: "回复变慢、对行政流程明显不耐、开始'掉线'", teamAction: "减少行政干扰，给自由时间" },
        { name: "过载信号", signal: "直接质疑规则合理性、回避所有会议、沉浸个人项目", teamAction: "确认是不是被无意义流程压垮" }
      ]
    },
    roles: {
      belbin: [
        { role: "智多星", match: "⭐⭐⭐⭐⭐", desc: "天马行空的概念创新者，挑战现有假设" },
        { role: "专业师", match: "⭐⭐⭐⭐⭐", desc: "在感兴趣领域成为不可替代的深度专家" },
        { role: "审议员", match: "⭐⭐⭐⭐", desc: "客观评估方案漏洞，提出反方视角" },
        { role: "完成者", match: "⭐⭐", desc: "收尾动力取决于兴趣度，非兴趣任务易拖延" },
        { role: "协调者", match: "⭐", desc: "对人际调和和任务分配天然缺位" }
      ],
      suggest: {
        main: "技术研究、框架创新、问题诊断、知识库建设",
        support: "系统优化提案、竞品技术拆解、方法论探索",
        avoid: "重复性执行、客户关系维护、行政流程主导"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：有深度发现时才汇报，不喜例行更新", advice: "接受非定期但高质量的汇报" },
        { pref: "反馈接收：对'感觉不对'型反馈无所适从", advice: "给具体逻辑漏洞而非笼统评价" },
        { pref: "决策参与：需要理解底层原理才能支持", advice: "解释为什么要做这个决策" }
      ],
      peer: [
        { scene: "同步沟通", best: "提前给议题，允许ta带着思考参会" },
        { scene: "异步协作", best: "文档+注释 > 即时消息，允许延迟回复" },
        { scene: "冲突处理", best: "ta质疑的是观点不是人，别往心里去" }
      ],
      infoStyle: "底层原理文档 > 逻辑推演过程 > 数据证据 > 结论简报"
    },
    onboarding: {
      month1: {
        goal: "保护好奇心——让ta知道这里允许'先想明白再做'",
        actions: [
          "不追问'进展如何'，改问'有什么有趣的发现'",
          "安排研究型或诊断型首任务",
          "介绍内部知识库，满足探索欲",
          "明确告知哪些规则可质疑、哪些必须遵守"
        ],
        pitfalls: ["不要给纯执行无思考空间的任务", "不要因'沉默'误判为没干活"]
      },
      month2: {
        goal: "建立知识锚点——让ta的钻研产生可见价值",
        actions: [
          "让ta输出一份内部技术/业务白皮书",
          "在团队中公开引用ta的研究结论",
          "给ta一个'为什么这样设计'的复盘机会",
          "配对一位能将ta的想法落地的搭档"
        ],
        pitfalls: ["不要让ta独自承担有硬性deadline的交付", "兴趣转移是常态，需要轻度跟进"]
      },
      month3: {
        goal: "融入协作流——从独行研究者变为团队智慧节点",
        actions: [
          "让ta参与需要多角度分析的讨论",
          "建立ta的'内部咨询'角色",
          "鼓励ta做技术/方法论的分享",
          "在项目中明确ta的'诊断者'分工"
        ],
        pitfalls: ["不要期待ta主动推进项目", "别用'别人都行'施压"]
      }
    },
    tension: {
      conflicts: [
        { with: "ESTJ", scenario: "规则执行 vs 规则质疑", buffer: "区分'必须遵守的规则'和'可以讨论的规则'" },
        { with: "ESFJ", scenario: "情感氛围维护 vs 逻辑优先", buffer: "ESFJ理解INTP不是冷漠，INTP理解氛围也是生产力" },
        { with: "ENTJ", scenario: "战略方向之争", buffer: "给INTP充分时间推演，ENTJ做最终决策" },
        { with: "ISFJ", scenario: "稳定维护 vs 变革提案", buffer: "INTP提变革时同步给过渡方案" }
      ],
      minefields: [
        { name: "兴趣漂移", trigger: "好奇心转移到新领域，原任务搁置", solution: "用'完成当前任务后给你探索时间'做交换" },
        { name: "完美主义瘫痪", trigger: "觉得还没想明白就不动手", solution: "设定'最小可验证单元'，先跑起来再迭代" },
        { name: "社交能耗误解", trigger: "不参与茶水间闲聊被说高冷", solution: "用知识贡献替代社交活跃度的评价" }
      ]
    },
    value: {
      assets: [
        { title: "认知防盲", desc: "提出被团队忽视的假设和反直觉洞察" },
        { title: "知识深度", desc: "在关键领域成为行走的知识库" },
        { title: "创新引擎", desc: "从第一性原理出发重新定义问题" },
        { title: "冷静评估", desc: "情绪化时刻提供客观分析锚点" }
      ],
      gapFill: ["深度分析能力缺失", "系统思维缺失", "创新视角缺失"]
    },
    growth: {
      advantages: [
        { area: "知识管理", action: "建立团队知识库，成为信息中枢" },
        { area: "方案创新", action: "负责突破性项目的前期概念设计" },
        { area: "方法论输出", action: "将个人思维框架转化为团队工具" }
      ],
      blindspots: [
        { area: "执行落地", signal: "想法很多但交付偏少", action: "配执行型搭档，自己负责0到1" },
        { area: "情感连接", signal: "被认为冷漠或难接近", action: "每月主动约一位同事非工作话题聊天" },
        { area: "时间管理", signal: "deadline前疯狂赶工", action: "用外部时间盒限制探索时长" },
        { area: "过度质疑", signal: "在不需要深度分析的场合也追问", action: "区分战略级问题和战术级问题" }
      ]
    },
    managerCard: {
      quickTrust: "让ta研究一个真问题，展示深度思考的价值",
      triggerState: "给探索空间+允许延迟回复+讨论底层原理",
      avoid: "催进度不给思考时间、要求即时反应、以社交活跃度评价",
      bestPartner: "ENTJ（方向落地）、ESTJ（执行互补）、ENFP（氛围缓冲）",
      first1on1: "这里有哪些规则或做法，你觉得最不合理？为什么？",
      emergency: "如果ta突然对所有会议和协作回避，可能是兴趣耗尽或被无意义流程压垮"
    }
  },

  ENTJ: {
    energy: {
      chargeMode: "目标导向行动 > 战略讨论 > 带领团队推进 > 竞争",
      drainScenes: "无效率会议、情感化拖延、细节纠缠无大局、被动等待、没有挑战性的重复任务",
      states: [
        { name: "满电模式", signal: "快速决策、推动团队、制定战略路线、直言不讳", teamAction: "给大目标和大舞台" },
        { name: "正常模式", signal: "高效执行、直接反馈、组织会议推进进度", teamAction: "跟上节奏，准备充分" },
        { name: "低电量预警", signal: "对低效不耐烦加剧、语气变冲、减少解释", teamAction: "帮ta过滤低效干扰" },
        { name: "过载信号", signal: " micromanagement倾向、对他人失去信任感、独自包揽", teamAction: "提醒授权，确认是不是团队不给力还是ta控制过度" }
      ]
    },
    roles: {
      belbin: [
        { role: "协调者", match: "⭐⭐⭐⭐⭐", desc: "天生的任务分配者和方向制定者" },
        { role: "推进者", match: "⭐⭐⭐⭐⭐", desc: "推动团队克服困难，高压下依然推进" },
        { role: "智多星", match: "⭐⭐⭐⭐", desc: "战略眼光长远，善于设定宏大目标" },
        { role: "凝聚者", match: "⭐⭐", desc: "对情感氛围不敏感，可能忽略团队温度" },
        { role: "完成者", match: "⭐⭐", desc: "大局观强，但对细节收尾容易不耐烦" }
      ],
      suggest: {
        main: "项目管理、战略规划、团队领导、变革推动",
        support: "流程优化、组织架构设计、竞争分析",
        avoid: "纯执行岗位、情感型客户维护、无自主权的被动角色"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：结果导向，直接给结论和建议", advice: "不要铺垫太多背景" },
        { pref: "反馈接收：接受挑战，但反感被质疑能力", advice: "批评聚焦行为而非能力" },
        { pref: "决策参与：期待参与决策，不满被排除", advice: "重大决策前征询意见" }
      ],
      peer: [
        { scene: "同步沟通", best: "直奔主题，带着方案和选项来讨论" },
        { scene: "异步协作", best: "明确deadline和责任人，用结果说话" },
        { scene: "冲突处理", best: "直接辩论是常态，不要觉得被攻击" }
      ],
      infoStyle: "结论先行 > 选项对比 > 数据支撑 > 详细背景"
    },
    onboarding: {
      month1: {
        goal: "建立影响力——让ta快速看到自己能推动改变",
        actions: [
          "给一个需要梳理和推进的小项目",
          "允许ta提出流程改进建议",
          "介绍关键干系人和决策链条",
          "明确ta的决策边界和升级路径"
        ],
        pitfalls: ["不要让ta做纯执行无决策权的任务", "不要因ta的直接感到冒犯"]
      },
      month2: {
        goal: "建立战果——让ta有可见的胜利",
        actions: [
          "给一个有挑战但资源到位的项目",
          "公开肯定其推动和决策能力",
          "让ta主持跨部门协调会议",
          "鼓励ta建立个人方法论"
        ],
        pitfalls: ["不要 micromanage", "不要在公开场合否定其判断"]
      },
      month3: {
        goal: "建立团队——从个人贡献者转向团队带动者",
        actions: [
          "给ta一个需要带领小团队的任务",
          "安排领导力相关的培训",
          "让ta做团队目标拆解和分工",
          "1on1中询问团队氛围观察"
        ],
        pitfalls: ["不要期待ta天然懂团队温度", "提醒授权而非包揽"]
      }
    },
    tension: {
      conflicts: [
        { with: "INFP/ISFP", scenario: "直接高效 vs 情感需求", buffer: "ENTJ放慢解释原因，F型理解不是人身攻击" },
        { with: "INTP", scenario: "行动导向 vs 思考导向", buffer: "给INTP思考时间，ENTJ做最终拍板" },
        { with: "ISTJ", scenario: "变革推动 vs 稳定维护", buffer: "ISTJ负责执行稳定，ENTJ负责方向变革" },
        { with: "ENFJ", scenario: "两位J型都想主导但风格不同", buffer: "划分地盘——ENTJ管事，ENFJ管人" }
      ],
      minefields: [
        { name: "控制过度", trigger: "团队不给力时ta包揽一切", solution: "区分团队真不行还是ta标准过高" },
        { name: "耐心耗尽", trigger: "重复解释同一件事", solution: "给文档留痕，减少口头重复" },
        { name: "人情盲区", trigger: "直接批评伤了团队士气", solution: "事后私下解释，公开场合给肯定" }
      ]
    },
    value: {
      assets: [
        { title: "战略引擎", desc: "设定清晰方向，让团队知道往哪打" },
        { title: "执行力放大器", desc: "推动团队克服惰性，把想法变成结果" },
        { title: "决策锚点", desc: "混乱时刻快速做判断，减少内耗" },
        { title: "标准拉升", desc: "其存在让团队不敢敷衍" }
      ],
      gapFill: ["领导力缺失", "战略方向缺失", "变革推动力缺失"]
    },
    growth: {
      advantages: [
        { area: "战略领导", action: "争取担任项目或团队负责人" },
        { area: "组织建设", action: "设计高效团队和流程" },
        { area: "变革管理", action: "主导需要突破现状的变革项目" }
      ],
      blindspots: [
        { area: "情感感知", signal: "团队士气低落但ta没察觉", action: "定期主动收集团队反馈，学情绪识别" },
        { area: "倾听耐心", signal: "打断别人思考过程", action: "强制自己听完再回应，数到3" },
        { area: "授权能力", signal: "团队成长慢因为ta包揽", action: "明确80分标准，允许不完美" },
        { area: "细节关注", signal: "战略对但执行细节掉链子", action: "配细节型搭档或建立检查清单" }
      ]
    },
    managerCard: {
      quickTrust: "给ta一个有挑战的目标和足够的自主权",
      triggerState: "给大目标+放权+允许快速试错",
      avoid: "micromanage、否定能力、纯执行岗位",
      bestPartner: "INTP（战略互补）、ISTJ（执行稳定）、ENFP（氛围调和）",
      first1on1: "如果让你来负责一个项目，你会怎么设定目标和分工？",
      emergency: "如果ta开始独自包揽所有事，提醒授权和团队培养"
    }
  },

  ENTP: {
    energy: {
      chargeMode: "辩论和头脑风暴 > 新奇挑战 > 即兴社交 > 创意碰撞",
      drainScenes: "重复性执行、严格流程约束、单一任务长时间无变化、被压制表达、无反馈的默默工作",
      states: [
        { name: "满电模式", signal: "连环idea输出、挑战现有假设、带动讨论氛围", teamAction: "抓住创意窗口，帮ta收敛落地" },
        { name: "正常模式", signal: "多线并进、偶尔跳票但质量尚可、社交活跃", teamAction: "给自由度，轻跟进" },
        { name: "低电量预警", signal: "沉默或减少参与、对常规任务拖延加剧", teamAction: "给新刺激或换任务" },
        { name: "过载信号", signal: "对一切都挑刺、创意枯竭、回避承诺", teamAction: "帮ta减少并行任务，聚焦一个" }
      ]
    },
    roles: {
      belbin: [
        { role: "智多星", match: "⭐⭐⭐⭐⭐", desc: "创意发生器，不断提出新角度" },
        { role: "资源调查者", match: "⭐⭐⭐⭐⭐", desc: "善于外部联络和机会发现" },
        { role: "推进者", match: "⭐⭐⭐⭐", desc: "推动团队尝试新方法，挑战 inertia" },
        { role: "完成者", match: "⭐", desc: "收尾是最大弱项，兴趣转移快" },
        { role: "专业师", match: "⭐⭐", desc: "广度优于深度，多领域涉猎" }
      ],
      suggest: {
        main: "创新项目、头脑风暴主持、机会挖掘、变革发起",
        support: "竞品动态追踪、新工具/方法探索、对外合作",
        avoid: "重复性运维、严格流程岗位、长时间单一任务"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：有想法时随时说，不喜定期汇报", advice: "接受即兴汇报，帮ta提炼重点" },
        { pref: "反馈接收：喜欢被挑战，讨厌无聊的一致同意", advice: "提出反对意见会激发ta更好方案" },
        { pref: "决策参与：要参与但要自由改变立场", advice: "允许ta在讨论中调整观点" }
      ],
      peer: [
        { scene: "同步沟通", best: "开放讨论，允许跑偏再拉回来" },
        { scene: "异步协作", best: "明确核心截止点，中间过程自由" },
        { scene: "冲突处理", best: "ta在辩论中思考，不是真的要赢你" }
      ],
      infoStyle: "开放式讨论 > 创意简报 > 案例参考 > 结构化文档"
    },
    onboarding: {
      month1: {
        goal: "建立兴奋感——让ta觉得这里有很多可以玩的东西",
        actions: [
          "介绍公司/行业正在发生的有趣变化",
          "给ta一个可以'重新定义'的问题",
          "安排与不同部门的交流机会",
          "允许ta质疑现有做法"
        ],
        pitfalls: ["不要给死板的规则", "不要要求严格的时间表"]
      },
      month2: {
        goal: "建立落地能力——帮ta把创意变成结果",
        actions: [
          "给ta配一个执行型搭档",
          "设定'概念验证'型任务而非长期项目",
          "在ta提出idea时追问'怎么落地'",
          "公开肯定其创意价值"
        ],
        pitfalls: ["不要期待ta独自完成全流程", "不要因跳票而过度惩罚"]
      },
      month3: {
        goal: "建立持续贡献模式——找到创意与落地的平衡",
        actions: [
          "让ta负责团队创新或改进提案",
          "建立'idea池'机制收集但未必全部执行",
          "让ta主持跨团队头脑风暴",
          "明确哪些是ta负责、哪些是提建议"
        ],
        pitfalls: ["不要让ta同时承诺太多", "区分创意角色和执行角色"]
      }
    },
    tension: {
      conflicts: [
        { with: "ISTJ", scenario: "即兴创新 vs 流程稳定", buffer: "ISTJ负责维护现有系统，ENTP负责探索新可能" },
        { with: "ISFJ", scenario: "质疑传统 vs 维护传统", buffer: "ENTP质疑时加'我理解为什么这样设计'" },
        { with: "INTJ", scenario: "发散创意 vs 系统规划", buffer: "ENTP负责idea，INTJ负责筛选和架构" },
        { with: "ESTJ", scenario: "灵活应变 vs 规则执行", buffer: "明确哪些可以灵活、哪些必须遵守" }
      ],
      minefields: [
        { name: "承诺疲劳", trigger: "兴趣广泛导致多线跳票", solution: "帮ta筛选优先级，减少并行" },
        { name: "细节盲区", trigger: "idea很棒但执行细节缺失", solution: "强制'概念验证'阶段，先小规模测试" },
        { name: "辩论误解", trigger: "争辩被当作对抗或人身攻击", solution: "提醒团队ENTP是在探索想法不是在攻击人" }
      ]
    },
    value: {
      assets: [
        { title: "创意引擎", desc: "持续产生打破常规的idea" },
        { title: "氛围破冰", desc: "僵化的讨论中注入活力和可能性" },
        { title: "机会雷达", desc: "发现外部趋势和合作机会" },
        { title: "变革催化", desc: "推动团队走出舒适区" }
      ],
      gapFill: ["创新思维缺失", "变革勇气缺失", "外部视角缺失"]
    },
    growth: {
      advantages: [
        { area: "创新领导", action: "负责团队创新工作坊或改进提案" },
        { area: "机会挖掘", action: "建立外部趋势扫描机制" },
        { area: "跨界整合", action: "连接不同团队/领域的资源" }
      ],
      blindspots: [
        { area: "落地执行", signal: "idea多但成果少", action: "主动找执行型搭档，自己负责0-1" },
        { area: "跟进完成", signal: "项目收尾阶段掉链子", action: "设定'完成标准'并找监督伙伴" },
        { area: "深度聚焦", signal: "多线浅尝辄止", action: "强制选择一个方向深耕3个月" },
        { area: "情感稳定", signal: "过于直接伤到合作方", action: "辩论后主动解释是在讨论想法" }
      ]
    },
    managerCard: {
      quickTrust: "让ta解决一个现有团队觉得无解的问题",
      triggerState: "开放讨论+允许挑战+帮收敛落地",
      avoid: "压制表达、严格流程约束、长期单一任务",
      bestPartner: "INTJ（收敛架构）、ISTJ（执行落地）、ENFJ（人际调和）",
      first1on1: "你觉得这里最无聊/最应该被推翻的做法是什么？",
      emergency: "如果ta对所有事情都开始挑刺且没有新创意，可能是被困住了需要新刺激"
    }
  },

  // ==================== NF 外交官 ====================

  INFJ: {
    energy: {
      chargeMode: "一对一深度交流 > 有意义的讨论 > 独处反思 > 小群互动",
      drainScenes: "大型社交、表面寒暄、冲突对抗、价值观冲突、无意义重复、被突然关注",
      states: [
        { name: "满电模式", signal: "提出深刻洞察、主动帮助他人、写作/表达流畅", teamAction: "给ta发挥影响力的平台" },
        { name: "正常模式", signal: "安静观察、适时提供支持、幕后推进", teamAction: "认可其默默贡献" },
        { name: "低电量预警", signal: "回避群聊、回复变简短、表情变少", teamAction: "不要当众追问，私下关心" },
        { name: "过载信号", signal: "完全沉默、对团队失望、考虑离职", teamAction: "立即1on1，可能价值观被触犯或过度付出" }
      ]
    },
    roles: {
      belbin: [
        { role: "凝聚者", match: "⭐⭐⭐⭐⭐", desc: "天然理解团队成员需求，维护和谐" },
        { role: "协调者", match: "⭐⭐⭐⭐", desc: "能看到不同人的动机，撮合合作" },
        { role: "智多星", match: "⭐⭐⭐⭐", desc: "对未来和人有深刻洞察，提出愿景" },
        { role: "推进者", match: "⭐⭐", desc: "推动自己容易，推动他人需能量" },
        { role: "资源调查者", match: "⭐⭐", desc: "内向使其在外部联络上消耗大" }
      ],
      suggest: {
        main: "团队文化建设、人才发展、用户体验、愿景塑造",
        support: "冲突调解、新员工导师、内部沟通",
        avoid: "高压销售、冲突型谈判、纯数据枯燥岗位"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：需要被理解和看见", advice: "定期1on1，关注其感受和价值观" },
        { pref: "反馈接收：对批评敏感，但能反思", advice: "批评时先肯定动机和价值观" },
        { pref: "决策参与：需要知道'为什么'和意义", advice: "解释决策背后的价值观" }
      ],
      peer: [
        { scene: "同步沟通", best: "小群或一对一，给充分表达时间" },
        { scene: "异步协作", best: "文字 > 语音，允许深度回复" },
        { scene: "冲突处理", best: "ta会主动调和，但别让ta一直当和事佬" }
      ],
      infoStyle: "意义和愿景 > 对人的影响 > 结构化数据 > 纯粹逻辑"
    },
    onboarding: {
      month1: {
        goal: "建立归属感——让ta感受到被欢迎和理解",
        actions: [
          "安排一对一welcome talk而非大型欢迎会",
          "介绍团队文化和价值观",
          "指定一位温和友善的buddy",
          "给ta一个有社会价值或意义感的小任务"
        ],
        pitfalls: ["不要丢进大群不管", "不要安排高压社交活动"]
      },
      month2: {
        goal: "建立价值感——让ta的贡献被看见",
        actions: [
          "让ta参与文化建设或新人关怀",
          "公开肯定其洞察力和支持行为",
          "给ta一个可以发挥同理心的任务",
          "了解其职业愿景并匹配机会"
        ],
        pitfalls: ["不要只关注结果不关注过程", "不要忽略其情感需求"]
      },
      month3: {
        goal: "建立影响力——从支持者走向引领者",
        actions: [
          "让ta负责一个小团队的氛围或发展",
          "鼓励ta分享对未来的洞察",
          "建立其作为团队'心灵导师'的角色",
          "提供写作或演讲机会（准备充分的前提下）"
        ],
        pitfalls: ["不要突然推上台", "不要让其承担过多他人情绪"]
      }
    },
    tension: {
      conflicts: [
        { with: "ESTP", scenario: "价值观深度 vs 活在当下", buffer: "理解彼此的不同优先序" },
        { with: "ENTJ", scenario: "人文关怀 vs 结果导向", buffer: "ENTJ解释决策逻辑，INFJ表达感受" },
        { with: "ISTP", scenario: "情感需求 vs 独立空间", buffer: "ISTP给定期确认，INFJ给空间" },
        { with: "ESTJ", scenario: "柔性协调 vs 规则执行", buffer: "ESTJ主流程，INFJ主人情" }
      ],
      minefields: [
        { name: "情绪海绵", trigger: "吸收团队负面情绪过度", solution: "提醒区分责任和边界，提供出口" },
        { name: "理想主义受挫", trigger: "现实与价值观冲突", solution: "帮ta找到现实中最接近理想的路径" },
        { name: "隐形消耗", trigger: "过度付出但未被看见", solution: "定期主动认可和感谢" }
      ]
    },
    value: {
      assets: [
        { title: "团队温度", desc: "感知和调节团队情绪氛围" },
        { title: "深度洞察", desc: "看到人和事背后的深层模式" },
        { title: "文化守护", desc: "维护团队核心价值观和归属感" },
        { title: "桥梁作用", desc: "连接不同人的需求和动机" }
      ],
      gapFill: ["团队凝聚力缺失", "人文关怀缺失", "长期视角缺失"]
    },
    growth: {
      advantages: [
        { area: "人才发展", action: "成为团队导师或教练" },
        { area: "文化建设", action: "主导团队价值观和活动设计" },
        { area: "愿景沟通", action: "负责团队使命和方向感传递" }
      ],
      blindspots: [
        { area: "边界设定", signal: "过度承担他人情绪", action: "学习区分帮助和支持的边界" },
        { area: "表达直接", signal: "顾虑过多导致表达迂回", action: "练习直接表达需求" },
        { area: "完美主义", signal: "因追求理想而拖延", action: "设定'足够好'标准" },
        { area: "自我保护", signal: "过度隐藏自己的需求", action: "定期在1on1中主动表达需求" }
      ]
    },
    managerCard: {
      quickTrust: "在第一次1on1中真诚关心其感受和期待",
      triggerState: "深度1on1+价值观认同+赋予意义",
      avoid: "忽视感受、价值观冲突、公开批评",
      bestPartner: "ENTP（创意扩展）、ISTJ（执行稳定）、ENFP（氛围活力）",
      first1on1: "你理想中这个团队/项目应该是什么样的？",
      emergency: "如果ta突然完全沉默或疏离，可能正在经历价值观冲突或 burnout"
    }
  },

  INFP: {
    energy: {
      chargeMode: "独处创作/思考 > 一对一真诚交流 > 有意义的工作 > 自然/艺术",
      drainScenes: "办公室政治、高压KPI、重复机械工作、价值观冲突、被 micromanage、虚伪的社交",
      states: [
        { name: "满电模式", signal: "创意涌现、写作流畅、主动帮助他人、表达真实想法", teamAction: "给创作空间和认可" },
        { name: "正常模式", signal: "安静专注、按时完成、友好但不过度社交", teamAction: "尊重其节奏" },
        { name: "低电量预警", signal: "回避冲突、回复变少、对工作失去热情", teamAction: "私下关心，不要公开追问" },
        { name: "过载信号", signal: "完全封闭、情绪化、考虑离开、对一切消极", teamAction: "可能是价值观严重冲突，需紧急深度沟通" }
      ]
    },
    roles: {
      belbin: [
        { role: "凝聚者", match: "⭐⭐⭐⭐⭐", desc: "维护团队和谐，感知成员情绪" },
        { role: "智多星", match: "⭐⭐⭐⭐", desc: "创意独特，价值观驱动的创新" },
        { role: "专业师", match: "⭐⭐⭐", desc: "在感兴趣的领域深度钻研" },
        { role: "推进者", match: "⭐⭐", desc: "推动力取决于内在动机" },
        { role: "完成者", match: "⭐⭐", desc: "对感兴趣的任务完美主义，无感任务易拖延" }
      ],
      suggest: {
        main: "内容创作、用户体验设计、品牌文化、人才发展",
        support: "创意项目、内部沟通、员工关怀",
        avoid: "高压销售、冲突型岗位、重复性数据录入"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：不喜例行汇报，需要被理解", advice: "关注内在动机和价值观" },
        { pref: "反馈接收：对批评极敏感", advice: "批评时强调对其价值的认可" },
        { pref: "决策参与：需要知道意义", advice: "解释'为什么做这个决定'" }
      ],
      peer: [
        { scene: "同步沟通", best: "一对一或小群，给充分时间" },
        { scene: "异步协作", best: "文字 > 即时消息，允许深度思考后回复" },
        { scene: "冲突处理", best: "ta会回避冲突，需要被主动关心和引导" }
      ],
      infoStyle: "意义和故事 > 对人的影响 > 创意简报 > 纯粹数据"
    },
    onboarding: {
      month1: {
        goal: "建立安全感——让ta感到被接纳和理解",
        actions: [
          "安排一对一welcome，了解其价值观和期待",
          "介绍团队文化和真实氛围",
          "指定一位真诚的buddy",
          "给一个有创意空间的小任务"
        ],
        pitfalls: ["不要丢进大群", "不要安排虚伪的破冰游戏"]
      },
      month2: {
        goal: "建立动力——让工作与内在价值连接",
        actions: [
          "了解其兴趣，匹配相关任务",
          "给创作或表达的机会",
          "公开肯定其独特视角",
          "了解其长期职业愿景"
        ],
        pitfalls: ["不要只谈KPI不谈意义", "不要强迫社交"]
      },
      month3: {
        goal: "建立贡献——让其价值被团队看到",
        actions: [
          "让ta负责文化或创意类项目",
          "提供展示作品的渠道",
          "建立ta作为团队'创意/文化守护者'角色",
          "鼓励在团队内分享见解"
        ],
        pitfalls: ["不要突然推上舞台", "不要让其做不认同的事"]
      }
    },
    tension: {
      conflicts: [
        { with: "ESTJ", scenario: "价值观 vs 规则效率", buffer: "ESTJ解释规则意义，INFP理解效率价值" },
        { with: "ENTJ", scenario: "柔性理想 vs 刚性目标", buffer: "找到共同价值观再推进" },
        { with: "ISTJ", scenario: "灵活适应 vs 传统稳定", buffer: "ISTJ保护核心流程，INFP在边界内创新" },
        { with: "ESTP", scenario: "深度意义 vs 当下行动", buffer: "互相学习对方视角" }
      ],
      minefields: [
        { name: "价值冲突", trigger: "工作内容与核心价值观冲突", solution: "帮ta找到工作中的意义点或调整分工" },
        { name: "过度敏感", trigger: "批评被放大为人身攻击", solution: "给具体行为反馈，加肯定前缀" },
        { name: "拖延陷阱", trigger: "不感兴趣的任务无限拖延", solution: "用内在价值连接外在任务" }
      ]
    },
    value: {
      assets: [
        { title: "创意独特性", desc: "提出他人想不到的创意和视角" },
        { title: "文化感知", desc: "维护团队真实性和人文关怀" },
        { title: "深度共情", desc: "理解用户和同事的真实需求" },
        { title: "质量坚持", desc: "对认可的事追求极致" }
      ],
      gapFill: ["创意人文视角缺失", "团队温度缺失", "用户体验深度缺失"]
    },
    growth: {
      advantages: [
        { area: "创意表达", action: "负责内容、品牌或文化相关项目" },
        { area: "用户体验", action: "发挥同理心优势做用户研究" },
        { area: "团队文化", action: "成为团队氛围和文化守护者" }
      ],
      blindspots: [
        { area: "边界设定", signal: "过度吸收他人情绪", action: "区分支持和不属于自己的责任" },
        { area: "时间管理", signal: "感兴趣的事过度投入，不感兴趣的事拖延", action: "用番茄工作法等外部结构" },
        { area: "冲突处理", signal: "回避必要冲突", action: "练习温和但坚定地表达立场" },
        { area: "外部认可", signal: "过度谦虚导致价值被忽视", action: "主动分享成果和见解" }
      ]
    },
    managerCard: {
      quickTrust: "在第一次对话中真诚关心其感受和价值观",
      triggerState: "一对一深度交流+赋予意义+创作空间",
      avoid: "高压KPI、办公室政治、虚伪管理",
      bestPartner: "ENFJ（社交扩展）、ISTJ（执行稳定）、ENTP（创意碰撞）",
      first1on1: "你希望通过这份工作实现什么？理想的工作状态是什么样的？",
      emergency: "如果ta突然对工作完全失去热情，可能是价值观冲突或 burnout"
    }
  },

  ENFJ: {
    energy: {
      chargeMode: "带领和激励他人 > 有意义的对话 > 团队活动 > 被认可和需要",
      drainScenes: "冲突对抗、被忽视、团队分裂、无意义重复、人际冷漠、不能帮助他人",
      states: [
        { name: "满电模式", signal: "激励团队、主动协调、提出愿景、连接人", teamAction: "给ta带领团队的机会" },
        { name: "正常模式", signal: "关注团队氛围、主动支持他人、推动协作", teamAction: "认可其团队贡献" },
        { name: "低电量预警", signal: "过度承担他人情绪、忽视自己需求、疲惫", teamAction: "提醒ta关注自己" },
        { name: "过载信号", signal: "情绪崩溃、对团队失望、过度控制", teamAction: "帮ta减负，让其知道不需要救所有人" }
      ]
    },
    roles: {
      belbin: [
        { role: "协调者", match: "⭐⭐⭐⭐⭐", desc: "天生团队组织者，善于激发每个人" },
        { role: "凝聚者", match: "⭐⭐⭐⭐⭐", desc: "维护团队和谐，化解冲突" },
        { role: "推进者", match: "⭐⭐⭐⭐", desc: "推动团队向目标前进" },
        { role: "智多星", match: "⭐⭐⭐", desc: "愿景型创新，但需要结构支撑" },
        { role: "审议员", match: "⭐⭐", desc: "可能因顾及人情而弱化批评" }
      ],
      suggest: {
        main: "团队领导、人才发展、客户成功、文化建设",
        support: "项目管理、跨部门协调、培训",
        avoid: "孤立工作、纯技术深度、冲突型谈判"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：关注团队状态和人", advice: "认可其对人的关注" },
        { pref: "反馈接收：对批评敏感但愿意改进", advice: "批评聚焦方法而非动机" },
        { pref: "决策参与：需要知道对人的影响", advice: "解释决策如何影响团队" }
      ],
      peer: [
        { scene: "同步沟通", best: "开放讨论，关注每个人的声音" },
        { scene: "异步协作", best: "保持连接感，不要让其感到被冷落" },
        { scene: "冲突处理", best: "ta天然会调解，但有时需要被保护不被消耗" }
      ],
      infoStyle: "人和故事 > 愿景 > 协作方式 > 纯数据"
    },
    onboarding: {
      month1: {
        goal: "建立连接——让ta快速融入团队网络",
        actions: [
          "介绍所有关键人，帮助建立关系",
          "让ta参与团队活动和文化建设",
          "给ta一个可以协调或帮助他人的小任务",
          "公开欢迎和认可"
        ],
        pitfalls: ["不要让其孤立工作", "不要忽视其团队贡献"]
      },
      month2: {
        goal: "建立领导——让ta发挥带领能力",
        actions: [
          "让ta带领一个小团队或小组",
          "负责团队活动或文化建设",
          "参与跨部门协调",
          "公开肯定其激励和协调能力"
        ],
        pitfalls: ["不要让其独自承担团队所有情绪", "提醒关注自己"]
      },
      month3: {
        goal: "建立影响——成为团队核心连接器",
        actions: [
          "让ta负责更大范围的团队协调",
          "建立作为团队'首席关怀官'角色",
          "提供导师或教练培训",
          "参与战略层面的文化建设"
        ],
        pitfalls: ["不要让其 burnout", "提醒授权而非包揽"]
      }
    },
    tension: {
      conflicts: [
        { with: "INTP", scenario: "人际温度 vs 逻辑优先", buffer: "INTP理解人情，ENFJ理解逻辑" },
        { with: "ISTP", scenario: "团队和谐 vs 独立空间", buffer: "ISTP给ENFJ定期社交，ENFJ给ISTP空间" },
        { with: "ENTP", scenario: "和谐维护 vs 挑战刺激", buffer: "ENTP的辩论不是人身攻击" },
        { with: "ISTJ", scenario: "变革适应 vs 传统稳定", buffer: "ISTJ维护核心，ENFJ推进文化适应" }
      ],
      minefields: [
        { name: "拯救者疲劳", trigger: "过度承担他人问题和情绪", solution: "帮ta设定边界，区分帮助和拯救" },
        { name: "忽视自己", trigger: "关注团队但忽视自身需求", solution: "定期1on1关注其个人状态" },
        { name: "冲突回避", trigger: "为避免冲突而掩盖问题", solution: "帮ta建立温和但直接处理冲突的能力" }
      ]
    },
    value: {
      assets: [
        { title: "团队粘合剂", desc: "连接不同人，维护团队凝聚力" },
        { title: "激励引擎", desc: "让团队成员感到被看见和价值" },
        { title: "文化引领者", desc: "塑造和维护团队价值观" },
        { title: "冲突调解", desc: "化解人际矛盾，恢复和谐" }
      ],
      gapFill: ["团队凝聚力缺失", "人际温度缺失", "文化建设缺失"]
    },
    growth: {
      advantages: [
        { area: "团队领导", action: "争取团队负责人或项目经理角色" },
        { area: "人才发展", action: "成为团队导师或教练" },
        { area: "文化建设", action: "主导团队价值观和文化活动" }
      ],
      blindspots: [
        { area: "自我保护", signal: "过度付出导致burnout", action: "设定每周'自己的时间'不可侵犯" },
        { area: "冲突处理", signal: "回避必要冲突", action: "练习温和但坚定地表达立场" },
        { area: "决策独立", signal: "过度依赖共识", action: "练习在信息足够时独立决策" },
        { area: "批评接受", signal: "把反馈当作对其价值的否定", action: "区分行为反馈和价值认可" }
      ]
    },
    managerCard: {
      quickTrust: "公开认可其对人的关注和团队贡献",
      triggerState: "团队带领机会+公开认可+关注其个人状态",
      avoid: "孤立工作、忽视团队贡献、让其独自承担所有情绪",
      bestPartner: "INTP（逻辑互补）、ISTJ（执行稳定）、ENTP（创意刺激）",
      first1on1: "你最希望帮助这个团队/项目实现什么？",
      emergency: "如果ta突然对团队冷漠或回避，可能是过度付出后的 burnout"
    }
  },

  ENFP: {
    energy: {
      chargeMode: "创意碰撞 > 新人新事物 > 激励他人 > 可能性探索",
      drainScenes: "重复性细节、严格流程、长时间单一任务、负面氛围、被限制自由、文书行政",
      states: [
        { name: "满电模式", signal: "idea涌现、带动氛围、连接人、热情感染", teamAction: "给创意空间和舞台" },
        { name: "正常模式", signal: "多线并进、社交活跃、偶尔跳票", teamAction: "轻跟进，帮收敛" },
        { name: "低电量预警", signal: "热情下降、拖延加剧、回避例行", teamAction: "给新刺激或调整任务" },
        { name: "过载信号", signal: "对所有事情消极、创意枯竭、情绪崩溃", teamAction: "减负，确认是不是被困在无聊任务中" }
      ]
    },
    roles: {
      belbin: [
        { role: "资源调查者", match: "⭐⭐⭐⭐⭐", desc: "善于发现机会和连接外部资源" },
        { role: "智多星", match: "⭐⭐⭐⭐⭐", desc: "创意无限，打破常规" },
        { role: "凝聚者", match: "⭐⭐⭐⭐", desc: "带动团队氛围，让工作有趣" },
        { role: "完成者", match: "⭐", desc: "收尾是天然弱项" },
        { role: "专业师", match: "⭐⭐", desc: "广度优于深度" }
      ],
      suggest: {
        main: "创意项目、客户拓展、团队激励、变革发起",
        support: "新工具探索、活动策划、文化建设",
        avoid: "重复性运维、严格流程岗位、纯数据枯燥工作"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：随性但热情", advice: "接受非正式汇报，帮其结构化" },
        { pref: "反馈接收：喜欢正面反馈和鼓励", advice: "先肯定再给改进建议" },
        { pref: "决策参与：要参与且要自由改变", advice: "允许在讨论中调整立场" }
      ],
      peer: [
        { scene: "同步沟通", best: "开放讨论，允许跑偏再拉回来" },
        { scene: "异步协作", best: "明确核心截止点，中间自由" },
        { scene: "冲突处理", best: "ta不记仇，但不喜欢被压制" }
      ],
      infoStyle: "故事和可能性 > 创意简报 > 人际影响 > 结构化文档"
    },
    onboarding: {
      month1: {
        goal: "建立兴奋——让ta觉得这里充满可能性",
        actions: [
          "介绍公司和团队的有趣故事",
          "给ta一个可以探索的任务",
          "安排与不同人交流的机会",
          "允许其自由表达和提问"
        ],
        pitfalls: ["不要给死板的流程", "不要限制其社交"]
      },
      month2: {
        goal: "建立落地——帮其把想法变成结果",
        actions: [
          "给ta配一个执行型搭档",
          "设定'概念验证'任务",
          "公开肯定其创意和热情",
          "帮其筛选优先级"
        ],
        pitfalls: ["不要让其独自负责全流程", "不要因跳票过度惩罚"]
      },
      month3: {
        goal: "建立持续贡献——找到创意与执行平衡",
        actions: [
          "让ta负责团队创新或活动",
          "建立'idea池'机制",
          "让ta带领跨部门探索",
          "明确哪些是创意角色哪些是执行角色"
        ],
        pitfalls: ["不要让ta同时承诺太多", "区分创意和落地角色"]
      }
    },
    tension: {
      conflicts: [
        { with: "ISTJ", scenario: "即兴灵活 vs 流程稳定", buffer: "ISTJ维护核心流程，ENFP在创新区自由" },
        { with: "INTJ", scenario: "发散创意 vs 系统规划", buffer: "ENFP出idea，INTJ筛选和架构" },
        { with: "ESTJ", scenario: "灵活应变 vs 规则执行", buffer: "明确哪些可以灵活、哪些必须遵守" },
        { with: "ISFJ", scenario: "变革推动 vs 传统维护", buffer: "ISFJ保护已知，ENFP探索未知" }
      ],
      minefields: [
        { name: "兴趣漂移", trigger: "新事物太多导致多线跳票", solution: "帮其聚焦，用兴趣驱动完成" },
        { name: "细节盲区", trigger: "idea很棒但执行细节缺失", solution: "强制概念验证阶段" },
        { name: "过度承诺", trigger: "热情导致承诺过多", solution: "帮其评估时间和能力" }
      ]
    },
    value: {
      assets: [
        { title: "创意引擎", desc: "持续产生打破常规的idea" },
        { title: "氛围带动", desc: "让团队工作变得有趣和有动力" },
        { title: "机会雷达", desc: "发现外部机会和连接资源" },
        { title: "变革催化", desc: "推动团队走出舒适区" }
      ],
      gapFill: ["创意活力缺失", "团队氛围缺失", "外部连接缺失"]
    },
    growth: {
      advantages: [
        { area: "创新引领", action: "负责团队创新工作坊" },
        { area: "资源整合", action: "建立外部连接和机会扫描" },
        { area: "团队激励", action: "设计和带领团队活动" }
      ],
      blindspots: [
        { area: "落地执行", signal: "idea多但成果少", action: "找执行型搭档，自己负责0-1" },
        { area: "时间管理", signal: "多线并行导致跳票", action: "用外部工具管理优先级" },
        { area: "深度聚焦", signal: "多线浅尝辄止", action: "强制选择一个方向深耕3个月" },
        { area: "情绪稳定", signal: "热情起伏影响团队", action: "建立情绪调节机制" }
      ]
    },
    managerCard: {
      quickTrust: "让ta组织一次团队活动或提出改进建议",
      triggerState: "创意空间+社交自由+帮其收敛",
      avoid: "压制热情、严格流程、长期单一任务",
      bestPartner: "INTJ（收敛架构）、ISTJ（执行落地）、INFJ（深度共鸣）",
      first1on1: "你觉得这里最有趣和最无聊的地方分别是什么？",
      emergency: "如果ta对所有事情都消极且创意枯竭，可能是被困在无聊任务中"
    }
  },

  // ==================== SJ 守护者 ====================

  ISTJ: {
    energy: {
      chargeMode: "独立完成已知任务 > 系统性工作 > 安静环境 > 明确期望",
      drainScenes: "模糊需求、频繁变更、即兴决策、情绪化讨论、社交寒暄、无结构头脑风暴",
      states: [
        { name: "满电模式", signal: "高效执行、准确交付、系统梳理、建立标准", teamAction: "给明确任务和信任空间" },
        { name: "正常模式", signal: "按流程推进、按时交付、 quietly reliable", teamAction: "信任其自驱力" },
        { name: "低电量预警", signal: "对变更不耐烦、强调规则、回复变简短", teamAction: "减少变动，确认期望" },
        { name: "过载信号", signal: "拒绝变通、过度控制流程、对他人失去信任", teamAction: "确认是不是规则被过度破坏或负荷过重" }
      ]
    },
    roles: {
      belbin: [
        { role: "完成者", match: "⭐⭐⭐⭐⭐", desc: "可靠交付，注重细节和质量" },
        { role: "实施者", match: "⭐⭐⭐⭐⭐", desc: "将计划转化为可执行步骤" },
        { role: "审议员", match: "⭐⭐⭐⭐", desc: "客观评估，风险意识强" },
        { role: "专业师", match: "⭐⭐⭐", desc: "在熟悉领域建立专业深度" },
        { role: "智多星", match: "⭐", desc: "创新不是天然强项" }
      ],
      suggest: {
        main: "流程管理、质量把控、数据分析、合规审计",
        support: "文档管理、标准制定、知识库维护",
        avoid: "创意发散、频繁变更、高压即兴销售"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：定期、结构化、事实导向", advice: "喜欢可预期的汇报节奏" },
        { pref: "反馈接收：接受具体改进建议", advice: "给具体行为反馈而非笼统评价" },
        { pref: "决策参与：需要时间和数据", advice: "提前给议题，允许思考后回复" }
      ],
      peer: [
        { scene: "同步沟通", best: "提前给议程，直奔主题，给准备时间" },
        { scene: "异步协作", best: "文档 > 即时消息，文字留痕" },
        { scene: "冲突处理", best: "用事实和数据说话，避免情绪化" }
      ],
      infoStyle: "结构化文档 > 具体数据 > 已知事实 > 抽象愿景"
    },
    onboarding: {
      month1: {
        goal: "建立确定性——让ta知道规则和期望",
        actions: [
          "明确告知所有流程和规则",
          "给第一个具体、有明确标准的任务",
          "介绍内部文档和知识库",
          "指定一位可靠的buddy"
        ],
        pitfalls: ["不要给模糊任务", "不要频繁变更期望"]
      },
      month2: {
        goal: "建立贡献——让ta的可靠性被看见",
        actions: [
          "给需要准确和可靠性的任务",
          "公开肯定其准时和准确",
          "让ta参与标准或流程制定",
          "提供深入学习的机会"
        ],
        pitfalls: ["不要让其做无标准的创新任务", "不要忽视其稳定贡献"]
      },
      month3: {
        goal: "建立影响——从执行者到标准守护者",
        actions: [
          "让ta负责团队质量或流程把关",
          "建立其作为团队'稳定器'角色",
          "让其带教新人",
          "参与跨团队协作的标准对接"
        ],
        pitfalls: ["不要期待其主动社交", "不要逼迫接受无依据的变更"]
      }
    },
    tension: {
      conflicts: [
        { with: "ENFP", scenario: "流程稳定 vs 即兴创新", buffer: "明确创新区和稳定区的边界" },
        { with: "ENTP", scenario: "规则执行 vs 质疑规则", buffer: "区分必须遵守和建议性规则" },
        { with: "INTP", scenario: "已知执行 vs 未知探索", buffer: "ISTJ执行已知，INTP探索未知" },
        { with: "ENTJ", scenario: "变革执行 vs 快速变革", buffer: "给ISTJ变更的合理时间和解释" }
      ],
      minefields: [
        { name: "变更疲劳", trigger: "频繁无解释的规则或需求变更", solution: "变更时给充分理由和时间" },
        { name: "模糊焦虑", trigger: "没有明确标准或期望", solution: "书面确认期望和标准" },
        { name: "认可缺失", trigger: "稳定贡献被忽视", solution: "定期公开肯定可靠性" }
      ]
    },
    value: {
      assets: [
        { title: "可靠交付", desc: "团队知道ta负责的事不会掉链子" },
        { title: "质量守护", desc: "维护高标准，防止团队敷衍" },
        { title: "流程稳定", desc: "确保团队运转有序" },
        { title: "知识沉淀", desc: "建立和维护团队知识库" }
      ],
      gapFill: ["执行可靠性缺失", "质量标准缺失", "流程稳定缺失"]
    },
    growth: {
      advantages: [
        { area: "流程优化", action: "负责团队流程设计和优化" },
        { area: "质量把控", action: "建立质量标准并把关" },
        { area: "知识管理", action: "主导团队知识库建设" }
      ],
      blindspots: [
        { area: "灵活应变", signal: "过度依赖已知方法", action: "每季度尝试一个新方法" },
        { area: "创新接受", signal: "对新方法本能抗拒", action: "先了解再评估，而非直接否定" },
        { area: "情感表达", signal: "被认为冷漠", action: "在认可时加上具体行为描述" },
        { area: "授权信任", signal: "对他人不放心导致包揽", action: "明确80分标准，允许不完美" }
      ]
    },
    managerCard: {
      quickTrust: "给ta一个具体任务，明确标准和deadline",
      triggerState: "明确期望+减少变更+认可可靠性",
      avoid: "频繁变更、模糊需求、忽视稳定贡献",
      bestPartner: "ENFP（创意扩展）、ENTP（变革刺激）、INTP（深度分析）",
      first1on1: "你做好工作最需要什么支持？（流程、资源、明确期望）",
      emergency: "如果ta对变更强烈抗拒或过度控制流程，可能是稳定性被威胁"
    }
  },

  ISFJ: {
    energy: {
      chargeMode: "帮助他人 > 完成具体任务 > 和谐环境 > 被需要和感谢",
      drainScenes: "冲突对抗、被忽视、频繁变更、高压即兴、批评、价值观冲突",
      states: [
        { name: "满电模式", signal: "主动支持他人、默默完成大量工作、维护和谐", teamAction: "公开感谢，帮其设定边界" },
        { name: "正常模式", signal: "可靠执行、关心同事、维护稳定", teamAction: "认可其默默贡献" },
        { name: "低电量预警", signal: "回避冲突、自我忽视、过度承担", teamAction: "主动关心其负荷" },
        { name: "过载信号", signal: "情绪崩溃、对团队失望、考虑离开", teamAction: "可能是长期付出未被看见" }
      ]
    },
    roles: {
      belbin: [
        { role: "凝聚者", match: "⭐⭐⭐⭐⭐", desc: "维护团队和谐，支持每个人" },
        { role: "完成者", match: "⭐⭐⭐⭐⭐", desc: "可靠交付，注重细节" },
        { role: "实施者", match: "⭐⭐⭐⭐", desc: "将计划踏实执行" },
        { role: "协调者", match: "⭐⭐⭐", desc: "默默协调而非主导" },
        { role: "推进者", match: "⭐", desc: "推动力取决于和谐度" }
      ],
      suggest: {
        main: "行政支持、团队关怀、质量把控、客户关系",
        support: "文档管理、新人带教、内部协调",
        avoid: "高压销售、冲突谈判、频繁变更的创新岗位"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：不喜自我推销", advice: "主动询问其工作进展" },
        { pref: "反馈接收：对批评敏感", advice: "用肯定+建议的方式" },
        { pref: "决策参与：需要和谐感", advice: "解释决策如何照顾到大家" }
      ],
      peer: [
        { scene: "同步沟通", best: "温和、具体、给准备时间" },
        { scene: "异步协作", best: "文字留痕，避免即时压力" },
        { scene: "冲突处理", best: "ta会回避冲突，需要被主动保护" }
      ],
      infoStyle: "具体操作指引 > 人际影响 > 结构化流程 > 抽象战略"
    },
    onboarding: {
      month1: {
        goal: "建立安全感——让ta感到被欢迎和需要",
        actions: [
          "温和的一对一welcome",
          "给具体、有明确步骤的首任务",
          "指定友善的buddy",
          "明确感谢和认可机制"
        ],
        pitfalls: ["不要丢进大群不管", "不要给模糊期望"]
      },
      month2: {
        goal: "建立价值——让ta的付出被看见",
        actions: [
          "公开感谢其支持行为",
          "给可以支持他人的任务",
          "让其参与团队关怀或行政",
          "了解其感受和需求"
        ],
        pitfalls: ["不要忽视其默默付出", "不要安排冲突型任务"]
      },
      month3: {
        goal: "建立归属——成为团队不可或缺的支持者",
        actions: [
          "建立其作为团队'守护者'角色",
          "让ta带教新人或维护团队知识",
          "参与团队文化和氛围维护",
          "提供稳定的发展路径"
        ],
        pitfalls: ["不要让其 burnout", "不要让ta承担所有杂事"]
      }
    },
    tension: {
      conflicts: [
        { with: "ENTP", scenario: "稳定维护 vs 变革推动", buffer: "ENTP的变革给ISFJ时间和解释" },
        { with: "ENTJ", scenario: "和谐维护 vs 直接高效", buffer: "ENTJ直接但别当众批评" },
        { with: "ESTP", scenario: "谨慎稳定 vs 即兴行动", buffer: "互相理解不同节奏" },
        { with: "INTP", scenario: "人际温度 vs 逻辑优先", buffer: "INTP理解人情，ISFJ理解逻辑" }
      ],
      minefields: [
        { name: "过度付出", trigger: "承担过多导致 burnout", solution: "帮其设定边界，公开认可" },
        { name: "变更焦虑", trigger: "频繁无解释的变更", solution: "变更时给充分时间和解释" },
        { name: "认可缺失", trigger: "默默付出未被看见", solution: "主动定期感谢和公开认可" }
      ]
    },
    value: {
      assets: [
        { title: "团队守护", desc: "维护团队和谐和稳定" },
        { title: "可靠支持", desc: "团队知道ta会在背后支持" },
        { title: "质量细节", desc: "关注容易被忽视的细节" },
        { title: "温暖氛围", desc: "让团队感到被关心和照顾" }
      ],
      gapFill: ["团队温度缺失", "执行可靠性缺失", "细节关怀缺失"]
    },
    growth: {
      advantages: [
        { area: "团队支持", action: "成为团队行政或关怀负责人" },
        { area: "质量把控", action: "负责细节检查和标准维护" },
        { area: "新人带教", action: "成为新员工导师" }
      ],
      blindspots: [
        { area: "边界设定", signal: "过度承担他人事务", action: "学会说'不'" },
        { area: "自我表达", signal: "需求被忽视", action: "练习主动表达需求" },
        { area: "变革适应", signal: "对变更过度焦虑", action: "了解变更的积极面" },
        { area: "冲突处理", signal: "回避必要冲突", action: "练习温和但坚定地表达立场" }
      ]
    },
    managerCard: {
      quickTrust: "在第一次对话中表达真诚感谢和关心",
      triggerState: "温和环境+具体任务+定期认可",
      avoid: "忽视付出、当众批评、频繁变更",
      bestPartner: "ENTP（创意刺激）、ENTJ（方向指引）、INTP（深度分析）",
      first1on1: "你最希望通过自己的工作帮助到这个团队什么？",
      emergency: "如果ta突然对团队冷漠或疏离，可能是长期付出未被看见"
    }
  },

  ESTJ: {
    energy: {
      chargeMode: "完成任务 > 组织管理 > 规则执行 > 被认可和尊重",
      drainScenes: "模糊规则、情绪化决策、效率低下、被质疑权威、无结构讨论、被动等待",
      states: [
        { name: "满电模式", signal: "快速组织、分配任务、推进进度、建立秩序", teamAction: "给管理责任和团队" },
        { name: "正常模式", signal: "按流程推进、直接反馈、监督执行", teamAction: "配合其节奏，准备充分" },
        { name: "低电量预警", signal: "对混乱不耐烦、语气变强硬、 micromanage倾向", teamAction: "帮其建立秩序" },
        { name: "过载信号", signal: "包揽一切、对他人失去信任、情绪爆发", teamAction: "帮其授权，确认是不是团队不给力" }
      ]
    },
    roles: {
      belbin: [
        { role: "实施者", match: "⭐⭐⭐⭐⭐", desc: "将战略转化为可执行计划" },
        { role: "协调者", match: "⭐⭐⭐⭐⭐", desc: "组织资源，分配任务" },
        { role: "完成者", match: "⭐⭐⭐⭐", desc: "确保按时按质交付" },
        { role: "推进者", match: "⭐⭐⭐", desc: "推动团队克服困难" },
        { role: "智多星", match: "⭐", desc: "创新不是天然强项" }
      ],
      suggest: {
        main: "项目管理、运营管理、流程优化、团队领导",
        support: "标准制定、绩效监督、合规执行",
        avoid: "纯创意岗位、无结构自由工作、高压外交"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：结果导向，定期汇报", advice: "喜欢可预期的汇报" },
        { pref: "反馈接收：接受直接反馈", advice: "给具体、可操作的建议" },
        { pref: "决策参与：期待参与和执行", advice: "明确其决策和执行权限" }
      ],
      peer: [
        { scene: "同步沟通", best: "直奔主题，带着方案" },
        { scene: "异步协作", best: "明确责任和deadline" },
        { scene: "冲突处理", best: "直接辩论，不要绕弯子" }
      ],
      infoStyle: "结论和行动项 > 具体数据 > 流程和规则 > 抽象讨论"
    },
    onboarding: {
      month1: {
        goal: "建立掌控——让ta快速建立秩序",
        actions: [
          "明确告知所有规则、流程和期望",
          "给一个可以组织或管理的任务",
          "介绍决策链条和权限",
          "公开认可和尊重"
        ],
        pitfalls: ["不要给模糊规则", "不要质疑其组织能力"]
      },
      month2: {
        goal: "建立战果——让ta有可见的胜利",
        actions: [
          "给一个有挑战但资源到位的项目",
          "让其带领一个小团队",
          "公开肯定其组织和执行能力",
          "让其参与流程或标准制定"
        ],
        pitfalls: ["不要 micromanage", "不要在公开场合否定其判断"]
      },
      month3: {
        goal: "建立领导——从执行者到管理者",
        actions: [
          "给更大范围的管理责任",
          "让其参与战略拆解和执行",
          "提供管理培训",
          "建立其作为团队'组织者'角色"
        ],
        pitfalls: ["不要让其独自承担所有责任", "提醒授权"]
      }
    },
    tension: {
      conflicts: [
        { with: "INFP", scenario: "规则效率 vs 价值观", buffer: "解释规则的意义" },
        { with: "INTP", scenario: "规则执行 vs 规则质疑", buffer: "区分必须遵守和建议性规则" },
        { with: "ENFP", scenario: "流程约束 vs 灵活创新", buffer: "明确创新区和稳定区的边界" },
        { with: "INFJ", scenario: "直接高效 vs 和谐维护", buffer: "ESTJ直接但别当众批评" }
      ],
      minefields: [
        { name: "控制过度", trigger: "团队不给力时包揽一切", solution: "帮其授权和团队建设" },
        { name: "耐心耗尽", trigger: "重复解释低效", solution: "建立流程减少重复" },
        { name: "灵活盲区", trigger: "过度依赖规则", solution: "区分核心规则和可变规则" }
      ]
    },
    value: {
      assets: [
        { title: "执行引擎", desc: "将战略转化为结果" },
        { title: "秩序建立", desc: "建立高效运转的团队" },
        { title: "标准守护", desc: "维护质量和规则" },
        { title: "责任承担", desc: "愿意承担压力和责任" }
      ],
      gapFill: ["执行组织缺失", "流程标准缺失", "管理责任缺失"]
    },
    growth: {
      advantages: [
        { area: "项目管理", action: "负责大型复杂项目的组织" },
        { area: "运营管理", action: "建立高效运营体系" },
        { area: "团队领导", action: "争取团队负责人角色" }
      ],
      blindspots: [
        { area: "情感感知", signal: "忽略团队情绪", action: "定期收集团队反馈" },
        { area: "灵活应变", signal: "过度依赖已知方法", action: "每季度尝试一个新方法" },
        { area: "授权能力", signal: "团队成长慢", action: "明确80分标准" },
        { area: "创新接受", signal: "对新方法本能抗拒", action: "先了解再评估" }
      ]
    },
    managerCard: {
      quickTrust: "给ta一个可以组织管理的任务，明确目标",
      triggerState: "管理责任+清晰规则+公开认可",
      avoid: "模糊规则、质疑能力、micromanage",
      bestPartner: "INFP（人文关怀）、INTP（深度分析）、ENFP（创意扩展）",
      first1on1: "你希望如何组织这个团队/项目？",
      emergency: "如果ta开始包揽一切且对他人失去信任，帮其授权"
    }
  },

  ESFJ: {
    energy: {
      chargeMode: "帮助他人 > 团队活动 > 被认可和需要 > 维护和谐",
      drainScenes: "冲突对抗、被忽视、团队分裂、无意义工作、孤立工作、批评",
      states: [
        { name: "满电模式", signal: "主动组织活动、关怀每个人、推动协作、维护和谐", teamAction: "给ta带领团队氛围的机会" },
        { name: "正常模式", signal: "关心同事、支持团队、按时完成", teamAction: "认可其团队贡献" },
        { name: "低电量预警", signal: "回避冲突、过度付出、忽视自己", teamAction: "主动关心其状态" },
        { name: "过载信号", signal: "情绪崩溃、对团队失望、过度控制氛围", teamAction: "帮其减负，让其知道不需要取悦所有人" }
      ]
    },
    roles: {
      belbin: [
        { role: "凝聚者", match: "⭐⭐⭐⭐⭐", desc: "维护团队和谐，让每个人感到被看见" },
        { role: "协调者", match: "⭐⭐⭐⭐", desc: "组织团队协作" },
        { role: "完成者", match: "⭐⭐⭐⭐", desc: "可靠交付，注重细节" },
        { role: "实施者", match: "⭐⭐⭐", desc: "将计划踏实执行" },
        { role: "推进者", match: "⭐⭐", desc: "推动力取决于和谐度" }
      ],
      suggest: {
        main: "团队管理、客户服务、行政协调、文化建设",
        support: "活动策划、新人关怀、内部沟通",
        avoid: "孤立工作、纯技术深度、冲突型岗位"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：关注人和团队", advice: "认可其对团队的关注" },
        { pref: "反馈接收：对批评敏感", advice: "肯定动机，给具体改进建议" },
        { pref: "决策参与：需要知道对人的影响", advice: "解释决策如何影响团队" }
      ],
      peer: [
        { scene: "同步沟通", best: "开放讨论，关注每个人" },
        { scene: "异步协作", best: "保持连接感" },
        { scene: "冲突处理", best: "ta天然调解，但别让ta一直当和事佬" }
      ],
      infoStyle: "人和影响 > 具体操作 > 团队氛围 > 纯数据"
    },
    onboarding: {
      month1: {
        goal: "建立连接——让ta快速融入团队",
        actions: [
          "安排团队欢迎活动",
          "介绍所有团队成员",
          "给ta一个可以支持他人的任务",
          "公开欢迎和认可"
        ],
        pitfalls: ["不要让其孤立工作", "不要忽视其融入努力"]
      },
      month2: {
        goal: "建立价值——让ta的团队贡献被看见",
        actions: [
          "让其负责团队活动或文化建设",
          "公开肯定其关怀和协调能力",
          "给跨部门协调任务",
          "了解其需求和期待"
        ],
        pitfalls: ["不要让其独自承担团队情绪", "提醒关注自己"]
      },
      month3: {
        goal: "建立影响——成为团队核心",
        actions: [
          "让ta负责更大范围的团队协调",
          "建立作为团队'首席关怀官'角色",
          "提供管理培训",
          "参与战略文化建设"
        ],
        pitfalls: ["不要让其 burnout", "提醒不是所有人需要被取悦"]
      }
    },
    tension: {
      conflicts: [
        { with: "INTP", scenario: "人际温度 vs 逻辑优先", buffer: "INTP理解人情，ESFJ理解逻辑" },
        { with: "ISTP", scenario: "团队和谐 vs 独立空间", buffer: "ISTP给定期社交，ESFJ给空间" },
        { with: "ENTP", scenario: "和谐维护 vs 挑战刺激", buffer: "ENTP的辩论不是人身攻击" },
        { with: "ISTJ", scenario: "灵活适应 vs 传统稳定", buffer: "ISTJ维护核心，ESFJ推进文化" }
      ],
      minefields: [
        { name: "取悦疲劳", trigger: "过度取悦他人导致 burnout", solution: "帮其设定边界" },
        { name: "冲突回避", trigger: "为避免冲突掩盖问题", solution: "帮其建立温和但直接处理冲突的能力" },
        { name: "认可依赖", trigger: "过度依赖外部认可", solution: "帮其建立内在价值感" }
      ]
    },
    value: {
      assets: [
        { title: "团队粘合", desc: "让团队感到连接和归属" },
        { title: "关怀支持", desc: "主动关心每个人" },
        { title: "氛围维护", desc: "维护团队积极氛围" },
        { title: "可靠执行", desc: "团队需要时一定在" }
      ],
      gapFill: ["团队温度缺失", "人际关怀缺失", "文化建设缺失"]
    },
    growth: {
      advantages: [
        { area: "团队管理", action: "成为团队负责人或项目经理" },
        { area: "文化建设", action: "主导团队价值观和活动" },
        { area: "客户成功", action: "发挥关怀优势做客户服务" }
      ],
      blindspots: [
        { area: "边界设定", signal: "过度付出导致 burnout", action: "学会说'不'" },
        { area: "冲突处理", signal: "回避必要冲突", action: "练习温和但坚定地表达" },
        { area: "独立决策", signal: "过度依赖共识", action: "练习独立决策" },
        { area: "批评接受", signal: "把反馈当作否定", action: "区分行为和价值" }
      ]
    },
    managerCard: {
      quickTrust: "公开认可其对团队的关怀和贡献",
      triggerState: "团队带领机会+公开认可+关注个人状态",
      avoid: "孤立工作、忽视团队贡献、让其取悦所有人",
      bestPartner: "INTP（逻辑互补）、ISTJ（执行稳定）、ENTP（创意刺激）",
      first1on1: "你最希望这个团队是什么样的？",
      emergency: "如果ta突然对团队冷漠，可能是过度付出后的 burnout"
    }
  },

  // ==================== SP 探险家 ====================

  ISTP: {
    energy: {
      chargeMode: "动手解决问题 > 独立工作 > 新鲜挑战 > 技术探索",
      drainScenes: "社交寒暄、情感讨论、会议、重复性事务、被 micromanage、理论空谈",
      states: [
        { name: "满电模式", signal: "快速诊断问题、动手解决、技术分享", teamAction: "给技术挑战和自主权" },
        { name: "正常模式", signal: "安静工作、按需提供支持、邮件简洁", teamAction: "尊重其独立工作" },
        { name: "低电量预警", signal: "回避会议、回复变少、对干扰不耐烦", teamAction: "减少干扰，给空间" },
        { name: "过载信号", signal: "完全封闭、对一切消极、考虑离开", teamAction: "可能是被 micromanage 或困在无意义任务中" }
      ]
    },
    roles: {
      belbin: [
        { role: "专业师", match: "⭐⭐⭐⭐⭐", desc: "在技术领域成为不可替代的专家" },
        { role: "实施者", match: "⭐⭐⭐⭐", desc: "将复杂技术转化为可执行方案" },
        { role: "审议员", match: "⭐⭐⭐", desc: "客观评估技术方案" },
        { role: "协调者", match: "⭐", desc: "对人际协调不热衷" },
        { role: "凝聚者", match: "⭐", desc: "对团队氛围不敏感" }
      ],
      suggest: {
        main: "技术支持、问题解决、系统运维、工具开发",
        support: "技术培训、故障诊断、流程优化",
        avoid: "客户服务、团队管理、纯行政岗位"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：有成果时汇报，不喜例行", advice: "接受非定期但高质量的汇报" },
        { pref: "反馈接收：接受具体技术反馈", advice: "给具体技术问题而非笼统评价" },
        { pref: "决策参与：需要技术细节", advice: "提供充分技术信息" }
      ],
      peer: [
        { scene: "同步沟通", best: "直奔技术问题，减少寒暄" },
        { scene: "异步协作", best: "文档 > 会议，文字留痕" },
        { scene: "冲突处理", best: "用事实和技术说话" }
      ],
      infoStyle: "技术文档 > 具体问题 > 操作步骤 > 抽象讨论"
    },
    onboarding: {
      month1: {
        goal: "建立空间——让ta自由探索技术环境",
        actions: [
          "给技术环境访问权限",
          "让其自由探索系统",
          "安排技术导向的buddy",
          "给一个有技术挑战的小任务"
        ],
        pitfalls: ["不要安排过多会议", "不要 micromanage"]
      },
      month2: {
        goal: "建立价值——让ta的技术能力被看见",
        actions: [
          "给复杂技术问题让其解决",
          "公开肯定技术能力",
          "让ta做技术分享",
          "提供新技术学习机会"
        ],
        pitfalls: ["不要让其做纯文档或行政", "不要因沉默误判为没干活"]
      },
      month3: {
        goal: "建立影响——成为技术核心",
        actions: [
          "让ta负责关键技术决策",
          "建立其作为团队'技术后盾'角色",
          "让ta带教技术新人",
          "参与技术架构讨论"
        ],
        pitfalls: ["不要期待其主动社交", "不要让其做非技术管理"]
      }
    },
    tension: {
      conflicts: [
        { with: "ENFJ", scenario: "独立空间 vs 团队和谐", buffer: "ENFJ给空间，ISTP给定期确认" },
        { with: "ESFJ", scenario: "技术优先 vs 人际优先", buffer: "ESFJ理解不是冷漠" },
        { with: "ENTJ", scenario: "独立解决 vs 团队推动", buffer: "ENTJ给方向，ISTP给执行空间" },
        { with: "INFP", scenario: "逻辑解决 vs 情感需求", buffer: "ISTP理解情感需求" }
      ],
      minefields: [
        { name: "会议疲劳", trigger: "过多无技术含量的会议", solution: "减少会议，用文档替代" },
        { name: " micromanage", trigger: "被过度管理", solution: "给自主权和技术信任" },
        { name: "社交误解", trigger: "沉默被误认为冷漠", solution: "用技术贡献替代社交评价" }
      ]
    },
    value: {
      assets: [
        { title: "问题解决", desc: "快速诊断和解决技术问题" },
        { title: "技术深度", desc: "在关键领域成为技术专家" },
        { title: "冷静应对", desc: "危机时刻冷静处理" },
        { title: "工具思维", desc: "善于开发和优化工具" }
      ],
      gapFill: ["技术深度缺失", "问题解决缺失", "冷静执行缺失"]
    },
    growth: {
      advantages: [
        { area: "技术专家", action: "成为团队核心技术负责人" },
        { area: "故障诊断", action: "建立团队故障响应机制" },
        { area: "工具开发", action: "开发团队效率工具" }
      ],
      blindspots: [
        { area: "团队沟通", signal: "被认为难接近", action: "定期主动做技术分享" },
        { area: "长期规划", signal: "只解决眼前问题", action: "练习写技术规划文档" },
        { area: "文档输出", signal: "知识在脑中未沉淀", action: "建立技术博客或wiki" },
        { area: "情感连接", signal: "忽略团队成员感受", action: "定期与同事非技术交流" }
      ]
    },
    managerCard: {
      quickTrust: "给ta一个技术难题，让其独立解决",
      triggerState: "技术挑战+自主权+减少会议",
      avoid: "过多会议、micromanage、非技术任务",
      bestPartner: "ENFJ（人际调和）、ESTJ（执行组织）、INTJ（战略规划）",
      first1on1: "你觉得这里最急需解决的技术问题是什么？",
      emergency: "如果ta对所有会议和协作回避，可能是被 micromanage"
    }
  },

  ISFP: {
    energy: {
      chargeMode: "独立创作/工作 > 美好环境 > 一对一真诚交流 > 自由探索",
      drainScenes: "冲突对抗、高压KPI、办公室政治、重复机械、被 micromanage、虚伪社交",
      states: [
        { name: "满电模式", signal: "创意涌现、专注创作、温和支持他人、审美输出", teamAction: "给创作空间和认可" },
        { name: "正常模式", signal: "安静专注、按时完成、友好但不过度社交", teamAction: "尊重其节奏" },
        { name: "低电量预警", signal: "回避冲突、对工作失去热情、拖延", teamAction: "私下关心，给空间" },
        { name: "过载信号", signal: "完全封闭、情绪化、考虑离开", teamAction: "可能是价值观冲突或 burnout" }
      ]
    },
    roles: {
      belbin: [
        { role: "凝聚者", match: "⭐⭐⭐⭐⭐", desc: "温和支持，维护和谐" },
        { role: "专业师", match: "⭐⭐⭐⭐", desc: "在感兴趣的领域深度钻研" },
        { role: "完成者", match: "⭐⭐⭐", desc: "对感兴趣的任务追求完美" },
        { role: "协调者", match: "⭐", desc: "不擅长主导和协调" },
        { role: "推进者", match: "⭐", desc: "推动力取决于内在动机" }
      ],
      suggest: {
        main: "创意设计、用户体验、艺术创作、质量把控",
        support: "品牌视觉、内部美陈、文化活动",
        avoid: "高压销售、冲突谈判、纯数据岗位"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：不喜自我推销", advice: "主动询问其工作进展" },
        { pref: "反馈接收：对批评敏感", advice: "肯定动机，给具体建议" },
        { pref: "决策参与：需要和谐感", advice: "解释决策如何照顾到感受" }
      ],
      peer: [
        { scene: "同步沟通", best: "温和、具体、给时间" },
        { scene: "异步协作", best: "文字 > 语音，允许深度回复" },
        { scene: "冲突处理", best: "ta会回避，需要被主动关心" }
      ],
      infoStyle: "视觉和体验 > 具体细节 > 和谐氛围 > 抽象数据"
    },
    onboarding: {
      month1: {
        goal: "建立安全感——让ta感到被接纳",
        actions: [
          "温和的一对一welcome",
          "给有创作空间的小任务",
          "指定友善的buddy",
          "创造美好工作环境"
        ],
        pitfalls: ["不要丢进大群", "不要安排高压社交"]
      },
      month2: {
        goal: "建立价值——让ta的创作被看见",
        actions: [
          "让其负责视觉或体验类任务",
          "公开肯定其审美和创意",
          "给自由创作的机会",
          "了解其兴趣和愿景"
        ],
        pitfalls: ["不要只谈KPI不谈感受", "不要强迫社交"]
      },
      month3: {
        goal: "建立归属——成为团队美学守护者",
        actions: [
          "建立其作为团队'美学官'角色",
          "让其参与品牌或文化设计",
          "提供创作展示渠道",
          "鼓励在团队内分享见解"
        ],
        pitfalls: ["不要突然推上台", "不要让其做不认同的事"]
      }
    },
    tension: {
      conflicts: [
        { with: "ENTJ", scenario: "柔性理想 vs 刚性目标", buffer: "找到共同价值观再推进" },
        { with: "ESTJ", scenario: "灵活适应 vs 规则执行", buffer: "ESTJ解释规则意义" },
        { with: "ENTP", scenario: "稳定创作 vs 变革推动", buffer: "ENTP的变革给时间和解释" },
        { with: "INTJ", scenario: "感受优先 vs 逻辑优先", buffer: "INTJ理解情感需求" }
      ],
      minefields: [
        { name: "价值冲突", trigger: "工作内容与价值观冲突", solution: "帮其找到意义点或调整分工" },
        { name: "过度敏感", trigger: "批评被放大", solution: "给具体行为反馈，加肯定前缀" },
        { name: "认可缺失", trigger: "创作未被看见", solution: "主动定期欣赏和肯定" }
      ]
    },
    value: {
      assets: [
        { title: "审美独特", desc: "带来独特的视觉和体验视角" },
        { title: "质量坚持", desc: "对认可的事追求极致" },
        { title: "温度维护", desc: "让团队感到温和和被照顾" },
        { title: "创意细节", desc: "关注容易被忽视的细节和体验" }
      ],
      gapFill: ["审美视角缺失", "团队温度缺失", "体验深度缺失"]
    },
    growth: {
      advantages: [
        { area: "创意设计", action: "负责视觉、品牌或体验设计" },
        { area: "用户体验", action: "发挥审美和同理心优势" },
        { area: "文化维护", action: "成为团队氛围和美学的守护者" }
      ],
      blindspots: [
        { area: "边界设定", signal: "过度吸收他人情绪", action: "学习区分帮助和边界" },
        { area: "自我表达", signal: "需求被忽视", action: "练习主动表达需求" },
        { area: "时间管理", signal: "完美主义导致拖延", action: "设定'足够好'标准" },
        { area: "冲突处理", signal: "回避必要冲突", action: "练习温和但坚定地表达" }
      ]
    },
    managerCard: {
      quickTrust: "欣赏其创作，真诚感谢",
      triggerState: "创作空间+美好环境+定期认可",
      avoid: "高压KPI、办公室政治、虚伪管理",
      bestPartner: "ENTJ（方向指引）、ESTJ（执行稳定）、ENTP（创意刺激）",
      first1on1: "你理想的工作环境和创作状态是什么样的？",
      emergency: "如果ta突然对创作完全失去热情，可能是价值观冲突"
    }
  },

  ESTP: {
    energy: {
      chargeMode: "行动和挑战 > 竞争和胜利 > 社交和乐趣 > 即时反馈",
      drainScenes: "理论讨论、长期规划、重复性细节、被动等待、文书行政、沉闷氛围",
      states: [
        { name: "满电模式", signal: "快速行动、带动氛围、即兴解决、竞争热情", teamAction: "给挑战和行动机会" },
        { name: "正常模式", signal: "高效执行、社交活跃、即时响应", teamAction: "跟上节奏" },
        { name: "低电量预警", signal: "对无聊不耐烦、拖延、寻求刺激", teamAction: "给新挑战或调整任务" },
        { name: "过载信号", signal: "冲动决策、鲁莽行动、冲突", teamAction: "帮其暂停，分析风险" }
      ]
    },
    roles: {
      belbin: [
        { role: "推进者", match: "⭐⭐⭐⭐⭐", desc: "推动团队行动，克服 inertia" },
        { role: "资源调查者", match: "⭐⭐⭐⭐", desc: "善于外部联络和机会把握" },
        { role: "实施者", match: "⭐⭐⭐", desc: "将想法快速转化为行动" },
        { role: "完成者", match: "⭐", desc: "收尾不是强项" },
        { role: "专业师", match: "⭐", desc: "深度不是天然偏好" }
      ],
      suggest: {
        main: "销售拓展、危机处理、项目推动、客户关系",
        support: "谈判、演示、活动组织",
        avoid: "纯研究岗位、长期单一任务、纯行政"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：结果导向，快速汇报", advice: "不喜冗长铺垫" },
        { pref: "反馈接收：喜欢直接和挑战", advice: "直接给反馈，不要绕弯" },
        { pref: "决策参与：喜欢参与和快速决定", advice: "给快速决策的机会" }
      ],
      peer: [
        { scene: "同步沟通", best: "快速、直接、带着行动项" },
        { scene: "异步协作", best: "即时消息 > 邮件，快速响应" },
        { scene: "冲突处理", best: "直接面对，快速解决" }
      ],
      infoStyle: "行动项 > 具体案例 > 即时反馈 > 长期规划"
    },
    onboarding: {
      month1: {
        goal: "建立兴奋——让ta快速行动",
        actions: [
          "让其快速参与实际工作",
          "给可以立即行动的任务",
          "介绍关键人和快速通道",
          "允许其自由探索"
        ],
        pitfalls: ["不要给太多理论学习", "不要限制其行动"]
      },
      month2: {
        goal: "建立战果——让ta有快速胜利",
        actions: [
          "给有挑战的行动任务",
          "公开肯定其行动力和结果",
          "让其参与谈判或演示",
          "给竞争或游戏化的激励"
        ],
        pitfalls: ["不要让其做长期研究", "不要因冲动过度惩罚"]
      },
      month3: {
        goal: "建立持续贡献——找到行动与规划的平衡",
        actions: [
          "让ta负责需要快速推进的项目",
          "建立其作为团队'行动先锋'角色",
          "让其带领新项目启动",
          "提供短期目标明确的机会"
        ],
        pitfalls: ["不要让其做长期维护", "帮其建立风险意识"]
      }
    },
    tension: {
      conflicts: [
        { with: "INFJ", scenario: "当下行动 vs 深度意义", buffer: "互相学习不同视角" },
        { with: "INTJ", scenario: "即兴行动 vs 系统规划", buffer: "ESTP负责启动，INTJ负责规划" },
        { with: "ISTJ", scenario: "灵活应变 vs 规则执行", buffer: "明确哪些可以灵活" },
        { with: "INFP", scenario: "直接高效 vs 温和理想", buffer: "ESTP注意表达方式" }
      ],
      minefields: [
        { name: "冲动决策", trigger: "快速行动但风险未评估", solution: "帮其建立快速风险评估习惯" },
        { name: "细节盲区", trigger: "行动快但细节缺失", solution: "配对细节型搭档" },
        { name: "无聊离职", trigger: "长期重复导致流失", solution: "定期给新挑战" }
      ]
    },
    value: {
      assets: [
        { title: "行动引擎", desc: "快速推动事情发生" },
        { title: "危机处理", desc: "紧急时刻快速反应" },
        { title: "氛围带动", desc: "让团队充满活力" },
        { title: "机会把握", desc: "快速抓住外部机会" }
      ],
      gapFill: ["行动力缺失", "危机响应缺失", "外部连接缺失"]
    },
    growth: {
      advantages: [
        { area: "项目启动", action: "负责新项目或变革的启动" },
        { area: "客户关系", action: "发挥亲和力做客户拓展" },
        { area: "危机响应", action: "建立团队危机处理机制" }
      ],
      blindspots: [
        { area: "风险意识", signal: "冲动导致问题", action: "建立快速风险评估清单" },
        { area: "长期规划", signal: "只看眼前", action: "每季度做简短规划" },
        { area: "细节关注", signal: "行动快但细节缺失", action: "找细节型搭档" },
        { area: "情绪管理", signal: "竞争过度导致冲突", action: "区分竞争和合作" }
      ]
    },
    managerCard: {
      quickTrust: "给ta一个可以立即行动的挑战",
      triggerState: "行动机会+即时反馈+竞争刺激",
      avoid: "限制行动、纯理论、长期重复",
      bestPartner: "INTJ（战略规划）、ISTJ（执行稳定）、INFJ（深度共鸣）",
      first1on1: "你觉得这里最需要马上解决什么问题？",
      emergency: "如果ta开始冲动决策或制造冲突，帮其暂停评估风险"
    }
  },

  ESFP: {
    energy: {
      chargeMode: "社交互动 > 新鲜体验 > 表演和展示 > 被关注和认可",
      drainScenes: "孤独工作、重复性细节、严格规则、负面氛围、长时间独处、理论空谈",
      states: [
        { name: "满电模式", signal: "带动氛围、即兴表演、连接人、热情感染", teamAction: "给舞台和观众" },
        { name: "正常模式", signal: "社交活跃、乐观积极、乐于助人", teamAction: "认可其氛围贡献" },
        { name: "低电量预警", signal: "热情下降、寻求刺激、回避无聊", teamAction: "给新刺激或社交机会" },
        { name: "过载信号", signal: "情绪化、注意力涣散、对所有事消极", teamAction: "可能是被困在无聊任务中" }
      ]
    },
    roles: {
      belbin: [
        { role: "资源调查者", match: "⭐⭐⭐⭐⭐", desc: "善于发现机会和连接人" },
        { role: "凝聚者", match: "⭐⭐⭐⭐", desc: "带动团队氛围" },
        { role: "推进者", match: "⭐⭐⭐", desc: "推动团队行动" },
        { role: "完成者", match: "⭐", desc: "收尾不是强项" },
        { role: "专业师", match: "⭐", desc: "深度不是天然偏好" }
      ],
      suggest: {
        main: "客户拓展、活动策划、团队建设、公关演示",
        support: "销售支持、活动执行、氛围维护",
        avoid: "纯研究岗位、长期单一任务、纯数据"
      }
    },
    communication: {
      upward: [
        { pref: "汇报节奏：随性但热情", advice: "接受非正式汇报" },
        { pref: "反馈接收：喜欢正面和鼓励", advice: "先肯定再给改进建议" },
        { pref: "决策参与：要参与且要即时", advice: "给快速参与的机会" }
      ],
      peer: [
        { scene: "同步沟通", best: "开放、有趣、允许即兴" },
        { scene: "异步协作", best: "保持连接感，不要让其感到被冷落" },
        { scene: "冲突处理", best: "ta不记仇，直接沟通即可" }
      ],
      infoStyle: "故事和体验 > 人际影响 > 氛围和乐趣 > 结构化文档"
    },
    onboarding: {
      month1: {
        goal: "建立兴奋——让ta快速融入和活跃",
        actions: [
          "安排团队欢迎活动",
          "介绍所有有趣的人",
          "给可以社交和展示的任务",
          "允许其自由表达"
        ],
        pitfalls: ["不要让其孤立工作", "不要限制其社交"]
      },
      month2: {
        goal: "建立价值——让ta的氛围贡献被看见",
        actions: [
          "让其负责团队活动或客户接待",
          "公开肯定其热情和感染力",
          "给展示和表演的机会",
          "帮其建立社交影响力"
        ],
        pitfalls: ["不要让其做枯燥的文档工作", "不要忽视其氛围贡献"]
      },
      month3: {
        goal: "建立持续贡献——找到乐趣与结果平衡",
        actions: [
          "让ta负责客户关系或活动",
          "建立其作为团队'氛围担当'角色",
          "让其带领新团队融入",
          "提供展示和认可渠道"
        ],
        pitfalls: ["不要让其做长期维护", "帮其建立优先级"]
      }
    },
    tension: {
      conflicts: [
        { with: "INTJ", scenario: "氛围活跃 vs 独立深度", buffer: "INTJ给空间，ESFP给活力" },
        { with: "ISTJ", scenario: "灵活即兴 vs 规则稳定", buffer: "明确可以灵活的区域" },
        { with: "INTP", scenario: "社交活跃 vs 思考深度", buffer: "互相理解不同节奏" },
        { with: "ENTJ", scenario: "随性乐趣 vs 目标导向", buffer: "ESFP在达成目标中找乐趣" }
      ],
      minefields: [
        { name: "无聊离职", trigger: "长期重复导致流失", solution: "定期给新刺激和变化" },
        { name: "细节盲区", trigger: "热情但细节缺失", solution: "配对细节型搭档" },
        { name: "过度承诺", trigger: "热情导致承诺过多", solution: "帮其评估时间和能力" }
      ]
    },
    value: {
      assets: [
        { title: "氛围引擎", desc: "让团队工作变得有趣" },
        { title: "客户魅力", desc: "在客户面前极具感染力" },
        { title: "机会雷达", desc: "发现社交机会和连接" },
        { title: "团队活力", desc: "为团队注入能量" }
      ],
      gapFill: ["团队活力缺失", "客户魅力缺失", "氛围带动缺失"]
    },
    growth: {
      advantages: [
        { area: "客户拓展", action: "负责客户关系和拓展" },
        { area: "活动策划", action: "设计和带领团队活动" },
        { area: "团队激励", action: "成为团队氛围和动力来源" }
      ],
      blindspots: [
        { area: "深度聚焦", signal: "多线浅尝辄止", action: "强制选择一个方向深耕" },
        { area: "时间管理", signal: "热情导致跳票", action: "用外部工具管理时间" },
        { area: "细节关注", signal: "执行力在细节处掉链子", action: "找执行型搭档" },
        { area: "情绪管理", signal: "热情起伏影响团队", action: "建立情绪调节机制" }
      ]
    },
    managerCard: {
      quickTrust: "让其组织一次团队活动或客户接待",
      triggerState: "舞台+观众+认可+变化",
      avoid: "孤立工作、限制社交、长期重复",
      bestPartner: "INTJ（战略收敛）、ISTJ（执行稳定）、INTP（深度分析）",
      first1on1: "你在这里最开心和最不开心的时候分别是什么？",
      emergency: "如果ta对所有事情都消极且失去热情，可能是被困在无聊任务中"
    }
  }

};

// 导出支持多种环境
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ONBOARD_REPORTS;
}
