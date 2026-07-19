"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDots,
  MapTrifold,
  Quotes,
  UsersThree,
} from "@phosphor-icons/react";
import { AnimatePresence, motion, type MotionProps, useReducedMotion } from "framer-motion";
import {
  type ComponentType,
  type CSSProperties,
  type HTMLAttributes,
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { GlassButton, GlassChapterLabel, GlassIconButton } from "./ui/glass";
import { TEAM_ARTICLE_URL, TEAM_DAYS, TEAM_MEMBERS } from "./team-data";
import styles from "./team-section.module.css";

type CompatibleMotionProps<Element extends HTMLElement> =
  Omit<HTMLAttributes<Element>, keyof MotionProps> & MotionProps;

const MotionArticle = motion.article as unknown as ComponentType<CompatibleMotionProps<HTMLElement>>;
const MotionDiv = motion.div as unknown as ComponentType<CompatibleMotionProps<HTMLDivElement>>;

const wrapIndex = (index: number, length: number) => (index + length) % length;

export function TeamSection() {
  const [activeMemberIndex, setActiveMemberIndex] = useState(0);
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const memberRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dayRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const sectionRef = useRef<HTMLElement>(null);
  const pointerFrameRef = useRef<number | null>(null);
  const pointerTargetRef = useRef({ x: 50, y: 50 });
  const reducedMotion = useReducedMotion();

  const activeMember = TEAM_MEMBERS[activeMemberIndex];
  const activeDay = TEAM_DAYS[activeDayIndex];

  useEffect(() => () => {
    if (pointerFrameRef.current !== null) cancelAnimationFrame(pointerFrameRef.current);
  }, []);

  const selectMember = (index: number, focus = false) => {
    const next = wrapIndex(index, TEAM_MEMBERS.length);
    setActiveMemberIndex(next);
    if (focus) requestAnimationFrame(() => memberRefs.current[next]?.focus());
  };

  const selectDay = (index: number, focus = false) => {
    const next = wrapIndex(index, TEAM_DAYS.length);
    setActiveDayIndex(next);
    if (focus) requestAnimationFrame(() => dayRefs.current[next]?.focus());
  };

  const handleMemberKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keyMap: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: TEAM_MEMBERS.length - 1,
    };
    if (keyMap[event.key] === undefined) return;
    event.preventDefault();
    selectMember(keyMap[event.key], true);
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

  const sectionStyle = {
    "--active-member-index": activeMemberIndex,
  } as CSSProperties;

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
      style={sectionStyle}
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
          <h2 id="team-title">八个人，<br />把田野做成可被听见的作品</h2>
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

      <div className={styles.workbench}>
        <div className={styles.memberColumn}>
          <div className={styles.columnHeading}>
            <span>成员织谱</span>
            <small>点击姓名，翻开人物小档案</small>
          </div>
          <div className={styles.memberRail} role="tablist" aria-label="实践团成员">
            <span className={styles.activeThread} aria-hidden="true" />
            {TEAM_MEMBERS.map((member, index) => (
              <button
                key={member.id}
                ref={(node) => { memberRefs.current[index] = node; }}
                id={`team-member-tab-${member.id}`}
                className={styles.memberTab}
                type="button"
                role="tab"
                aria-selected={activeMemberIndex === index}
                aria-controls="team-member-detail"
                tabIndex={activeMemberIndex === index ? 0 : -1}
                data-team-member={member.id}
                onClick={() => selectMember(index)}
                onKeyDown={(event) => handleMemberKeyDown(event, index)}
              >
                <span className={styles.memberOrdinal}>{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.memberName}>{member.name}</span>
                <span className={styles.memberRole}>{member.role}</span>
              </button>
            ))}
          </div>
        </div>

        <div className={styles.detailStage} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <MotionArticle
              key={activeMember.id}
              id="team-member-detail"
              className={styles.memberDetail}
              role="tabpanel"
              aria-labelledby={`team-member-tab-${activeMember.id}`}
              {...detailMotion}
            >
              <span className={styles.memberMark} aria-hidden="true">{activeMember.mark}</span>
              <div className={styles.detailTopline}>
                <span>{String(activeMemberIndex + 1).padStart(2, "0")} / {String(TEAM_MEMBERS.length).padStart(2, "0")}</span>
                <span>{activeMember.role}</span>
              </div>
              <div className={styles.detailIdentity}>
                <h3>{activeMember.name}</h3>
                <p>{activeMember.major}</p>
              </div>
              <p className={styles.descriptor}>{activeMember.descriptor}</p>
              <blockquote>
                <Quotes aria-hidden="true" weight="fill" />
                <p>{activeMember.quote}</p>
              </blockquote>
              <ul className={styles.interests} aria-label={`${activeMember.name}的兴趣`}>
                {activeMember.interests.map((interest) => <li key={interest}>{interest}</li>)}
              </ul>
              <div className={styles.memberControls}>
                <GlassIconButton
                  className={styles.memberControl}
                  label="上一位成员"
                  shape="joinery"
                  onClick={() => selectMember(activeMemberIndex - 1)}
                >
                  <ArrowLeft weight="bold" />
                </GlassIconButton>
                <span aria-hidden="true">沿经纬继续认识</span>
                <GlassIconButton
                  className={styles.memberControl}
                  label="下一位成员"
                  shape="joinery"
                  onClick={() => selectMember(activeMemberIndex + 1)}
                >
                  <ArrowRight weight="bold" />
                </GlassIconButton>
              </div>
            </MotionArticle>
          </AnimatePresence>
        </div>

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
      </div>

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
