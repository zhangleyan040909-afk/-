"use client";

import {
  ArrowUpRight,
  CalendarDots,
  MapTrifold,
  Quotes,
  UsersThree,
} from "@phosphor-icons/react";
import { AnimatePresence, motion, type MotionProps, useReducedMotion } from "framer-motion";
import {
  type ComponentType,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { GlassButton, GlassChapterLabel } from "./ui/glass";
import { TEAM_ARTICLE_URL, TEAM_DAYS, TEAM_MEMBERS } from "./team-data";
import styles from "./team-section.module.css";

type CompatibleMotionProps<Element extends HTMLElement> =
  Omit<HTMLAttributes<Element>, keyof MotionProps> & MotionProps;

type CardPointerTarget = {
  element: HTMLElement;
  x: number;
  y: number;
  shiftX: number;
  shiftY: number;
};

const MotionDiv = motion.div as unknown as ComponentType<CompatibleMotionProps<HTMLDivElement>>;

const wrapIndex = (index: number, length: number) => (index + length) % length;

export function TeamSection() {
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const dayRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const pointerFrameRef = useRef<number | null>(null);
  const pointerTargetRef = useRef({ x: 50, y: 50 });
  const cardPointerFrameRef = useRef<number | null>(null);
  const cardPointerTargetsRef = useRef(new Map<HTMLElement, Omit<CardPointerTarget, "element">>());
  const reducedMotion = useReducedMotion();

  const activeDay = TEAM_DAYS[activeDayIndex];

  useEffect(() => () => {
    if (pointerFrameRef.current !== null) cancelAnimationFrame(pointerFrameRef.current);
    if (cardPointerFrameRef.current !== null) cancelAnimationFrame(cardPointerFrameRef.current);
  }, []);

  const selectDay = (index: number, focus = false) => {
    const next = wrapIndex(index, TEAM_DAYS.length);
    setActiveDayIndex(next);
    if (focus) requestAnimationFrame(() => dayRefs.current[next]?.focus());
  };

  const handleDayKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keyMap: Record<string, number> = {
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
      Home: 0,
      End: TEAM_DAYS.length - 1,
    };
    if (keyMap[event.key] === undefined) return;
    event.preventDefault();
    selectDay(keyMap[event.key], true);
  };

  const updatePointer = (x: number, y: number) => {
    pointerTargetRef.current = { x, y };
    if (pointerFrameRef.current !== null || reducedMotion) return;
    pointerFrameRef.current = requestAnimationFrame(() => {
      sectionRef.current?.style.setProperty("--team-pointer-x", `${pointerTargetRef.current.x}%`);
      sectionRef.current?.style.setProperty("--team-pointer-y", `${pointerTargetRef.current.y}%`);
      pointerFrameRef.current = null;
    });
  };

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    updatePointer(
      ((event.clientX - bounds.left) / bounds.width) * 100,
      ((event.clientY - bounds.top) / bounds.height) * 100,
    );
  };

  const updateCardPointer = (target: CardPointerTarget) => {
    if (reducedMotion) return;
    const { element, ...position } = target;
    cardPointerTargetsRef.current.set(element, position);
    if (cardPointerFrameRef.current !== null) return;
    cardPointerFrameRef.current = requestAnimationFrame(() => {
      cardPointerTargetsRef.current.forEach((current, currentElement) => {
        currentElement.style.setProperty("--card-pointer-x", `${current.x}%`);
        currentElement.style.setProperty("--card-pointer-y", `${current.y}%`);
        currentElement.style.setProperty("--card-shift-x", `${current.shiftX}px`);
        currentElement.style.setProperty("--card-shift-y", `${current.shiftY}px`);
      });
      cardPointerTargetsRef.current.clear();
      cardPointerFrameRef.current = null;
    });
  };

  const handleCardPointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || reducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    updateCardPointer({
      element: event.currentTarget,
      x,
      y,
      shiftX: ((x - 50) / 50) * -3,
      shiftY: ((y - 50) / 50) * -2,
    });
  };

  const handleCardPointerLeave = (event: PointerEvent<HTMLElement>) => {
    updateCardPointer({
      element: event.currentTarget,
      x: 50,
      y: 24,
      shiftX: 0,
      shiftY: 0,
    });
  };

  const detailMotion = reducedMotion
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 0.14 } }
    : {
        initial: { opacity: 0, y: 8, clipPath: "inset(0 0 10% 0 round 14px)" },
        animate: { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0 round 14px)" },
        exit: { opacity: 0, y: -5, clipPath: "inset(8% 0 0 0 round 14px)" },
        transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section
      id="team"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="team-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => updatePointer(50, 50)}
    >
      <div className={styles.ambientPattern} aria-hidden="true" />

      <header className={styles.header}>
        <div className={styles.headerLead}>
          <GlassChapterLabel className={styles.chapterLabel} shape="joinery">
            共同织造者
          </GlassChapterLabel>
          <h2 id="team-title">八位同行者，<br />循着锦纹与歌声，<br />走进山河深处</h2>
        </div>
        <div className={styles.headerCopy}>
          <p>
            我们是北京交通大学“织、歌、构：听见锦纹里的风雨桥”暑期社会实践团。五天里，从博物馆与壮锦空间走进程阳八寨和侗族大歌传习场所，记录、访谈，也尝试让非遗被更多青年看见。
          </p>
          <strong>从“被观看的非遗”，走向“青年共创的非遗”。</strong>
          <ul aria-label="团队实践信息">
            <li><CalendarDots aria-hidden="true" />08.01—08.05</li>
            <li><UsersThree aria-hidden="true" />北京交通大学</li>
            <li><MapTrifold aria-hidden="true" />南宁—三江</li>
          </ul>
        </div>
      </header>

      <section className={styles.memberSection} aria-labelledby="team-members-title">
        <div className={styles.memberHeading}>
          <div>
            <span>成员小档案</span>
            <h3 id="team-members-title">八位共同织造者</h3>
          </div>
          <p>每个人都带着不同的专业与兴趣进入田野；移动指针，让名字、引语与经纬细节自然显现。</p>
        </div>

        <div className={styles.memberGrid} aria-label="实践团成员">
          {TEAM_MEMBERS.map((member, index) => (
            <article
              key={member.id}
              className={styles.memberCard}
              data-team-member={member.id}
              data-tone={(index + Math.floor(index / 4)) % 2 === 0 ? "ink" : "paper"}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
            >
              <span className={styles.cardMark} aria-hidden="true">{member.mark}</span>
              <div className={styles.cardTopline}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span>{member.role} · {member.major}</span>
              </div>
              <div className={styles.cardIdentity}>
                <h4>{member.name}</h4>
                <p>{member.descriptor}</p>
              </div>
              <blockquote>
                <Quotes aria-hidden="true" weight="fill" />
                <p>{member.quote}</p>
              </blockquote>
              <ul className={styles.cardInterests} aria-label={`${member.name}的兴趣`}>
                {member.interests.map((interest) => <li key={interest}>{interest}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <aside className={styles.fieldNotes} aria-labelledby="team-route-title">
        <div className={styles.fieldHeading}>
          <span>08.01—08.05</span>
          <h3 id="team-route-title">五日田野手记</h3>
          <p>点亮一天，查看这条文化线索如何向前生长。</p>
        </div>
        <div className={styles.dayTabs} role="tablist" aria-label="五日实践路线">
          {TEAM_DAYS.map((day, index) => (
            <button
              key={day.day}
              ref={(node) => { dayRefs.current[index] = node; }}
              id={`team-day-tab-${day.day}`}
              type="button"
              role="tab"
              aria-selected={activeDayIndex === index}
              aria-controls="team-day-detail"
              tabIndex={activeDayIndex === index ? 0 : -1}
              data-team-day={day.day}
              onClick={() => selectDay(index)}
              onKeyDown={(event) => handleDayKeyDown(event, index)}
            >
              <span>{day.date}</span>
              <b>{String(day.day).padStart(2, "0")}</b>
            </button>
          ))}
        </div>
        <div className={styles.dayDetailLive} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <MotionDiv
              key={activeDay.day}
              id="team-day-detail"
              className={styles.dayDetail}
              role="tabpanel"
              aria-labelledby={`team-day-tab-${activeDay.day}`}
              {...detailMotion}
            >
              <span>DAY {String(activeDay.day).padStart(2, "0")}</span>
              <h4>{activeDay.theme}</h4>
              <strong>{activeDay.place}</strong>
              <p>{activeDay.summary}</p>
            </MotionDiv>
          </AnimatePresence>
        </div>
      </aside>

      <footer className={styles.footer}>
        <div>
          <span>我们的工作方法</span>
          <p>博物馆调研 · 田野访谈 · 传承观察 · 青年传播</p>
        </div>
        <GlassButton
          className={styles.articleButton}
          href={TEAM_ARTICLE_URL}
          target="_blank"
          rel="noreferrer"
          variant="primary"
          shape="shuttle"
        >
          阅读活动原文 <ArrowUpRight weight="bold" />
        </GlassButton>
      </footer>
    </section>
  );
}
