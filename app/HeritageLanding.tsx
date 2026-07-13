"use client";

/* eslint-disable @next/next/no-img-element -- Vinext preview does not expose an image optimizer binding. */

import { ArrowUpRight, Compass, GlobeHemisphereWest } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { AmbientPointer } from "./AmbientPointer";
import { BackToTop } from "./BackToTop";
import { BlurText } from "./BlurText";
import { FadingVideo } from "./FadingVideo";
import { FieldRoute } from "./FieldRoute";
import { GlassNav, type GlassNavItem } from "./GlassNav";
import { SoundscapePlayer } from "./SoundscapePlayer";
import { GlassButton, GlassChapterLabel, type GlassShape } from "./ui/glass";
import { siteAssetPath } from "./site-path";
import styles from "./home.module.css";

const NAV_LINKS = [
  { label: "首页", shortLabel: "首页", href: "#home" },
  { label: "壮锦", shortLabel: "壮锦", href: "/weave" },
  { label: "侗歌", shortLabel: "侗歌", href: "/song" },
  { label: "木构", shortLabel: "木构", href: "/build" },
  { label: "田野", shortLabel: "田野", href: "/field" },
] as const satisfies readonly GlassNavItem[];

const THEMES = [
  {
    href: "/weave",
    kind: "weave",
    shape: "shuttle" as GlassShape,
    mark: "织",
    title: "经纬壮锦",
    copy: "以棉纱为经、彩线为纬，让凤鸟、花草与几何秩序在一梭一线间显形。",
    tags: ["经纬成纹", "凤纹意象", "生活器物", "当代转译"],
    image: "/heritage/weave/zhuang-brocade-loom-binyang-hero.webp",
    alt: "壮锦织机上的经纬和彩线",
  },
  {
    href: "/song",
    kind: "song",
    shape: "wave" as GlassShape,
    mark: "歌",
    title: "侗族大歌",
    copy: "无指挥、无乐器伴奏的多声部歌唱，在鼓楼与村寨中保存历史、情感和共同记忆。",
    tags: ["众低独高", "口传心授", "鼓楼歌班", "自然声景"],
    image: "/heritage/song/dong-grand-song-qiandongnan-circle.webp",
    alt: "侗族歌班围坐演唱多声部大歌",
  },
  {
    href: "/build",
    kind: "build",
    shape: "joinery" as GlassShape,
    mark: "构",
    title: "侗族建筑",
    copy: "鼓楼与风雨桥以木构相衔，把通行、休憩、议事与歌唱编织成村寨的公共生活。",
    tags: ["木构榫卯", "风雨桥廊", "鼓楼聚落", "公共空间"],
    image: "/heritage/build/chengyang-bridge-river.webp",
    alt: "程阳风雨桥横跨河流并连接侗寨",
  },
] as const;

const entrance = (delay: number, reduced: boolean | null) => ({
  initial: reduced ? false : { filter: "blur(8px)", opacity: 0, y: 18 },
  animate: { filter: "blur(0px)", opacity: 1, y: 0 },
  transition: { duration: reduced ? 0.2 : 0.65, delay: reduced ? 0 : delay, ease: "easeOut" as const },
});

export function HeritageLanding() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [soundscapeActive, setSoundscapeActive] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div ref={rootRef} className={styles.site}>
      <a className={styles.skipLink} href="#main-content">
        跳到主要内容
      </a>

      <AmbientPointer scopeRef={rootRef} />
      <GlassNav items={NAV_LINKS} activeHref="#home" />

      <main id="main-content" tabIndex={-1}>
        <section id="home" className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroVideoLayer} aria-hidden="true">
            <FadingVideo
              src="/videos/longji-terraces-pexels-6981414.mp4"
              poster="/hero-stage-v2.png"
              className={styles.heroVideo}
              style={{ width: "120%", height: "120%" }}
              deferUntilVisible={false}
            />
          </div>
          <img
            className={styles.heroStage}
            src={siteAssetPath("/hero-stage-v2.png")}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
          />

          <div className={styles.heroSignals} data-continuous-motion aria-hidden="true">
            <i /><i /><i /><i />
          </div>

          <motion.div
            className={styles.heroOrnament}
            {...entrance(0.48, reduceMotion)}
            aria-hidden="true"
          >
            <figure className={styles.heritageCrop}>
              <img
                src={siteAssetPath("/heritage-divider-v2.png")}
                alt=""
                decoding="async"
              />
            </figure>
            <div className={`${styles.soundHalo} ${soundscapeActive ? styles.isActive : ""}`}>
              <span /><span /><span />
            </div>
          </motion.div>

          <div className={styles.heroContent}>
            <motion.div className={styles.badge} {...entrance(0.32, reduceMotion)}>
              <GlassChapterLabel shape="pin">新章</GlassChapterLabel>
              <p>沿锦纹、歌声与桥廊，走进正在发生的广西非遗</p>
            </motion.div>

            <BlurText
              id="hero-title"
              text="听见锦纹里的风雨桥"
              segments={["听见", "锦纹里的", "风雨桥"]}
              className={styles.heroTitle}
            />

            <motion.p className={styles.heroLead} {...entrance(0.68, reduceMotion)}>
              锦纹里藏着山河，风雨桥收住歌声。让传统不只被陈列，而是在指尖、呼吸、桥廊与山水之间重新流动。
            </motion.p>

            <motion.div className={styles.heroActions} {...entrance(0.94, reduceMotion)}>
              <GlassButton className={styles.primaryCta} href="#capabilities" variant="primary">
                开始探访 <ArrowUpRight weight="bold" />
              </GlassButton>
              <SoundscapePlayer onPlayingChange={setSoundscapeActive} />
            </motion.div>

            <motion.div className={styles.stats} {...entrance(1.14, reduceMotion)}>
              <article className={styles.statCard}>
                <Compass aria-hidden="true" />
                <div>
                  <strong>4 条</strong>
                  <p>文化线索彼此交织</p>
                </div>
              </article>
              <article className={styles.statCard}>
                <GlobeHemisphereWest aria-hidden="true" />
                <div>
                  <strong>4 个</strong>
                  <p>专题入口持续生长</p>
                </div>
              </article>
            </motion.div>
          </div>

          <motion.div className={styles.references} {...entrance(1.26, reduceMotion)}>
            <span>公开资料线索</span>
            <div aria-label="资料来源机构">
              <a href="https://www.ihchina.cn/" target="_blank" rel="noreferrer">中国非遗数字博物馆</a><i aria-hidden="true" />
              <a href="https://www.unesco.org/zh/intangible-cultural-heritage" target="_blank" rel="noreferrer">UNESCO</a><i aria-hidden="true" />
              <a href="https://www.mct.gov.cn/" target="_blank" rel="noreferrer">文化和旅游部</a><i aria-hidden="true" />
              <a href="https://www.neac.gov.cn/" target="_blank" rel="noreferrer">国家民委</a>
            </div>
          </motion.div>
        </section>

        <section id="capabilities" className={styles.capabilities} aria-labelledby="capabilities-title">
          <div className={styles.capabilityVideoLayer} aria-hidden="true">
            <FadingVideo
              src="/videos/handloom-pexels-3967186.mp4"
              poster="/heritage/weave/zhuang-brocade-loom-binyang-hero.webp"
              className={styles.capabilityVideo}
              preload="none"
            />
          </div>
          <img
            className={styles.capabilityTexture}
            src={siteAssetPath("/topic-atlas-v3.png")}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />

          <div className={styles.capabilityContent}>
            <motion.header
              className={styles.capabilityHeader}
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: reduceMotion ? 0.2 : 0.7, ease: "easeOut" }}
            >
              <p>山河有声，技艺相传</p>
              <h2 id="capabilities-title">手艺<br />与山河共生</h2>
              <div className={styles.capabilityQuote}>
                <blockquote cite="https://www.ihchina.cn/project_details/22612.html">
                  “形成山、水、林、田、寨完整的生态景观。”
                </blockquote>
                <p>这些遗产通过代际传承，不断适应时代变化。</p>
                <cite>
                  <a href="https://www.ihchina.cn/project_details/22612.html" target="_blank" rel="noreferrer">
                    中国非遗网 ·《建筑与构造》
                  </a>
                  <span aria-hidden="true">·</span>
                  <a href="https://www.unesco.org/zh/intangible-cultural-heritage" target="_blank" rel="noreferrer">
                    UNESCO · 非物质文化遗产
                  </a>
                </cite>
              </div>
            </motion.header>

            <div className={styles.themeGrid}>
              {THEMES.map((theme, index) => (
                <motion.article
                  className={`${styles.themeStory} ${styles[theme.kind]}`}
                  key={theme.href}
                  initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: reduceMotion ? 0.2 : 0.68, delay: reduceMotion ? 0 : index * 0.09 }}
                >
                  <figure className={styles.themeMedia}>
                    <img
                      src={siteAssetPath(theme.image)}
                      alt={theme.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <GlassChapterLabel className={styles.themeLabel} shape={theme.shape}>
                      {theme.mark} / {theme.title}
                    </GlassChapterLabel>
                    <span className={styles.themeSignal} aria-hidden="true"><i /><i /><i /></span>
                  </figure>

                  <div className={styles.themeCopy}>
                    <span className={styles.themeIndex}>0{index + 1}</span>
                    <div>
                      <p className={styles.themeMark}>{theme.mark}</p>
                      <h3>{theme.title}</h3>
                      <p className={styles.themeDescription}>{theme.copy}</p>
                      <ul className={styles.tags} aria-label={`${theme.title}线索`}>
                        {theme.tags.map((tag) => <li key={tag}>{tag}</li>)}
                      </ul>
                      <GlassButton href={theme.href} variant="subtle" shape={theme.shape} aria-label={`进入${theme.title}专题`}>
                        深入这一章 <ArrowUpRight weight="bold" />
                      </GlassButton>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <FieldRoute variant="compact" className={styles.fieldRoute} />
          </div>
        </section>
      </main>
      <BackToTop />
    </div>
  );
}
