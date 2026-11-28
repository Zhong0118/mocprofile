import type { LocaleContent, SourceNote } from '../types';

const readme = (repo: string): SourceNote => ({
  label: '仓库 README',
  url: `https://github.com/Zhong0118/${repo}`,
  retrievedAt: '2026-11-27',
});

export const zh: LocaleContent = {
  ui: {
    siteTitle: 'mocX',
    skipToContent: '跳到正文',
    colon: '：',
    nav: {
      label: '主导航',
      home: '首页',
      about: '关于',
      projects: '项目',
      publications: '论文',
      repositories: '开源',
      cv: 'CV',
      blog: 'MocLab',
      external: '（外部链接）',
      menuOpen: '打开导航菜单',
      menuClose: '关闭导航菜单',
      tools: '显示设置',
    },
    languageSwitch: { label: 'EN – Switch to English', target: 'EN' },
    theme: { label: '深色模式' },
    modules: {
      about: '关于',
      research: '关注方向',
      projects: '项目',
      publications: '论文',
      skills: '技能',
      repositories: '开源仓库',
      experience: '教育与经历',
      awards: '奖项与荣誉',
      cv: '简历',
      contact: '联系',
    },
    moduleLead: {
      research: '公开项目覆盖的三个方向，每个方向都对应可查看的仓库。',
      projects: '本地优先桌面工具、开源协作、研究原型与工程项目。',
      skills: '公开项目里用到的技术，选一项查看对应项目。',
      repositories: '与上面项目对应的 GitHub 仓库。',
      cv: '在线简历与本站使用同一份数据，可直接打印为 A4。',
      contact: '邮件、GitHub 或 MocLab 博客都可以联系到我。',
    },
    emptyState: '暂未列出公开条目',
    noMatch: {
      title: '没有符合条件的条目',
      hint: '换个关键词，或清除筛选查看全部。',
      clear: '清除筛选',
    },
    hero: {
      primary: '查看项目',
      secondary: '在线 CV',
      directionsLabel: '关注方向',
      mapLabel: '方向与对应项目',
      mapCenter: '工具与智能体',
      relatedWork: '相关项目',
      viewAllInDirection: '查看全部方向',
    },
    more: {
      projects: (n) => `查看全部 ${n} 个项目`,
      publications: '打开论文页',
      repositories: (n) => `查看全部 ${n} 个仓库`,
      about: '更多关于我',
      cv: '打开在线 CV',
    },
    resources: {
      email: '邮箱',
      github: 'GitHub',
      blog: 'MocLab 博客',
      scholar: 'Google Scholar',
      orcid: 'ORCID',
      cv: '在线 CV',
      paper: '论文页',
      pdf: 'PDF',
      code: '代码',
      project: '项目页',
      demo: '主页',
      release: '发布版本',
      detail: '详情',
      bibtex: 'BibTeX',
      doi: 'DOI',
      arxiv: 'arXiv',
      viewCode: '查看代码',
      getRelease: '获取发布版本',
      readCase: '阅读项目详情',
    },
    filters: {
      label: '筛选',
      search: '搜索',
      searchPlaceholder: '名称、简介或技术栈',
      clear: '清除筛选',
      results: (n, total) => `显示 ${n} / ${total} 项`,
      view: '视图',
      grid: '网格',
      list: '列表',
      language: '语言',
      allLanguages: '全部语言',
      year: '年份',
      type: '类型',
      status: '状态',
      all: '全部',
    },
    publication: {
      type: { journal: '期刊', conference: '会议', workshop: 'Workshop', other: '其他' },
      status: {
        published: '已发表',
        accepted: '已录用',
        preprint: '预印本',
        'under-review': '投稿中',
      },
      abstract: '摘要',
      showAbstract: '展开摘要',
      hideAbstract: '收起摘要',
      equalContribution: '* 共同第一作者',
      copyBibtex: '复制 BibTeX',
      copied: '已复制',
      copyFailed: '复制失败，可手动选择',
      originalLanguage: (lang) => `原文（${lang}）`,
    },
    project: {
      kind: {
        'research-prototype': '研究原型',
        engineering: '工程项目',
        tool: '工具',
        competition: '竞赛项目',
      },
      filter: { all: '全部', research: '研究原型', tool: '工具', engineering: '工程与竞赛' },
      status: { ongoing: '进行中', released: '已发布', archived: '已归档' },
      repositoryCreated: (date) => `仓库创建于 ${date}`,
      since: (date) => `${date} 起`,
      techStack: '技术栈',
      moreTags: (n) => `+${n}`,
      schematic: '示意',
      featured: '代表项目',
      role: '角色',
    },
    repository: {
      copyUrl: '复制仓库地址',
      copied: '已复制',
      copyFailed: '复制失败，可手动选择',
      created: (date) => `创建于 ${date}`,
      license: '许可证',
      archived: '已归档',
      fork: 'Fork',
      source: (date) => `仓库信息来自 GitHub 公开数据，查阅于 ${date}。`,
      projects: '对应项目',
    },
    skills: {
      evidence: '用到它的项目',
      evidenceHint: '选择一项技术，查看用到它的公开项目。',
      usedIn: (n) => `${n} 个项目`,
      filterProjects: (skill) => `在项目目录中筛选“${skill}”`,
    },
    experience: {
      kind: { education: '教育', research: '研究', internship: '实习', employment: '工作' },
      present: '至今',
    },
    awards: {
      level: {
        international: '国际级',
        national: '国家级',
        provincial: '省部级',
        university: '校级',
        other: '其他',
      },
      participation: { individual: '个人', team: '团队' },
      evidence: '证明材料',
    },
    detail: {
      backToPublications: '返回论文',
      backToProjects: '返回项目目录',
      contents: '本页目录',
      sectionKind: {
        context: '背景',
        implemented: '已实现',
        planned: '未完成 / 计划中',
        status: '当前状态',
      },
      source: (label, date) => `来源：${label}，查阅于 ${date}`,
      related: '相关项目',
      overview: '概览',
      contentInOtherLanguage: (lang) => `以下正文暂只有${lang}版本。`,
    },
    about: {
      title: '关于',
      researchModel: '工作方式',
      education: '教育',
    },
    blog: {
      title: 'MocLab 近期文章',
      snapshot: (date) => `摘自 MocLab RSS，抓取于 ${date}`,
    },
    cv: {
      title: '简历',
      print: '打印 / 保存为 PDF',
      downloadPdf: '下载 PDF',
      downloadOtherLanguagePdf: '下载英文 PDF',
      education: '教育',
      experience: '研究与工作经历',
      publications: '论文',
      projects: '项目',
      awards: '奖项与荣誉',
      skills: '技能',
      repositories: '开源仓库',
      updatedAt: (date) => `内容更新于 ${date}`,
      summary: '在线简历与主页同源，列出全部公开项目，可打印为 A4。',
    },
    footer: {
      updatedAt: (date) => `最后更新：${date}`,
      copyright: (years, name) => `© ${years} ${name}`,
    },
    notFound: {
      title: '页面不存在',
      description: '这个地址没有对应的页面，可能已被移除或输入有误。',
      home: '返回首页',
    },
    languageName: { zh: '中文', en: '英文' },
    meta: {
      homeTitle: (name, handle) => (handle ? `${name}（${handle}）· 个人主页` : `${name} · 个人主页`),
      homeDescription:
        'mocX（GitHub: Zhong0118）的个人主页：驻墨 InkPin、流沙 Sandglass、Workstack 等本地 Mac 小工具，NeoRead 参与维护，以及 LLM Agent 记忆与安全方向的公开项目。',
      pageTitle: (page, name) => `${page} · ${name}`,
      aboutDescription: 'mocX 的简介、关注方向、工作方式、技能与联系方式。',
      projectsDescription: 'mocX 的全部公开项目：本地优先桌面工具、开源协作、研究原型与工程项目，可按类型和关键词筛选。',
      publicationsDescription: 'mocX 的论文列表，可按年份、类型与状态筛选。',
      repositoriesDescription: 'mocX 在 GitHub 上与公开项目对应的仓库，可按语言筛选。',
      cvTitle: (name) => `简历 · ${name}`,
      cvDescription: (name) => `${name} 的在线简历：公开项目、技能、开源仓库与联系方式。`,
    },
  },
  person: {
    identity: ['北京邮电大学 · 北京'],
    tagline: ['做每天自己会用的本地 Mac 小工具', '也研究 LLM Agent 的记忆与安全'],
    intro:
      '我是 mocX（GitHub: Zhong0118），在 MocLab 博客记录技术笔记与项目实践。平时做本地优先的 Mac 桌面小工具（驻墨 InkPin、流沙 Sandglass、Workstack），参与维护 NeoRead，也研究 LLM Agent 的记忆管理、工具调用安全与多智能体协作。',
    about: [
      '我是 mocX，在 GitHub 上以 Zhong0118 发布代码，在 MocLab 博客记录工具使用心得、项目复盘与研究笔记。',
      '最近主要在做两类事：一是自己每天会用的本地优先 Mac 桌面工具，包括驻墨 InkPin（原名 PinNote）、流沙 Sandglass 和 Workstack，同时作为贡献者参与维护由 @cynicalight 发起的 NeoRead；二是围绕 LLM Agent 的工具调用安全、记忆管理与多智能体协作做可运行的实验原型。',
    ],
    researchModel: [
      {
        title: '从日常高频痛点出发',
        text: '先把每天卡手的真实场景拆清楚，做成数据全在本机的轻量桌面工具：速记贴边、多项目推进、跨应用窗口工作区。',
        projectIds: ['pinnote', 'sandglass', 'workstack'],
      },
      {
        title: '做可运行的原型',
        text: '在 Agent 安全与协作方向，用最小可运行系统落地想法：工具调用安全网关、策略演进循环、带来源的记忆存储。',
        projectIds: ['agentguard-chain', 'evoteam', 'mars'],
      },
      {
        title: '用测试与实机验收核对',
        text: '配合单元测试、自动化构建和实机验证，在 README 和更新记录里写明当前状态与已知限制。',
        projectIds: ['pinnote', 'workstack', 'agentguard-chain', 'evoteam'],
      },
      {
        title: '公开记录与协作',
        text: '代码放在 GitHub，参与上游开源项目维护，过程与工具心得写在 MocLab 博客。',
        projectIds: ['neoread'],
      },
    ],
  },
  directions: {
    'local-tools': {
      label: '本地 Mac 小工具',
      question: '日常高频的便签速记、多项目推进、窗口排布与文献阅读，如何做到离线可用、响应快、不打断当前工作流？',
      approach: '用 Tauri / Rust、Swift / SwiftUI 构建驻墨 InkPin、流沙 Sandglass 与 Workstack，并参与维护 NeoRead。',
    },
    'agent-security': {
      label: 'Agent 安全与检测',
      question: 'LLM Agent 生成的工具调用在真正执行之前，如何发现越权和跨步骤风险链？AI 生成内容如何检测与溯源？',
      approach: '在 AgentGuard-Chain 中把安全边界放在工具调用与执行之间，同时在 aigc_detector 中探索检测与模型溯源。',
    },
    'multi-agent': {
      label: 'Agent 记忆与协作',
      question: '多智能体团队的策略如何基于跨任务证据受控演进？协作讨论如何沉淀为带来源的结构化记忆？',
      approach: 'EvoTeam 用可版本化的 Strategy 与验证门槛约束演进；MARS 尝试把飞书群聊与讨论整理成带来源的记忆。',
    },
  },
  publications: {},
  projects: {
    pinnote: {
      role: '仓库作者',
      roleNote: 'v1.4.0 起应用更名为「驻墨 InkPin」，GitHub 仓库名与本地数据目录仍沿用 PinNote 以便老用户平滑升级。',
      summary:
        'macOS 与 Windows 上的本地 Markdown 桌面便签（原名 PinNote）。支持全局快捷键速记、贴边收纳与悬停胶囊、正文待办与提醒、穿透参考模式、每日自动备份以及本地 MCP 集成，提供通用 DMG 与 Homebrew tap 安装。',
      schematic: {
        caption: '从速记到贴边收纳的使用路径，依据仓库 README 整理。',
        steps: ['快捷键速记', '解析待办/标签/提醒', '贴屏置顶或穿透参考', '贴边收纳成胶囊', '悬停勾选与本地 MCP'],
      },
      sections: [
        {
          id: 'overview',
          heading: '更名与定位',
          kind: 'context',
          paragraphs: [
            '从 1.4.0 版本开始，应用正式更名为「驻墨 InkPin」（原名 PinNote），换上像素风图标与点阵纸纹外观，同时沿用原应用标识和便签数据目录，老用户通过 Releases 或 Homebrew 升级不会丢失数据。',
          ],
          source: readme('PinNote'),
        },
        {
          id: 'implemented',
          heading: '核心能力',
          kind: 'implemented',
          list: [
            '速记与桌面贴边：按 ⌘⌥Space / Alt+Shift+Space 呼出速记，自动识别待办、标签与提醒；支持桌面置顶、穿透参考模式与贴边胶囊悬停交互。',
            '便签中心与编辑：⌘K 命令面板、待办汇总、记录概览与近半年热力图，正文支持 Markdown 源码切换、代码块与本地图片混排。',
            '本地数据与备份：全量数据存在本机，支持单张便签历史版本、每日自动备份（保留最近 14 份）与完整 Markdown 导出。',
            '本地 MCP 与安装方式：可选开启本地 MCP 供 AI 客户端检索/写入便签；提供 macOS 通用 DMG、Windows 安装包与 Homebrew tap（zhong0118/tap/pinnote）。',
          ],
          source: readme('PinNote'),
        },
        {
          id: 'status',
          heading: '当前状态',
          kind: 'status',
          paragraphs: [
            '最新版本为 v1.4.0，仓库 README 记录 140 项 Node 测试与 37 项 Rust 测试通过，已在 macOS 上完成核心窗口收起、恢复与主题检查；Windows 原生多屏与更新链路持续完善中。',
          ],
          source: readme('PinNote'),
        },
      ],
    },
    sandglass: {
      role: '仓库作者',
      roleNote: '由 Layman-art/Research-Workbench（MIT）发展而来，在其基础上重写为 macOS 原生的 Tauri 2 桌面应用。',
      summary:
        'macOS 本地优先的长期项目推进工作台，把多项目拆成阶段、任务与交付物，整合系统级专注计时、甘特时间轴、每日复盘沉淀卡、Markdown 周报与关联笔记，提供流沙、潮汐、星轨三套明暗主题，数据全部存在本机 SQLite。',
    },
    workstack: {
      role: '仓库作者',
      summary:
        '原生 macOS 窗口工作台（Swift 6 + SwiftUI + AppKit）。按项目将不同应用的窗口组成跨应用标签和分屏布局，切换项目时一键聚焦、排布或专注恢复；支持全局搜索快捷键、布局模板与退出恢复。',
    },
    neoread: {
      role: '参与维护 / 贡献者',
      roleNote:
        '非本人发起项目，原作者为 @cynicalight，上游仓库为 cynicalight/NeoRead。本人参与日常协作维护，截至 2026-11-27 已在上游合并 12 个 PR。',
      summary:
        '本地优先的 EPUB / PDF AI 阅读器，由 @cynicalight 发起维护，支持图书库与论文库分管、双语对照翻译、批注以及接入 Claude Code / Codex / Kimi CLI 的 AI 助读。本人主要贡献了论文分类拖拽换序、表格列拖拽与多标签筛选、展开式 Markdown 笔记自动保存、整库迁移、目录右键删书签及更新限流与空闲轮询优化。',
    },
    examsetting: {
      role: '仓库作者',
      summary:
        '基于 Vue 3、Flask 与 SQLite 的本地学习与智能出题工作台（仓库名 examSetting）。支持私有 PDF 教材绑定原文出处、手工与可选模型出题、练习版本快照、规则与 Agent 教学教练及离线评测回放。',
    },
    'agentguard-chain': {
      role: '仓库作者',
      roleNote: '仓库贡献者列表仅含本账号，这不等于独立完成；参赛名称与结果待作者补充。',
      summary:
        '面向 LLM Agent 的工具调用安全监督原型。安全边界放在 Agent 生成工具调用之后、工具真实执行之前，对文件访问、命令执行、API 调用和外发行为做审计、评分、阻断与留证，并检测“敏感读取 → 外部发送”这类跨步骤风险链。',
      schematic: {
        caption: '简化的调用流程，依据仓库 README 中的架构图绘制。',
        steps: ['Agent 生成工具调用', '安全网关审查', 'allow / ask / deny', '执行与结果脱敏', '审计留证'],
      },
      sections: [
        {
          id: 'problem',
          heading: '问题与背景',
          kind: 'context',
          paragraphs: [
            'Agent 生成的工具调用如果直接执行，会暴露在提示注入、工具调用劫持、危险命令执行、敏感文件访问、API 越权和多步外传等风险之下。项目面向比赛题目“面向大模型及其应用的安全性研究”，目标是监督工具调用本身，而不只是过滤 prompt。',
          ],
        },
        {
          id: 'implemented',
          heading: '已实现的功能',
          kind: 'implemented',
          list: [
            '输入风险标注：识别提示注入、越狱式请求和可疑上下文。',
            '工具调用前审查：统一审查文件、命令、API、消息、邮件等调用。',
            '行为链检测：检测“敏感读取 → 外部发送”“写脚本 → 执行脚本”等跨步骤风险链。',
            '人工确认：决策分为 allow / ask / deny，ask 可自动拒绝、自动允许或交互确认。',
            '结果审查与脱敏：检查工具返回内容中的密钥、密码、token 等敏感信息。',
            '审计留证：以 JSONL 记录工具调用事件、网关决策、执行结果和解释，并在 Streamlit Dashboard 中展示指标、告警和风险链。',
          ],
          source: readme('AgentGuard-Chain'),
        },
        {
          id: 'architecture',
          heading: '架构',
          kind: 'implemented',
          pre: `Agent / LLM planner
    ↓
ToolCallEvent
    ↓
AgentGuardGateway
    ↓
PolicyEngine + ParameterChecker + ChainDetector + RiskScorer
    ↓
allow / ask / deny
    ↓
Tool executor
    ↓
ResultInspector + OutputRedactor
    ↓
AuditLogger
    ↓
Dashboard`,
          source: readme('AgentGuard-Chain'),
        },
        {
          id: 'status',
          heading: '当前状态',
          kind: 'status',
          paragraphs: [
            '安全网关、MiniAgent 的脚本与 LLM 两种模式、CoreCoder 受监督的离线回放与真实模式入口、风险解释器和基础 Dashboard 已完成。',
            '脚本化数据集包含 200 个 case、228 次工具调用；65 个单元测试通过。这些数字由仓库 README 自述，本站没有重新运行验证。',
          ],
          source: readme('AgentGuard-Chain'),
        },
      ],
    },
    evoteam: {
      role: '团队项目 · 仓库作者',
      roleNote: '这是团队项目，README 记录了组员与分工；此处只列出仓库作者身份，不代表独立完成。',
      summary:
        '基于 openJiuwen Core 的经验驱动多智能体组织演进系统。平时按当前 Strategy 执行任务，只有重复失败等证据达到阈值时才离线生成候选策略，经独立验证后才改变后续任务默认采用的组织方式。',
      sections: [
        {
          id: 'problem',
          heading: '问题与背景',
          kind: 'context',
          paragraphs: [
            '多智能体团队的角色结构与协作策略通常由开发者固定。EvoTeam 尝试根据跨任务的执行证据，对可版本化的 Strategy 做受约束修改，并要求候选策略通过验证门槛后才能晋升。主场景是复杂项目计划的生成与校验。',
          ],
        },
        {
          id: 'approach',
          heading: '做法',
          kind: 'context',
          paragraphs: [
            '初始 Strategy v0 为 Planner → Executor → Critic，Role Pool 由开发者定义。系统平时执行当前策略；重复失败、性能漂移、成本异常或低贡献证据达到阈值时启动离线演进；策略稳定后进入 STABLE，停止主动探索、继续监控。',
          ],
          pre: `在线执行：Task → Current Strategy → Orchestrator → Team / AgentInstance
         → Run → Evaluator → SealedRun → Experience → StrategyMonitor

离线演进：Trigger → EvolutionManager → Attribution → Mutation → Candidate
         → Validator → Improvement Attribution → Validation Gate
         → Promote / Reject → 后续任务使用已验证的 Strategy`,
          source: readme('EvoTeam'),
        },
        {
          id: 'implemented',
          heading: '已实现',
          kind: 'implemented',
          list: [
            '接入 openJiuwen 0.1.17.post1 的 ReActAgent。',
            '提供 init / run / observe / evolve 入口，SQLite Trace 与快照。',
            '重复失败监控；Prompt 修改与新增 Verifier 两类候选，以及多候选比较。',
            '已用 DeepSeek 完成复杂任务、有界返工和多候选真实 Gate Reject 回归。',
          ],
          source: readme('EvoTeam'),
        },
        {
          id: 'planned',
          heading: '尚未完成',
          kind: 'planned',
          list: [
            '漂移、成本与贡献监控。',
            'Tool / Skill Policy 与更通用的结构 Mutation。',
            '实验阈值仍需基线校准。',
          ],
          source: readme('EvoTeam'),
        },
      ],
    },
    'multi-tenant-crm-builder': {
      role: '仓库作者',
      summary:
        '面向多家公司的可配置 CRM 平台，目标是把中小企业散落在 Excel 中的业务流程变成带员工账号、权限和数据统计的在线系统。采用 pnpm monorepo，Web、API 与 Worker 分进程部署。',
    },
    mars: {
      role: '仓库作者',
      summary:
        '面向企业协作场景的 Agent 记忆管理引擎原型，计划把飞书群聊、笔记与会议讨论整理成带来源的结构化记忆。目前为本地 MVP：已完成数据模型、SQLite 存储与样例聊天导入，记忆抽取与检索尚未实现。',
    },
    'aigc-detector': {
      role: '仓库作者',
      summary: '检测 AIGC 生成内容并进行模型溯源的系统仓库，包含检测、溯源与数据接入等模块。',
    },
    'paper-reader-skill': {
      role: '仓库作者',
      summary:
        '用于精读论文、讲解方法与公式、核查证据、补齐相关文献脉络并沉淀持续更新笔记的 Agent Skill，提供 quick、deep、critique、compare 等 9 种模式。MIT 许可证。',
    },
    richeditor: {
      role: '仓库作者',
      summary:
        '中国软件杯参赛项目：面向写作、学习和办公场景的智能富文本编辑器，包含文档管理、AI 辅助写作、图片 OCR 和本地知识库问答。前端 Vue 3 + Tiptap，后端 Flask + MongoDB。',
    },
  },
  repositories: {
    pinnote: { summary: '驻墨 InkPin（原名 PinNote）：macOS 与 Windows 本地 Markdown 桌面便签，支持贴边收纳、正文待办、提醒与 MCP 集成。' },
    sandglass: { summary: '流沙 · Sandglass：macOS 本地优先的长期项目推进工作台，由 Layman-art/Research-Workbench 发展而来。' },
    workstack: { summary: '原生 macOS 窗口工作台：把不同应用的窗口组成标签和分屏，按项目一键恢复布局。' },
    examsetting: { summary: 'ExamHub（examSetting）：支持 PDF 教材绑定、可选模型出题与教学教练的本地学习工作台。' },
    'agentguard-chain': { summary: '面向 LLM Agent 的工具调用越权风险评估与行为链检测框架。' },
    evoteam: { summary: '基于 openJiuwen Core 的自演进多智能体组织系统。' },
    mars: { summary: '基于飞书群聊的 Agent 记忆管理引擎（本地 MVP）。' },
    'aigc-detector': { summary: '检测 AIGC 生成内容并做模型溯源。' },
    'paper-reader-skill': { summary: '读懂、讲解、批判论文并沉淀长期笔记的 Agent Skill。' },
    'multi-tenant-crm-builder': { summary: '把散落在 Excel 中的业务流程变成带账号、权限和统计的在线 CRM。' },
    richeditor: { summary: '中国软件杯参赛项目：面向写作、学习和办公的智能富文本编辑器。' },
  },
  experience: {
    'bupt-graduate': { role: '研究生', organization: '北京邮电大学' },
    'bjut-undergraduate': { role: '本科', organization: '北京工业大学', field: '软件工程' },
  },
  awards: {},
  skillGroups: {
    languages: '编程语言',
    'frontend-desktop': '前端与桌面',
    'backend-data': '后端与数据',
    'agents-prototypes': '智能体与原型',
  },
};
