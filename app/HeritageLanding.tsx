"use client";

/* eslint-disable @next/next/no-img-element -- Vinext preview does not expose an image optimizer binding. */

import Link from "next/link";
import {
  ArrowUpRight,
  Compass,
  DiamondsFour,
  GlobeHemisphereWest,
  List,
  MapTrifold,
  MusicNotes,
  Pause,
  Play,
  TreeStructure,
  X,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "framer-motion";
import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { BlurText } from "./BlurText";
import { FadingVideo } from "./FadingVideo";
import styles from "./home.module.css";

const NAV_LINKS = [
  { label: "首页", href: "#home" },
  { label: "壮锦", href: "/weave" },
  { label: "侗歌", href: "/song" },
  { label: "木构", href: "/build" },
  { label: "传承人", href: "/people" },
  { label: "田野", href: "/field" },
];

const THEMES = [
  {
    href: "/weave",
    mark: "织",
    title: "经纬壮锦",
    copy: "以棉纱为经、彩线为纬，让凤鸟、花草与几何秩序在一梭一线间显形。",
    tags: ["经纬成纹", "凤纹意象", "生活器物", "当代转译"],
    icon: DiamondsFour,
  },
  {
    href: "/song",
    mark: "歌",
    title: "侗族大歌",
    copy: "无指挥、无乐器伴奏的多声部歌唱，在鼓楼与村寨中保存历史、情感和共同记忆。",
    tags: ["众低独高", "口传心授", "鼓楼歌班", "自然声景"],
    icon: MusicNotes,
  },
  {
    href: "/build",
    mark: "构",
    title: "侗族建筑",
    copy: "鼓楼与风雨桥以木构相衔，把通行、休憩、议事与歌唱编织成村寨的公共生活。",
    tags: ["木构榫卯", "风雨桥廊", "鼓楼聚落", "公共空间"],
    icon: TreeStructure,
  },
];

const entrance = (delay: number) => ({
  initial: { filter: "blur(10px)", opacity: 0, y: 20 },
  animate: { filter: "blur(0px)", opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: "easeOut" as const },
});

export function HeritageLanding() {
  const rootRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundscapeActive, setSoundscapeActive] = useState(false);
  const reduceMotion = useReducedMotion();

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (reduceMotion || event.pointerType === "touch" || !rootRef.current) return;
    const x = event.clientX;
    const y = event.clientY;
    const offsetX = ((x / window.innerWidth) * 2 - 1) * 13;
    const offsetY = ((y / window.innerHeight) * 2 - 1) * 9;
    rootRef.current.style.setProperty("--pointer-x", `${x}px`);
    rootRef.current.style.setProperty("--pointer-y", `${y}px`);
    rootRef.current.style.setProperty("--drift-x", `${offsetX}px`);
    rootRef.current.style.setProperty("--drift-y", `${offsetY}px`);
  };

  return (
    <main
      ref={rootRef}
      className={styles.site}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        rootRef.current?.style.setProperty("--pointer-x", "50vw");
        rootRef.current?.style.setProperty("--pointer-y", "50vh");
      }}
    >
      <a className={styles.skipLink} href="#main-content">
        跳到主要内容
      </a>

      <span className={styles.pointerAura} aria-hidden="true" />

      <nav className={styles.navbar} aria-label="主导航">
        <Link className={`${styles.logo} ${styles.liquidGlass}`} href="#home" aria-label="听见八桂首页">
          八
        </Link>

        <div className={`${styles.desktopNav} ${styles.liquidGlass}`}>
          {NAV_LINKS.map((item) => (
            <Link href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          <Link className={styles.navCta} href="/patterns">
            进入图谱 <ArrowUpRight weight="bold" />
          </Link>
        </div>

        <button
          className={`${styles.mobileMenuButton} ${styles.liquidGlass}`}
          type="button"
          aria-label={menuOpen ? "关闭导航" : "打开导航"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          {menuOpen ? <X /> : <List />}
        </button>

        <span className={styles.navSpacer} aria-hidden="true" />
      </nav>

      {menuOpen && (
        <motion.div
          className={`${styles.mobileMenu} ${styles.liquidGlassStrong}`}
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {NAV_LINKS.map((item) => (
            <Link href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}<ArrowUpRight />
            </Link>
          ))}
          <Link className={styles.mobileCta} href="/patterns" onClick={() => setMenuOpen(false)}>
            进入纹样图谱 <ArrowUpRight weight="bold" />
          </Link>
        </motion.div>
      )}

      <section id="home" className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroVideoLayer} aria-hidden="true">
          <FadingVideo
            src="/videos/longji-terraces-pexels-6981414.mp4"
            poster="/hero-stage-v2.png"
            className={styles.heroVideo}
            style={{ width: "120%", height: "120%" }}
          />
        </div>
        <img className={styles.heroStage} src="/hero-stage-v2.png" alt="" aria-hidden="true" />

        <div className={styles.heroOrnament} aria-hidden="true">
          <div className={`${styles.soundHalo} ${soundscapeActive ? styles.isActive : ""}`}>
            <span />
            <span />
            <span />
          </div>
          <figure className={`${styles.heritageCrop} ${styles.liquidGlass}`}>
            <img src="/heritage-divider-v2.png" alt="以侗族鼓楼、风雨桥、山水与壮锦纹样组成的主视觉" />
          </figure>
        </div>

        <div id="main-content" className={styles.heroContent}>
          <motion.div className={`${styles.badge} ${styles.liquidGlass}`} {...entrance(0.4)}>
            <span>新章</span>
            <p>沿经纬、歌声与木构，重读八桂非遗</p>
          </motion.div>

          <BlurText
            id="hero-title"
            text="听见八桂"
            segments={["听见", "八桂"]}
            className={styles.heroTitle}
          />

          <motion.p className={styles.heroLead} {...entrance(0.8)}>
            山有回声，锦有经纬。让传统不只被陈列，而是在指尖、呼吸、桥廊与山水之间重新流动。
          </motion.p>

          <motion.div className={styles.heroActions} {...entrance(1.1)}>
            <Link className={`${styles.primaryCta} ${styles.liquidGlassStrong}`} href="#capabilities">
              开始探访 <ArrowUpRight weight="bold" />
            </Link>
            <button
              className={styles.soundButton}
              type="button"
              aria-pressed={soundscapeActive}
              onClick={() => setSoundscapeActive((current) => !current)}
            >
              {soundscapeActive ? <Pause weight="fill" /> : <Play weight="fill" />}
              {soundscapeActive ? "收拢声景" : "点亮声景"}
            </button>
          </motion.div>

          <motion.div className={styles.stats} {...entrance(1.3)}>
            <article className={`${styles.statCard} ${styles.liquidGlass}`}>
              <Compass />
              <div>
                <strong>4 条</strong>
                <p>文化线索彼此交织</p>
              </div>
            </article>
            <article className={`${styles.statCard} ${styles.liquidGlass}`}>
              <GlobeHemisphereWest />
              <div>
                <strong>6 个</strong>
                <p>专题入口持续生长</p>
              </div>
            </article>
          </motion.div>
        </div>

        <motion.div className={styles.references} {...entrance(1.4)}>
          <span className={`${styles.referenceChip} ${styles.liquidGlass}`}>公开资料线索</span>
          <div aria-label="资料来源机构">
            <span>中国非遗数字博物馆</span>
            <i aria-hidden="true" />
            <span>UNESCO</span>
            <i aria-hidden="true" />
            <span>文化和旅游部</span>
            <i aria-hidden="true" />
            <span>国家民委</span>
          </div>
        </motion.div>
      </section>

      <section id="capabilities" className={styles.capabilities} aria-labelledby="capabilities-title">
        <div className={styles.capabilityVideoLayer} aria-hidden="true">
          <FadingVideo
            src="/videos/handloom-pexels-3967186.mp4"
            poster="/heritage/weave/zhuang-brocade-loom-binyang-hero.webp"
            className={styles.capabilityVideo}
          />
        </div>
        <img className={styles.capabilityTexture} src="/topic-atlas-v3.png" alt="" aria-hidden="true" />

        <div className={styles.capabilityContent}>
          <motion.header
            className={styles.capabilityHeader}
            initial={reduceMotion ? false : { opacity: 0, y: 28, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.75, ease: "easeOut" }}
          >
            <p>{"// 传承正在发生"}</p>
            <h2 id="capabilities-title">手艺<br />与山河共生</h2>
          </motion.header>

          <div className={styles.themeGrid}>
            {THEMES.map((theme, index) => {
              const Icon = theme.icon;
              return (
                <motion.article
                  className={`${styles.themeCard} ${styles.liquidGlass}`}
                  key={theme.href}
                  initial={reduceMotion ? false : { opacity: 0, y: 34, filter: "blur(8px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : index * 0.12 }}
                >
                  <div className={styles.cardTop}>
                    <span className={`${styles.cardIcon} ${styles.liquidGlass}`}>
                      <Icon weight="duotone" />
                    </span>
                    <div className={styles.tags}>
                      {theme.tags.map((tag) => <span className={styles.liquidGlass} key={tag}>{tag}</span>)}
                    </div>
                  </div>
                  <div className={styles.cardBottom}>
                    <span className={styles.cardMark}>{theme.mark}</span>
                    <h3>{theme.title}</h3>
                    <p>{theme.copy}</p>
                    <Link href={theme.href} aria-label={`进入${theme.title}专题`}>
                      深入这一章 <ArrowUpRight weight="bold" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <motion.div
            className={`${styles.landscapeRoute} ${styles.liquidGlass}`}
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <span className={styles.routeIcon}><MapTrifold weight="duotone" /></span>
            <div>
              <p>山水不是背景，是手艺生长的地理</p>
              <strong>从桂林喀斯特、龙脊梯田到三江侗寨，沿声入桂。</strong>
            </div>
            <Link href="/field">打开田野路线 <ArrowUpRight weight="bold" /></Link>
          </motion.div>
          <p className={styles.videoCredits}>
            背景影像：
            <a href="https://www.pexels.com/video/drone-footage-of-rice-terraces-6981414/" target="_blank" rel="noreferrer">Mikhail Nilov / Pexels</a>
            <span aria-hidden="true">·</span>
            <a href="https://www.pexels.com/video/a-person-weaving-using-hand-loom-3967186/" target="_blank" rel="noreferrer">Los Muertos Crew / Pexels</a>
          </p>
        </div>
      </section>
    </main>
  );
}
