import type { CSSProperties } from "react";
import Link from "next/link";
import { portals, type Topic } from "./site-data";

export function TopicPage({ topic }: { topic: Topic }) {
  const style = { "--art-focus": topic.artFocus } as CSSProperties;

  return (
    <main className={`topic-shell ${topic.tone}`} style={style}>
      <nav className="topic-nav" aria-label="主题导航">
        <Link className="topic-home" href="/">
          <span>织歌构</span>
          <strong>返回首页</strong>
        </Link>
        <div>
          {portals.map((item) => (
            <Link
              className={item.slug === topic.slug ? "is-current" : ""}
              href={item.href}
              key={item.href}
            >
              {item.mark}
            </Link>
          ))}
        </div>
      </nav>

      <section className="topic-hero">
        <div className="topic-hero-copy">
          <p className="seal-line">{topic.mark} / {topic.verse}</p>
          <h1>{topic.title}</h1>
          <p>{topic.lead}</p>
        </div>
        <div className="topic-hero-art" aria-hidden="true">
          <span className="assembled-tower">
            <i className="roof roof-one" />
            <i className="roof roof-two" />
            <i className="roof roof-three" />
            <i className="pillar pillar-left" />
            <i className="pillar pillar-right" />
            <i className="bridge-line" />
          </span>
        </div>
      </section>

      <section className="topic-grid" aria-label={`${topic.title} 内容`}>
        <div className="article-flow">
          {topic.chapters.map((chapter) => (
            <article className="chapter" key={chapter.title}>
              <span>{chapter.eyebrow}</span>
              <h2>{chapter.title}</h2>
              <p>{chapter.body}</p>
            </article>
          ))}
        </div>

        <aside className="field-panel">
          <span className="panel-label">实地采集</span>
          <h2>到现场要带走什么</h2>
          <ul>
            {topic.fieldwork.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </section>

      <section className="story-band" aria-label="页面模块">
        {topic.cards.map((card) => (
          <article className="story-chip" key={card.title}>
            <span aria-hidden="true" />
            <h2>{card.title}</h2>
            <p>{card.text}</p>
          </article>
        ))}
      </section>

      <section className="source-dock" aria-label="资料来源">
        <p>行前参考</p>
        <div>
          {topic.sources.map((source) => (
            <a href={source.href} key={source.href} target="_blank" rel="noreferrer">
              {source.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
