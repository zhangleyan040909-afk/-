"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";

type LensKey = "weave" | "song" | "build";

const navItems = [
  { label: "策展主线", href: "#thesis" },
  { label: "锦纹图鉴", href: "#patterns" },
  { label: "人物故事", href: "#people" },
  { label: "实践地图", href: "#route" },
  { label: "行动计划", href: "#actions" },
];

const lenses: Record<
  LensKey,
  {
    title: string;
    subtitle: string;
    body: string;
    points: string[];
    stat: string;
    statLabel: string;
  }
> = {
  weave: {
    title: "织：壮锦把山河织成纹样",
    subtitle: "从一根线到一匹锦，记录纹样如何承载祝福、迁徙、礼俗与当代产业。",
    body:
      "壮锦不是静止的装饰。它把太阳、铜鼓、花草、河流和村寨记忆织进经纬，也把传承人的手艺、合作社的订单、青年人的数字化整理连接起来。",
    points: ["纹样溯源", "织造工艺", "传承人口述", "文创转化"],
    stat: "24",
    statLabel: "计划整理纹样卡",
  },
  song: {
    title: "歌：侗族大歌让村寨彼此听见",
    subtitle: "把无伴奏、多声部的歌声做成可聆听、可理解、可传播的声音档案。",
    body:
      "侗族大歌来自村寨共同体。我们会记录歌师、歌队和年轻学唱者的故事，也记录一首歌从节庆、劳作到研学课堂的传播路径。",
    points: ["大歌采录", "歌师访谈", "声部图谱", "青年传唱"],
    stat: "12",
    statLabel: "计划采集音视频",
  },
  build: {
    title: "构：风雨桥与鼓楼托起公共生活",
    subtitle: "从木构空间进入侗寨，理解交通、议事、礼俗、审美如何在建筑中相遇。",
    body:
      "风雨桥连接两岸，也连接人情；鼓楼聚拢歌声，也聚拢村寨秩序。建筑不是背景，而是非遗发生的场所和乡村治理的舞台。",
    points: ["桥梁影像", "鼓楼观察", "空间叙事", "驻村访谈"],
    stat: "5",
    statLabel: "实践核心点位",
  },
};

const patternCards = [
  {
    label: "太阳纹",
    title: "向光而生",
    tone: "gold",
    text: "象征光明、丰收与生命循环，适合作为网站的精神母题。",
  },
  {
    label: "铜鼓纹",
    title: "礼乐与族群记忆",
    tone: "red",
    text: "连接壮族礼俗、节庆和历史记忆，可展开为图案源流专题。",
  },
  {
    label: "花卉藤蔓纹",
    title: "自然的经纬",
    tone: "green",
    text: "把山野、河谷、花草转译为连续纹样，呈现生活审美。",
  },
  {
    label: "几何回纹",
    title: "秩序与守护",
    tone: "blue",
    text: "重复、对称、转折形成视觉节奏，适合做交互式纹样库。",
  },
  {
    label: "声部纹理",
    title: "把歌声可视化",
    tone: "ink",
    text: "用线条呈现侗族大歌的多声部层次，连接声音与图案。",
  },
  {
    label: "桥廊构件",
    title: "木构里的共同体",
    tone: "wood",
    text: "将风雨桥的廊、亭、榫卯和行走经验转化为空间档案。",
  },
];

const people = [
  {
    role: "壮锦织造传承人",
    title: "一双手如何保存一条纹样谱系",
    quote: "我们不只记录作品，也记录她如何学会、如何坚持、如何把技艺交给下一代。",
  },
  {
    role: "侗族大歌歌师",
    title: "一首歌怎样从鼓楼传到课堂",
    quote: "把歌队排练、节庆演唱和年轻人学唱的过程做成可聆听的口述史。",
  },
  {
    role: "驻村书记与乡土行动者",
    title: "一座村寨如何把文化变成行动",
    quote: "关注产业、研学、文旅、电商和村民增收，让非遗故事落到现实改变。",
  },
];

const route = [
  {
    day: "01",
    place: "南宁集结",
    title: "建立问题意识",
    text: "梳理壮锦与侗族非遗的调研问题，形成采访提纲、影像清单和网站素材表。",
  },
  {
    day: "02",
    place: "壮锦一线",
    title: "从织机进入纹样",
    text: "走访织造基地、合作社或工坊，采集纹样、织造流程、传承人口述与产业现状。",
  },
  {
    day: "03",
    place: "侗族村寨",
    title: "听见多声部的村寨",
    text: "采录侗族大歌，记录歌师、歌队、年轻传唱者与村寨公共生活。",
  },
  {
    day: "04",
    place: "风雨桥与鼓楼",
    title: "测绘公共空间",
    text: "用照片、短视频、访谈和手绘记录桥、楼、寨之间的交通、礼俗和治理关系。",
  },
  {
    day: "05",
    place: "共创回访",
    title: "把调研转化为行动",
    text: "完成数字档案首批内容，形成课程包、图鉴样张、采访短片和青年行动倡议。",
  },
];

const actions = [
  "壮锦纹样数字图鉴",
  "侗族大歌音频档案",
  "风雨桥与鼓楼影像库",
  "传承人与驻村书记人物志",
  "非遗进校园微课程",
  "青年共创文创样品",
];

export default function Home() {
  const [activeLens, setActiveLens] = useState<LensKey>("weave");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.18 },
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

  return (
    <main
      className="site-shell"
      style={{ "--scroll-progress": `${scrollProgress}%` } as CSSProperties}
    >
      <div className="scroll-meter" aria-hidden="true" />

      <header className="topbar">
        <a className="brand-mark" href="#top" aria-label="返回首页">
          <span>织</span>
          <span>歌</span>
          <span>构</span>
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
        <div className="hero-bg" aria-hidden="true" />
        <div className="hero-thread thread-one" aria-hidden="true" />
        <div className="hero-thread thread-two" aria-hidden="true" />
        <div className="hero-content reveal is-visible">
          <p className="eyebrow">广西民族非遗青年实践档案</p>
          <h1>织、歌、构：锦纹里的风雨桥</h1>
          <p className="hero-copy">
            从壮锦纹样走向侗乡歌声，从织机、鼓楼到风雨桥，记录那些仍在村寨生活中生长的技艺、人物与行动。
          </p>
          <div className="hero-actions">
            <a className="primary-action" href="#thesis">
              进入实践主线
            </a>
            <a className="ghost-action" href="#actions">
              查看行动计划
            </a>
          </div>
        </div>
        <div className="hero-panel reveal is-visible" aria-label="实践关键词">
          <span>壮锦纹样</span>
          <span>侗族大歌</span>
          <span>风雨桥</span>
          <span>鼓楼</span>
          <span>驻村书记</span>
          <span>青年行动</span>
        </div>
      </section>

      <section id="thesis" className="section thesis-section">
        <div className="section-heading reveal">
          <p className="eyebrow">Curatorial Thesis</p>
          <h2>让非遗从“被看见”走向“被理解、被记录、被行动”</h2>
          <p>
            网站以“织、歌、构”为三条入口：壮锦承载图案与工艺，侗族大歌承载声音与共同体，风雨桥与鼓楼承载空间与乡土秩序。
          </p>
        </div>

        <div className="lens-board reveal">
          <div className="lens-tabs" role="tablist" aria-label="三条实践主线">
            {Object.entries(lenses).map(([key, item]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={activeLens === key}
                className={activeLens === key ? "is-active" : ""}
                onClick={() => setActiveLens(key as LensKey)}
              >
                {item.title.slice(0, 1)}
                <span>{item.title.slice(2)}</span>
              </button>
            ))}
          </div>
          <article className={`lens-card ${activeLens}`}>
            <div>
              <p className="lens-kicker">{lens.subtitle}</p>
              <h3>{lens.title}</h3>
              <p>{lens.body}</p>
            </div>
            <div className="lens-meta">
              <div className="lens-stat">
                <strong>{lens.stat}</strong>
                <span>{lens.statLabel}</span>
              </div>
              <ul>
                {lens.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section id="patterns" className="section pattern-section">
        <div className="section-heading reveal">
          <p className="eyebrow">Pattern Atlas</p>
          <h2>锦纹、歌声与木构，共同成为可检索的非遗图鉴</h2>
          <p>
            每一张卡片都可以继续扩展为独立档案：图像、释义、传说、采访摘录、地点和行动建议。
          </p>
        </div>

        <div className="pattern-grid">
          {patternCards.map((card, index) => (
            <article className={`pattern-card reveal tone-${card.tone}`} key={card.label}>
              <div className="pattern-medallion" aria-hidden="true">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <p>{card.label}</p>
              <h3>{card.title}</h3>
              <span>{card.text}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="people" className="section people-section">
        <div className="section-heading reveal">
          <p className="eyebrow">People Archive</p>
          <h2>传承人、歌师、驻村书记，都应该拥有自己的故事页</h2>
          <p>
            网站不只介绍非遗名词，也要让观众记住具体的人：谁在织，谁在唱，谁在守桥，谁在把文化资源变成村寨发展的新机会。
          </p>
        </div>

        <div className="people-rail">
          {people.map((person) => (
            <article className="person-card reveal" key={person.role}>
              <p>{person.role}</p>
              <h3>{person.title}</h3>
              <blockquote>{person.quote}</blockquote>
            </article>
          ))}
        </div>
      </section>

      <section id="route" className="section route-section">
        <div className="section-heading reveal">
          <p className="eyebrow">Field Route</p>
          <h2>从织机到鼓楼，从桥上行走到村中访谈</h2>
          <p>
            实践路线会被沉淀成地图、时间轴和素材档案，方便后续申报、答辩、展示和持续更新。
          </p>
        </div>

        <div className="route-timeline">
          {route.map((item) => (
            <article className="route-item reveal" key={item.day}>
              <div className="route-day">{item.day}</div>
              <div>
                <p>{item.place}</p>
                <h3>{item.title}</h3>
                <span>{item.text}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="actions" className="section action-section">
        <div className="action-panel reveal">
          <div>
            <p className="eyebrow">Youth Action</p>
            <h2>把这次暑期实践落实成六个可持续成果</h2>
            <p>
              网站第一版先搭好结构，实践中持续补充图片、音频、视频、采访稿和调研札记，最终形成一个可以长期更新的广西民族非遗数字行动平台。
            </p>
          </div>
          <div className="action-list">
            {actions.map((action) => (
              <span key={action}>{action}</span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
