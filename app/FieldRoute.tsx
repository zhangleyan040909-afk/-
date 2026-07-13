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
    id: "chongzuo-brocade",
    place: "崇左",
    kind: "第 1 天 · 壮锦访谈",
    title: "从一梭一线进入乡村",
    description: "走访驻村书记、壮锦传承人或工坊，了解纹样、织造、文创销售、村集体产业与青年参与。",
  },
  {
    id: "chongzuo-landscape",
    place: "崇左边关",
    kind: "第 2 天 · 山水文旅",
    title: "在边关山水中观察文旅融合",
    description: "走访德天跨国瀑布、明仕田园与花山岩画，观察壮族文化、边关文化和旅游场景的结合。",
  },
  {
    id: "liuzhou-transfer",
    place: "柳州",
    kind: "第 3 天 · 转场整理",
    title: "从崇左转入三江",
    description: "完成崇左至柳州转场，整理前两天的访谈、影像与观察笔记，并形成三江调研提纲。",
  },
  {
    id: "chengyang-build",
    place: "程阳八寨",
    kind: "第 4 天 · 侗族木构",
    title: "桥楼连接村寨生活",
    description: "走访程阳永济桥、鼓楼、寨门与街巷，观察木构空间在居民生活、公共交往和文化传承中的作用。",
  },
  {
    id: "sanjiang-song",
    place: "三江",
    kind: "第 5 天 · 侗族大歌",
    title: "从歌班听见传承",
    description: "访谈歌队、传习人或演出组织者，了解大歌的学习方式、演唱场合、歌词含义和传承现状。",
  },
] as const satisfies readonly FieldRouteNode[];

const FULL_NODES = [
  {
    id: "chongzuo-brocade",
    place: "崇左市·访谈点待联络确认",
    kind: "第 1 天 · 壮锦非遗与乡村振兴",
    title: "从织造现场看见产业与传承",
    description: "围绕壮锦纹样、织造技艺、文创产品、直播销售、村集体产业和青年参与，访谈驻村书记、传承人、工坊或合作社成员。",
  },
  {
    id: "chongzuo-landscape",
    place: "大新·德天、明仕与花山",
    kind: "第 2 天 · 文旅融合观察",
    title: "在边关山水中看见文化连接",
    description: "结合德天跨国瀑布、明仕田园与花山岩画，观察山水景区如何连接壮族文化、边关文化、民族元素与旅游消费。",
  },
  {
    id: "liuzhou-transfer",
    place: "崇左 → 柳州",
    kind: "第 3 天 · 转场与阶段整理",
    title: "在转场中整理前两日线索",
    description: "完成崇左至柳州转场，整理访谈录音、照片、视频和观察笔记；抵达后视时间开展轻量城市文旅观察，并明确三江调研问题。",
  },
  {
    id: "chengyang-build",
    place: "三江·程阳八寨",
    kind: "第 4 天 · 木构与村寨空间",
    title: "从风雨桥走进侗寨公共生活",
    description: "走访程阳永济桥、鼓楼、寨门与街巷，观察木构空间在旅游展示、居民生活、公共交往、节庆活动和文化传承中的作用。",
  },
  {
    id: "sanjiang-song",
    place: "程阳八寨 / 三江县城",
    kind: "第 5 天 · 侗族大歌与青年传播",
    title: "歌声如何进入今天",
    description: "访谈侗族大歌歌队、传习人或演出组织者，了解学习方式、演唱场合、歌词含义和传承现状，并收集青年游客反馈。",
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
        <p className={styles.eyebrow}>五天实践路线</p>
        <h2 id={`${generatedId}-title`}>
          {variant === "full" ? "从崇左锦纹到三江歌声" : "五天，沿织、构与歌入桂"}
        </h2>
        <p className={styles.intro}>
          从壮锦访谈、边关山水到程阳桥楼与侗族大歌，五天路线把文化放回具体的人、地方与日常。
        </p>
      </header>

      <div className={styles.routeViewport}>
        <ol
          className={styles.routeTrack}
          style={{ "--route-count": routeNodes.length } as React.CSSProperties}
          aria-label="广西民族非遗五天实践路线"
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
        当前行程节点：{activeNode.place}，{activeNode.title}。{activeNode.description}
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
