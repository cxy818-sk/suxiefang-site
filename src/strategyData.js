export const strategyStages = [
  {
    id: 'all',
    label: '前期战略',
    type: 'research',
    titleTop: '大量的前期调研',
    titleAccent: '从竞品与市场中找到答案。',
    description: '我们围绕芳疗护肤、功效护肤、东方草本与纯净护肤等赛道，拆解了 6 个代表品牌的包装策略、视觉语言与产品线表达，为素写坊包装升级建立可比较的决策依据。',
  },
  {
    id: 'firming',
    label: '前期分析',
    type: 'analysis',
    titleTop: '从调研数据',
    titleAccent: '沉淀出包装升级策略。',
    description: '我们把调研信息沉淀为人群、方法、机会与产品线四个维度，最终形成可执行的包装升级策略。',
  },
  {
    id: 'balance',
    label: '初步设计',
    type: 'initial',
    titleTop: '超级符号 +',
    titleAccent: '统一视觉设计。',
    description: '把超级符号、统一视觉设计与不同类型的产品全部纳入同一套系统，让纯露、精华油、玻尿酸与面霜形成清晰一致的系列识别。',
  },
  {
    id: 'eye',
    label: '最终设计',
    type: 'final',
    titleTop: '最终设计',
    titleAccent: '把统一视觉落到产品。',
    description: '以最终定稿的包装视觉为母版，完成全系列产品的统一呈现，让品牌资产从策略真正走进产品与货架。',
  },
];

export const researchMetrics = [
  { label: '竞品样本', note: '芳疗 / 功效 / 东方草本 / 纯净护肤' },
  { label: '评估维度', note: '识别 / 版式 / 色彩 / 品类 / 沟通' },
  { label: '主流路线', note: '国际芳疗 / 国货功效 / 东方草本' },
  { label: '核心机会点', note: '超级符号 / 统一视觉 / 文化母体 / 系列化' },
];

export const researchRows = [
  {
    brand: '素写坊（本项目）',
    positioning: '芳疗护肤 · 水油同补',
    visual: '识别元素较分散，系列感与货架统一性待建立',
    method: '滴管瓶为主 / 故事型沟通',
    line: '纯露、精华油、玻尿酸、面霜',
    insight: '建立统一超级符号与包装规范',
    self: true,
  },
  {
    brand: '林清轩',
    positioning: '中国高端国货护肤 · 山茶花以油养肤',
    visual: '深色礼盒感与金色点缀，山茶花成分符号突出',
    method: '山茶花精华油 / 成分故事 + 线下体验',
    line: '山茶花精华油、水乳、面霜、面膜',
    insight: '强成分符号 + 高端国货体验',
  },
  {
    brand: '阿芙 AFU',
    positioning: '专业精油美妆 · 芳疗护肤',
    visual: '精油瓶与植物插画，精油品类识别鲜明',
    method: '单方 / 复方精油、纯露、面膜 / 芳疗教育与线下专柜',
    line: '精油、纯露、面膜、身体护理',
    insight: '用芳疗教育和香气记忆建立认知',
  },
  {
    brand: '逐本',
    positioning: '东方芳疗 · 以油养肤',
    visual: '低饱和植物色、简洁瓶型，轻盈自然',
    method: '洁颜油、精华油 / 肤感与香气沟通',
    line: '洁颜油、精华油、面膜、身体护理',
    insight: '把芳疗仪式转译为年轻化日常表达',
  },
  {
    brand: '东边野兽',
    positioning: '东方草本 · 高感知护肤',
    visual: '草本色彩与强字标，艺术化瓶器与文化叙事',
    method: '精华油、面霜、面膜 / 灵芝、松茸等草本成分',
    line: '灵芝精华油、修护面霜、面膜',
    insight: '以东方草本文化母体建立高识别',
  },
  {
    brand: '茱莉蔻 Jurlique',
    positioning: '南澳植物芳疗 · 活机种植',
    visual: '农场产地感、植物插画与精油瓶，自然疗愈气质',
    method: '精油、花卉水、手霜 / 产地与植物故事',
    line: '玫瑰精油、花卉水、手霜、身体护理',
    insight: '用产地与种植故事建立信任状',
  },
  {
    brand: '朵梵 Darphin',
    positioning: '法国芳疗护肤 · 植物精油',
    visual: '法式芳疗专业感，花萃色彩与精油瓶组合',
    method: '芳香精露、精油、面霜 / 芳疗师与 SPA 渠道',
    line: '芳香精露、精油、面霜、精华',
    insight: '专业芳疗背书与个性化护理体验',
  },
];

export const researchInsights = [
  { no: '01', title: '符号机会', text: '多数竞品有风格，但缺少可跨品类复用的强符号。' },
  { no: '02', title: '视觉机会', text: '素写坊需要用统一版式把不同产品收进同一套视觉语言。' },
  { no: '03', title: '文化机会', text: '东方芳疗与日常养肤仪式，是可以长期沉淀的文化母体。' },
];

export const analysisRows = [
  { dimension: '核心人群', finding: '35+ 熟龄肌进入抗衰稳定投入期，更关注成分可信、肤感与长期仪式感', conclusion: '聚焦 35+ 熟龄肌的芳疗抗衰需求', action: '以「水油同补 + 植物芳疗」建立心智' },
  { dimension: '方法模型', finding: '华与华方法论：超级符号 × 文化母体', conclusion: '从品牌名、东方植物与芳疗仪式提炼识别原型', action: '建立素写坊专属超级符号' },
  { dimension: '竞品机会', finding: '功效表达强，但芳疗文化叙事与系列识别不足', conclusion: '用文化母体 + 统一视觉形成差异', action: '统一包装版式、色彩、字体与图形语言' },
  { dimension: '产品线', finding: '纯露、精华油、玻尿酸、面霜分属不同品类，包装形态各异', conclusion: '不同形态产品需要同一套识别秩序', action: '用超级符号贯穿瓶、盒、标与物料' },
  { dimension: '下一步', finding: '策略、符号与视觉系统需要一个可落地母版', conclusion: '统一包装视觉', action: '输出可复用的包装设计规范与最终定稿' },
];

export const fourPillars = [
  { no: '01', title: '文化母体', text: '东方芳疗与日常养肤仪式，是素写坊可持续讲述的文化原点。' },
  { no: '02', title: '超级符号', text: '从品牌名、植物与器型中提炼可被记住、可跨品类复用的符号。' },
  { no: '03', title: '统一视觉', text: '统一色彩、字体、版式与信息层级，让全线产品形成系列感。' },
  { no: '04', title: '行业标杆', text: '用稳定一致的包装资产，建立可识别、可传播的行业标杆形象。' },
];
