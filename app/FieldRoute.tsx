"use client";

import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { useId, useMemo, useState } from "react";
import styles from "./field-route.module.css";

export type FieldRouteNode = {
  id: string;
  place: string;
  kind: string;
  title: string;
  description: string;
};

export type FieldRouteProps = {
  variant?: "compact" | "full";
  nodes?: readonly FieldRouteNode[];
  className?: string;
};

const COMPACT_NODES = [
  {
    id: "guilin",
    place: "桂林",
    kind: "喀斯特山水",
    title: "峰林沿水展开",
    description: "南方喀斯特塑造了桂林峰林与漓江水路。",
  },
  {
    id: "longji",
    place: "龙脊",
    kind: "梯田农耕",
    title: "沿等高线生长",
    description: "梯田把坡地、水源、稻作与社区协作编织在一起。",
  },
  {
    id: "sanjiang",
    place: "三江",
    kind: "侗寨营造",
    title: "桥楼连接村寨",
    description: "鼓楼、风雨桥与侗寨公共空间，容纳通行、议事与歌唱。",
  },
  {
    id: "detian",
    place: "德天",
    kind: "边关水系",
    title: "水从边关落下",
    description: "德天瀑布与喀斯特河谷呈现跨境水系的巨大尺度。",
  },
] as const satisfies readonly FieldRouteNode[];

const FULL_NODES = [
  {
    id: "guilin",
    place: "桂林与阳朔",
    kind: "喀斯特山水",
    title: "峰林沿水展开",
    description: "南方喀斯特塑造了桂林峰林与漓江水路。行走其中，要观察地貌如何影响村落选址、交通方式与地方叙事。",
  },
  {
    id: "longji",
    place: "龙脊梯田",
    kind: "农业文化遗产",
    title: "沿等高线生长的知识",
    description: "梯田把坡地、水源、稻作与社区协作编织在一起。联合国粮农组织的全球重要农业文化遗产资料，为理解这种长期适应提供了入口。",
  },
  {
    id: "sanjiang",
    place: "三江侗寨",
    kind: "木构与歌班",
    title: "桥楼成为公共生活",
    description: "鼓楼与风雨桥不仅是木构技艺的成果，也是侗族村寨的公共空间。桥、廊、亭、檐与水岸相接，容纳通行、休憩、议事、歌唱与迎送。",
  },
  {
    id: "detian",
    place: "边关瀑布",
    kind: "跨境水系",
    title: "水从边关落下",
    description: "德天瀑布与喀斯特河谷呈现跨境水系的巨大尺度。把宽景与水声、河岸路径和社区讲述并置，才能从风景继续走向边境往来与地方生活。",
  },
] as const satisfies readonly FieldRouteNode[];

export function FieldRoute({ variant = "compact", nodes, className = "" }: FieldRouteProps) {
  const generatedId = useId().replaceAll(":", "");
  const routeNodes = useMemo(
    () => [...(nodes ?? (variant === "full" ? FULL_NODES : COMPACT_NODES))],
    [nodes, variant],
  );
  const [activeId, setActiveId] = useState(routeNodes[0]?.id ?? "");
  const activeIndex = Math.max(0, routeNodes.findIndex((node) => node.id === activeId));
  const activeNode = routeNodes[activeIndex];

  if (!activeNode) return null;

  const selectNode = (id: string) => setActiveId(id);

  return (
    <section
      className={`${styles.routeSection} ${styles[variant]} ${className}`.trim()}
      aria-labelledby={`${generatedId}-title`}
      data-field-route={variant}
    >
      <header className={styles.routeHeader}>
        <p className={styles.eyebrow}>田野路线 · FIELD ROUTE</p>
        <h2 id={`${generatedId}-title`}>
          {variant === "full" ? "沿山水进入田野" : "从桂林峰林到边关水声"}
        </h2>
        <p className={styles.intro}>
          山水不是背景，而是农业、建筑、歌声与手艺共同生长的条件。
        </p>
      </header>

      <div className={styles.routeViewport}>
        <ol
          className={styles.routeTrack}
          style={{ "--route-count": routeNodes.length } as React.CSSProperties}
          aria-label="广西非遗田野路线"
        >
          {routeNodes.map((node, index) => {
            const isActive = node.id === activeNode.id;
            const panelId = `${generatedId}-${node.id}-detail`;
            const labelId = `${generatedId}-${node.id}-label`;

            return (
              <li
                className={styles.routeStop}
                data-active={isActive ? "true" : "false"}
                key={node.id}
                onMouseEnter={() => selectNode(node.id)}
              >
                <span className={styles.routeProgress} aria-hidden="true" />
                <button
                  className={styles.routeNode}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  aria-describedby={isActive ? `${panelId}-description` : undefined}
                  onClick={() => selectNode(node.id)}
                  onFocus={() => selectNode(node.id)}
                >
                  <span className={styles.nodeRipple} aria-hidden="true" />
                  <span className={styles.nodeIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.nodePlace} id={labelId}>{node.place}</span>
                </button>

                <section
                  className={styles.routeDetail}
                  id={panelId}
                  aria-labelledby={labelId}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  data-active={isActive ? "true" : "false"}
                >
                  <span className={styles.detailConnector} aria-hidden="true" />
                  <p className={styles.detailKind}>{node.kind}</p>
                  <h3>{node.title}</h3>
                  <p id={`${panelId}-description`}>{node.description}</p>
                </section>
              </li>
            );
          })}
        </ol>
      </div>

      <p className={styles.liveRegion} aria-live="polite" aria-atomic="true">
        当前路线节点：{activeNode.place}，{activeNode.title}。{activeNode.description}
      </p>

      {variant === "compact" ? (
        <Link className={styles.routeLink} href="/field">
          进入完整田野路线
          <ArrowRight weight="bold" aria-hidden="true" />
        </Link>
      ) : null}
    </section>
  );
}
