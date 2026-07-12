export type TopicSlug = "weave" | "song" | "build" | "patterns" | "people" | "field";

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
    alt: "壮族织布机的木构框架与经线细节",
    width: 1440,
    height: 1080,
    caption: "织机是工具，也是技法被一代代传递的结构。",
    credit: "lienyuan lee / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:%E5%A3%AF%E6%97%8F%E7%B9%94%E5%B8%83%E6%A9%9F_Weaving_Machines_of_the_Zhuang_People_-_panoramio.jpg",
    license: "CC BY 3.0 · 已等比缩放",
  },
  dongPanorama: {
    src: "/heritage/song/dong-grand-song-liping-panorama-hero.webp",
    alt: "贵州黎平侗族大歌实景展的山水与村寨全景",
    width: 1920,
    height: 416,
    caption: "歌声进入村寨、鼓楼与山水共同构成的空间。",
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
    alt: "身着侗族服饰的歌队在 2014 年 Smithsonian Folklife Festival 演唱",
    width: 1440,
    height: 960,
    caption: "侗族大歌没有乐器伴奏，声音本身构成层次。",
    credit: "S Pakhrin / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Smithsonian_Folklife_Festival_DC_2014_%2814540408791%29.jpg",
    license: "CC BY 2.0 · 已等比缩放",
  },
  dongPerformance3: {
    src: "/heritage/song/dong-grand-song-smithsonian-03.webp",
    alt: "侗族大歌歌队的现场演唱与服饰细节",
    width: 1440,
    height: 960,
    caption: "歌班、歌师与年轻歌者，让曲目在群体中延续。",
    credit: "S Pakhrin / Wikimedia Commons",
    sourceHref: "https://commons.wikimedia.org/wiki/File:Smithsonian_Folklife_Festival_DC_2014_%2814543793725%29.jpg",
    license: "CC BY 2.0 · 已等比缩放",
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
    hero: image.loomHero,
    gallery: [image.brocadeWenshan, image.weavingMachine, image.brocadeMuseum],
    facts: [
      { value: "2006", label: "列入第一批国家级非遗" },
      { value: "Ⅷ-20", label: "国家级非遗项目编号" },
      { value: "50+", label: "官方资料记载的传统图案" },
    ],
    chapters: [
      { eyebrow: "工艺", title: "从线到面", body: "传统壮锦通常以棉纱为经、彩色丝绒为纬。备线、上机、挑花、织造与收边并非机械重复，每一步都依赖织造者对张力、顺序和色彩的判断。" },
      { eyebrow: "纹样", title: "图案有来处", body: "凤纹、花草、回纹与菱形结构在重复中形成节奏。国家民委资料提到民间有“十件壮锦九件凤”的说法，凤纹因此成为理解壮锦意象的重要入口。" },
      { eyebrow: "今天", title: "从生活器物到当代设计", body: "床毯、被面、背带、腰带与服饰装饰曾是壮锦进入日常的方式。今天，纹样也可以被转译为展陈、服装、数字界面和公共教育素材。" },
    ],
    fieldwork: ["固定机位记录一段完整织造流程", "为代表纹样记录名称、寓意、用途与讲述人", "采集线材、染色与色彩搭配样本", "在公开影像前确认织造者与作品授权"],
    cards: [{ title: "纹样索引", text: "把每一枚纹样的出处与讲述补齐。" }, { title: "织造短片", text: "一个动作对应一段清晰影像。" }, { title: "色彩样本", text: "让靛青、铜金、绛红与米白形成系统。" }],
    sources: [sourceLinks.zhuangIhchina, sourceLinks.zhuangNeac], related: ["patterns", "people", "field"],
  },
  song: {
    slug: "song", href: "/song", mark: "歌", title: "众声成寨", verse: "无弦自合，群声如林", tone: "song",
    lead: "侗族大歌是无乐器伴奏、无指挥的多声部民歌。歌师、歌班与村寨空间共同保存曲目，也保存人与自然、历史与伦理的集体记忆。",
    hero: image.dongPerformance1,
    gallery: [image.dongPanorama, image.dongPerformance2, image.dongPerformance3],
    facts: [{ value: "2009", label: "列入 UNESCO 人类非遗代表作名录" }, { value: "众低独高", label: "传统声部组织原则" }, { value: "无伴奏", label: "声音本身构成多声部层次" }],
    chapters: [
      { eyebrow: "声部", title: "把听见变成看见", body: "低声部由多人持续托住，高声部在其上游走。众声并非追求整齐划一，而是在共同倾听中保持各自位置，形成流动而稳定的声部结构。" },
      { eyebrow: "传唱", title: "歌师与歌班", body: "传统上由歌师向歌班教授曲目。正式演唱常发生在鼓楼，也会进入家庭与公共空间；记忆、模仿与长期合唱让音乐在代际之间传递。" },
      { eyebrow: "曲目", title: "自然、故事与共同生活", body: "声音歌、叙事歌、童声歌、踩堂歌与拦路歌对应不同场景。有些作品模仿鸟兽与自然声音，把山林经验带进合唱。" },
    ],
    fieldwork: ["录制完整合唱并标注歌名、人数与声部分配", "同步记录歌师教学与歌班排练", "采集歌词原文、普通话释义与演唱场合", "记录音频公开范围并尊重社区意见"],
    cards: [{ title: "声部图谱", text: "用波形与层线解释多声部关系。" }, { title: "歌师档案", text: "让每段声音拥有讲述者与来路。" }, { title: "村寨音景", text: "把录音放回鼓楼、桥廊与晒坪。" }],
    sources: [sourceLinks.unescoDong, sourceLinks.dongNeac, sourceLinks.dongMct], related: ["people", "build", "field"],
  },
  build: {
    slug: "build", href: "/build", mark: "构", title: "桥楼入云", verse: "檐承风雨，廊接人家", tone: "build",
    lead: "鼓楼与风雨桥不仅是木构技艺的成果，也是侗族村寨的公共空间。桥、廊、亭、檐与水岸相接，容纳通行、休憩、议事、歌唱与迎送。",
    hero: image.chengyangBridge,
    gallery: [image.drumTower, image.village, image.sanjiangTowerWide],
    facts: [{ value: "8 寨", label: "程阳八寨由八个侗寨组成" }, { value: "1912", label: "官方资料记载永济桥始建年份" }, { value: "木构", label: "柱梁、榫卯与层檐共同受力" }],
    chapters: [
      { eyebrow: "风雨桥", title: "桥上有廊，廊中有人", body: "程阳永济桥把桥、廊与亭结合。廊顶遮蔽风雨，桥面供人通行，亭部则让停留与交往自然发生，一座桥因此成为日常生活的延伸。" },
      { eyebrow: "鼓楼", title: "寨心之木", body: "鼓楼以层叠屋檐、木构节点与中心空间形成村寨标识。它既可聚众议事，也与节庆、迎客和歌唱相连。" },
      { eyebrow: "村寨", title: "建筑里的公共秩序", body: "木楼、鼓楼、桥、水系与田地共同组织村寨。观察建筑，不只看构件，也看人如何使用、维护并在其中建立共同生活。" },
    ],
    fieldwork: ["从入口、桥廊、亭部、桥面与水岸五处记录空间", "观察鼓楼周边的聚集、议事与演唱", "采访修缮、消防与日常维护方式", "拍摄榫卯、瓦檐、柱梁与桥碑细节"],
    cards: [{ title: "构件拆解", text: "从柱梁与榫卯理解整体结构。" }, { title: "公共生活", text: "记录桥楼中真正发生的事情。" }, { title: "村寨尺度", text: "让建筑重新回到山水与聚落。" }],
    sources: [sourceLinks.chengyangMct, sourceLinks.dongArchitectureNeac], related: ["song", "field", "patterns"],
  },
  patterns: {
    slug: "patterns", href: "/patterns", mark: "纹", title: "纹样有信", verse: "日月花藤，各有来处", tone: "patterns",
    lead: "纹样不是脱离语境的装饰。把壮锦的几何单元、侗歌的声部线与木构的檐口轮廓并置，才能看见广西多民族文化中反复出现的秩序与节奏。",
    hero: { src: "/motif-panels-v2.png", alt: "由壮锦菱形纹、侗族建筑檐口与水波组成的纹样图谱", width: 1250, height: 1250, caption: "本站视觉图谱：锦纹、声纹与构纹的并置实验。", credit: "听见锦纹里的风雨桥视觉资产", license: "站内原创视觉" },
    gallery: [image.brocadeWenshan, image.drumTower, image.brocadeMuseum],
    facts: [{ value: "锦纹", label: "经纬织成的重复单元" }, { value: "声纹", label: "多声部形成的时间线" }, { value: "构纹", label: "屋檐、桥廊与柱梁的空间线" }],
    chapters: [
      { eyebrow: "锦纹", title: "重复不是复制", body: "菱形、回纹、凤鸟与花草在经纬限制中不断变体。观察一个单元如何旋转、对称、连续，比孤立地给图案贴上寓意更接近它的真实结构。" },
      { eyebrow: "声纹", title: "众声留下时间的线", body: "多声部可以被理解为几条同时发生的时间线：低声部支撑、高声部游走、呼吸与停顿共同决定合唱的形态。" },
      { eyebrow: "构纹", title: "把木构也纳入图谱", body: "鼓楼层檐、风雨桥廊与榫卯节点可以转译为界面边框、转场和交互反馈，但每一次引用都应保留出处与语境。" },
    ],
    fieldwork: ["同一纹样拍摄全貌、局部与织造状态", "记录名称、讲述人、地点与可公开程度", "请当地讲述者校正不确定的图案名称", "将建筑构件与声部线索纳入同一采集表"],
    cards: [{ title: "锦纹", text: "从经纬结构建立索引。" }, { title: "声纹", text: "让时间与呼吸可视。" }, { title: "构纹", text: "把建筑轮廓转成界面语法。" }],
    sources: [sourceLinks.zhuangIhchina, sourceLinks.zhuangNeac, sourceLinks.dongNeac], related: ["weave", "song", "build"],
  },
  people: {
    slug: "people", href: "/people", mark: "人", title: "手艺有名", verse: "一人一艺，一村一传", tone: "people",
    lead: "非遗由具体的人继续完成。织造者、歌师、歌班成员、木匠与返乡青年，都应拥有姓名、声音、工作现场与完整的授权边界。",
    hero: image.dongPerformance1,
    gallery: [image.weavingMachine, image.dongPerformance3, image.village],
    facts: [{ value: "织造者", label: "手势、工具与纹样记忆" }, { value: "歌师", label: "曲目、声部与口传心授" }, { value: "村寨行动者", label: "维护公共空间与日常文化" }],
    chapters: [
      { eyebrow: "织造者", title: "她如何记住一张纹样", body: "人物故事不只罗列荣誉，更记录学艺经历、一次具体织造、最难处理的图案，以及一双手在时间里形成的判断。" },
      { eyebrow: "歌师", title: "一首歌怎样被教会", body: "从排练、声部训练与节庆演唱进入歌师的工作。录音旁边保留讲述，声音才拥有来路，也能看见年轻一代如何加入。" },
      { eyebrow: "共同生活", title: "谁在维护今天的村寨", body: "木匠、村民、社区组织者与返乡青年共同面对修缮、消防、文旅与增收。传承不是单向展示，而是日常选择的集合。" },
    ],
    fieldwork: ["拍摄环境肖像、工作细节与自然声", "采访前确认姓名、照片、录音与公开范围", "用同一套问题追问学习、传授、担忧与希望", "把人物与具体物件、曲目或空间绑定"],
    cards: [{ title: "织造者", text: "从手势进入个人生命史。" }, { title: "歌师", text: "从一首歌进入代际传承。" }, { title: "村寨行动者", text: "从公共事务看文化如何继续。" }],
    sources: [sourceLinks.zhuangIhchina, sourceLinks.unescoDong, sourceLinks.dongArchitectureNeac], related: ["weave", "song", "field"],
  },
  field: {
    slug: "field", href: "/field", mark: "行", title: "入桂有路", verse: "带问而行，循声入寨", tone: "field",
    lead: "从桂林喀斯特、龙脊梯田到三江侗寨与边关瀑布，山水不是背景，而是农业、建筑、歌声与手艺共同生长的条件。",
    hero: image.longji,
    gallery: [image.liRiver, image.detian, image.liRiverRafts],
    facts: [{ value: "4 线", label: "织、歌、构、山水同步采集" }, { value: "5 日", label: "从行前准备到社区回馈" }, { value: "可追溯", label: "每条素材记录地点、讲述人与授权" }],
    chapters: [
      { eyebrow: "桂林与阳朔", title: "峰林沿水展开", body: "南方喀斯特塑造了桂林峰林与漓江水路。行走其中，要观察地貌如何影响村落选址、交通方式与地方叙事。" },
      { eyebrow: "龙脊梯田", title: "沿等高线生长的知识", body: "梯田把坡地、水源、稻作与社区协作编织在一起。联合国粮农组织的全球重要农业文化遗产资料，为理解这种长期适应提供了入口。" },
      { eyebrow: "三江与边关", title: "把素材带回，也把结果送回", body: "在三江记录歌声、桥楼与村寨生活，在德天感受跨境水系。采集结束后，应向当地反馈可公开内容，并继续补全出处与授权。" },
    ],
    fieldwork: ["每日备份照片、视频、录音与采访纪要", "按地点、人物、时间与授权状态命名素材", "每天标记缺图、缺音频与待确认内容", "把阶段成果带回社区进行核对与反馈"],
    cards: [{ title: "Day 1", text: "统一问题、设备、命名与授权流程。" }, { title: "Day 2", text: "进入织造现场，采集经纬与人物。" }, { title: "Day 3–4", text: "在侗寨记录歌声、鼓楼与风雨桥。" }, { title: "Day 5", text: "整理图谱，并向社区反馈初版成果。" }],
    sources: [sourceLinks.unescoKarst, sourceLinks.longjiFao, sourceLinks.detianGx, sourceLinks.chengyangMct], related: ["weave", "song", "build"],
  },
};

export const portals = [topics.weave, topics.song, topics.build, topics.patterns, topics.people, topics.field];
