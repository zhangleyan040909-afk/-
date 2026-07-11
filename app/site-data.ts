export type TopicSlug = "weave" | "song" | "build" | "patterns" | "people" | "field";

export type SourceLink = {
  label: string;
  href: string;
};

export type Topic = {
  slug: TopicSlug;
  href: string;
  mark: string;
  title: string;
  verse: string;
  lead: string;
  tone: string;
  artFocus: string;
  chapters: {
    eyebrow: string;
    title: string;
    body: string;
  }[];
  fieldwork: string[];
  cards: {
    title: string;
    text: string;
  }[];
  sources: SourceLink[];
};

export const sourceLinks = {
  ihchina: {
    label: "中国非物质文化遗产网·中国非物质文化遗产数字博物馆",
    href: "https://www.ihchina.cn/",
  },
  unescoDong: {
    label: "UNESCO Intangible Cultural Heritage: Dong Grand Song",
    href: "https://ich.unesco.org/en/RL/dong-grand-song-00202",
  },
  chinaBridge: {
    label: "中国网：广西三江程阳风雨桥",
    href: "http://www.china.com.cn/chinese/TR-c/147496.htm",
  },
  chengyang: {
    label: "Chengyang Bridge 资料条目",
    href: "https://en.wikipedia.org/wiki/Chengyang_Bridge",
  },
};

export const topics: Record<TopicSlug, Topic> = {
  weave: {
    slug: "weave",
    href: "/weave",
    mark: "织",
    title: "经纬藏山",
    verse: "一梭过岭，万彩归锦",
    lead:
      "壮锦以经纬成纹，把花草、太阳、铜鼓、鸟兽与几何秩序织进日常器物。行前页面先建立工艺、纹样、色彩、用途四条线索，实地后补入织造者口述与现场影像。",
    tone: "tone-weave",
    artFocus: "left center",
    chapters: [
      {
        eyebrow: "工艺",
        title: "从线到面",
        body:
          "页面把备线、上机、挑花、织造、收边拆为可浏览的流程。观众先看懂一匹锦怎样成形，采访时再追问每一步的手感、耗时和经验判断。",
      },
      {
        eyebrow: "纹样",
        title: "图案有来处",
        body:
          "太阳纹、铜鼓纹、花卉藤蔓、回纹与菱形结构可先做成图谱卡。每张卡留出“名称、寓意、常见用途、讲述人、采集地点”五个栏位。",
      },
      {
        eyebrow: "转译",
        title: "从手艺到公共阅读",
        body:
          "网站不只陈列成品，也记录织机、线团、手势与讲述。后续可把纹样拆成网页动效、研学卡片和文创底纹，让传统图案进入当代使用场景。",
      },
    ],
    fieldwork: [
      "拍摄织机全景、梭子与挑花细节，固定机位记录一段完整织造。",
      "采访传承人：纹样名称如何记忆，哪些图案最难织，年轻人最常问什么。",
      "采集颜色样本，记录线材来源、染色经验与常见配色。",
      "请受访者为三至五个代表纹样讲述来历，形成第一批口述图谱。",
    ],
    cards: [
      { title: "纹样索引", text: "以名称、形态、寓意、使用场景建档，方便后续检索。" },
      { title: "织造短片", text: "每段视频只讲清一个动作，适合做成行前微课。" },
      { title: "色彩样本", text: "提取靛青、铜金、绛红、米白等主色，统一网页视觉。" },
    ],
    sources: [sourceLinks.ihchina],
  },
  song: {
    slug: "song",
    href: "/song",
    mark: "歌",
    title: "众声成寨",
    verse: "无弦自合，群声如林",
    lead:
      "侗族大歌以多声部合唱见长，歌声进入礼俗、节庆、交往和教育。页面先为声部、歌师、歌队、场景建档，实地后接入录音、歌词注释和访谈。",
    tone: "tone-song",
    artFocus: "center center",
    chapters: [
      {
        eyebrow: "声部",
        title: "把听见变成看见",
        body:
          "用线束、波纹和层叠色带表现高低声部，让观众在播放音频之前先理解“多声部”不是抽象概念，而是多人共同呼吸的秩序。",
      },
      {
        eyebrow: "传唱",
        title: "歌师与年轻人",
        body:
          "页面为歌师、歌队和学唱者分别建立访谈入口，关注一首歌如何学、如何记、何时唱，以及今天的村寨怎样继续组织歌声。",
      },
      {
        eyebrow: "场景",
        title: "歌声回到村寨",
        body:
          "侗族大歌常与节庆、礼俗、迎客、聚会相连。网站可把每段录音绑定时间、地点和讲述人，形成可播放的非遗地图。",
      },
    ],
    fieldwork: [
      "录制一段完整合唱，并同步记录演唱场景、歌名、人数、声部分配。",
      "给歌师拍摄肖像与教学细节，记录口传心授的方法。",
      "采集歌词原文、普通话释义和演唱场合说明。",
      "观察年轻人参与方式：练习频率、学习动机、线上传播习惯。",
    ],
    cards: [
      { title: "声部图谱", text: "把音频波形转为可视化曲线，配合歌词逐句呈现。" },
      { title: "歌师档案", text: "以人物小传、代表曲目、教学方式构成传承人页面。" },
      { title: "村寨音景", text: "将录音与鼓楼、晒坪、桥廊等空间节点关联。" },
    ],
    sources: [sourceLinks.unescoDong, sourceLinks.ihchina],
  },
  build: {
    slug: "build",
    href: "/build",
    mark: "构",
    title: "桥楼入云",
    verse: "檐承风雨，廊接人家",
    lead:
      "风雨桥与鼓楼是侗族村寨公共生活的重要空间。桥、廊、亭、檐与水岸相接，构成行走、休憩、议事、歌唱和迎送宾客的地方。",
    tone: "tone-build",
    artFocus: "right center",
    chapters: [
      {
        eyebrow: "风雨桥",
        title: "桥上有廊，廊中有人",
        body:
          "程阳风雨桥常被用作理解侗族廊桥的入口。资料显示它位于广西三江，桥、廊、亭结合，既承担交通，也容纳停留与交往。",
      },
      {
        eyebrow: "鼓楼",
        title: "寨心之木",
        body:
          "鼓楼以层叠屋檐、木构节点和中心空间形成村寨标识。页面以“屋檐、柱梁、鼓、晒坪、歌声”拆解它的公共功能。",
      },
      {
        eyebrow: "空间",
        title: "建筑里看治理",
        body:
          "采访驻村书记时，可从桥楼空间进入村寨发展：旅游、研学、消防、修缮、公共活动和村民增收如何彼此牵连。",
      },
    ],
    fieldwork: [
      "沿桥从入口、桥廊、亭部、桥面、水岸五处拍摄，记录人流与停留方式。",
      "测绘鼓楼周边空间：谁在这里聚集，何时唱歌，节庆如何展开。",
      "采访村干部：风雨桥、鼓楼维护资金从何而来，文旅发展怎样平衡日常生活。",
      "收集木构纹饰、榫卯、瓦檐、桥碑等细节，转化为网页交互动效。",
    ],
    cards: [
      { title: "构件拆解", text: "把屋檐、柱梁、桥廊、亭部做成可悬停的结构图。" },
      { title: "公共生活", text: "记录桥楼中发生的交往、休憩、歌唱与议事。" },
      { title: "驻村叙事", text: "把村干部的治理经验做成可阅读的人物故事。" },
    ],
    sources: [sourceLinks.chinaBridge, sourceLinks.chengyang],
  },
  patterns: {
    slug: "patterns",
    href: "/patterns",
    mark: "纹",
    title: "纹样有信",
    verse: "日月花藤，各有来处",
    lead:
      "图谱页把壮锦纹样、侗歌声部和木构部件放在同一套视觉语言里。每一枚图案都保留出处、讲述人和后续更新位置。",
    tone: "tone-patterns",
    artFocus: "left center",
    chapters: [
      {
        eyebrow: "太阳纹",
        title: "向光而生",
        body:
          "可作为首页精神母题：光明、丰收、生命循环。页面用放射线与菱形单位表现从中心向四方生长的秩序。",
      },
      {
        eyebrow: "铜鼓纹",
        title: "礼乐与族群记忆",
        body:
          "铜鼓意象常与礼俗、节庆和历史记忆相连。后续可用采访回答补充“过去用于何处、今天如何被重新选择”。",
      },
      {
        eyebrow: "桥廊纹",
        title: "把木构也纳入图谱",
        body:
          "侗族建筑的屋檐、桥廊、柱梁和鼓楼轮廓可以被抽象为边框、按钮和页面转场，让建筑不只出现在照片里。",
      },
    ],
    fieldwork: [
      "每见一类纹样，拍摄正面、局部、织造中的状态三张图。",
      "用同一张表记录名称、寓意、讲述人、地点、可公开程度。",
      "请受访者为不确定图案校名，避免把外部资料的解释直接套用到现场。",
      "采集桥楼构件，把屋檐曲线、柱梁比例转成网页图形资产。",
    ],
    cards: [
      { title: "锦纹", text: "太阳、铜鼓、花藤、回纹、菱形，先建基础索引。" },
      { title: "声纹", text: "将侗歌高低声部转成可视线条，连接音频档案。" },
      { title: "构纹", text: "风雨桥和鼓楼轮廓进入按钮、边框和页面转场。" },
    ],
    sources: [sourceLinks.ihchina, sourceLinks.unescoDong, sourceLinks.chinaBridge],
  },
  people: {
    slug: "people",
    href: "/people",
    mark: "人",
    title: "手艺有名",
    verse: "一人一艺，一村一传",
    lead:
      "传承人、歌师、合作社负责人、驻村书记和返乡青年都应有姓名、声音和处境。人物页先做采访框架，实地后变成可阅读的口述档案。",
    tone: "tone-people",
    artFocus: "center center",
    chapters: [
      {
        eyebrow: "传承人",
        title: "她如何记住一张纹样",
        body:
          "记录学艺经历、代表作品、织造难点和对年轻人的期待。人物故事不只写荣誉，更写具体的手、时间和选择。",
      },
      {
        eyebrow: "歌师",
        title: "一首歌怎样被教会",
        body:
          "关注歌队排练、声部训练、节庆演唱和孩子们的学习方式。录音旁边配上歌师讲述，声音才有来路。",
      },
      {
        eyebrow: "驻村书记",
        title: "文化怎样进入村里的新机会",
        body:
          "把非遗与产业、研学、文旅、电商、村民增收放在同一个问题里问，呈现基层行动者怎样把资源变成公共收益。",
      },
    ],
    fieldwork: [
      "每位受访者拍摄环境肖像、工作细节和一段自然声。",
      "采访前给出公开授权说明，确认姓名、职务、照片和录音使用范围。",
      "用同一套问题追问“从哪里学来、现在怎样传、最担心什么、最希望什么”。",
      "把每位人物与一个具体物件或场景绑定，避免空泛介绍。",
    ],
    cards: [
      { title: "织造者", text: "从手势、工具、纹样记忆进入个人生命史。" },
      { title: "歌师", text: "从声部、教学、歌队组织进入侗歌传承。" },
      { title: "驻村人", text: "从公共治理和产业选择进入乡村行动。" },
    ],
    sources: [sourceLinks.ihchina, sourceLinks.unescoDong],
  },
  field: {
    slug: "field",
    href: "/field",
    mark: "行",
    title: "入桂有路",
    verse: "五日入村，带问而行",
    lead:
      "五天行程不只排时间，也排采集方法。每天对应一组对象、一批素材、一条成果线，回来后即可更新网站、课程包和实践报告。",
    tone: "tone-field",
    artFocus: "right center",
    chapters: [
      {
        eyebrow: "第一日",
        title: "把问题带到现场",
        body:
          "抵达后统一采访提纲、素材命名、授权表和分工。纹样、声音、建筑、人物四组同步启动。",
      },
      {
        eyebrow: "第二至四日",
        title: "织、歌、构分别深挖",
        body:
          "在壮锦工坊采集织造流程，在侗族村寨采录大歌，在风雨桥与鼓楼观察公共空间，并穿插驻村书记访谈。",
      },
      {
        eyebrow: "第五日",
        title: "共创与回馈",
        body:
          "整理初版图谱、短视频脚本、人物小传和网站更新清单，向当地反馈可公开内容，确认后续补充方式。",
      },
    ],
    fieldwork: [
      "每日结束后备份照片、音频、视频与采访纪要，按地点和人物命名。",
      "为每条素材标注公开状态：可公开、需确认、仅内部使用。",
      "每天更新网站草稿清单，记录缺图、缺音频、缺人物授权的部分。",
      "把最终成果分为网站、微课、短视频、报告、文创样品五类。",
    ],
    cards: [
      { title: "Day 1", text: "南宁集合与行前工作坊，统一问题、表格、设备和授权流程。" },
      { title: "Day 2", text: "壮锦一线地，采集织造、纹样、传承人和工坊运营故事。" },
      { title: "Day 3-4", text: "侗族村寨，采录大歌、观察鼓楼风雨桥并采访驻村书记。" },
      { title: "Day 5", text: "共创反馈，形成网站更新包和后续传播计划。" },
    ],
    sources: [sourceLinks.ihchina, sourceLinks.unescoDong, sourceLinks.chinaBridge],
  },
};

export const portals = [
  topics.weave,
  topics.song,
  topics.build,
  topics.patterns,
  topics.people,
  topics.field,
];
