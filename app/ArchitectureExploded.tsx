"use client";

/* eslint-disable @next/next/no-img-element -- Vinext does not expose a local image optimizer in Sites preview. */

import { useState, type CSSProperties } from "react";
import { siteAssetPath } from "./site-path";
import styles from "./architecture-exploded.module.css";

type ArchitecturePart = {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  text: string;
  x: number;
  y: number;
  cardY: number;
  clipPath: string;
  shiftX: number;
  shiftY: number;
};

const PARTS: ArchitecturePart[] = [
  {
    id: "crown",
    index: "01",
    eyebrow: "收顶",
    title: "宝顶与顶亭",
    text: "鼓楼沿竖向中轴收顶，顶部亭阁与宝顶把塔、阁、亭的形态收束成清晰的村寨地标。",
    x: 41,
    y: 16,
    cardY: 7,
    clipPath: "polygon(35% 9%, 46% 9%, 54% 25%, 28% 25%)",
    shiftX: 0,
    shiftY: -5,
  },
  {
    id: "upper-eaves",
    index: "02",
    eyebrow: "密檐",
    title: "上部层叠飞檐",
    text: "青瓦楼檐逐层外挑、向上收分，形成密檐楼阁式的天际线；层层屋面也回应多雨环境的遮蔽与排水。",
    x: 47,
    y: 29,
    cardY: 23,
    clipPath: "polygon(29% 20%, 56% 20%, 64% 39%, 21% 39%)",
    shiftX: 4,
    shiftY: -3,
  },
  {
    id: "lower-eaves",
    index: "03",
    eyebrow: "重檐",
    title: "下部宽展重檐",
    text: "越向下，檐面越宽。连续翼角建立稳定的横向节奏，也把高耸塔身过渡到更接近人的尺度。",
    x: 54,
    y: 45,
    cardY: 39,
    clipPath: "polygon(20% 34%, 66% 34%, 75% 57%, 8% 57%)",
    shiftX: -4,
    shiftY: 2,
  },
  {
    id: "frame",
    index: "04",
    eyebrow: "骨架",
    title: "梁枋与柱架",
    text: "外露的柱、梁、枋组织上下层级，并把檐架荷载逐级传下。榫卯藏在柱梁交接处，让构件在咬合与承托之间层层传力。",
    x: 64,
    y: 60,
    cardY: 55,
    clipPath: "polygon(8% 51%, 77% 51%, 85% 70%, 1% 70%)",
    shiftX: 5,
    shiftY: 2,
  },
  {
    id: "hall",
    index: "05",
    eyebrow: "落地",
    title: "厅堂与台基",
    text: "底层厅堂、入口与台阶把鼓楼接入广场。鼓楼既是寨心标志，也容纳聚会、休息、议事与歌唱。",
    x: 69,
    y: 76,
    cardY: 71,
    clipPath: "polygon(12% 62%, 80% 59%, 92% 69%, 92% 87%, 8% 87%)",
    shiftX: 2,
    shiftY: 5,
  },
];

const IMAGE_SRC = siteAssetPath("/heritage/build/sanjiang-drum-tower-portrait.webp");

export function ArchitectureExploded() {
  const [activeId, setActiveId] = useState(PARTS[0].id);
  const activePart = PARTS.find((part) => part.id === activeId) ?? PARTS[0];
  const connectorStartX = activePart.x * 0.48;
  const connectorEndY = activePart.cardY + 11;

  return (
    <section className={styles.section} aria-labelledby="architecture-exploded-title">
      <header className={styles.header}>
        <div>
          <p>建筑拆解 · 五处构件</p>
          <h2 id="architecture-exploded-title">点击一处，<br />看鼓楼如何落地</h2>
        </div>
        <div className={styles.headerNote}>
          <p>从宝顶、层檐到柱架与厅堂，沿五处构件读懂鼓楼如何收分、承托，并最终落入村寨公共生活。</p>
          <a href="https://www.ihchina.cn/project_details/14312.html" target="_blank" rel="noreferrer">
            资料参考：中国非遗网 · 侗族木构建筑营造技艺
          </a>
        </div>
      </header>

      <div className={styles.canvas}>
        <div className={styles.photo}>
          <img
            className={styles.baseImage}
            src={IMAGE_SRC}
            alt="三江鼓楼从宝顶、密檐到厅堂台基的完整立面"
            width="1080"
            height="1440"
            loading="lazy"
            decoding="async"
          />

          <span
            className={`${styles.segment} ${styles.segmentActive}`}
            key={activePart.id}
            style={{
              "--part-clip": activePart.clipPath,
              "--part-shift-x": `${activePart.shiftX}px`,
              "--part-shift-y": `${activePart.shiftY}px`,
            } as CSSProperties}
            aria-hidden="true"
          />

          <div className={styles.hotspots} aria-label="选择鼓楼构件">
            {PARTS.map((part) => (
              <button
                type="button"
                key={part.id}
                className={part.id === activeId ? styles.hotspotActive : ""}
                style={{ left: `${part.x}%`, top: `${part.y}%` }}
                aria-label={`查看${part.title}`}
                aria-pressed={part.id === activeId}
                aria-controls="architecture-part-detail"
                onPointerEnter={() => setActiveId(part.id)}
                onFocus={() => setActiveId(part.id)}
                onClick={() => setActiveId(part.id)}
              >
                {part.index}
              </button>
            ))}
          </div>
        </div>

        <svg className={styles.connector} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polyline
            points={`${connectorStartX},${activePart.y} 51,${activePart.y} 54,${connectorEndY}`}
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <aside
          id="architecture-part-detail"
          key={activePart.id}
          className={styles.detail}
          style={{ "--detail-y": `${activePart.cardY}%` } as CSSProperties}
          aria-live="polite"
        >
          <span>{activePart.index} · {activePart.eyebrow}</span>
          <h3>{activePart.title}</h3>
          <p>{activePart.text}</p>
        </aside>
      </div>

      <div className={styles.tabs} aria-label="鼓楼构件列表">
        {PARTS.map((part) => (
          <button
            type="button"
            key={part.id}
            aria-pressed={part.id === activeId}
            onFocus={() => setActiveId(part.id)}
            onClick={() => setActiveId(part.id)}
          >
            <span>{part.index}</span>
            {part.title}
          </button>
        ))}
      </div>
    </section>
  );
}
