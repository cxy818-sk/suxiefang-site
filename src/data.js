export const SHOP_LINKS = {
  tmall: 'https://list.tmall.com/search_product.htm?q=%E7%B4%A0%E5%86%99%E5%9D%8A',
  taobao: 'https://s.taobao.com/search?q=%E7%B4%A0%E5%86%99%E5%9D%8A',
  xiaohongshu: 'https://www.xiaohongshu.com/search_result?keyword=%E7%B4%A0%E5%86%99%E5%9D%8A',
};

export const products = [
  {
    id: 'frankincense',
    name: '乳香抗皱精华油',
    en: 'FRANKINCENSE FIRMING OIL',
    category: 'firming',
    categoryLabel: '紧致抗皱',
    badge: '明星单品',
    volume: '30ml',
    tagline: '把乳香的木质气息，写进每一次紧致按压。',
    benefits: '紧致淡纹 · 丰盈弹润',
    texture: '轻润油感 · 温润木质乳香',
    skin: '初老肌 · 干性 / 混干性',
    key: '乳香精油 × 重组胶原蛋白 × 橄榄角鲨烷',
    desc: '以乳香精油为香气与配方起点，协同重组胶原蛋白和亲肤植物油脂，为干燥、松弛的肌肤补充柔润脂质，让轮廓触感更饱满、细腻。',
    formulaNotes: ['乳香精油带来沉静木质香与芳疗体验', '重组胶原蛋白用于提升肌肤饱满触感', '橄榄角鲨烷帮助锁住水相润泽，润而不厚'],
    ritual: '晚间纯露后，取 1–2 滴于掌心回温，先按压两颊，再以指腹由下向上带过法令纹、下颌线与额头。',
    moment: '夜间修护 / 重点纹路护理',
    matchCopy: '更侧重紧致淡纹与脂质补充，适合偏干、混干或初老肌肤在夜间做重点按压。',
  },
  {
    id: 'rose',
    name: '玫瑰时光精华油 2.0',
    en: 'ROSE TIME OIL 2.0',
    category: 'balance',
    categoryLabel: '水油同补',
    badge: '全新 2.0',
    volume: '30ml',
    tagline: '水与油各退半步，让肌肤回到刚好的平衡。',
    benefits: '水油同补 · 保湿嫩肤 · 紧致抗皱',
    texture: '轻透微润 · 清甜玫瑰花香',
    skin: '多种肤质 · 干皮 / 混合 / 混油',
    key: '大马士革玫瑰 × 重组胶原蛋白 × 植物角鲨烷',
    desc: '延续「水油同补」的配方思路，以玫瑰芳香与轻质油脂包裹水分，改善紧绷、粗糙与缺水型细纹，让肌肤呈现柔软、透亮的平衡状态。',
    formulaNotes: ['玫瑰花香带来柔和、愉悦的芳疗感受', '水油双相思路，兼顾补水感与锁水力', '轻盈油感设计，混合肌也可从 1 滴开始'],
    ritual: '洁面与纯露后，趁肌肤微润取 1–2 滴，掌心搓开后均匀按压全脸；混合肌可减少两颊用量，T 区以余量轻带而过。',
    moment: '早晚皆可 / 换季与妆前打底',
    matchCopy: '水油同补、肤感更轻，适合想要改善干燥紧绷，又担心传统精华油厚重的人群。',
  },
  {
    id: 'roller',
    name: '淡纹滚珠精华油',
    en: 'FINE LINE ROLL-ON OIL',
    category: 'eye',
    categoryLabel: '眼周护理',
    badge: '局部护理',
    volume: '15ml',
    tagline: '一枚滚珠，照顾眼尾与那些细小纹路。',
    benefits: '局部淡纹 · 舒缓按摩 · 润泽眼周',
    texture: '丝滑精油 · 清凉金属滚珠',
    skin: '眼周 · 法令纹 · 局部干纹',
    key: '乳香精油 × 胜肽复配 × 轻质植物油脂',
    desc: '将精华油与金属滚珠合二为一，滚动时带来清凉触感与均匀出油量，适合眼尾、眼下、法令纹等容易干燥、产生细纹的局部区域。',
    formulaNotes: ['滚珠头贴合眼周弧度，减少指腹来回拉扯', '轻质油脂基底，延展顺滑、不易糊眼', '可放入冰箱冷藏，晨间冰感按摩体验更清新'],
    ritual: '在眼周轻点 2–3 下，由内眼角向外眼角单向滚动 3 次，再用无名指指腹轻压眼尾与眼下。',
    moment: '早间醒肤 / 随时局部按摩',
    matchCopy: '针对眼周与局部干纹设计，滚珠让用量更可控，也把按摩步骤变得简单。',
  },
];

export const secondaryProducts = [
  { name: '乳香紧致眼霜', en: 'FIRMING EYE CREAM', volume: '15g', copy: '润而不腻的眼周护理，让眼尾干纹看起来更柔和。', benefit: '眼周紧致 · 长效滋润', variant: 'jar' },
  { name: '茶树纯露', en: 'TEA TREE HYDROSOL', volume: '100ml', copy: '清爽的草本气息，适合洁面后二次擦拭或局部湿敷。', benefit: '净澈舒缓 · 水润打底', variant: 'hydrosol' },
  { name: '冻干修护面膜', en: 'FREEZE-DRIED MASK', volume: '5片', copy: '遇水焕活，敷后肌肤更显柔软、饱满与透亮。', benefit: '密集补水 · 柔软焕亮', variant: 'mask' },
];

export const ingredients = [
  {
    id: 'frankincense',
    index: '01',
    name: '乳香',
    latin: 'BOSWELLIA CARTERII',
    tags: ['植物相', '芳疗', '紧致淡纹'],
    lead: '来自乳香树的温润木质气息，像一段被放慢的时间。',
    body: '乳香树脂与精油常用于芳香护理。素写坊将它作为紧致抗皱线的香气与配方起点，让每次按压都伴随安静、沉稳的嗅觉体验，帮助干燥肌肤找回柔软与弹性触感。',
    note: '在芳疗配方中，乳香常与根部调、木质调搭配。我们保留它略带烟熏感的清透气息，不做过量增香。',
    art: 'frankincense',
  },
  {
    id: 'rose',
    index: '02',
    name: '大马士革玫瑰',
    latin: 'ROSA DAMASCENA',
    tags: ['花相', '舒缓', '水油平衡'],
    lead: '不是浓烈的甜，而是清晨花瓣上刚刚好的湿润。',
    body: '玫瑰花香是素写坊最具辨识度的嗅觉记忆。在「玫瑰时光精华油 2.0」中，玫瑰精粹与轻质植物油脂相遇，为干燥、粗糙的肌肤补充水分与脂质，让肤感柔润而不黏腻。',
    note: '玫瑰精油香气层次丰富，微量即可带来完整的花香体验。我们更在意它与水相、油相之间的平衡。',
    art: 'rose',
  },
  {
    id: 'collagen',
    index: '03',
    name: '重组胶原蛋白',
    latin: 'RECOMBINANT COLLAGEN',
    tags: ['科技相', '生物发酵', '充盈淡纹'],
    lead: '用现代生物工艺，为植物配方补上一笔理性的注脚。',
    body: '重组胶原蛋白通过生物发酵与纯化工艺获得，是素写坊「植物精华 × 科学工艺」的代表成分。它与植物油脂协同，在保湿与紧致配方中提升肌肤的饱满、平滑触感。',
    note: '科学不是植物的反义词。我们选择经过验证的成分与工艺，让每一处添加都有清晰的功能指向。',
    art: 'collagen',
  },
  {
    id: 'squalane',
    index: '04',
    name: '橄榄角鲨烷',
    latin: 'OLIVE SQUALANE',
    tags: ['亲肤相', '植物来源', '锁水修护'],
    lead: '像一层会呼吸的薄纱，把水分轻轻留在肌肤里。',
    body: '角鲨烷是与人体皮脂结构相近的亲肤油脂，植物来源的橄榄角鲨烷质地轻盈、延展性好。它帮助减少水分流失，同时保持润而不闷的肤感，是水油同补配方里的关键一笔。',
    note: '油相并不是越厚越好。我们优先选择铺展快、负担低的植物油脂，让「以油养肤」更贴近日常。',
    art: 'squalane',
  },
];

export const formulaChain = [
  { no: 'A', title: '水相 · 补水舒缓', en: 'WATER PHASE', copy: '纯露与保湿因子为角质层补充水分，让肌肤先回到微润、柔软的状态。' },
  { no: 'B', title: '油相 · 锁水修护', en: 'OIL PHASE', copy: '植物油脂与角鲨烷形成轻薄脂质膜，减少水分流失，提升柔润与光泽。' },
  { no: 'C', title: '芳疗相 · 感官仪式', en: 'AROMA PHASE', copy: '乳香、玫瑰等芳香植物，让护肤不只是步骤，更是一段可感知的放松时刻。' },
];

export const ritualSteps = [
  {
    id: 'hydrosol',
    no: '01',
    key: '露',
    title: '纯露 · 用一滴水，打开肌肤的聆听',
    short: '洁面后，将纯露轻拍全脸，让肌肤回到微润、柔软的状态。',
    body: '纯露是四重奏的第一拍。洁面后趁肌肤微润，用掌心或化妆棉让纯露均匀铺开，为后续的精华油、玻尿酸与面霜预备一个柔软、通透的肌底。',
    tip: '手法：掌心轻拍，或浸湿化妆棉后顺着肌肤纹理轻拭。',
    icon: 'hydrosol',
  },
  {
    id: 'serum-oil',
    no: '02',
    key: '油',
    title: '精华油 · 以油为弦，缓缓展开',
    short: '取 1–2 滴精华油于掌心，双手合十回温后按压上脸。',
    body: '第二拍由精华油接过。先在手心铺开，感受木质或花香随掌心温度慢慢展开，再由内向外、由下向上按压，让植物油脂与肌肤温柔相贴。',
    tip: '关键：不要把油直接滴在脸上；偏油肌从 1 滴开始，干性肌可用 2–3 滴。',
    icon: 'oil',
  },
  {
    id: 'hyaluronic',
    no: '03',
    key: '玻',
    title: '玻尿酸 · 为肌肤补足水润回声',
    short: '取适量玻尿酸精华，沿肌肤纹理轻柔涂抹至吸收。',
    body: '第三拍由玻尿酸补上水润回声。在精华油之后叠加玻尿酸精华，为角质层补充水分与饱满感，让油养与补水彼此衔接，重点照顾两颊与干燥细纹处。',
    tip: '用量：少量多次，轻按至吸收即可，不需要反复揉搓。',
    icon: 'hyaluronic',
  },
  {
    id: 'cream',
    no: '04',
    key: '霜',
    title: '面霜 · 以霜封存，把润泽留在肌肤里',
    short: '取珍珠大小面霜，掌心温热乳化后按压全脸。',
    body: '最后一拍交给面霜。用掌心温度化开面霜，再由内向外轻轻按压，把纯露、精华油与玻尿酸带来的水润与脂质一并封存，让柔软细腻停留得更久。',
    tip: '重点：两颊、眼尾与法令纹处可叠加一层，轻按至吸收。',
    icon: 'cream',
  },
];

export const skinOptions = [
  { id: 'dry', label: '干性肌', sub: '容易紧绷、起皮' },
  { id: 'mixed', label: '混合肌', sub: 'T 区偏油、两颊偏干' },
  { id: 'oily', label: '油性肌', sub: '易出油、怕厚重' },
  { id: 'sensitive', label: '敏感倾向', sub: '易泛红、需先测试' },
];

export const concernOptions = [
  { id: 'lines', label: '干纹细纹', sub: '缺水、粗糙、细纹' },
  { id: 'firm', label: '松弛暗沉', sub: '轮廓不够饱满' },
  { id: 'eye', label: '眼周细纹', sub: '眼尾、眼下干纹' },
  { id: 'balance', label: '水油失衡', sub: '外油内干、紧绷' },
];

export const matchMatrix = [
  { concern: '干纹、细纹明显', first: '乳香抗皱精华油', firstId: 'frankincense', pair: '晚间掌心按压，重点照顾法令纹与额头', moment: '夜间修护' },
  { concern: '干燥、水油失衡', first: '玫瑰时光精华油 2.0', firstId: 'rose', pair: '水后趁微润使用，锁住水分', moment: '早晚皆可' },
  { concern: '眼周细纹、局部纹路', first: '淡纹滚珠精华油', firstId: 'roller', pair: '滚珠点涂，再由内向外轻推', moment: '随时局部护理' },
  { concern: '松弛、缺乏光泽', first: '乳香抗皱精华油', firstId: 'frankincense', pair: '早玫瑰、晚乳香，按需叠加', moment: '分时护理' },
];

export const matchMap = {
  dry: {
    lines: ['frankincense', 96],
    firm: ['frankincense', 94],
    eye: ['roller', 91],
    balance: ['rose', 93],
  },
  mixed: {
    lines: ['frankincense', 92],
    firm: ['rose', 90],
    eye: ['roller', 95],
    balance: ['rose', 96],
  },
  oily: {
    lines: ['rose', 94],
    firm: ['rose', 92],
    eye: ['roller', 93],
    balance: ['rose', 97],
  },
  sensitive: {
    lines: ['rose', 88],
    firm: ['rose', 87],
    eye: ['roller', 89],
    balance: ['rose', 91],
  },
};

export const reviews = [
  {
    id: 'lin',
    name: '林栖',
    meta: '34 岁 · 混干肌 · 记录 28 天',
    product: '玫瑰时光精华油 2.0',
    quote: '以前总觉得精华油会闷，这瓶上脸比想象中轻。水之后趁微润按压，第二天起床脸颊是软的，妆前也不再卡粉。',
    highlight: '最惊喜的是“润而不油”的分寸感。',
  },
  {
    id: 'zhou',
    name: '周周',
    meta: '41 岁 · 干性肌 · 记录 6 周',
    product: '乳香抗皱精华油',
    quote: '乳香的木头味很安静，晚上用完像给一天按了暂停键。法令纹附近的干纹看起来没那么抢眼了。',
    highlight: '气味和仪式感，是我坚持下来的原因。',
  },
  {
    id: 'li',
    name: '阿梨',
    meta: '29 岁 · 混合肌 · 记录 21 天',
    product: '淡纹滚珠精华油',
    quote: '滚珠凉凉的很舒服，早上赶时间也能顺手滚两下，眼尾的干纹和底妆积线有改善。',
    highlight: '小小一支，放在包里随时都能用。',
  },
];

export const diaryDays = [
  { day: '7', label: '第 7 天', bars: [68, 62, 54], note: '最先感受到的是洗完脸后的紧绷感变轻，掌心按压时不再有粗糙的阻力。' },
  { day: '14', label: '第 14 天', bars: [80, 76, 68], note: '晨起肌肤更柔软，鼻翼与两颊的干燥感更稳定，底妆贴合度开始提升。' },
  { day: '28', label: '第 28 天', bars: [88, 86, 82], note: '肌肤呈现更均匀的柔润光泽，干纹在视觉上变浅，整体触感更细腻饱满。' },
];

export const faqs = [
  {
    q: '油皮也能用精华油吗？',
    a: '可以，但要选对油脂类型并控制用量。油性或混合肌建议从 1 滴开始，优先在晚间或两颊等干燥部位局部使用，T 区用掌心余量带过即可。如果正处于明显爆痘期，建议先咨询皮肤科医生或专业护理人员。',
  },
  {
    q: '用了精华油还需要面霜吗？',
    a: '视肤质与季节而定。精华油主要负责柔润与锁水；干性肌或干燥季节可再叠加面霜，混合肌、油性肌可只在干燥部位使用，不必层层叠加。',
  },
  {
    q: '会不会致痘、闷闭口？',
    a: '配方以轻质植物油脂为基底，但每个人的皮脂状态与耐受度不同。首次使用建议先在耳后或下颌线局部测试 2–3 天，确认无不适后再全脸使用；如出现持续泛红、瘙痒或闭口，请立即停用。',
  },
  {
    q: '敏感肌、孕期可以使用吗？',
    a: '部分产品含芳香植物精油。敏感肌、孕期或哺乳期人群使用前请先进行局部测试，并咨询医生或专业人士；具体成分、使用禁忌与注意事项请以产品包装及官方备案信息为准。',
  },
  {
    q: '精华油应该放在护肤的哪一步？',
    a: '推荐顺序为：洁面 → 纯露 / 爽肤水 → 精华油 → 眼霜 → 面霜（按需）。趁肌肤微润时使用，取 1–2 滴在掌心回温后按压上脸，避免直接滴在面部或用力揉搓。',
  },
];

export const socialLinks = [
  { label: '小红书', handle: '@素写坊', href: SHOP_LINKS.xiaohongshu },
  { label: '天猫', handle: '素写坊旗舰店', href: SHOP_LINKS.tmall },
  { label: '淘宝', handle: '搜索「素写坊」', href: SHOP_LINKS.taobao },
];
