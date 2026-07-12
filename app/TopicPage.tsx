/* eslint-disable @next/next/no-img-element -- Vinext does not provide a stable local image optimizer in Sites preview. */

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { portals, type Topic } from "./site-data";
import { TopicStoryCarousel, type TopicStorySlide } from "./TopicStoryCarousel";
import styles from "./topic.module.css";

type TopicMedia = Topic["hero"];

function MediaCredit({ media, className = "" }: { media: TopicMedia; className?: string }) {
  const attribution =
    [media.credit, media.license].filter(Boolean).join(" · ") ||
    (media.sourceHref ? "查看图片来源" : "");
  if (!media.caption && !attribution) return null;

  return (
    <figcaption className={`${styles.mediaCredit} ${className}`}>
      {media.caption ? <span>{media.caption}</span> : null}
      {attribution ? (
        media.sourceHref ? (
          <a href={media.sourceHref} target="_blank" rel="noreferrer">
            {attribution} <ArrowUpRight aria-hidden="true" />
          </a>
        ) : (
          <small>{attribution}</small>
        )
      ) : null}
    </figcaption>
  );
}

function SectionHeading({
  id,
  marker,
  title,
  children,
  inverse = false,
}: {
  id: string;
  marker: string;
  title: string;
  children: ReactNode;
  inverse?: boolean;
}) {
  return (
    <header className={`${styles.sectionHeading} ${inverse ? styles.sectionHeadingInverse : ""}`}>
      <p>{marker}</p>
      <div>
        <h2 id={id}>{title}</h2>
        <div>{children}</div>
      </div>
    </header>
  );
}

export function TopicPage({ topic }: { topic: Topic }) {
  const pageStyle = { "--hero-focus": topic.hero.focalPoint ?? "center" } as CSSProperties;
  const chapterMedia = topic.gallery.slice(0, topic.chapters.length);
  const storySlides = topic.chapters
    .flatMap<TopicStorySlide>((chapter, index) => {
      const media = chapterMedia[index];
      return media ? [{ chapter, media }] : [];
    })
    .filter((slide, index, slides) => slides.findIndex((item) => item.media.src === slide.media.src) === index);
  const atlasMedia = topic.gallery.slice(topic.chapters.length);
  const relatedTopics = topic.related
    .map((slug) => portals.find((item) => item.slug === slug))
    .filter((item): item is Topic => Boolean(item));

  return (
    <main className={`${styles.page} ${topic.tone}`} style={pageStyle}>
      <a className={styles.skipLink} href="#topic-story">
        跳到专题正文
      </a>

      <nav className={styles.nav} aria-label="专题导航">
        <Link className={styles.homeLink} href="/" aria-label="返回听见锦纹里的风雨桥首页">
          <span aria-hidden="true">锦</span>
          <strong>听见锦纹里的风雨桥</strong>
        </Link>
        <div className={styles.navLinks}>
          {portals.map((item) => (
            <Link
              className={item.slug === topic.slug ? styles.currentNav : ""}
              href={item.href}
              key={item.href}
              aria-label={`前往${item.title}专题`}
              aria-current={item.slug === topic.slug ? "page" : undefined}
            >
              <span>{item.mark}</span>
              <small>{item.title}</small>
            </Link>
          ))}
        </div>
      </nav>

      <header className={styles.hero}>
        <figure className={`${styles.heroMedia} ${topic.slug === "patterns" ? styles.containHero : ""}`}>
          <img
            src={topic.hero.src}
            alt={topic.hero.alt}
            width={topic.hero.width}
            height={topic.hero.height}
            fetchPriority="high"
            decoding="async"
          />
        </figure>

        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <p className={styles.heroMarker}>
              <span>{topic.mark}</span>
              {topic.verse}
            </p>
            <h1>{topic.title}</h1>
            <p className={styles.heroLead}>{topic.lead}</p>
          </div>

          {topic.facts.length ? (
            <dl className={styles.factRail} aria-label={`${topic.title}专题速览`}>
              {topic.facts.map((fact) => (
                <div key={`${fact.value}-${fact.label}`}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}

          <a className={styles.readMore} href="#topic-story">
            向下阅读 <span aria-hidden="true"><ArrowDown /></span>
          </a>
        </div>
      </header>

      <section id="topic-story" className={styles.story} aria-labelledby="story-title" tabIndex={-1}>
        <header className={styles.storyIntro}>
          <div className={styles.storyIntroMark} aria-hidden="true">
            <span>{topic.mark}</span>
            <i />
          </div>
          <div className={styles.storyIntroCopy}>
            <h2 id="story-title">
              从一条线索，<span>走进正在发生的文化</span>
            </h2>
            <p>
              图像提供现场，文字保留脉络。三组互不重复的高清线索会自动流转，也可拖动或手动切换，沿工艺、人物与空间继续向里。
            </p>
          </div>
        </header>

        <TopicStoryCarousel mark={topic.mark} title={topic.title} slides={storySlides} />
      </section>

      {atlasMedia.length ? (
        <section className={styles.mediaAtlas} aria-labelledby="atlas-title">
          <SectionHeading id="atlas-title" marker="FIELD FRAGMENTS" title="现场切片" inverse>
            <p>器物、手势、声场与建筑细部共同构成一份持续生长的视觉档案。</p>
          </SectionHeading>
          <div className={styles.atlasGrid}>
            {atlasMedia.map((media, index) => (
              <figure className={styles.atlasItem} key={`${media.src}-${index}`}>
                <img
                  src={media.src}
                  alt={media.alt}
                  width={media.width}
                  height={media.height}
                  loading="lazy"
                  decoding="async"
                />
                <MediaCredit media={media} />
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section className={styles.fieldwork} aria-labelledby="fieldwork-title">
        <div className={styles.fieldworkIntro}>
          <p>{topic.mark} / FIELDWORK</p>
          <h2 id="fieldwork-title">把问题带到现场</h2>
          <span>每一次采集都应留下地点、人物、授权与可回访的线索。</span>
        </div>
        <ol className={styles.checklist}>
          {topic.fieldwork.map((item, index) => (
            <li key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>{item}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.modules} aria-labelledby="modules-title">
        <header className={styles.archiveIntro}>
          <div className={styles.archiveStamp} aria-hidden="true">
            <span>{topic.mark}</span>
            <p>数字档案</p>
          </div>
          <div>
            <h2 id="modules-title">让素材继续生长</h2>
            <p>把一次观看延伸为可检索、可聆听、可回到现场的数字入口；每一份素材都保留来路，也为下一次采集留下位置。</p>
          </div>
        </header>
        <div className={`${styles.moduleList} ${topic.cards.length === 4 ? styles.moduleListFour : ""}`}>
          {topic.cards.map((card, index) => (
            <article key={card.title}>
              <span className={styles.moduleNumber}>{String(index + 1).padStart(2, "0")}</span>
              <div className={styles.moduleCopy}>
                <p className={styles.moduleLabel}>可检索单元 · {topic.title}</p>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
              <p className={styles.moduleStatus}><span aria-hidden="true" />持续采集中</p>
            </article>
          ))}
        </div>
      </section>

      {relatedTopics.length ? (
        <section className={styles.related} aria-labelledby="related-title">
          <div className={styles.relatedHeading}>
            <p>继续沿线探索</p>
            <h2 id="related-title">下一页，循纹过桥</h2>
          </div>
          <div className={styles.relatedLinks}>
            {relatedTopics.map((item) => (
              <Link href={item.href} key={item.slug}>
                <span>{item.mark}</span>
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.verse}</small>
                </div>
                <b aria-hidden="true"><ArrowUpRight /></b>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <footer className={styles.sources} aria-labelledby="sources-title">
        <div>
          <p>REFERENCE DESK</p>
          <h2 id="sources-title">资料与延伸阅读</h2>
        </div>
        <div className={styles.sourceLinks}>
          {topic.sources.map((source) => (
            <a href={source.href} key={source.href} target="_blank" rel="noreferrer">
              <span>{source.label}</span>
              <b aria-hidden="true"><ArrowUpRight /></b>
            </a>
          ))}
        </div>
        <div className={styles.heroSource}>
          <div>
            <span>首图与许可</span>
            <p>{topic.hero.caption}</p>
          </div>
          {topic.hero.sourceHref ? (
            <a href={topic.hero.sourceHref} target="_blank" rel="noreferrer">
              {[topic.hero.credit, topic.hero.license].filter(Boolean).join(" · ")} <ArrowUpRight aria-hidden="true" />
            </a>
          ) : (
            <small>{[topic.hero.credit, topic.hero.license].filter(Boolean).join(" · ")}</small>
          )}
        </div>
        <Link className={styles.backHome} href="/">
          返回“听见锦纹里的风雨桥”首页
        </Link>
      </footer>
    </main>
  );
}
