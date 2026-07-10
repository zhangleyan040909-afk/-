"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";

type LensKey = "weave" | "song" | "build";

const navItems = [
  { label: "三重线索", href: "#threads" },
  { label: "纹样图鉴", href: "#patterns" },
  { label: "行前资料", href: "#library" },
  { label: "人物采访", href: "#people" },
  { label: "实践路线", href: "#route" },
  { label: "成果计划", href: "#actions" },
];

const lenses: Record<
  LensKey,
  {
    mark: string;
    title: string;
    line: string;
    body: string;
    tags: string[];
    detail: string;
  }
> = {
  weave: {
    mark: "织",
    title: "把祝福织进经纬",
    line: "壮锦从图案开始，也从生活开始。",
    body:
      "在壮族织锦里，太阳、铜鼓、花草、回纹与几何结构不只是装饰，它们把祈愿、礼俗、山河和手艺人的经验织成一匹可以被触摸的记忆。",
    tags: ["纹样溯源", "织造工艺", "色彩谱系", "文创转化"],
    detail:
      "行前先建立纹样卡片：名称、形态、寓意、使用场景、采访对象、可拍摄细节。实地回来后，每一张卡片都可以补进照片、录音和口述史。",
  },
  song: {
    mark: "歌",
    title: "让村寨彼此听见",
    line: "侗族大歌用多声部保存共同体的呼吸。",
    body:
      "侗族大歌以多人合唱为核心，常见无指挥、无伴奏的演唱形态。它不只是音乐，更是节庆、交往、教育和村寨情感的公共语言。",
    tags: ["歌师访谈", "声部采录", "节庆场景", "青年传唱"],
    detail:
      "行前准备一份声音档案模板：歌曲名称、演唱场景、声部结构、歌师讲述、年轻人学习情况。现场采录后可做成可听见的非遗地图。",
  },
  build: {
    mark: "构",
    title: "在桥与鼓楼间行走",
    line: "风雨桥与鼓楼托起侗寨的公共生活。",
    body:
      "风雨桥把桥、廊、亭和休憩空间连在一起；鼓楼则是聚会、议事、歌唱与节庆的重要场所。建筑在这里不是背景，而是生活本身。",
    tags: ["桥廊构件", "鼓楼空间", "村寨路线", "驻村叙事"],
    detail:
      "行前可先做空间观察表：桥连接了谁，鼓楼聚集了谁，公共空间如何进入文旅、研学、治理和村民日常。",
  },
};

const patterns = [
  {
    label: "太阳纹",
    title: "向光而生",
    motif: "motif-a",
    text: "适合作为首页精神母题：光、丰收、生命循环与青年实践的出发。",
    story: "拍摄时可寻找织物中心纹、边饰纹和色彩对比，记录传承人如何解释这类图案。",
  },
  {
    label: "铜鼓纹",
    title: "礼乐与族群记忆",
    motif: "motif-b",
    text: "铜鼓意象常与礼俗、节庆和族群记忆相连，适合做深度图案故事。",
    story: "采访可追问：图案来自哪里，过去用在什么场合，今天还会不会被年轻人选择。",
  },
  {
    label: "花草藤蔓纹",
    title: "山野长成经纬",
    motif: "motif-c",
    text: "把山花、藤蔓、河谷和农事经验转译为连续的纹样节奏。",
    story: "适合补充植物、染色、村寨生态和女性手艺经验的素材。",
  },
  {
    label: "几何回纹",
    title: "秩序与守护",
    motif: "motif-d",
    text: "重复、对称、回环构成壮锦的视觉秩序，也适合做互动式纹样拼图。",
    story: "后续可以做鼠标悬停拼合动画，让观众看见纹样如何从单元生长为整片织物。",
  },
  {
    label: "声部纹理",
    title: "把歌声画出来",
    motif: "motif-b",
    text: "用线条和节奏可视化侗族大歌的高低声部，让“听见”变成“看见”。",
    story: "实地采录后可以把音频波形、歌词译注和歌师讲述并列呈现。",
  },
  {
    label: "桥廊构件",
    title: "木构里的共同体",
    motif: "motif-c",
    text: "廊、亭、屋檐、榫卯和桥面构成风雨桥的行走经验。",
    story: "可拍摄屋檐、柱梁、桥面、桥头空间，记录它如何连接村寨生活。",
  },
];

const library = [
  {
    title: "壮锦",
    subtitle: "一匹锦里的图案、色彩与生活",
    text:
      "壮锦是壮族传统织锦艺术，常以鲜明色彩和几何化纹样见长。行前资料页先放入历史、图案、用途和传承现状，实地后再替换为团队自己的照片与访谈。",
  },
  {
    title: "侗族大歌",
    subtitle: "无伴奏多声部的村寨歌唱",
    text:
      "侗族大歌被广泛认识为侗族代表性音乐传统之一，合唱、声部、歌师和村寨场景是采录重点。页面后续可接入音频播放器与歌词注释。",
  },
  {
    title: "程阳风雨桥",
    subtitle: "桥、廊、亭与村寨交通",
    text:
      "程阳风雨桥位于广西三江侗族自治县，是理解侗族木构、桥梁空间和村寨旅游的重要入口。行前可先设置拍摄清单和空间观察问题。",
  },
  {
    title: "侗寨鼓楼",
    subtitle: "歌声与议事聚拢的地方",
    text:
      "鼓楼常被视作侗寨公共生活的核心空间之一，适合从建筑结构、节庆活动、老人讲述和青年参与四个角度记录。",
  },
];

const people = [
  {
    role: "壮锦织造传承人",
    title: "她如何记住一张纹样",
    brief: "记录学艺经历、织机细节、代表作品、订单变化和对年轻人的期待。",
    ask: ["这张纹样叫什么？", "最难织的是哪一步？", "年轻人愿意学吗？"],
  },
  {
    role: "侗族大歌歌师",
    title: "一首歌怎样被教会",
    brief: "记录歌队排练、声部训练、节庆演唱和歌师对传承方式的理解。",
    ask: ["这首歌在什么场合唱？", "声部怎么分？", "孩子们现在怎么学？"],
  },
  {
    role: "驻村书记",
    title: "文化怎样变成村里的新机会",
    brief: "关注非遗资源与产业、研学、文旅、电商、村民增收之间的真实关系。",
    ask: ["村里最想解决什么问题？", "非遗如何带来收入？", "青年团队能帮什么？"],
  },
];

const route = [
  {
    day: "01",
    place: "南宁 / 行前工作坊",
    title: "把问题带到现场",
    text: "统一采访提纲、素材命名、拍摄规范；提前分工：纹样组、声音组、建筑组、人物组。",
  },
  {
    day: "02",
    place: "壮锦工坊 / 合作社",
    title: "从织机进入图案",
    text: "采集织造步骤、色线、工具、纹样含义和传承人口述，形成首批纹样卡。",
  },
  {
    day: "03",
    place: "侗族村寨",
    title: "听见多声部的日常",
    text: "采录侗族大歌，记录歌师、歌队、学唱者与村寨公共生活。",
  },
  {
    day: "04",
    place: "风雨桥 / 鼓楼",
    title: "测绘一座村寨的公共空间",
    text: "拍摄桥廊、鼓楼、村道和聚会场景，补充驻村书记与村干部访谈。",
  },
  {
    day: "05",
    place: "共创反馈",
    title: "把资料变成可传播成果",
    text: "整理图鉴样张、短视频脚本、课程包结构和网站更新清单，形成可持续行动计划。",
  },
];

const actions = [
  "壮锦纹样数字图鉴",
  "侗族大歌声音档案",
  "风雨桥与鼓楼影像库",
  "传承人与驻村书记人物志",
  "非遗进校园微课程",
  "青年共创文创样品",
];

const sources = [
  { label: "UNESCO：Dong Grand Song", href: "https://ich.unesco.org/en/RL/dong-grand-song-00202" },
  { label: "Chengyang Bridge", href: "https://en.wikipedia.org/wiki/Chengyang_Bridge" },
  { label: "Zhuang customs and culture", href: "https://en.wikipedia.org/wiki/Zhuang_customs_and_culture" },
];

export default function Home() {
  const [activeLens, setActiveLens] = useState<LensKey>("weave");
  const [activePattern, setActivePattern] = useState(0);
  const [activeStop, setActiveStop] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.16 },
    );

    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });

    return () => {
      revealObserver.disconnect();
      window.removeEventListener("scroll", updateProgress);
    };
  }, []);

  const lens = useMemo(() => lenses[activeLens], [activeLens]);
  const selectedPattern = patterns[activePattern];
  const selectedStop = route[activeStop];

  return (
    <main
      className="site-shell"
      style={{ "--scroll-progress": `${scrollProgress}%` } as CSSProperties}
    >
      <div className="scroll-meter" aria-hidden="true" />

      <header className="topbar">
        <a className="brand-lockup" href="#top" aria-label="返回首页">
          <span className="seal">织歌构</span>
          <span>锦纹里的风雨桥</span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <section id="top" className="hero-section">
        <div className="hero-poster reveal is-visible">
          <div className="hero-copy-block">
            <p className="eyebrow">广西民族非遗暑期社会实践团</p>
            <h1>织、歌、构：听见锦纹里的风雨桥</h1>
            <p>
              从壮锦纹样走进侗乡歌声，从织机、鼓楼到风雨桥，提前建立一座可浏览、可采集、可更新的民族非遗数字展陈。
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#threads">
                开始浏览
              </a>
              <a className="ghost-action" href="#library">
                查看行前资料
              </a>
            </div>
          </div>
        </div>
        <div className="quick-strip reveal is-visible" aria-label="站点内容概览">
          <span>壮锦纹样</span>
          <span>侗族大歌</span>
          <span>风雨桥</span>
          <span>鼓楼</span>
          <span>传承人</span>
          <span>驻村书记</span>
        </div>
      </section>

      <section id="threads" className="section threads-section">
        <div className="section-heading reveal">
          <p className="eyebrow">Three Threads</p>
          <h2>先看见纹样，再听见歌声，最后走进桥与鼓楼</h2>
          <p>
            这不是一份静态介绍，而是一条可行走的线索：纹样让文化可视，歌声让村寨可听，木构空间让非遗回到生活现场。
          </p>
        </div>

        <div className="thread-picker reveal" role="tablist" aria-label="三重线索">
          {Object.entries(lenses).map(([key, item]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeLens === key}
              className={`thread-card ${key} ${activeLens === key ? "is-active" : ""}`}
              onClick={() => setActiveLens(key as LensKey)}
            >
              <span className="thread-mark">{item.mark}</span>
              <span className="thread-title">{item.title}</span>
              <span className="thread-line">{item.line}</span>
              <span className="motif-pieces" aria-hidden="true">
                {Array.from({ length: 9 }).map((_, index) => (
                  <i key={index} />
                ))}
              </span>
            </button>
          ))}
        </div>

        <article className={`thread-detail reveal ${activeLens}`}>
          <div className="detail-copy">
            <p className="eyebrow">{lens.mark} / 线索展开</p>
            <h3>{lens.title}</h3>
            <p>{lens.body}</p>
            <p>{lens.detail}</p>
          </div>
          <div className="detail-tags">
            {lens.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </article>
      </section>

      <section id="patterns" className="section pattern-section">
        <div className="section-heading reveal">
          <p className="eyebrow">Pattern Atlas</p>
          <h2>把纹样、声部和木构做成可以点击的图鉴</h2>
          <p>
            行前先放入可用的图鉴结构，实地采集后每张卡片都能继续补充照片、采访摘录、音频和地点坐标。
          </p>
        </div>

        <div className="pattern-layout">
          <div className="pattern-grid" role="list">
            {patterns.map((card, index) => (
              <button
                className={`pattern-card reveal ${card.motif} ${
                  activePattern === index ? "is-active" : ""
                }`}
                key={card.label}
                type="button"
                onClick={() => setActivePattern(index)}
              >
                <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="pattern-label">{card.label}</span>
                <strong>{card.title}</strong>
                <span className="pattern-text">{card.text}</span>
              </button>
            ))}
          </div>

          <article className={`pattern-focus reveal ${selectedPattern.motif}`}>
            <p>{selectedPattern.label}</p>
            <h3>{selectedPattern.title}</h3>
            <span>{selectedPattern.story}</span>
          </article>
        </div>
      </section>

      <section id="library" className="section library-section">
        <div className="section-heading reveal">
          <p className="eyebrow">Before Fieldwork</p>
          <h2>行前就能浏览的资料库</h2>
          <p>
            先用公开资料搭好“可用版本”，等团队抵达广西后，再把现场影像、录音、采访和手记逐步替换进去。
          </p>
        </div>

        <div className="library-grid">
          {library.map((item, index) => (
            <article className={`library-card reveal motif-${(index % 4) + 1}`} key={item.title}>
              <span>{item.title}</span>
              <h3>{item.subtitle}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="people" className="section people-section">
        <div className="section-heading reveal">
          <p className="eyebrow">Oral History</p>
          <h2>人物故事先设计采访入口，现场回来就能填充</h2>
          <p>
            传承人、歌师、驻村书记和合作社负责人，都不只是“被介绍的人”，而是这次实践能否落地的关键。
          </p>
        </div>

        <div className="people-rail">
          {people.map((person) => (
            <article className="person-card reveal" key={person.role}>
              <span>{person.role}</span>
              <h3>{person.title}</h3>
              <p>{person.brief}</p>
              <div>
                {person.ask.map((question) => (
                  <em key={question}>{question}</em>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="route" className="section route-section">
        <div className="section-heading reveal">
          <p className="eyebrow">Field Route</p>
          <h2>五天路线做成一张可展开的实践地图</h2>
          <p>
            路线不只是行程安排，也是一套采集方法：每一天都对应一批素材、一组问题和一类成果。
          </p>
        </div>

        <div className="route-map reveal">
          <div className="route-nodes" role="tablist" aria-label="五天实践路线">
            {route.map((item, index) => (
              <button
                type="button"
                key={item.day}
                className={activeStop === index ? "is-active" : ""}
                onClick={() => setActiveStop(index)}
              >
                <span>{item.day}</span>
                <strong>{item.place}</strong>
              </button>
            ))}
          </div>
          <article className="route-detail">
            <span>{selectedStop.place}</span>
            <h3>{selectedStop.title}</h3>
            <p>{selectedStop.text}</p>
          </article>
        </div>
      </section>

      <section id="actions" className="section action-section">
        <div className="action-panel reveal">
          <div>
            <p className="eyebrow">Outputs</p>
            <h2>让实践最后留下能继续使用的成果</h2>
            <p>
              每一项成果都能对应网站里的一个栏目：图鉴可展示，声音可播放，影像可浏览，人物可阅读，课程可下载，文创可共创。
            </p>
          </div>
          <div className="action-list">
            {actions.map((action) => (
              <span key={action}>{action}</span>
            ))}
          </div>
        </div>
        <div className="source-line reveal">
          <span>行前资料参考</span>
          {sources.map((source) => (
            <a key={source.href} href={source.href} target="_blank" rel="noreferrer">
              {source.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
