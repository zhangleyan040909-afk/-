"use client";

/* eslint-disable @next/next/no-img-element -- Vinext's local image optimizer has no ASSETS binding in preview. */

import Link from "next/link";
import {
  ArrowRight,
  Blueprint,
  CaretRight,
  Cube,
  DiamondsFour,
  List,
  MagnifyingGlass,
  Mountains,
  MusicNotes,
  Pause,
  Play,
  TreeStructure,
  WaveSine,
  X,
} from "@phosphor-icons/react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MutableRefObject,
  type RefObject,
} from "react";
import styles from "./home.module.css";

type ThemeId = "brocade" | "song" | "architecture" | "landscape";

type PointerVector = {
  x: number;
  y: number;
};

const THEMES = [
  {
    id: "brocade" as const,
    mark: "锦",
    label: "壮锦图案",
    note: "经纬交织，纹藏万象",
    href: "/weave",
  },
  {
    id: "song" as const,
    mark: "歌",
    label: "侗族大歌",
    note: "众声相和，歌落村寨",
    href: "/song",
  },
  {
    id: "architecture" as const,
    mark: "构",
    label: "侗族建筑",
    note: "木骨榫卯，廊接风雨",
    href: "/build",
  },
  {
    id: "landscape" as const,
    mark: "山",
    label: "山水风光",
    note: "桂山漓水，云起千峰",
    href: "#route",
  },
];

const THEME_ICONS = {
  brocade: DiamondsFour,
  song: WaveSine,
  architecture: Blueprint,
  landscape: Mountains,
};

const STRUCTURES = [
  {
    id: "eaves",
    label: "层叠飞檐",
    eyebrow: "檐角",
    text: "层层屋檐向上收束，既形成鼓楼醒目的天际线，也回应广西多雨环境的排水需要。",
    x: "71%",
    y: "19%",
  },
  {
    id: "beams",
    label: "穿斗梁枋",
    eyebrow: "梁枋",
    text: "横梁、枋木与立柱互相咬合，把复杂屋顶的重量有序传递到木构骨架。",
    x: "83%",
    y: "34%",
  },
  {
    id: "joinery",
    label: "榫卯节点",
    eyebrow: "榫卯",
    text: "构件通过凹凸结合彼此锁定。少一枚铁钉，却能让木材在受力与岁月中彼此成全。",
    x: "67%",
    y: "43%",
  },
  {
    id: "bridge",
    label: "风雨桥廊",
    eyebrow: "桥廊",
    text: "桥上设廊、廊中可停。它连接道路，也容纳休憩、迎客、交谈与歌声。",
    x: "88%",
    y: "55%",
  },
];

const ROUTES = [
  { name: "程阳八寨", meta: "侗族大歌 · 鼓楼", href: "/song" },
  { name: "黄姚古镇", meta: "非遗民俗 · 古桥", href: "/field" },
  { name: "大新德天", meta: "边关风情 · 壮锦", href: "/weave" },
  { name: "龙脊梯田", meta: "农耕智慧 · 节庆", href: "/patterns" },
];

const STORY_COPY: Record<ThemeId, { index: string; title: string; copy: string; link: string }> = {
  brocade: {
    index: "01 / 经纬",
    title: "一梭过岭，万彩归锦",
    copy: "壮锦把太阳、铜鼓、花藤与鸟兽织进几何秩序。每一枚纹样，都是可以被阅读的山川记忆。",
    link: "/weave",
  },
  song: {
    index: "02 / 众声",
    title: "无弦自合，群声如林",
    copy: "侗族大歌以多声部合唱见长。没有指挥与伴奏，歌者在共同呼吸里找到彼此。",
    link: "/song",
  },
  architecture: {
    index: "03 / 木构",
    title: "檐承风雨，廊接人家",
    copy: "鼓楼、风雨桥与村寨相连。建筑不仅是技艺，也是一处议事、迎客与传唱的公共空间。",
    link: "/build",
  },
  landscape: {
    index: "04 / 山水",
    title: "山从水起，人在画中",
    copy: "从喀斯特峰林到梯田云海，广西的山水塑造了村寨、节律，也滋养着一代代手艺。",
    link: "/field",
  },
};

function SoundFieldCanvas({
  active,
  hostRef,
  pointerRef,
}: {
  active: boolean;
  hostRef: RefObject<HTMLElement | null>;
  pointerRef: MutableRefObject<PointerVector>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    if (!canvas || !host) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ripples: { x: number; y: number; born: number }[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let startedAt = performance.now();

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const addRipple = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType === "touch") return;
      const rect = host.getBoundingClientRect();
      ripples.push({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        born: performance.now(),
      });
      if (ripples.length > 4) ripples.shift();
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    const draw = (now: number) => {
      context.clearRect(0, 0, width, height);
      const elapsed = reducedMotion ? 0 : (now - startedAt) / 1000;
      const { x: pointerX, y: pointerY } = pointerRef.current;
      const centerX = width * 0.515 + pointerX * 7;
      const centerY = Math.min(height * 0.37, 360) + pointerY * 6;
      const intensity = active && !reducedMotion ? 1 : 0.28;

      context.save();
      context.lineWidth = 0.8;
      for (let ring = 0; ring < 13; ring += 1) {
        const baseRadius = 34 + ring * Math.min(23, width * 0.017);
        context.beginPath();
        for (let step = 0; step <= 120; step += 1) {
          const angle = (Math.PI * 2 * step) / 120;
          const tremor =
            Math.sin(angle * (3 + (ring % 4)) + elapsed * (0.75 + ring * 0.03)) *
            (2.1 + intensity * 3.1);
          const radius = baseRadius + tremor;
          const x = centerX + Math.cos(angle) * radius * 1.02;
          const y = centerY + Math.sin(angle) * radius * 0.94;
          if (step === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.strokeStyle =
          ring % 3 === 0
            ? `rgba(151, 110, 60, ${0.27 - ring * 0.009})`
            : `rgba(21, 80, 88, ${0.25 - ring * 0.008})`;
        context.stroke();
      }

      context.beginPath();
      const lineStart = width * 0.335;
      const lineEnd = width * 0.71;
      for (let x = lineStart; x <= lineEnd; x += 2) {
        const distance = Math.abs(x - centerX);
        const envelope = Math.max(0, 1 - distance / (width * 0.2));
        const y =
          centerY +
          Math.sin(x * 0.08 + elapsed * 2.3) *
            envelope *
            (active ? 18 : 5) *
            (0.45 + Math.sin(x * 0.017) * 0.35);
        if (x === lineStart) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = "rgba(148, 91, 48, 0.52)";
      context.lineWidth = 1;
      context.stroke();

      const pulse = active && !reducedMotion ? Math.sin(elapsed * 2.4) * 2 : 0;
      context.beginPath();
      context.arc(centerX, centerY, 22 + pulse, 0, Math.PI * 2);
      context.fillStyle = "rgba(16, 73, 81, 0.9)";
      context.fill();
      context.strokeStyle = "rgba(205, 164, 101, 0.92)";
      context.lineWidth = 1.5;
      context.stroke();

      for (let index = ripples.length - 1; index >= 0; index -= 1) {
        const age = (now - ripples[index].born) / 1000;
        if (age > 1.25) {
          ripples.splice(index, 1);
          continue;
        }
        context.beginPath();
        context.arc(ripples[index].x, ripples[index].y, 18 + age * 70, 0, Math.PI * 2);
        context.strokeStyle = `rgba(21, 80, 88, ${0.3 * (1 - age / 1.25)})`;
        context.lineWidth = 1;
        context.stroke();
      }
      context.restore();

      if (active || ripples.length > 0) frame = requestAnimationFrame(draw);
    };

    const onResize = () => {
      resize();
      cancelAnimationFrame(frame);
      startedAt = performance.now();
      frame = requestAnimationFrame(draw);
    };
    window.addEventListener("resize", onResize, { passive: true });
    host.addEventListener("pointerdown", addRipple, { passive: true });
    resize();
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      host.removeEventListener("pointerdown", addRipple);
    };
  }, [active, hostRef, pointerRef]);

  return <canvas ref={canvasRef} className={styles.soundField} aria-hidden="true" />;
}

function JourneyCanvas({ activeTheme }: { activeTheme: ThemeId }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !host || !context) return;

    const draw = () => {
      const rect = host.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(rect.width * ratio));
      canvas.height = Math.max(1, Math.round(rect.height * ratio));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, rect.width, rect.height);

      const y = rect.height * 0.5;
      context.beginPath();
      context.moveTo(-20, y - 18);
      context.bezierCurveTo(rect.width * 0.18, y + 54, rect.width * 0.34, y - 50, rect.width * 0.52, y + 8);
      context.bezierCurveTo(rect.width * 0.68, y + 68, rect.width * 0.78, y - 30, rect.width + 20, y - 4);
      context.strokeStyle = "rgba(24, 82, 89, 0.82)";
      context.lineWidth = 2.1;
      context.stroke();

      context.beginPath();
      context.moveTo(-20, y - 13);
      context.bezierCurveTo(rect.width * 0.18, y + 59, rect.width * 0.34, y - 45, rect.width * 0.52, y + 13);
      context.bezierCurveTo(rect.width * 0.68, y + 73, rect.width * 0.78, y - 25, rect.width + 20, y + 1);
      context.strokeStyle = "rgba(180, 130, 65, 0.72)";
      context.lineWidth = 1;
      context.stroke();

      const activeIndex = THEMES.findIndex((theme) => theme.id === activeTheme);
      const points = [0.2, 0.41, 0.68, 0.89];
      points.forEach((position, index) => {
        context.beginPath();
        context.arc(rect.width * position, y + [20, 46, 0, 22][index], index === activeIndex ? 7 : 3, 0, Math.PI * 2);
        context.fillStyle = index === activeIndex ? "rgba(148, 83, 48, 0.9)" : "rgba(176, 129, 68, 0.8)";
        context.fill();
      });
    };

    window.addEventListener("resize", draw, { passive: true });
    draw();
    return () => window.removeEventListener("resize", draw);
  }, [activeTheme]);

  return <canvas ref={canvasRef} className={styles.journeyCanvas} aria-hidden="true" />;
}

function MiniWave({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;
    const host = canvas.parentElement;
    if (!host) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (now: number) => {
      context.clearRect(0, 0, width, height);
      const colors = ["#4f7778", "#b58b63", "#9b5340"];
      colors.forEach((color, row) => {
        const baseline = 12 + row * 17;
        context.beginPath();
        for (let x = 0; x <= width; x += 2) {
          const motion = active && !reducedMotion ? now * 0.003 : 0;
          const y = baseline + Math.sin(x * (0.1 + row * 0.03) + motion) * (3.2 + row);
          if (x === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
        }
        context.strokeStyle = color;
        context.globalAlpha = 0.76;
        context.lineWidth = 1;
        context.stroke();
      });
      context.globalAlpha = 1;
      if (active) frame = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize, { passive: true });
    resize();
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [active]);

  return <canvas ref={canvasRef} className={styles.miniWave} aria-hidden="true" />;
}

function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return THEMES;
    return THEMES.filter((theme) => `${theme.label}${theme.note}`.toLowerCase().includes(value));
  }, [query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      requestAnimationFrame(() => inputRef.current?.focus());
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.searchDialog}
      aria-labelledby="search-title"
      onClose={onClose}
      onCancel={onClose}
    >
      <div className={styles.dialogHead}>
        <div>
          <span>检索非遗线索</span>
          <h2 id="search-title">从一个纹样或一段歌声开始</h2>
        </div>
        <button type="button" aria-label="关闭搜索" onClick={onClose}>
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <label className={styles.searchField}>
        <MagnifyingGlass size={21} aria-hidden="true" />
        <span className={styles.srOnly}>搜索关键词</span>
        <input
          ref={inputRef}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="试试“壮锦”“大歌”“风雨桥”"
        />
      </label>
      <div className={styles.searchResults} aria-live="polite">
        {results.length ? (
          results.map((theme) => (
            <Link href={theme.href} key={theme.id} onClick={onClose}>
              <span>{theme.mark}</span>
              <strong>{theme.label}</strong>
              <small>{theme.note}</small>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          ))
        ) : (
          <p>暂未找到对应线索，可以换一个关键词。</p>
        )}
      </div>
    </dialog>
  );
}

export function HeritageLanding() {
  const heroRef = useRef<HTMLElement>(null);
  const pointerRef = useRef<PointerVector>({ x: 0, y: 0 });
  const pointerFrame = useRef(0);
  const [soundscapeActive, setSoundscapeActive] = useState(false);
  const [activeTheme, setActiveTheme] = useState<ThemeId>("architecture");
  const [activeStructure, setActiveStructure] = useState("joinery");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [accent, setAccent] = useState("#174f58");
  const [joineryScale, setJoineryScale] = useState(85);
  const [altitude, setAltitude] = useState(628);

  const selectedStructure =
    STRUCTURES.find((structure) => structure.id === activeStructure) ?? STRUCTURES[0];

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(finePointer.matches && !reducedMotion.matches);
    update();
    finePointer.addEventListener("change", update);
    reducedMotion.addEventListener("change", update);
    return () => {
      finePointer.removeEventListener("change", update);
      reducedMotion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const sections = THEMES.map((theme) => document.getElementById(`theme-${theme.id}`)).filter(
      (section): section is HTMLElement => Boolean(section),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.id.replace("theme-", "") as ThemeId | undefined;
        if (id && THEMES.some((theme) => theme.id === id)) setActiveTheme(id);
      },
      { rootMargin: "-25% 0px -55%", threshold: [0.08, 0.35, 0.7] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setActiveStructure("joinery");
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const onHeroPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!motionAllowed) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x, y };
    cancelAnimationFrame(pointerFrame.current);
    pointerFrame.current = requestAnimationFrame(() => {
      heroRef.current?.style.setProperty("--mx", x.toFixed(3));
      heroRef.current?.style.setProperty("--my", y.toFixed(3));
    });
  };

  const resetPointer = () => {
    pointerRef.current = { x: 0, y: 0 };
    heroRef.current?.style.setProperty("--mx", "0");
    heroRef.current?.style.setProperty("--my", "0");
  };

  const pageStyle = { "--ui-accent": accent } as CSSProperties;

  return (
    <div className={styles.page} style={pageStyle}>
      <a className={styles.skipLink} href="#main-content">
        跳到主要内容
      </a>

      <header className={styles.header}>
        <Link className={styles.brand} href="#top" aria-label="听见八桂首页">
          <span className={styles.brandMark} aria-hidden="true">
            <DiamondsFour size={33} weight="thin" />
          </span>
          <span className={styles.srOnly}>听见八桂</span>
        </Link>

        <button
          className={styles.menuButton}
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="primary-navigation"
          aria-label={mobileMenuOpen ? "收起导航" : "展开导航"}
          onClick={() => setMobileMenuOpen((value) => !value)}
        >
          {mobileMenuOpen ? <X size={24} /> : <List size={24} />}
        </button>

        <nav
          id="primary-navigation"
          className={`${styles.primaryNav} ${mobileMenuOpen ? styles.primaryNavOpen : ""}`}
          aria-label="主导航"
        >
          <a className={styles.currentNav} href="#top" onClick={() => setMobileMenuOpen(false)}>
            首页
          </a>
          <a href="#themes" onClick={() => setMobileMenuOpen(false)}>
            非遗项目
          </a>
          <Link href="/people" onClick={() => setMobileMenuOpen(false)}>
            传承人
          </Link>
          <a href="#route" onClick={() => setMobileMenuOpen(false)}>
            资讯动态
          </a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>
            关于八桂
          </a>
          <button type="button" aria-label="搜索非遗内容" onClick={() => setSearchOpen(true)}>
            <MagnifyingGlass size={22} aria-hidden="true" />
          </button>
        </nav>
      </header>

      <main id="main-content">
        <section
          id="top"
          ref={heroRef}
          className={`${styles.hero} ${soundscapeActive ? styles.heroSoundOn : ""}`}
          aria-labelledby="hero-title"
          onPointerMove={onHeroPointerMove}
          onPointerLeave={resetPointer}
        >
          <SoundFieldCanvas active={soundscapeActive} hostRef={heroRef} pointerRef={pointerRef} />
          <button
            className={styles.resonanceButton}
            type="button"
            aria-label={soundscapeActive ? "暂停动态声景" : "开启动态声景"}
            aria-pressed={soundscapeActive}
            onClick={() => setSoundscapeActive((value) => !value)}
          >
            {soundscapeActive ? <Pause size={18} weight="fill" /> : <Play size={18} weight="fill" />}
          </button>

          <div className={styles.landscapeBackdrop} aria-hidden="true">
            <img src="/heritage-divider-v2.png" alt="" width="1983" height="793" decoding="async" />
          </div>

          <div className={styles.heroCopy}>
            <p className={styles.kicker}>广西非物质文化遗产 · 数字声景</p>
            <h1 id="hero-title">听见八桂</h1>
            <p className={styles.heroSubline}>山有回声，锦有经纬</p>
            <div className={styles.titleRule} aria-hidden="true">
              <span />
              <DiamondsFour size={18} />
              <span />
            </div>
            <div className={styles.heroActions}>
              <button
                className={styles.soundButton}
                type="button"
                aria-pressed={soundscapeActive}
                aria-describedby="sound-mode-note"
                onClick={() => setSoundscapeActive((value) => !value)}
              >
                <span>{soundscapeActive ? "暂停声景" : "开启声景"}</span>
                <span className={styles.actionIcon} aria-hidden="true">
                  {soundscapeActive ? <Pause size={20} weight="fill" /> : <Play size={20} weight="fill" />}
                </span>
              </button>
              <p id="sound-mode-note" className={styles.soundNote}>
                {soundscapeActive ? "动态声纹正在随指针回应" : "开启后可唤醒动态声纹"}
              </p>
              <a className={styles.mapLink} href="#route">
                探索地图 <CaretRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.musicGlyphs} aria-hidden="true">
            <MusicNotes size={19} />
            <MusicNotes size={15} />
          </div>

          <div className={styles.structureStage} role="group" aria-label="侗族建筑构件互动图">
            <div className={styles.structureCrop} aria-hidden="true">
              <img
                className={styles.structureImage}
                src="/soundscape-timber-merge.png"
                alt=""
                width="1487"
                height="1058"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <div className={styles.structureHotspots}>
              {STRUCTURES.map((structure) => (
                <button
                  key={structure.id}
                  type="button"
                  className={activeStructure === structure.id ? styles.hotspotActive : ""}
                  style={{ "--spot-x": structure.x, "--spot-y": structure.y } as CSSProperties}
                  aria-label={`查看${structure.label}`}
                  aria-pressed={activeStructure === structure.id}
                  aria-controls="structure-detail"
                  onPointerEnter={() => setActiveStructure(structure.id)}
                  onFocus={() => setActiveStructure(structure.id)}
                  onClick={() => setActiveStructure(structure.id)}
                >
                  <span aria-hidden="true" />
                </button>
              ))}
            </div>
            <aside id="structure-detail" className={styles.structureDetail} aria-live="polite">
              <span>{selectedStructure.eyebrow}</span>
              <h2>{selectedStructure.label}</h2>
              <p>{selectedStructure.text}</p>
              <Link href="/build">
                拆解木构 <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </aside>
            <div className={styles.structureTabs} aria-label="选择建筑构件">
              {STRUCTURES.map((structure) => (
                <button
                  type="button"
                  key={structure.id}
                  aria-pressed={activeStructure === structure.id}
                  onClick={() => setActiveStructure(structure.id)}
                >
                  {structure.eyebrow}
                </button>
              ))}
            </div>
          </div>

          <nav className={styles.themeJourney} aria-label="四条非遗线索">
            <JourneyCanvas activeTheme={activeTheme} />
            <div className={styles.themeNodes}>
              {THEMES.map((theme, index) => {
                const Icon = THEME_ICONS[theme.id];
                return (
                  <a
                    key={theme.id}
                    className={activeTheme === theme.id ? styles.themeNodeActive : ""}
                    href={`#theme-${theme.id}`}
                    aria-current={activeTheme === theme.id ? "location" : undefined}
                    style={{ "--node-index": index } as CSSProperties}
                    onClick={() => setActiveTheme(theme.id)}
                    onFocus={() => setActiveTheme(theme.id)}
                  >
                    <span className={styles.themeIcon}>
                      <Icon size={21} weight="thin" aria-hidden="true" />
                    </span>
                    <span>
                      <strong>{theme.label}</strong>
                      <small>{theme.note}</small>
                    </span>
                  </a>
                );
              })}
            </div>
          </nav>

          <section className={styles.widgetDeck} aria-label="非遗数据小组件">
            <article className={styles.widget}>
              <div className={styles.widgetTitle}>
                <DiamondsFour size={17} aria-hidden="true" />
                <span>壮锦色线</span>
              </div>
              <div className={styles.threadPalette} role="group" aria-label="切换页面强调色">
                {["#173f51", "#175c5b", "#b38955", "#8f4130", "#d8c8ae"].map((color, index) => (
                  <button
                    type="button"
                    key={color}
                    className={accent === color ? styles.threadActive : ""}
                    style={{ "--thread-color": color } as CSSProperties}
                    aria-label={`选择第 ${index + 1} 种壮锦色线`}
                    aria-pressed={accent === color}
                    onClick={() => setAccent(color)}
                  />
                ))}
              </div>
            </article>

            <article className={styles.widget}>
              <div className={styles.widgetTitle}>
                <WaveSine size={17} aria-hidden="true" />
                <span>多声部波形</span>
                <button
                  type="button"
                  aria-label={soundscapeActive ? "暂停动态波形" : "播放动态波形"}
                  aria-pressed={soundscapeActive}
                  onClick={() => setSoundscapeActive((value) => !value)}
                >
                  {soundscapeActive ? <Pause size={14} weight="fill" /> : <Play size={14} weight="fill" />}
                </button>
              </div>
              <MiniWave active={soundscapeActive} />
            </article>

            <article className={styles.widget}>
              <div className={styles.widgetTitle}>
                <TreeStructure size={17} aria-hidden="true" />
                <span>榫卯结构</span>
                <output>{joineryScale}cm</output>
              </div>
              <div className={styles.joineryReadout}>
                <Cube size={40} weight="thin" aria-hidden="true" />
                <label>
                  <span className={styles.srOnly}>查看榫卯结构尺度</span>
                  <input
                    type="range"
                    min="20"
                    max="150"
                    value={joineryScale}
                    onChange={(event) => setJoineryScale(Number(event.target.value))}
                  />
                </label>
              </div>
            </article>

            <article className={styles.widget}>
              <div className={styles.widgetTitle}>
                <Mountains size={17} aria-hidden="true" />
                <span>山水海拔</span>
                <output>{altitude}m</output>
              </div>
              <label className={styles.altitudeProfile}>
                <span className={styles.srOnly}>查看山水海拔</span>
                <Mountains size={60} weight="thin" aria-hidden="true" />
                <input
                  type="range"
                  min="80"
                  max="1800"
                  value={altitude}
                  onChange={(event) => setAltitude(Number(event.target.value))}
                />
              </label>
            </article>
          </section>
        </section>

        <section id="route" className={styles.routeSection} aria-labelledby="route-title">
          <div className={styles.routeIntro}>
            <div>
              <p>沿声入寨 · FIELD NOTES</p>
              <h2 id="route-title">循着一条声纹，走进八桂</h2>
            </div>
            <p>
              从三江鼓楼到龙脊梯田，非遗不是静止的展品。它仍在桥廊、歌队、织机与山水之间发生。
            </p>
          </div>
          <div className={styles.routeVisual} aria-hidden="true">
            <img src="/heritage-divider-v2.png" alt="" width="1983" height="793" loading="lazy" decoding="async" />
          </div>
          <ol className={styles.routeStops}>
            {ROUTES.map((route, index) => (
              <li key={route.name}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{route.name}</h3>
                  <p>{route.meta}</p>
                </div>
                <Link href={route.href} aria-label={`查看${route.name}`}>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <section id="themes" className={styles.storySection} aria-labelledby="stories-title">
          <div className={styles.storyVisual}>
            <img
              src="/motif-panels-v2.png"
              alt="壮锦纹样、声纹、风雨桥与鼓楼组成的广西非遗图谱"
              width="1254"
              height="1254"
              loading="lazy"
              decoding="async"
            />
            <span>四象图谱 · 壮锦 / 歌 / 构 / 山水</span>
          </div>
          <div className={styles.storyList}>
            <div className={styles.storyHeading}>
              <p>HERITAGE ATLAS</p>
              <h2 id="stories-title">四种文化肌理，一幅八桂长卷</h2>
            </div>
            {THEMES.map((theme) => {
              const item = STORY_COPY[theme.id];
              const Icon = THEME_ICONS[theme.id];
              return (
                <article id={`theme-${theme.id}`} key={theme.id} tabIndex={-1}>
                  <div className={styles.storyIndex}>
                    <Icon size={22} weight="thin" aria-hidden="true" />
                    <span>{item.index}</span>
                  </div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                    <Link href={item.link}>
                      进入专题 <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section id="about" className={styles.aboutSection} aria-labelledby="about-title">
          <div>
            <p>GUANGXI · LIVING HERITAGE</p>
            <h2 id="about-title">让被听见的文化，继续生长</h2>
          </div>
          <p>
            “听见八桂”以数字交互记录壮锦、侗歌、木构与山水。这里是一座入口，也是一份不断更新的田野笔记。
          </p>
          <Link href="/people">
            遇见传承人 <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>听见八桂 · 广西非遗文化数字声景</span>
        <nav aria-label="页脚导航">
          <Link href="/patterns">纹样图谱</Link>
          <Link href="/people">人物采集</Link>
          <Link href="/field">田野路线</Link>
        </nav>
      </footer>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
