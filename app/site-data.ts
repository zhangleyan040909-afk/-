export type TopicSlug = "weave" | "song" | "build" | "field";

export type SourceLink = {
  label: string;
  href: string;
};

export type MediaAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  credit: string;
  sourceHref?: string;
  license?: string;
  focalPoint?: string;
};

export type Topic = {
  slug: TopicSlug;
  href: string;
  mark: string;
  title: string;
  verse: string;
  lead: string;
  tone: string;
  hero: MediaAsset;
  gallery: MediaAsset[];
  facts: { value: string; label: string }[];
  chapters: { eyebrow: string; title: string; body: string }[];
  fieldwork: string[];
  cards: { title: string; text: string }[];
  sources: SourceLink[];
  related: TopicSlug[];
};

export const sourceLinks = {
  zhuangIhchina: {
    label: "中国非遗数字博物馆：壮族织锦技艺",
    href: "https://www.ihchina.cn/project_details/14288/",
  },
  zhuangNeac: {
    label: "国家民委：壮族织锦技艺与传统纹样",
    href: "https://www.neac.gov.cn/seac/ztzl/zhz/fsxg.shtml",
  },
  dongMct: {
    label: "文化和旅游部：第一批国家级非物质文化遗产名录",
    href: "https://www.mct.gov.cn/whzx/ggtz/200606/t20060609_694679.htm",
  },
  unescoDong: {
    label: "UNESCO：Grand Song of the Dong ethnic group",
    href: "https://ich.unesco.org/en/RL/grand-song-of-the-dong-ethnic-group-00202",
  },
  dongNeac: {
    label: "国家民委：侗族大歌的声部、歌班与传承",
    href: "https://www.neac.gov.cn/seac/c103546/202305/1163432.shtml",
  },
  chengyangMct: {
    label: "文化和旅游部：程阳八寨景区资料",
    href: "https://zhuanti.mct.gov.cn/xcss2024_xcygj/guangxi/detail/7170.html",
  },
  dongArchitectureNeac: {
    label: "国家民委：侗族建筑与村寨空间",
    href: "https://www.neac.gov.cn/seac/ztzl/dz/fsxg.shtml",
  },
  unescoKarst: {
    label: "UNESCO World Heritage Centre：South China Karst",
    href: "https://whc.unesco.org/en/list/1248",
  },
  longjiFao: {
    label: "FAO GIAHS：Longji Rice Terraces",
    href: "https://www.fao.org/giahs/giahs-around-the-world/china-rice-terraces-mountainous/en",
  },
  detianGx: {
    label: "广西壮族自治区人民政府：德天跨国瀑布",
    href: "https://www.gxzf.gov.cn/gxydm/yw_29788/t19106562.shtml",
  },
  huashanUnesco: {
    label: "UNESCO：左江花山岩画文化景观",
    href: "https://whc.unesco.org/en/list/1508/",
  },
};

const image = {
  loomHero: {
    src: "/heritage/weave/zhuang-brocade-loom-binyang-hero.webp",
    alt: "广西宾阳壮锦织机与正在织造的彩色锦面",
    width: 1920,
    height: 1280,
    caption: "现代壮锦织机让经线、纬线与挑花结构清晰可见。",
    credit: "Cangminzho / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:%E5%A3%AE%E9%94%A6%E6%9C%BA_4047.jpg",
    license: "CC BY-SA 4.0 · 已等比缩放",
  },
  brocadeWenshan: {
    src: "/heritage/weave/zhuang-brocade-wenshan-museum.webp",
    alt: "文山州博物馆陈列的丘北壮锦藏品",
    width: 1331,
    height: 1440,
    caption: "丘北壮锦藏品中的几何纹样与综合色带。",
    credit: "瑞丽江的河水 / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:%E6%96%87%E5%B1%B1%E5%B7%9E%E5%8D%9A%E7%89%A9%E9%A6%86-%E4%B8%98%E5%8C%97-%E5%A3%AE%E9%94%A6.jpg",
    license: "CC BY-SA 4.0 · 已等比缩放",
  },
  brocadeMuseum: {
    src: "/heritage/weave/zhuang-brocades-yunnan-museum.webp",
    alt: "云南民族博物馆陈列的壮锦织物",
    width: 1080,
    height: 1440,
    caption: "织物表面的重复单元把颜色组织为可阅读的秩序。",
    credit: "Daderot / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Woven_material_-_Yunnan_Nationalities_Museum_-_DSC04059.JPG",
    license: "Public Domain · 已等比缩放",
  },
  weavingMachine: {
    src: "/heritage/weave/zhuang-weaving-machines-guilin.webp",
    alt: "一名织造者坐在壮族木构织机前操作，经线铺展在机架上",
    width: 1440,
    height: 1080,
    caption: "画面记录织造者、木构织机、成束经线与正在织造的彩色纬面。",
    credit: "lienyuan lee / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:%E5%A3%AF%E6%97%8F%E7%B9%94%E5%B8%83%E6%A9%9F_Weaving_Machines_of_the_Zhuang_People_-_panoramio.jpg",
    license: "CC BY 3.0 · 已等比缩放",
  },
  textileShop: {
    src: "/heritage/weave/zhuang-textile-shop-folk-village.webp",
    alt: "深圳中国民俗文化村内展示壮族服饰与纺织品的木楼商店",
    width: 1440,
    height: 1080,
    caption: "这是一处面向游客的展售空间，呈现纺织品进入公共文化与旅游场景的方式，并非生产现场。",
    credit: "そらみみ / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Zhuang_Textile_Shop_in_China_Folk_Culture_Village.jpg",
    license: "CC BY-SA 4.0 · 已等比缩放",
  },
  dongPanorama: {
    src: "/heritage/song/dong-grand-song-liping-panorama-hero.webp",
    alt: "贵州黎平侗族大歌实景展场地、塔楼式建筑与周边山地的超宽全景",
    width: 1920,
    height: 416,
    caption: "全景记录的是侗族大歌实景展的演出场地及山地环境，不等同于日常村寨生活或具体曲目内容。",
    credit: "Panguochao / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:%E4%B8%AD%E5%9B%BD%E8%B4%B5%E5%B7%9E%E9%BB%8E%E5%B9%B3%E4%BE%97%E6%97%8F%E5%A4%A7%E6%AD%8C%E5%AE%9E%E6%99%AF%E5%B1%95.jpg",
    license: "CC BY-SA 4.0 · 已等比缩放",
  },
  dongPerformance1: {
    src: "/heritage/song/dong-grand-song-smithsonian-01.webp",
    alt: "2014 年 Smithsonian Folklife Festival 侗族大歌演出现场",
    width: 1440,
    height: 960,
    caption: "演唱者通过共同呼吸与倾听形成多声部秩序。",
    credit: "S Pakhrin / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Smithsonian_Folklife_Festival_DC_2014_%2814540407481%29.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  dongPerformance2: {
    src: "/heritage/song/dong-grand-song-smithsonian-02.webp",
    alt: "2014 年 Smithsonian Folklife Festival 上一名侗族大歌演唱者的舞台近景",
    width: 1440,
    height: 960,
    caption: "画面记录一名演唱者正在歌唱；这名演唱者在社区中的具体身份及是否承担教学角色，不能仅凭照片判断。",
    credit: "S Pakhrin / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Smithsonian_Folklife_Festival_DC_2014_%2814540408791%29.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  dongPerformance3: {
    src: "/heritage/song/dong-grand-song-smithsonian-03.webp",
    alt: "2014 年 Smithsonian Folklife Festival 上一名侗族大歌演唱者的现场近景",
    width: 1440,
    height: 960,
    caption: "照片呈现一名演唱者的舞台状态与服饰细节；其年龄、身份与传习角色需由资料或采访确认。",
    credit: "S Pakhrin / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Smithsonian_Folklife_Festival_DC_2014_%2814543793725%29.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  dongPerformance4: {
    src: "/heritage/song/dong-grand-song-smithsonian-04.webp",
    alt: "2014 年 Smithsonian Folklife Festival 上三名侗族大歌演唱者同台歌唱",
    width: 1440,
    height: 960,
    caption: "三名演唱者同台歌唱的近景记录了合唱现场；具体声部分配仍需结合音频与曲目资料判断。",
    credit: "S Pakhrin / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Smithsonian_Folklife_Festival_DC_2014_%2814563910183%29.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  dongChoirCircle: {
    src: "/heritage/song/dong-grand-song-qiandongnan-circle.webp",
    alt: "贵州黔东南侗族大歌活动中，演唱者沿水岸围成同心圆歌阵的航拍",
    width: 860,
    height: 644,
    caption: "俯瞰视角把歌班、居民与游客围合成的同心圆放进水岸环境，呈现公共演唱的组织方式。",
    credit: "People's Daily Online / Wu Guanghui",
    sourceHref: "https://en.people.cn/n3/2023/0619/c90000-20033468.html",
    license: "来源保留版权 · 站内等比压缩",
  },
  dongChildrenPerformance: {
    src: "/heritage/song/dong-grand-song-children-competition.webp",
    alt: "贵州从江侗族大歌比赛中，儿童歌班身着盛装并肩演唱",
    width: 1267,
    height: 843,
    caption: "儿童歌班在公开比赛中共同演唱，让代际接续从抽象概念变成可见的当下。",
    credit: "People's Daily Online / Wu Dejun",
    sourceHref: "https://en.people.cn/n3/2025/0324/c90000-20292963.html",
    license: "来源保留版权 · 站内等比压缩",
  },
  chengyangBridge: {
    src: "/heritage/build/chengyang-bridge-hero.webp",
    alt: "三江程阳风雨桥跨越河流的木廊与桥亭",
    width: 1920,
    height: 1280,
    caption: "程阳风雨桥把交通、停留与公共交往放在同一座木构中。",
    credit: "Anja Disseldorp / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:China_Chengyang_-_Wind_and_Rain_bridge.jpg",
    license: "CC BY 2.0 · 已等比缩放",
    focalPoint: "center 68%",
  },
  chengyangBridgeRiver: {
    src: "/heritage/build/chengyang-bridge-river.webp",
    alt: "程阳风雨桥以廊道和多座桥亭横跨河道",
    width: 1440,
    height: 1080,
    caption: "侧面全景清楚呈现桥墩、廊道与桥亭的连续关系，以及桥体与河道的位置。",
    credit: "mhblatt2 / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Chengyang%27s_main_bridge_-_chengyang.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  chengyangVillageOverview: {
    src: "/heritage/build/chengyang-village-overview.webp",
    alt: "程阳侗寨沿山谷展开的木楼、风雨桥、鼓楼与田地全景",
    width: 1440,
    height: 975,
    caption: "聚落全景先交代桥、楼、田地与山谷的关系，再进入单体建筑的构造细节。",
    credit: "Doron / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:ChengyangOverview.jpg",
    license: "CC BY-SA 3.0 · 已等比缩放",
  },
  chengyangYongjiBridge: {
    src: "/heritage/build/chengyang-yongji-bridge.webp",
    alt: "程阳永济风雨桥的桥亭、廊道与河岸侧景",
    width: 1200,
    height: 823,
    caption: "侧景让桥亭与连续廊道的节奏清楚可见，也保留了桥体和河岸之间的空间关系。",
    credit: "Rutger van der Maar / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Chengyang_Yongji_wind-and-rain_bridge.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  drumTower: {
    src: "/heritage/build/chengyang-drum-tower-hero.webp",
    alt: "程阳侗寨鼓楼层叠向上的飞檐",
    width: 1600,
    height: 1167,
    caption: "层叠屋檐与中心空间使鼓楼成为村寨的视觉与公共中心。",
    credit: "Rutger van der Maar / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Chengyang_drum_tower_%2842353483430%29.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  village: {
    src: "/heritage/build/chengyang-village-hero.webp",
    alt: "三江程阳侗寨沿山水分布的木楼与田地",
    width: 1600,
    height: 985,
    caption: "木楼、田地、桥与水系共同组织村寨的生活尺度。",
    credit: "Rutger van der Maar / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Chengyang_village.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  chengyangVillageHouses: {
    src: "/heritage/build/chengyang-village-houses.webp",
    alt: "程阳村寨相邻的木楼、院落、晾晒衣物与临时摊位",
    width: 1440,
    height: 1040,
    caption: "木楼、院落与近距离的生活设施共同构成村寨空间；照片本身不说明建筑的维护制度。",
    credit: "Rutger van der Maar / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Chengyang_village_in_Sanjiang.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  sanjiangTower: {
    src: "/heritage/build/sanjiang-drum-tower-portrait.webp",
    alt: "广西三江鼓楼高耸的木构塔身与多层屋檐",
    width: 1080,
    height: 1440,
    caption: "鼓楼的垂直层次把木构技艺凝聚成村寨标识。",
    credit: "EditQ / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Sanjiang_Drum_Tower%2C_Guangxi.jpg",
    license: "CC BY-SA 4.0 · 已等比缩放",
  },
  sanjiangTowerWide: {
    src: "/heritage/build/sanjiang-drum-tower-wide.webp",
    alt: "广西三江鼓楼与周围村寨建筑的宽幅视野",
    width: 1440,
    height: 924,
    caption: "鼓楼从村寨屋顶之间升起，建筑地标与日常聚落保持紧密联系。",
    credit: "Rutger van der Maar / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Sanjiang_drum_tower.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  liRiver: {
    src: "/heritage/landscape/guilin-li-river-hero.webp",
    alt: "漓江两岸连绵的喀斯特峰林与江面",
    width: 1920,
    height: 1272,
    caption: "喀斯特峰林沿漓江展开，构成桂林山水最鲜明的空间节奏。",
    credit: "Shankar S. / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:The_famous_Li_River_karsts_now_begin_to_show_%2835910345682%29.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  liRiverRafts: {
    src: "/heritage/landscape/guilin-bamboo-rafts.webp",
    alt: "阳朔漓江竹筏行于峰林山水之间",
    width: 1440,
    height: 1080,
    caption: "水路让村落、峰林与人的移动发生联系。",
    credit: "Huangdan2060 / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Li_River_and_mountains_in_Yangshuo_County%2C_Guilin52.jpg",
    license: "CC0 1.0 · 已等比缩放",
  },
  detian: {
    src: "/heritage/landscape/detian-falls-hero.webp",
    alt: "广西大新德天跨国瀑布的多级水流与山地",
    width: 1920,
    height: 1440,
    caption: "德天瀑布的水势把边关地貌塑造成持续变化的声景。",
    credit: "Dcpeets / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Detian_-_Ban_Gioc_waterfall.jpg",
    license: "CC BY-SA 4.0 · 已等比缩放",
  },
  longjiFarmer: {
    src: "/heritage/landscape/longji-terraces-farmer.webp",
    alt: "一名农人背负竹筐行走在注水后的龙脊梯田田埂上",
    width: 1440,
    height: 959,
    caption: "注水梯田沿山势层叠，农人行走其间；画面呈现山地耕作环境，不代表完整的耕作流程。",
    credit: "Oregon State University / Stacie Wolny / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Longji_rice_terraces_in_China.jpg",
    license: "CC BY-SA 2.0 · 已等比缩放",
  },
  longji: {
    src: "/heritage/landscape/longji-terraces-hero.webp",
    alt: "广西龙胜龙脊梯田沿山势层叠展开",
    width: 1920,
    height: 1275,
    caption: "梯田沿等高线生长，是农业知识与山地环境长期协作的结果。",
    credit: "severin.stalder / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:LongshengRiceTerrace.jpg",
    license: "CC BY-SA 3.0 · 已等比缩放",
  },
} satisfies Record<string, MediaAsset>;

export const topics: Record<TopicSlug, Topic> = {
  weave: {
    slug: "weave", href: "/weave", mark: "织", title: "经纬藏山", verse: "一梭过岭，万彩归锦", tone: "weave",
    lead: "壮锦以经纬成纹，把花草、太阳、铜鼓、鸟兽与几何秩序织进日常器物。这里从织机、材料、纹样与用途进入一门仍在生长的手艺。",
    hero: image.textileShop,
    gallery: [image.weavingMachine, image.brocadeWenshan, image.brocadeMuseum],
    facts: [
      { value: "2006", label: "列入第一批国家级非遗" },
      { value: "Ⅷ-20", label: "国家级非遗项目编号" },
      { value: "50+", label: "官方资料记载的传统图案" },
    ],
    chapters: [
      { eyebrow: "工艺", title: "从线到面", body: "传统壮锦通常以棉纱为经、彩色丝绒为纬。备线、上机、挑花、织造与收边并非机械重复，每一步都依赖织造者对张力、顺序和色彩的判断。" },
      { eyebrow: "纹样", title: "图案有来处", body: "凤纹、花草、回纹与菱形结构在重复中形成节奏。国家民委资料提到民间有“十件壮锦九件凤”的说法，凤纹因此成为理解壮锦意象的重要入口。" },
      { eyebrow: "公共展示", title: "织物如何走进今天的公共空间", body: "壮锦与民族织物也会进入展陈、展售和旅游场景。观察它们如何被陈列、说明与购买，能继续追问材料、工序、织造者署名和收益关系是否被完整看见。" },
    ],
    fieldwork: ["固定机位记录一段完整织造流程", "为代表纹样记录名称、寓意、用途与讲述人", "采集线材、染色与色彩搭配样本", "在公开影像前确认织造者与作品授权"],
    cards: [{ title: "纹样索引", text: "把每一枚纹样的出处与讲述补齐。" }, { title: "织造短片", text: "一个动作对应一段清晰影像。" }, { title: "色彩样本", text: "让靛青、铜金、绛红与米白形成系统。" }],
    sources: [sourceLinks.zhuangIhchina, sourceLinks.zhuangNeac], related: ["song", "build", "field"],
  },
  song: {
    slug: "song", href: "/song", mark: "歌", title: "众声成寨", verse: "无弦自合，群声如林", tone: "song",
    lead: "侗族大歌是无乐器伴奏、无指挥的多声部民歌。歌师、歌班与村寨空间共同保存曲目，也保存人与自然、历史与伦理的集体记忆。",
    hero: image.dongPerformance1,
    gallery: [image.dongChoirCircle, image.dongChildrenPerformance, image.dongPanorama],
    facts: [{ value: "2009", label: "列入 UNESCO 人类非遗代表作名录" }, { value: "众低独高", label: "传统声部组织原则" }, { value: "无伴奏", label: "声音本身构成多声部层次" }],
    chapters: [
      { eyebrow: "声场", title: "歌阵如何相互听见", body: "演唱者与当地居民、游客围成层层同心圆，让歌班的组织方式成为可见的空间。航拍能够说明演唱发生的规模与关系，却不能替代近距离的声部录音；两者并置，才看得到众声如何在场域中彼此回应。" },
      { eyebrow: "童声", title: "一首歌如何进入下一代", body: "儿童歌班在比赛现场并肩演唱，让代际接续成为可见的当下。舞台只能记录练习后的呈现；曲目如何学会、由谁教唱、声部怎样分配，仍需要沿排练、讲述与声音档案继续追问。" },
      { eyebrow: "空间", title: "歌声发生在怎样的山地场景", body: "鼓楼、村寨、节庆与实景演出场会形成不同的聆听关系。把场地全景与现场录音并置，能区分日常歌唱、公共展演与面向游客的文化呈现。" },
    ],
    fieldwork: ["录制完整合唱并标注歌名、人数与声部分配", "同步记录歌师教学与歌班排练", "采集歌词原文、普通话释义与演唱场合", "记录音频公开范围并尊重社区意见"],
    cards: [{ title: "声部图谱", text: "用波形与层线解释多声部关系。" }, { title: "歌师档案", text: "让每段声音拥有讲述者与来路。" }, { title: "村寨音景", text: "把录音放回鼓楼、桥廊与晒坪。" }],
    sources: [sourceLinks.unescoDong, sourceLinks.dongNeac, sourceLinks.dongMct], related: ["weave", "build", "field"],
  },
  build: {
    slug: "build", href: "/build", mark: "构", title: "桥楼入云", verse: "檐承风雨，廊接人家", tone: "build",
    lead: "鼓楼与风雨桥不仅是木构技艺的成果，也是侗族村寨的公共空间。桥、廊、亭、檐与水岸相接，容纳通行、休憩、议事、歌唱与迎送。",
    hero: image.chengyangVillageOverview,
    gallery: [image.chengyangYongjiBridge, image.drumTower, image.chengyangVillageHouses],
    facts: [{ value: "8 寨", label: "程阳八寨由八个侗寨组成" }, { value: "1912", label: "官方资料记载永济桥始建年份" }, { value: "木构", label: "柱梁、榫卯与层檐共同受力" }],
    chapters: [
      { eyebrow: "风雨桥", title: "桥上有廊，廊中有人", body: "程阳永济桥把桥、廊与亭结合。廊顶遮蔽风雨，桥面供人通行，亭部则让停留与交往自然发生，一座桥因此成为日常生活的延伸。" },
      { eyebrow: "鼓楼", title: "寨心之木", body: "鼓楼以层叠屋檐、木构节点与中心空间形成村寨标识。它既可聚众议事，也与节庆、迎客和歌唱相连。" },
      { eyebrow: "村寨", title: "建筑里的公共秩序", body: "木楼、鼓楼、桥、水系与田地共同组织村寨。观察建筑，不只看构件，也看人如何使用、维护并在其中建立共同生活。" },
    ],
    fieldwork: ["从入口、桥廊、亭部、桥面与水岸五处记录空间", "观察鼓楼周边的聚集、议事与演唱", "采访修缮、消防与日常维护方式", "拍摄榫卯、瓦檐、柱梁与桥碑细节"],
    cards: [{ title: "构件拆解", text: "从柱梁与榫卯理解整体结构。" }, { title: "公共生活", text: "记录桥楼中真正发生的事情。" }, { title: "村寨尺度", text: "让建筑重新回到山水与聚落。" }],
    sources: [sourceLinks.chengyangMct, sourceLinks.dongArchitectureNeac], related: ["song", "field", "weave"],
  },
  field: {
    slug: "field", href: "/field", mark: "行", title: "五日入桂", verse: "从锦纹出发，沿边关山水，入侗寨听歌", tone: "field",
    lead: "五天路线从崇左壮锦访谈出发，第二天走进德天、明仕与花山，第三天转场柳州并整理线索，第四、五天进入三江程阳八寨，分别调研侗族木构建筑与侗族大歌。",
    hero: image.liRiver,
    gallery: [image.liRiverRafts, image.longjiFarmer, image.detian],
    facts: [{ value: "5 天", label: "从崇左经柳州进入三江" }, { value: "5 站", label: "壮锦、边关、转场、木构与侗歌" }, { value: "3 主题", label: "织、构、歌贯穿实践路线" }],
    chapters: [
      { eyebrow: "第 1—2 天 · 崇左", title: "从壮锦访谈走向边关山水", body: "第一天围绕壮锦纹样、织造、文创产业和青年参与开展访谈；第二天走访德天跨国瀑布、明仕田园与花山岩画，观察非遗、民族文化与地方文旅如何相互连接。" },
      { eyebrow: "第 3 天 · 柳州", title: "在转场中整理线索", body: "从崇左转场柳州，集中整理前两天的录音、照片、视频和观察笔记，并形成进入三江之后关于侗族大歌与木构建筑的调研提纲。" },
      { eyebrow: "第 4—5 天 · 三江", title: "先读桥楼，再听大歌", body: "第四天走访程阳永济桥、鼓楼、寨门与街巷，观察侗寨木构空间；第五天访谈歌队、传习人或演出组织者，了解侗族大歌的学习、演唱与传承。" },
    ],
    fieldwork: ["第 1 天｜崇左：访谈驻村书记、壮锦传承人、工坊或合作社成员", "第 2 天｜边关山水：走访德天跨国瀑布、明仕田园与花山岩画", "第 3 天｜柳州中转：整理前两天材料并形成三江调研提纲", "第 4 天｜程阳八寨：调研永济桥、鼓楼、寨门与村寨公共空间", "第 5 天｜三江侗歌：访谈歌队、传习人或演出组织者"],
    cards: [{ title: "崇左 · 壮锦访谈", text: "纹样、织造、文创产业、村集体发展与青年参与。" }, { title: "崇左 · 边关山水", text: "德天、明仕与花山之间的民族文化和文旅融合。" }, { title: "柳州 · 转场复盘", text: "整理访谈与影像，并明确进入三江后的重点问题。" }, { title: "程阳 · 木构空间", text: "风雨桥、鼓楼、寨门与街巷中的公共生活。" }, { title: "三江 · 侗族大歌", text: "学习方式、演唱场合、歌词含义与青年传播。" }],
    sources: [sourceLinks.zhuangIhchina, sourceLinks.detianGx, sourceLinks.huashanUnesco, sourceLinks.chengyangMct, sourceLinks.unescoDong, sourceLinks.dongNeac], related: ["weave", "song", "build"],
  },
};

export const portals = [topics.weave, topics.song, topics.build, topics.field];
