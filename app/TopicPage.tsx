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
            <p>
              图像提供现场，文字保留脉络。三组互不重复的高清线索会自动流转，也可拖动或手动切换，沿工艺、人物与空间继续向里。
            </p>
          </div>
        </header>

        <TopicStoryCarousel mark={topic.mark} title={topic.title} profile={topic.slug} slides={storySlides} />
      </section>

      {topic.slug === "build" ? <ArchitectureExploded /> : null}
      {topic.slug === "field" ? <FieldRoute variant="full" className={styles.fieldRoute} /> : null}

      {atlasMedia.length ? (
        <section className={styles.mediaAtlas} aria-labelledby="atlas-title">
          <SectionHeading id="atlas-title" marker="FIELD FRAGMENTS" title="现场切片" inverse>
            <p>器物、手势、声场与建筑细部共同构成一份持续生长的视觉档案。</p>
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
        <Link className={styles.backHome} href="/">
          返回“听见锦纹里的风雨桥”首页
        </Link>
      </footer>
      </main>
      <BackToTop />
    </div>
  );
}
