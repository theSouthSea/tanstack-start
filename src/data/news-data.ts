export interface NewsArticle {
  id: string
  title: string
  summary: string
  content: string
  imageUrl?: string
  category: string
  author: string
  publishTime: string
  views: number
  likes: number
  comments: number
  tags: Array<string>
  isFeatured?: boolean
}

export const newsCategories = [
  '推荐',
  '热点',
  '科技',
  '国际',
  '体育',
  '财经',
  '娱乐',
  '军事',
  '教育',
  '健康',
  '汽车',
  '房产',
  '游戏',
  '旅游',
]

export const mockNewsData: Array<NewsArticle> = [
  {
    id: '1',
    title: '人工智能技术迎来重大突破，GPT-5即将发布',
    summary: 'OpenAI宣布将在下个月发布GPT-5，预计将带来革命性的AI体验',
    content:
      'OpenAI近日宣布，将在下个月正式发布GPT-5模型。据内部消息透露，新模型在理解能力、推理能力和创造性方面都有显著提升。GPT-5将支持更长的上下文窗口，达到128K tokens，并具备更强的多模态能力。专家预测，这将推动整个AI行业进入新的发展阶段。',
    imageUrl:
      'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800',
    category: '科技',
    author: '科技日报',
    publishTime: '2024-01-15T10:30:00Z',
    views: 12500,
    likes: 890,
    comments: 234,
    tags: ['人工智能', 'GPT-5', 'OpenAI', '科技'],
    isFeatured: true,
  },
  {
    id: '2',
    title: '国际油价大幅上涨，全球经济面临新挑战',
    summary: '受中东局势影响，国际油价单日涨幅超过5%，创年内新高',
    content:
      '由于中东地区紧张局势升级，国际油价周一大幅上涨，布伦特原油期货价格上涨超过5%，达到每桶85美元。分析师认为，油价上涨可能对全球经济复苏产生负面影响，特别是对能源进口国。各国央行可能面临更大的通胀压力，需要调整货币政策来应对。',
    imageUrl:
      'https://images.unsplash.com/photo-1580519542036-c47de6196ba5?w=800',
    category: '财经',
    author: '财经网',
    publishTime: '2024-01-14T16:45:00Z',
    views: 8900,
    likes: 456,
    comments: 123,
    tags: ['油价', '经济', '财经', '能源'],
  },
  {
    id: '3',
    title: '中国女篮亚锦赛夺冠，实现三连冠伟业',
    summary: '中国女篮在决赛中以78-65战胜日本队，成功卫冕亚锦赛冠军',
    content:
      '在刚刚结束的女篮亚洲锦标赛决赛中，中国女篮以78-65战胜老对手日本队，实现了亚锦赛三连冠。全场比赛，中国队内线优势明显，篮板球以45-32领先。主力中锋李月汝砍下22分15篮板，当选MVP。这是中国女篮历史上第12次获得亚锦赛冠军。',
    imageUrl: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800',
    category: '体育',
    author: '体育周报',
    publishTime: '2024-01-13T20:15:00Z',
    views: 15600,
    likes: 1023,
    comments: 287,
    tags: ['女篮', '亚锦赛', '体育', '冠军'],
  },
  {
    id: '4',
    title: '新型冠状变异病毒出现，世卫组织发布预警',
    summary: '世界卫生组织监测到新的冠状病毒变异株，正在评估其传播风险',
    content:
      '世界卫生组织近日发布预警，监测到一种新的冠状病毒变异株，暂命名为JN.1。该变异株在多个国家出现，初步数据显示其传播能力可能较强。世卫组织专家正在紧急评估该变异株的致病性和疫苗有效性。各国卫生部门已加强监测，建议公众继续保持防护措施。',
    imageUrl:
      'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?w=800',
    category: '健康',
    author: '健康时报',
    publishTime: '2024-01-12T09:00:00Z',
    views: 23400,
    likes: 678,
    comments: 189,
    tags: ['疫情', '健康', '病毒', '世卫组织'],
  },
  {
    id: '5',
    title: '特斯拉发布全新Model 3，续航突破600公里',
    summary: '特斯拉推出新款Model 3，采用全新电池技术，续航大幅提升',
    content:
      '特斯拉今日正式发布全新Model 3车型，新车采用最新的4680电池技术，续航里程达到620公里（CLTC标准）。外观设计更加流线型，风阻系数降低至0.21。内饰全面升级，配备更大的中控屏幕和更高级的音响系统。即日起接受预订，预计下季度开始交付。',
    imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800',
    category: '汽车',
    author: '汽车之家',
    publishTime: '2024-01-11T14:20:00Z',
    views: 18700,
    likes: 945,
    comments: 312,
    tags: ['特斯拉', '电动车', '汽车', '新能源'],
  },
  {
    id: '6',
    title: '全球首条海底真空隧道开工，连接欧亚大陆',
    summary: '中欧合作建设全球首条海底真空隧道，预计2030年建成通车',
    content:
      '中国与欧洲多国合作的全球首条海底真空隧道项目正式开工。该隧道将连接中国上海和德国汉堡，全长约12000公里，其中海底段8000公里。采用真空磁悬浮技术，设计时速1000公里，全程旅行时间约12小时。项目总投资预计超过2000亿美元，是"一带一路"倡议的标志性工程。',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800',
    category: '国际',
    author: '环球时报',
    publishTime: '2024-01-10T11:30:00Z',
    views: 29800,
    likes: 1567,
    comments: 423,
    tags: ['基建', '国际', '一带一路', '交通'],
  },
  {
    id: '7',
    title: '央行降准0.5个百分点，释放长期资金约1万亿元',
    summary: '中国人民银行宣布下调存款准备金率，支持实体经济发展',
    content:
      '为支持实体经济高质量发展，保持流动性合理充裕，中国人民银行决定下调金融机构存款准备金率0.5个百分点（不含已执行5%存款准备金率的金融机构）。本次下调后，金融机构加权平均存款准备金率约为7.0%。此次降准共计释放长期资金约1万亿元。',
    imageUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800',
    category: '财经',
    author: '中国人民银行',
    publishTime: '2024-01-09T16:00:00Z',
    views: 17600,
    likes: 789,
    comments: 201,
    tags: ['央行', '降准', '经济', '金融'],
  },
  {
    id: '8',
    title: '国产大飞机C919获得欧洲适航证',
    summary: '中国商飞C919大型客机获得欧洲航空安全局适航认证',
    content:
      '中国商飞公司宣布，C919大型客机正式获得欧洲航空安全局（EASA）的型号合格证。这是C919继获得中国民航局适航证后，取得的又一个重要国际认证，为C919进入国际市场扫清了障碍。目前C919已获得超过1000架订单，预计明年开始向国际客户交付。',
    imageUrl:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800',
    category: '科技',
    author: '航空知识',
    publishTime: '2024-01-08T13:45:00Z',
    views: 14200,
    likes: 634,
    comments: 178,
    tags: ['大飞机', 'C919', '航空', '国产'],
  },
  {
    id: '9',
    title: '冬奥会倒计时一周年，筹备工作进入冲刺阶段',
    summary: '2026年米兰-科尔蒂纳丹佩佐冬奥会倒计时一周年活动举行',
    content:
      '2026年米兰-科尔蒂纳丹佩佐冬奥会倒计时一周年活动在意大利米兰举行。组委会公布了赛事筹备最新进展，所有竞赛场馆建设进度超过90%，预计今年6月全部完工。门票销售将于下月启动，预计将售出超过150万张门票。中国代表团已开始备战工作。',
    imageUrl:
      'https://images.unsplash.com/photo-1612389676484-100b3SdfdSd?w=800',
    category: '体育',
    author: '新华社',
    publishTime: '2024-01-07T15:20:00Z',
    views: 9800,
    likes: 423,
    comments: 134,
    tags: ['冬奥会', '体育', '国际'],
  },
  {
    id: '10',
    title: '全球首个量子互联网试验成功',
    summary: '中美科学家联合实现全球首个城域量子互联网试验',
    content:
      '由中国科学技术大学和美国麻省理工学院联合研究团队成功实现了全球首个城域量子互联网试验。该试验在100公里距离上实现了量子纠缠分发和量子密钥分发，为构建全球量子通信网络奠定了技术基础。量子互联网被认为将是下一代通信技术的重要方向。',
    imageUrl:
      'https://images.unsplash.com/photo-1635070041078-e363cbe535d3?w=800',
    category: '科技',
    author: '科学网',
    publishTime: '2024-01-06T10:00:00Z',
    views: 16500,
    likes: 756,
    comments: 198,
    tags: ['量子', '互联网', '科技', '通信'],
  },
  {
    id: '11',
    title: '房地产市场迎来政策利好，多地放宽限购',
    summary: '多个一二线城市出台房地产新政，支持合理住房需求',
    content:
      '为促进房地产市场平稳健康发展，北京、上海、广州、深圳等一线城市相继出台房地产调控优化政策。主要包括：放宽限购条件、降低首付比例、提高公积金贷款额度等。专家认为，这些政策有助于稳定市场预期，支持刚性和改善性住房需求。',
    imageUrl:
      'https://images.unsplash.com/photo-1448630360428-65456885c650?w=800',
    category: '房产',
    author: '地产观察',
    publishTime: '2024-01-05T14:30:00Z',
    views: 21300,
    likes: 567,
    comments: 245,
    tags: ['房地产', '政策', '限购', '房产'],
  },
  {
    id: '12',
    title: '中国发现超大型稀土矿，储量世界第一',
    summary: '地质勘探队在江西发现超大型稀土矿床，稀土储量超过500万吨',
    content:
      '中国地质调查局宣布，在江西省赣州市发现一处超大型离子吸附型稀土矿床。经初步勘探，该矿床稀土氧化物资源量超过500万吨，占全球已探明储量的30%以上。该矿床的发现将显著提升我国稀土资源的保障能力，对新能源汽车、风电等战略性新兴产业发展具有重要意义。',
    imageUrl:
      'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800',
    category: '财经',
    author: '矿产资源报',
    publishTime: '2024-01-04T11:15:00Z',
    views: 12900,
    likes: 489,
    comments: 167,
    tags: ['稀土', '矿产', '资源', '经济'],
  },
  {
    id: '13',
    title: '电影《流浪地球3》定档2025年春节',
    summary: '科幻电影《流浪地球3》正式宣布定档2025年大年初一上映',
    content:
      '导演郭帆宣布，《流浪地球3》正式定档2025年大年初一上映。影片将继续讲述人类带领地球逃离太阳系的故事，剧情将延续前两部的设定。主演吴京、刘德华等原班人马回归，同时将加入新的国际演员。制作团队表示，第三部在视效和故事上都将全面升级。',
    imageUrl:
      'https://images.unsplash.com/photo-1489599102910-59206b8ca314?w=800',
    category: '娱乐',
    author: '电影资讯',
    publishTime: '2024-01-03T17:00:00Z',
    views: 19800,
    likes: 1024,
    comments: 356,
    tags: ['电影', '流浪地球', '娱乐', '科幻'],
  },
  {
    id: '14',
    title: '全球气温连续12个月创新高',
    summary: '世界气象组织报告显示，全球气温已连续12个月打破历史纪录',
    content:
      '世界气象组织发布最新报告称，全球平均气温已连续12个月打破同期历史最高纪录。2023年成为有记录以来最热的一年，全球平均气温比工业化前水平高出1.45°C。极端天气事件频发，包括热浪、干旱、洪水等。科学家警告，气候变化正在加速，亟需采取更强有力的减排措施。',
    imageUrl:
      'https://images.unsplash.com/photo-1569163139394-de4e4f43e4e3?w=800',
    category: '国际',
    author: '环境报',
    publishTime: '2024-01-02T08:45:00Z',
    views: 15700,
    likes: 612,
    comments: 189,
    tags: ['气候', '环境', '国际', '气温'],
  },
  {
    id: '15',
    title: '中国新能源汽车销量首次突破1000万辆',
    summary: '2023年中国新能源汽车销量达1002万辆，同比增长35%',
    content:
      '中国汽车工业协会数据显示，2023年中国新能源汽车销量达到1002万辆，同比增长35%，市场占有率提升至31.6%。其中，纯电动汽车销量768万辆，插电式混合动力汽车销量234万辆。中国连续9年保持全球新能源汽车产销第一，产业链竞争力持续增强。',
    imageUrl: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800',
    category: '汽车',
    author: '汽车工业协会',
    publishTime: '2024-01-01T10:00:00Z',
    views: 17600,
    likes: 745,
    comments: 223,
    tags: ['新能源汽车', '销量', '汽车', '电动'],
  },
]
