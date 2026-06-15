// 星座运势数据库
const zodiacData = [
  {
    id: 0,
    name: "白羊座",
    symbol: "♈",
    dateRange: "3月21日 - 4月19日",
    element: "火象星座",
    traits: ["热情", "勇敢", "直率", "冲动"],
    luckyNumber: "9",
    luckyColor: "红色",
    compatibility: "狮子座、射手座",
    description: "白羊座是黄道十二宫的第一个星座，代表着新的开始和无限的活力。白羊座的人天生具有领导才能，充满热情和冒险精神。"
  },
  {
    id: 1,
    name: "金牛座",
    symbol: "♉",
    dateRange: "4月20日 - 5月20日",
    element: "土象星座",
    traits: ["稳重", "务实", "耐心", "固执"],
    luckyNumber: "6",
    luckyColor: "绿色",
    compatibility: "处女座、摩羯座",
    description: "金牛座以稳定和可靠著称，他们追求物质和精神上的安全感。金牛座的人有着极强的耐心和毅力，一旦确定目标就会坚持到底。"
  },
  {
    id: 2,
    name: "双子座",
    symbol: "♊",
    dateRange: "5月21日 - 6月21日",
    element: "风象星座",
    traits: ["机智", "善变", "好奇", "健谈"],
    luckyNumber: "5",
    luckyColor: "黄色",
    compatibility: "天秤座、水瓶座",
    description: "双子座拥有双重性格，聪明伶俐，善于沟通。他们对新鲜事物充满好奇心，思维敏捷，适应能力极强。"
  },
  {
    id: 3,
    name: "巨蟹座",
    symbol: "♋",
    dateRange: "6月22日 - 7月22日",
    element: "水象星座",
    traits: ["敏感", "顾家", "温柔", "情绪化"],
    luckyNumber: "2",
    luckyColor: "银白色",
    compatibility: "天蝎座、双鱼座",
    description: "巨蟹座是最具母性特质的星座，重视家庭和情感。他们内心敏感细腻，善于照顾他人，有着强烈的保护欲。"
  },
  {
    id: 4,
    name: "狮子座",
    symbol: "♌",
    dateRange: "7月23日 - 8月22日",
    element: "火象星座",
    traits: ["自信", "慷慨", "热情", "骄傲"],
    luckyNumber: "1",
    luckyColor: "金色",
    compatibility: "白羊座、射手座",
    description: "狮子座天生具有王者风范，自信而慷慨。他们热爱成为焦点，有着强烈的表现欲和领导才能。"
  },
  {
    id: 5,
    name: "处女座",
    symbol: "♍",
    dateRange: "8月23日 - 9月22日",
    element: "土象星座",
    traits: ["细致", "完美主义", "实际", "挑剔"],
    luckyNumber: "5",
    luckyColor: "灰色",
    compatibility: "金牛座、摩羯座",
    description: "处女座追求完美，注重细节，做事认真负责。他们有着敏锐的观察力和分析能力，是天生的批评家。"
  },
  {
    id: 6,
    name: "天秤座",
    symbol: "♎",
    dateRange: "9月23日 - 10月23日",
    element: "风象星座",
    traits: ["优雅", "公正", "和谐", "犹豫"],
    luckyNumber: "6",
    luckyColor: "粉色",
    compatibility: "双子座、水瓶座",
    description: "天秤座追求平衡与和谐，有着优雅的气质和良好的审美。他们善于社交，重视人际关系，是天生的外交家。"
  },
  {
    id: 7,
    name: "天蝎座",
    symbol: "♏",
    dateRange: "10月24日 - 11月22日",
    element: "水象星座",
    traits: ["神秘", "专注", "热情", "占有欲强"],
    luckyNumber: "8",
    luckyColor: "深红色",
    compatibility: "巨蟹座、双鱼座",
    description: "天蝎座神秘而深沉，有着强烈的直觉和洞察力。他们对感情专一，一旦爱上就会全身心投入。"
  },
  {
    id: 8,
    name: "射手座",
    symbol: "♐",
    dateRange: "11月23日 - 12月21日",
    element: "火象星座",
    traits: ["乐观", "自由", "直率", "粗心"],
    luckyNumber: "3",
    luckyColor: "紫色",
    compatibility: "白羊座、狮子座",
    description: "射手座热爱自由和冒险，乐观开朗，充满幽默感。他们追求真理和智慧，是天生的哲学家和旅行家。"
  },
  {
    id: 9,
    name: "摩羯座",
    symbol: "♑",
    dateRange: "12月22日 - 1月19日",
    element: "土象星座",
    traits: ["务实", "有野心", "自律", "严肃"],
    luckyNumber: "4",
    luckyColor: "黑色",
    compatibility: "金牛座、处女座",
    description: "摩羯座是最有耐心和毅力的星座，他们脚踏实地，目标明确。在事业上有着强烈的进取心和责任感。"
  },
  {
    id: 10,
    name: "水瓶座",
    symbol: "♒",
    dateRange: "1月20日 - 2月18日",
    element: "风象星座",
    traits: ["独立", "创新", "人道主义", "叛逆"],
    luckyNumber: "7",
    luckyColor: "天蓝色",
    compatibility: "双子座、天秤座",
    description: "水瓶座是最具创新精神的星座，他们思想前卫，追求独特。有着强烈的人道主义精神，关心社会议题。"
  },
  {
    id: 11,
    name: "双鱼座",
    symbol: "♓",
    dateRange: "2月19日 - 3月20日",
    element: "水象星座",
    traits: ["浪漫", "敏感", "富有想象力", "优柔寡断"],
    luckyNumber: "7",
    luckyColor: "海蓝色",
    compatibility: "巨蟹座、天蝎座",
    description: "双鱼座是最富有想象力和同情心的星座，他们浪漫多情，艺术天赋极高。内心柔软，容易被感动。"
  }
];

// 运势文案库
const horoscopeData = {
  daily: {
    love: [
      "今天桃花运旺盛，可能会遇到心仪的对象，把握机会主动出击。",
      "感情运势平稳，适合与伴侣进行深入沟通，增进彼此了解。",
      "单身者今天魅力四射，不妨多参加社交活动，扩大交友圈。",
      "恋爱中的你今天适合给对方一个惊喜，让感情升温。",
      "今天感情上可能遇到小波折，保持冷静和耐心是关键。",
      "桃花运一般，建议专注于自我提升，爱情自然会来敲门。",
      "今天适合与爱人共度浪漫时光，享受二人世界的甜蜜。",
      "感情运势上升，有机会收到表白或表白成功。",
      "今天感情上需要更多的包容和理解，避免无谓的争吵。",
      "单身者今天可能会在意外场合遇到心动的人。",
      "恋爱中的人今天适合谈论未来规划，感情会更加稳固。",
      "感情运势低迷，建议独处反思，调整好心态再出发。"
    ],
    career: [
      "工作运势极佳，今天适合展示才华，可能会得到领导赏识。",
      "事业上会有新的机遇出现，保持敏锐的洞察力很重要。",
      "今天工作效率很高，适合处理积压的任务和重要项目。",
      "职场上可能遇到小挑战，但这也是证明自己能力的机会。",
      "与同事合作顺利，团队项目有望取得突破性进展。",
      "今天适合学习新技能或参加培训，为职业发展充电。",
      "事业上可能需要做出重要决定，相信自己的直觉。",
      "今天工作压力较大，注意劳逸结合，避免过度疲劳。",
      "有机会接触新的业务领域，拓展职业发展空间。",
      "职场上的人际关系和谐，有利于工作开展。",
      "今天适合提出创新想法，可能会得到上级的支持。",
      "事业运势平稳，按部就班完成任务即可。"
    ],
    wealth: [
      "财运亨通，今天适合进行投资理财，可能会有意外收获。",
      "偏财运不错，可能会有小额意外收入进账。",
      "今天理财观念增强，适合制定长期财务规划。",
      "财运平稳，建议保守理财，避免高风险投资。",
      "有机会获得额外收入，但要注意合理支配。",
      "今天消费欲望较强，注意控制开支，避免冲动消费。",
      "财运上升，之前的投资可能会有回报。",
      "适合处理财务问题，如还款、签约等事宜。",
      "今天不宜进行大额消费，建议量入为出。",
      "财运一般，建议开源节流，为未来做准备。",
      "有机会获得馈赠或奖金，财运小有惊喜。",
      "今天财务上需要谨慎，避免借贷纠纷。"
    ],
    health: [
      "身体状态良好，适合进行户外运动，增强体质。",
      "今天精力充沛，但也要注意适度休息，保持平衡。",
      "健康运势平稳，建议保持规律的作息时间。",
      "注意饮食健康，避免暴饮暴食，保护肠胃。",
      "今天适合进行放松活动，如瑜伽、冥想等。",
      "可能会有轻微疲劳感，注意补充睡眠。",
      "健康运势上升，适合开始新的健身计划。",
      "注意用眼卫生，避免长时间使用电子设备。",
      "今天情绪可能有些波动，注意心理健康。",
      "适合进行体检或健康咨询，关注身体状况。",
      "运动运势良好，适合参加体育活动，释放压力。",
      "注意保暖，避免着凉感冒。"
    ]
  },
  weekly: {
    love: [
      "本周感情运势整体向好，适合主动表达心意，勇敢追求幸福。",
      "本周桃花运旺盛，单身者有望脱单，有伴侣者感情升温。",
      "本周感情上需要更多的沟通和理解，避免误会加深。",
      "本周适合与爱人一起旅行或参加活动，增进感情。",
      "本周感情运势平稳，适合享受平淡而真实的爱情。",
      "本周可能会有旧情复燃的机会，谨慎处理感情问题。",
      "本周感情上可能会有惊喜，保持开放的心态迎接。",
      "本周适合解决感情中的矛盾，坦诚相待是关键。",
      "本周桃花运一般，建议专注于自我成长。",
      "本周感情上需要给对方更多空间，避免过度黏人。",
      "本周适合表白或求婚，成功率较高。",
      "本周感情运势起伏，需要耐心和智慧来应对。"
    ],
    career: [
      "本周事业运势强劲，适合争取重要项目或晋升机会。",
      "本周工作上会有贵人相助，把握机会展现自己。",
      "本周适合拓展人脉，参加行业活动，扩大影响力。",
      "本周事业上可能面临挑战，但也是成长的机会。",
      "本周工作效率高，适合完成重要任务和目标。",
      "本周适合学习新知识，提升专业技能。",
      "本周职场上人际关系和谐，有利于团队合作。",
      "本周可能会有出差或外派的机会，积极应对。",
      "本周事业上需要更多的耐心，稳扎稳打。",
      "本周适合提出创新方案，展现独特见解。",
      "本周工作压力较大，注意调节情绪和压力。",
      "本周事业运势平稳，按计划推进即可。"
    ],
    wealth: [
      "本周财运旺盛，适合进行投资理财，收益可观。",
      "本周偏财运不错，可能会有意外之财。",
      "本周适合处理财务问题，如理财规划、债务等。",
      "本周财运平稳，建议保守理财，稳健为主。",
      "本周消费欲望较强，注意控制开支。",
      "本周有机会获得奖金或额外收入，把握机会。",
      "本周适合进行长期投资规划，为未来做准备。",
      "本周财运一般，避免高风险投资和借贷。",
      "本周可能会有意外支出，提前做好准备。",
      "本周理财观念增强，适合学习理财知识。",
      "本周财运上升，之前的投资可能会有回报。",
      "本周财务上需要谨慎，避免冲动消费。"
    ],
    health: [
      "本周身体状态良好，适合加强锻炼，增强体质。",
      "本周精力充沛，但也要注意劳逸结合。",
      "本周健康运势平稳，保持良好的生活习惯。",
      "本周注意饮食健康，避免暴饮暴食。",
      "本周适合进行户外活动，亲近大自然。",
      "本周可能会有轻微不适，注意休息和调养。",
      "本周健康运势上升，适合开始健身计划。",
      "本周注意心理健康，适当放松心情。",
      "本周适合进行体检，关注身体状况。",
      "本周运动运势良好，适合参加体育活动。",
      "本周注意季节变化，做好防护措施。",
      "本周保持积极心态，身心健康都很重要。"
    ]
  }
};

// 基于日期的伪随机函数，确保同一天结果一致
function getDailySeed(date) {
  const d = date || new Date();
  return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
}

function seededRandom(seed, offset) {
  const x = Math.sin(seed + offset) * 10000;
  return x - Math.floor(x);
}

// 获取指定日期的运势
function getHoroscope(signIndex, date) {
  const seed = getDailySeed(date);
  const zodiac = zodiacData[signIndex];

  const loveIndex = Math.floor(seededRandom(seed, signIndex * 4) * horoscopeData.daily.love.length);
  const careerIndex = Math.floor(seededRandom(seed, signIndex * 4 + 1) * horoscopeData.daily.career.length);
  const wealthIndex = Math.floor(seededRandom(seed, signIndex * 4 + 2) * horoscopeData.daily.wealth.length);
  const healthIndex = Math.floor(seededRandom(seed, signIndex * 4 + 3) * horoscopeData.daily.health.length);

  const weeklyLoveIndex = Math.floor(seededRandom(seed, signIndex * 4 + 100) * horoscopeData.weekly.love.length);
  const weeklyCareerIndex = Math.floor(seededRandom(seed, signIndex * 4 + 101) * horoscopeData.weekly.career.length);
  const weeklyWealthIndex = Math.floor(seededRandom(seed, signIndex * 4 + 102) * horoscopeData.weekly.wealth.length);
  const weeklyHealthIndex = Math.floor(seededRandom(seed, signIndex * 4 + 103) * horoscopeData.weekly.health.length);

  // 生成1-5星评分
  const loveScore = Math.floor(seededRandom(seed, signIndex * 4 + 200) * 5) + 1;
  const careerScore = Math.floor(seededRandom(seed, signIndex * 4 + 201) * 5) + 1;
  const wealthScore = Math.floor(seededRandom(seed, signIndex * 4 + 202) * 5) + 1;
  const healthScore = Math.floor(seededRandom(seed, signIndex * 4 + 203) * 5) + 1;

  return {
    zodiac: zodiac,
    daily: {
      love: {
        score: loveScore,
        text: horoscopeData.daily.love[loveIndex]
      },
      career: {
        score: careerScore,
        text: horoscopeData.daily.career[careerIndex]
      },
      wealth: {
        score: wealthScore,
        text: horoscopeData.daily.wealth[wealthIndex]
      },
      health: {
        score: healthScore,
        text: horoscopeData.daily.health[healthIndex]
      }
    },
    weekly: {
      love: horoscopeData.weekly.love[weeklyLoveIndex],
      career: horoscopeData.weekly.career[weeklyCareerIndex],
      wealth: horoscopeData.weekly.wealth[weeklyWealthIndex],
      health: horoscopeData.weekly.health[weeklyHealthIndex]
    }
  };
}

// 获取所有星座的今日运势
function getAllDailyHoroscope(date) {
  return zodiacData.map((zodiac, index) => {
    return getHoroscope(index, date);
  });
}

// 格式化日期
function formatDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
  const weekDay = weekDays[date.getDay()];
  return `${year}年${month}月${day}日 星期${weekDay}`;
}