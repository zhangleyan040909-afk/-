export type TeamMember = {
  id: string;
  name: string;
  role: "团长" | "成员";
  major: string;
  descriptor: string;
  interests: readonly string[];
  quote: string;
  mark: string;
};

export const TEAM_MEMBERS = [
  {
    id: "zhang-leyan",
    name: "张乐岩",
    role: "团长",
    major: "通信工程",
    descriptor: "声学信息 er",
    interests: ["足球", "跑步", "写作"],
    quote: "此去江天如水，各澄明。",
    mark: "岩",
  },
  {
    id: "wang-junning",
    name: "王骏宁",
    role: "成员",
    major: "环境工程",
    descriptor: "INFP · 强迫症",
    interests: ["唱歌", "看小说"],
    quote: "向光绽放，向暗生根，皆是修行。",
    mark: "宁",
  },
  {
    id: "yuan-zihan",
    name: "袁子涵",
    role: "成员",
    major: "通信工程",
    descriptor: "INTJ · 地道美食探店家",
    interests: ["犯困一级选手", "美食探店"],
    quote: "浩渺行无极，扬帆但信风。",
    mark: "涵",
  },
  {
    id: "wu-siyi",
    name: "吴思逸",
    role: "成员",
    major: "会计学",
    descriptor: "ESFJ · 暖心小蛋糕",
    interests: ["古筝", "听音乐", "街边小吃"],
    quote: "心有暖意，步履从容。",
    mark: "逸",
  },
  {
    id: "zuo-haowen",
    name: "左皓文",
    role: "成员",
    major: "通信工程",
    descriptor: "ISTJ",
    interests: ["乒乓球", "摄影"],
    quote: "愿你眼中总有光芒，活成你想要的模样。",
    mark: "文",
  },
  {
    id: "xu-piao",
    name: "徐漂",
    role: "成员",
    major: "通信工程",
    descriptor: "ENTJ",
    interests: ["吉他", "古筝", "素描", "睡觉"],
    quote: "身如芥子，心藏须弥。",
    mark: "漂",
  },
  {
    id: "huang-jing",
    name: "黄婧",
    role: "成员",
    major: "通信工程",
    descriptor: "ENFJ",
    interests: ["手工", "古筝"],
    quote: "道阻且长，行则将至。",
    mark: "婧",
  },
  {
    id: "ke-yining",
    name: "柯依宁",
    role: "成员",
    major: "通信工程",
    descriptor: "恩格尔系数 1.00 · 诺贝尔奖觊觎者",
    interests: ["打球", "美食"],
    quote: "任我行。",
    mark: "柯",
  },
] as const satisfies readonly TeamMember[];

export type TeamDay = {
  day: number;
  date: string;
  place: string;
  theme: string;
  summary: string;
};

export const TEAM_DAYS = [
  {
    day: 1,
    date: "08.01",
    place: "南宁 · 广西民族博物馆 / 广西壮族自治区博物馆",
    theme: "走近广西民族非遗",
    summary: "从展陈进入壮、侗文化语境，建立壮锦、侗族大歌与木构建筑三条观察线索。",
  },
  {
    day: 2,
    date: "08.02",
    place: "南宁 · 壮锦展陈空间与非遗展示点",
    theme: "探访壮锦传承与创新",
    summary: "观察织造技艺和纹样寓意，访谈传承与产业实践，理解传统如何进入当代生活。",
  },
  {
    day: 3,
    date: "08.03",
    place: "南宁 → 柳州三江侗族自治县",
    theme: "走进侗族文化之乡",
    summary: "沿途整理调研材料，把歌声、鼓楼、风雨桥与村寨公共生活连接起来。",
  },
  {
    day: 4,
    date: "08.04",
    place: "三江侗族自治县 · 程阳八寨",
    theme: "探寻侗寨建筑文化",
    summary: "实地观察风雨桥、鼓楼和木构村寨，记录其结构智慧、生活方式与文化价值。",
  },
  {
    day: 5,
    date: "08.05",
    place: "三江 · 侗族大歌展示点与传习场所",
    theme: "聆听侗歌传承之声",
    summary: "走近歌班与传承人，了解学习方式和青年参与，并探索短视频与研学传播的新路径。",
  },
] as const satisfies readonly TeamDay[];

export const TEAM_ARTICLE_URL = "https://mp.weixin.qq.com/s/AgNOaoPQAL_mp66Yl8DNZw";
