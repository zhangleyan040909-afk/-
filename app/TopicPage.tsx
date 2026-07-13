/* eslint-disable @next/next/no-img-element -- Vinext does not provide a stable local image optimizer in Sites preview. */

import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { portals, type Topic } from "./site-data";
import { siteAssetPath } from "./site-path";
import { ArchitectureExploded } from "./ArchitectureExploded";
import { BackToTop } from "./BackToTop";
import { FieldRoute } from "./FieldRoute";
import { GlassNav, type GlassNavItem } from "./GlassNav";
import { TopicStoryCarousel, type TopicStorySlide } from "./TopicStoryCarousel";
import { GlassButton, GlassChapterLabel, type GlassShape } from "./ui/glass";
import styles from "./topic.module.css";

const TOPIC_NAV_ITEMS = [
  { label: "首页", href: "/" },
  { label: "壮锦", href: "/weave" },
  { label: "侗歌", href: "/song" },
  { label: "木构", href: "/build" },
  { label: "田野", href: "/field" },
] as const satisfies readonly GlassNavItem[];

const TOPIC_SHAPES: Record<Topic["slug"], GlassShape> = {
  weave: "shuttle",
  song: "wave",
  build: "joinery",
  field: "pin",
};

const TOPIC_STORY_INTROS: Record<Topic["slug"], string> = {
  weave: "斑斓经纬之间，既有花草、凤鸟与几何秩序，也保存着壮族人的生活经验和文化记忆。",
  song: "侗族大歌以无伴奏、无指挥的多声部歌唱，传递历史、知识以及人与自然相处的智慧。",
  build: "鼓楼与风雨桥把木构技艺嵌入村寨生活，桥廊、厅堂与寨心空间共同容纳往来、议事和歌唱。",
  field: "五天路线从崇左的壮锦访谈起步，经德天、明仕与花山观察文旅融合，再由柳州转入三江，先读木构，后听大歌。",
};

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
  const isFieldItinerary = topic.slug === "field";
  const pageStyle = { "--hero-focus": topic.hero.focalPoint ?? "center" } as CSSProperties;
  const chapterMedia = topic.gallery.slice(0, topic.chapters.length);
  const storySlides = topic.chapters
    .flatMap<TopicStorySlide>((chapter, index) => {
      const media = chapterMedia[index];
      return media
        ? [{
            chapter,
            media: {
              src: media.src,
              alt: media.alt,
              width: media.width,
              height: media.height,
            },
          }]
        : [];
    })
    .filter((slide, index, slides) => slides.findIndex((item) => item.media.src === slide.media.src) === index);
  const atlasMedia = topic.gallery.slice(topic.chapters.length);
  const relatedTopics = topic.related
    .map((slug) => portals.find((item) => item.slug === slug))
    .filter((item): item is Topic => Boolean(item));

  return (
    <div className={`${styles.page} ${topic.tone}`} style={pageStyle}>
      <a className={styles.skipLink} href="#topic-main">
        跳到专题正文
      </a>
      <GlassNav items={TOPIC_NAV_ITEMS} activeHref={topic.href} ariaLabel="专题导航" />

      <main id="topic-main" tabIndex={-1}>

      <header className={styles.hero}>
        <figure className={styles.heroMedia}>
          <img
            src={siteAssetPath(topic.hero.src)}
            alt={topic.hero.alt}
            width={topic.hero.width}
            height={topic.hero.height}
            fetchPriority="high"
            decoding="async"
          />
        </figure>

        <div className={styles.heroContent}>
          <div className={styles.heroCopy}>
            <div className={styles.heroMarker}>
              <GlassChapterLabel shape={TOPIC_SHAPES[topic.slug]}>{topic.mark}</GlassChapterLabel>
              <span>{topic.verse}</span>
            </div>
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

          <GlassButton className={styles.readMore} href="#topic-story" variant="subtle" shape={TOPIC_SHAPES[topic.slug]}>
            向下阅读 <span aria-hidden="true"><ArrowDown /></span>
          </GlassButton>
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
            <div className={styles.storyIntroText}>
              <p>{TOPIC_STORY_INTROS[topic.slug]}</p>
              <p className={styles.storySources}>
                <span>据</span>
                {topic.sources.slice(0, 2).map((source, index) => (
                  <span key={source.href}>
                    {index > 0 ? "、" : ""}
                    <a href={source.href} target="_blank" rel="noreferrer">{source.label}</a>
                  </span>
                ))}
                <span>资料整理</span>
              </p>
            </div>
          </div>
        </header>

        <TopicStoryCarousel mark={topic.mark} title={topic.title} profile={topic.slug} slides={storySlides} />
      </section>

      {topic.slug === "build" ? <ArchitectureExploded /> : null}
      {topic.slug === "field" ? <FieldRoute variant="full" className={styles.fieldRoute} /> : null}

      {atlasMedia.length ? (
        <section className={styles.mediaAtlas} aria-labelledby="atlas-title">
          <SectionHeading id="atlas-title" marker="文献与现场" title="现场切片" inverse>
            <p>器物、手势、声场与建筑细部，共同照见技艺如何进入日常。</p>
          </SectionHeading>
          <div className={styles.atlasGrid}>
            {atlasMedia.map((media, index) => (
              <figure className={styles.atlasItem} key={`${media.src}-${index}`}>
                <img
                  src={siteAssetPath(media.src)}
                  alt={media.alt}
                  width={media.width}
                  height={media.height}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <section className={styles.fieldwork} aria-labelledby="fieldwork-title">
        <div className={styles.fieldworkIntro}>
          <p>{topic.mark} / 田野札记</p>
          <h2 id="fieldwork-title">把问题带到现场</h2>
          <span>人物、地方与技艺相互印证，田野让文字重新回到生活之中。</span>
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
            <p>{isFieldItinerary ? "五日行程" : "资料索引"}</p>
          </div>
          <div>
            <h2 id="modules-title">{isFieldItinerary ? "五天，从崇左走到三江" : "文献里的这一章"}</h2>
            <p>
              {isFieldItinerary
                ? "从壮锦访谈、边关山水与转场整理，到程阳木构和侗族大歌，每一天都有清楚的地点、主题与现场任务。"
                : "从官方名录、地方记录与现场影像中，辨认技艺的来路、用途以及它与当代生活的联系。"}
            </p>
          </div>
        </header>
        <div
          className={`${styles.moduleList} ${topic.cards.length === 4 ? styles.moduleListFour : ""} ${isFieldItinerary ? styles.moduleListItinerary : ""}`}
        >
          {topic.cards.map((card, index) => (
            <article key={card.title}>
              <span className={styles.moduleNumber}>{String(index + 1).padStart(2, "0")}</span>
              <div className={styles.moduleCopy}>
                <p className={styles.moduleLabel}>
                  {isFieldItinerary ? `第 ${index + 1} 天 · 实践行程` : `专题线索 · ${topic.title}`}
                </p>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
              <p className={styles.moduleStatus}>
                <span aria-hidden="true" />
                {isFieldItinerary
                  ? `行程 ${String(index + 1).padStart(2, "0")} / ${String(topic.cards.length).padStart(2, "0")}`
                  : "沿来源阅读"}
              </p>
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
          <p>资料来源</p>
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
        <Link className={styles.backHome} href="/">
          返回“听见锦纹里的风雨桥”首页
        </Link>
      </footer>
      </main>
      <BackToTop />
    </div>
  );
}
