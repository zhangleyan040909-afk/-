import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

function cssToken(css, name) {
  return css
    .match(new RegExp(`--${name}\\s*:\\s*([^;]+);`))?.[1]
    .replace(/\s+/g, " ")
    .trim();
}

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the cinematic heritage landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>听见锦纹里的风雨桥｜广西非遗文化声景<\/title>/);
  assert.match(html, /锦纹里藏着山河，风雨桥收住歌声/);
  assert.match(html, /经纬壮锦/);
  assert.match(html, /侗族大歌/);
  assert.match(html, /侗族建筑/);
  assert.match(html, /与山河共生/);
  assert.match(html, /形成山、水、林、田、寨完整的生态景观/);
  assert.match(html, /UNESCO · 非物质文化遗产/);
  assert.doesNotMatch(html, /进入完整田野路线/);
  assert.doesNotMatch(html, /内容保持清晰稳定|交互像从/);
  assert.equal((html.match(/<video\b/g) ?? []).length, 2);
  assert.doesNotMatch(html, /<video[^>]*\sloop(?:=|\s|>)/i);
  assert.doesNotMatch(html, /Starter Project|Your site is taking shape|react-loading-skeleton/);
});

test("uses the rAF media, soundscape, shared Eastern glass system, and drag navigation", async () => {
  const [page, landing, fadingVideo, blurText, soundscape, glassNav, ambientPointer, glassCss, globals, layout, homeCss] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/HeritageLanding.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/FadingVideo.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/BlurText.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/SoundscapePlayer.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/GlassNav.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/AmbientPointer.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/ui/glass/glass.module.css", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/home.module.css", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<HeritageLanding \/>/);
  assert.match(landing, /^"use client";/);
  assert.match(landing, /framer-motion/);
  assert.match(landing, /<SoundscapePlayer[\s\S]*onPlayingChange=\{setSoundscapeActive\}[\s\S]*onOpenChange=\{setSoundscapeOpen\}/);
  assert.match(landing, /<AmbientPointer scopeRef=\{rootRef\}/);
  assert.match(landing, /<GlassNav items=\{NAV_LINKS\}/);
  assert.doesNotMatch(landing, /<FieldRoute variant="compact"/);
  assert.doesNotMatch(landing, /import \{ FieldRoute \}/);
  assert.match(landing, /styles\.heroOrnament/);
  assert.match(landing, /styles\.heroOrnamentDrift/);
  assert.match(landing, /heritage-divider-v2\.png/);
  assert.match(landing, /styles\.themeCard/);
  assert.match(landing, /className=\{styles\.cardImage\}/);
  assert.match(landing, /zhuang-brocade-loom-binyang-hero\.webp/);
  assert.match(landing, /dong-grand-song-qiandongnan-circle\.webp/);
  assert.match(landing, /chengyang-bridge-river\.webp/);
  assert.doesNotMatch(landing, /styles\.themeStory/);
  assert.doesNotMatch(landing, /styles\.logo|navSpacer/);
  assert.match(fadingVideo, /FADE_MS = 500/);
  assert.match(fadingVideo, /FADE_OUT_LEAD = 0\.55/);
  assert.match(fadingVideo, /requestAnimationFrame/);
  assert.match(fadingVideo, /cancelAnimationFrame/);
  assert.match(fadingVideo, /addEventListener\("loadeddata"/);
  assert.match(fadingVideo, /addEventListener\("timeupdate"/);
  assert.match(fadingVideo, /addEventListener\("ended"/);
  assert.doesNotMatch(fadingVideo, /\sloop(?:=|\s|>)/);
  assert.match(blurText, /IntersectionObserver/);
  assert.match(blurText, /blur\(10px\).*blur\(5px\).*blur\(0px\)/s);
  assert.match(soundscape, /CLIP_SECONDS = 12/);
  assert.match(soundscape, /type MediaState = "idle" \| "loading" \| "ready" \| "waiting" \| "error"/);
  assert.match(soundscape, /<audio/);
  assert.match(soundscape, /aria-pressed=\{isPlaying\}/);
  assert.match(soundscape, /aria-busy=\{isBusy\}/);
  assert.match(soundscape, /onOpenChange\?\.\(isRevealed\)/);
  assert.match(soundscape, /type="range"/);
  assert.match(soundscape, /handleSeek\(Number\(event\.target\.value\)\)/);
  assert.match(soundscape, /handleVolume\(Number\(event\.target\.value\)\)/);
  assert.match(soundscape, /onClick=\{toggleMute\}/);
  assert.match(soundscape, /onWaiting=\{\(\) => setMediaState\("waiting"\)\}/);
  assert.match(soundscape, /onCanPlay=\{\(\) => setMediaState\("ready"\)\}/);
  assert.match(soundscape, /--sound-progress/);
  assert.match(soundscape, /--sound-volume/);
  assert.match(soundscape, /Apple Music/);
  assert.match(glassNav, /role="slider"/);
  assert.match(glassNav, /aria-orientation="horizontal"/);
  assert.match(glassNav, /setPointerCapture/);
  assert.match(glassNav, /releasePointerCapture/);
  assert.match(glassNav, /requestAnimationFrame/);
  assert.match(glassNav, /VELOCITY_WINDOW_MS = 96/);
  assert.match(glassNav, /MOMENTUM_HORIZON_MS = 172/);
  assert.match(glassNav, /function rubberBand/);
  assert.match(glassNav, /getCoalescedEvents/);
  assert.match(glassNav, /velocityTerm = initialVelocity \+ SPRING_OMEGA \* displacement/);
  assert.match(glassNav, /Math\.exp\(-SPRING_OMEGA \* elapsed\)/);
  assert.match(glassNav, /animateTo\(targetIndex, velocity \* 1000\)/);
  assert.doesNotMatch(glassNav, /setTimeout\s*\(/);
  assert.match(ambientPointer, /requestAnimationFrame/);
  assert.match(ambientPointer, /const cursorLerp = 0\.22/);
  assert.match(ambientPointer, /any-pointer: fine/);
  assert.match(ambientPointer, /--drift-x/);
  assert.match(ambientPointer, /--ornament-drift-x/);
  assert.match(homeCss, /\.themeGrid[\s\S]{0,180}grid-template-columns:\s*repeat\(3/);
  assert.match(homeCss, /\.heroOrnamentDrift[\s\S]{0,220}--ornament-drift-x/);
  assert.match(homeCss, /\.soundscapeOpen \.heroContent[\s\S]{0,80}z-index:\s*7/);
  assert.match(homeCss, /\.soundscapeOpen \.heroActions[\s\S]{0,80}z-index:\s*2/);
  assert.match(homeCss, /@media \(max-width:\s*780px\)[\s\S]*\.soundscapeOpen \.soundscapeDock\s*\{\s*flex-basis:\s*100%/);
  assert.match(glassCss, /scale\(0\.985\)/);
  assert.match(glassCss, /prefers-reduced-transparency:\s*reduce/);
  assert.match(glassCss, /forced-colors:\s*active/);
  assert.match(globals, /--glass-bg-light/);
  assert.match(globals, /--glass-refraction/);
  assert.match(globals, /--pointer-x/);
  assert.match(globals, /--glass-material-light/);
  assert.match(globals, /--glass-material-medium/);
  assert.match(globals, /--glass-material-heavy/);
  assert.match(globals, /--glass-shadow-light/);
  assert.match(globals, /--glass-shadow-medium/);
  assert.match(globals, /--glass-shadow-heavy/);
  assert.match(globals, /\.glass-surface\[data-glass-weight="light"\]/);
  assert.match(globals, /\.glass-surface\[data-glass-weight="medium"\]/);
  assert.match(globals, /\.glass-surface\[data-glass-weight="heavy"\]/);
  assert.match(globals, /-webkit-text-size-adjust:\s*100%/);
  assert.match(globals, /(?<!-webkit-)text-size-adjust:\s*100%/);
  assert.doesNotMatch(globals, /blur\(50px\)/);
  assert.doesNotMatch(globals, /mix-blend-mode:\s*difference/);
  assert.match(layout, /听见锦纹里的风雨桥｜广西非遗文化声景/);
});

const topicCases = [
  ["/weave", "经纬藏山", "zhuang-textile-shop-folk-village.webp"],
  ["/song", "众声成寨", "dong-grand-song-smithsonian-01.webp"],
  ["/build", "桥楼入云", "chengyang-village-overview.webp"],
  ["/field", "五日入桂", "guilin-li-river-hero.webp"],
];

test("renders four image-rich, sourced independent topic pages", async () => {
  for (const [pathname, title, heroName] of topicCases) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    const html = await response.text();
    assert.match(html, new RegExp(`<h1[^>]*>${title}<\\/h1>`), pathname);
    assert.match(html, new RegExp(`<title>${title}｜听见锦纹里的风雨桥<\\/title>`), pathname);
    assert.match(html, new RegExp(heroName.replaceAll(".", "\\.")), pathname);
    const imgSources = [...html.matchAll(/<img[^>]+\bsrc="([^"]+)"/g)].map((match) => match[1]);
    const svgImageSources = [...html.matchAll(/<image[^>]+\bhref="([^"]+)"/g)].map((match) => match[1]);
    const imageSources = new Set([...imgSources, ...svgImageSources]);
    assert.ok(imageSources.size >= 4, `${pathname} should render at least four distinct images`);
    assert.equal(new Set(imgSources).size, imgSources.length, `${pathname} should not repeat a semantic image`);
    assert.match(html, /资料与延伸阅读/, pathname);
    assert.match(html, /继续沿线探索/, pathname);
    assert.doesNotMatch(html, /高清线索|自动流转|拖动或手动切换/, pathname);
    assert.doesNotMatch(html, /Wikimedia Commons|CC BY|已等比缩放|首图与许可/, pathname);
  }
});

test("removes the obsolete patterns and people topic routes", async () => {
  for (const pathname of ["/patterns", "/people"]) {
    const response = await render(pathname);
    assert.equal(response.status, 404, pathname);
  }
});

test("uses a unique-image autoplay story carousel and a dedicated full-screen village camera", async () => {
  const [topicPage, carousel, animatedHero, villageHero, motionRecipes, animatedCss, villageCss, topicCss] = await Promise.all([
    readFile(new URL("../app/TopicPage.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/TopicStoryCarousel.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/AnimatedImageHero.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/FullscreenVillageHero.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/image-motion-recipes.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/animated-image-hero.module.css", import.meta.url), "utf8"),
    readFile(new URL("../app/fullscreen-village-hero.module.css", import.meta.url), "utf8"),
    readFile(new URL("../app/topic.module.css", import.meta.url), "utf8"),
  ]);

  assert.match(topicPage, /<TopicStoryCarousel/);
  assert.match(topicPage, /<GlassNav/);
  assert.match(topicPage, /<FieldRoute variant="full"/);
  assert.match(topicPage, /<BackToTop/);
  assert.match(topicPage, /styles\.moduleListItinerary/);
  assert.match(topicPage, /第 \$\{index \+ 1\} 天 · 实践行程/);
  assert.doesNotMatch(topicPage, /heroCredit/);
  assert.match(carousel, /window\.setInterval/);
  assert.match(carousel, /setAutoplayPaused/);
  assert.match(carousel, /暂停自动播放/);
  assert.match(carousel, /<GlassIconButton/);
  assert.match(carousel, /IntersectionObserver/);
  assert.match(carousel, /useReducedMotion/);
  assert.match(carousel, /DRAG_INTENT_PX = 9/);
  assert.match(carousel, /MOMENTUM_SECONDS = 0\.18/);
  assert.match(carousel, /RUBBER_BAND_FACTOR = 0\.28/);
  assert.match(carousel, /SPRING_DAMPING = 2 \* Math\.sqrt\(SPRING_STIFFNESS\)/);
  assert.match(carousel, /onPointerMove=\{handlePointerMove\}/);
  assert.match(carousel, /setPointerCapture\(event\.pointerId\)/);
  assert.match(carousel, /releasePointerCapture\(event\.pointerId\)/);
  assert.match(carousel, /gesture\.velocity = gesture\.velocity \* 0\.68 \+ instantaneousVelocity \* 0\.32/);
  assert.match(carousel, /releaseVelocity \* MOMENTUM_SECONDS/);
  assert.match(carousel, /setTrackPosition\(nextPosition\)/);
  assert.match(carousel, /settleAt\(projectedIndex, releaseVelocity\)/);
  assert.match(carousel, /const crossfadeTo = useCallback/);
  assert.match(carousel, /fadeOutMs = 130/);
  assert.match(carousel, /fadeInMs = 190/);
  assert.match(carousel, /findIndex\(\(item\) => item\.media\.src === slide\.media\.src\)/);
  assert.match(carousel, /<AnimatedImageHero/);
  assert.match(carousel, /<FullscreenVillageHero/);
  assert.doesNotMatch(carousel, /storyImageMeta|media\.credit|media\.license|media\.caption|media\.sourceHref/);
  assert.match(animatedHero, /function useImagePreload/);
  assert.match(animatedHero, /function usePointerParallax/);
  assert.match(animatedHero, /function useRafFade/);
  assert.match(animatedHero, /function useVisibilityPause/);
  assert.match(animatedHero, /requestAnimationFrame/);
  assert.match(animatedHero, /cancelAnimationFrame/);
  assert.match(animatedHero, /IntersectionObserver/);
  assert.match(animatedHero, /recipe\.timing\?\.mobileScale \?\? 0\.35/);
  assert.match(animatedHero, /motionScaleRef\.current = coarse \|\| window\.innerWidth <= 768 \? mobileScale : 1/);
  assert.match(motionRecipes, /IMAGE_MOTION_RECIPES/);
  assert.match(motionRecipes, /dong-grand-song-liping-panorama-hero\.webp[\s\S]*fit: "cover"/);
  assert.match(animatedHero, /maskImage: layer\.mask\.image/);
  assert.match(animatedCss, /prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(animatedCss, /animation:/);
  assert.match(villageHero, /CAMERA_MS = 22_000/);
  assert.match(villageHero, /ROAD_CYCLE_MS = 8_500/);
  assert.match(villageHero, /function usePointerParallax/);
  assert.match(villageHero, /useImagePreload/);
  assert.match(villageHero, /useVisibilityPause/);
  assert.match(villageHero, /requestAnimationFrame/);
  assert.match(villageHero, /cancelAnimationFrame/);
  assert.match(villageHero, /preserveAspectRatio="xMidYMid slice"/);
  assert.match(villageHero, /Math\.min\(cameraScale, mobile \? 1\.018 : 1\.078\)/);
  assert.match(villageCss, /min-height:\s*100%/);
  assert.match(villageCss, /rgb\(5 38 45 \/ 86%\)/);
  assert.match(villageCss, /right:\s*clamp\(32px, 6vw, 110px\)/);
  assert.match(villageCss, /prefers-reduced-motion:\s*reduce/);
  assert.doesNotMatch(villageCss, /(?:transition|animation):/);
  assert.match(villageCss, /@media \(max-width:\s*760px\)[\s\S]*?\.root[\s\S]*?grid-template-rows:\s*clamp\(360px, 58svh, 580px\) auto/);
  assert.match(villageCss, /@media \(max-width:\s*760px\)[\s\S]*?\.panel[\s\S]*?max-height:\s*none/);
  assert.doesNotMatch(villageCss, /max-height:\s*48svh/);
  assert.match(topicCss, /\.storyCarousel/);
  assert.match(topicCss, /\.storySlide[\s\S]*min-height:\s*max\(100svh/);
  assert.match(topicCss, /\.storyMediaPanel[\s\S]*position:\s*absolute[\s\S]*inset:\s*0/);
  assert.match(topicCss, /\.moduleNumber[\s\S]*font-size:\s*clamp\(72px, 8vw, 112px\)/);
  assert.match(topicCss, /\.moduleListItinerary[\s\S]{0,100}grid-template-columns:\s*repeat\(5/);
  assert.match(topicCss, /@media \(max-width:\s*760px\)[\s\S]*?\.storySlide[\s\S]*?grid-template-rows:\s*auto auto/);
  assert.match(topicCss, /@media \(max-width:\s*760px\)[\s\S]*?\.storyMediaPanel[\s\S]*?position:\s*relative/);
  assert.match(topicCss, /@media \(max-width:\s*760px\)[\s\S]*?\.storyCopyPanel[\s\S]*?max-height:\s*none[\s\S]*?overflow:\s*visible/);
  assert.doesNotMatch(topicCss, /max-height:\s*48svh/);
  assert.doesNotMatch(topicCss, /max-height:\s*280px/);
  assert.doesNotMatch(topicCss, /transition:\s*transform\s+650ms/);
  assert.match(topicCss, /prefers-reduced-motion:\s*reduce/);
});

test("renders the interactive eight-member team atlas and five-day field notes", async () => {
  const [response, landing, teamSection, teamData, teamCss] = await Promise.all([
    render(),
    readFile(new URL("../app/HeritageLanding.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/TeamSection.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/team-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/team-section.module.css", import.meta.url), "utf8"),
  ]);

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(landing, /<TeamSection \/>/);
  assert.ok(landing.indexOf("<TeamSection />") > landing.indexOf('id="capabilities"'));
  assert.match(html, /id="team"/);
  assert.match(html, /八位同行者，/);
  assert.match(html, /循着锦纹与歌声/);
  assert.match(html, /走进山河深处/);
  assert.match(html, /从“被观看的非遗”，走向“青年共创的非遗”/);
  assert.match(html, /五日田野手记/);
  assert.equal((html.match(/data-team-member=/g) ?? []).length, 8);
  assert.equal((html.match(/data-team-day=/g) ?? []).length, 5);

  assert.equal((teamData.match(/^    role: "(?:团长|成员)"/gm) ?? []).length, 8);
  assert.equal((teamData.match(/day: [1-5],/g) ?? []).length, 5);
  for (const name of ["张乐岩", "王骏宁", "袁子涵", "吴思逸", "左皓文", "徐溧", "黄婧", "柯依宁"]) {
    assert.match(teamData, new RegExp(name));
  }
  assert.match(teamData, /mp\.weixin\.qq\.com\/s\/AgNOaoPQAL_mp66Yl8DNZw/);

  assert.match(teamSection, /aria-label="五日实践路线"/);
  assert.match(teamSection, /role="tablist"/);
  assert.match(teamSection, /role="tab"/);
  assert.match(teamSection, /role="tabpanel"/);
  assert.match(teamSection, /aria-selected=/);
  assert.match(teamSection, /tabIndex=/);
  assert.match(teamSection, /ArrowRight/);
  assert.match(teamSection, /ArrowLeft/);
  assert.match(teamSection, /Home/);
  assert.match(teamSection, /End/);
  assert.match(teamSection, /\.focus\(\)/);
  assert.match(teamSection, /requestAnimationFrame/);
  assert.match(teamSection, /className=\{styles\.memberGrid\}/);
  assert.match(teamSection, /className=\{styles\.memberCard\}/);
  assert.match(teamSection, /onPointerMove=\{handleCardPointerMove\}/);
  assert.doesNotMatch(teamSection, /activeMemberIndex|memberRail|team-member-detail|GlassIconButton/);
  assert.doesNotMatch(teamSection, /<img\b|next\/image/i);

  assert.match(teamCss, /\.memberGrid[\s\S]{0,140}grid-template-columns:\s*repeat\(4/);
  assert.match(teamCss, /\.memberCard[\s\S]{0,360}min-height:\s*262px/);
  assert.match(teamCss, /--card-pointer-x/);
  assert.match(teamCss, /\.dayTabs button[\s\S]{0,220}min-height:\s*72px/);
  assert.match(teamCss, /@media \(max-width:\s*1180px\)[\s\S]*?\.memberGrid\s*\{\s*grid-template-columns:\s*repeat\(2/);
  assert.match(teamCss, /@media \(max-width:\s*620px\)[\s\S]*?\.memberGrid\s*\{\s*grid-template-columns:\s*1fr/);
  assert.doesNotMatch(teamCss, /\.memberTab|\.memberRail|\.detailStage|\.memberDetail/);
  assert.match(teamCss, /:focus-visible/);
  assert.match(teamCss, /@media \(max-width:\s*780px\)/);
  assert.match(teamCss, /prefers-reduced-motion:\s*reduce/);
  assert.match(teamCss, /prefers-reduced-transparency:\s*reduce/);
  assert.match(teamCss, /forced-colors:\s*active/);
});

test("keeps the Claude-inspired font system centralized", async () => {
  const appRoot = new URL("../app/", import.meta.url);
  const [globals, fieldRoute, cssPaths] = await Promise.all([
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/field-route.module.css", import.meta.url), "utf8"),
    readdir(appRoot, { recursive: true }),
  ]);

  const expectedStack =
    `"Anthropic Sans", "Inter", -apple-system, BlinkMacSystemFont, ` +
    `"PingFang SC", "Noto Sans CJK SC", "Noto Sans SC", "Microsoft YaHei", sans-serif`;

  assert.equal(cssToken(globals, "font-claude"), expectedStack);

  for (const token of ["serif", "song", "sans", "font-display", "font-ui"]) {
    assert.equal(cssToken(globals, token), "var(--font-claude)", `--${token}`);
  }

  assert.match(globals, /body\s*\{[^{}]*font-family:\s*var\(--font-ui\)\s*;/);

  const allCss = await Promise.all(
    cssPaths
      .filter((path) => path.endsWith(".css"))
      .map((path) => readFile(new URL(path.replaceAll("\\", "/"), appRoot), "utf8")),
  );

  assert.doesNotMatch(allCss.join("\n"), /ZCOOL(?:\+|\s+)XiaoWei/i);
  assert.match(fieldRoute, /\.routeHeader h2\s*\{[^{}]*font-family:\s*var\(--font-display\)\s*;/);
  assert.match(fieldRoute, /\.routeDetail h3\s*\{[^{}]*font-family:\s*var\(--font-display\)\s*;/);
});

test("renders an accessible horizontal-to-vertical field route with attached glass nodes", async () => {
  const [fieldRoute, routeCss] = await Promise.all([
    readFile(new URL("../app/FieldRoute.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/field-route.module.css", import.meta.url), "utf8"),
  ]);

  assert.match(fieldRoute, /崇左/);
  assert.match(fieldRoute, /柳州/);
  assert.match(fieldRoute, /程阳八寨/);
  assert.match(fieldRoute, /三江/);
  assert.match(fieldRoute, /德天/);
  assert.match(fieldRoute, /第 5 天/);
  assert.doesNotMatch(fieldRoute, /桂林|龙脊/);
  assert.match(fieldRoute, /aria-expanded=\{isActive\}/);
  assert.match(fieldRoute, /aria-controls=\{panelId\}/);
  assert.match(fieldRoute, /aria-live="polite"/);
  assert.match(fieldRoute, /<Link className=\{styles\.routeLink\} href="\/field">/);
  assert.match(routeCss, /min-width:\s*48px/);
  assert.match(routeCss, /@media \(max-width:\s*900px\)/);
  assert.match(routeCss, /@media \(max-width:\s*900px\)[\s\S]*?\.routeDetail[\s\S]*?height:\s*0[\s\S]*?max-height:\s*none/);
  assert.match(routeCss, /\.routeDetail\[data-active="true"\][\s\S]*?height:\s*auto[\s\S]*?max-height:\s*none/);
  assert.doesNotMatch(routeCss, /max-height:\s*280px/);
  assert.match(routeCss, /prefers-reduced-transparency:\s*reduce/);
  assert.match(routeCss, /forced-colors:\s*active/);
});

test("renders the five-part accessible drum-tower explorer with a following detail rail", async () => {
  const [response, component, css] = await Promise.all([
    render("/build"),
    readFile(new URL("../app/ArchitectureExploded.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/architecture-exploded.module.css", import.meta.url), "utf8"),
  ]);

  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /id="architecture-exploded-title"/);
  assert.match(html, /点击一处，/);
  assert.match(html, /宝顶与顶亭/);
  assert.match(html, /梁枋与柱架/);
  assert.match(html, /厅堂与台基/);
  assert.match(html, /sanjiang-drum-tower-portrait\.webp/);
  assert.match(html, /资料参考：中国非遗网/);
  assert.doesNotMatch(html, /图像保持清晰|不在照片上伪造/);
  assert.match(component, /aria-controls="architecture-part-detail"/);
  assert.equal((component.match(/id: "(?:crown|upper-eaves|lower-eaves|frame|hall)"/g) ?? []).length, 5);
  assert.match(css, /top:\s*var\(--detail-y\)/);
  assert.match(css, /\.detail h3[\s\S]{0,240}font-synthesis:\s*none/);
  assert.match(css, /\.detail h3[\s\S]{0,260}font-weight:\s*400/);
  assert.match(css, /@media \(max-width:\s*860px\)/);
  assert.match(css, /@media \(prefers-reduced-motion:\s*reduce\)/);
});

test("keeps all production media local and present", async () => {
  const assets = [
    "public/hero-stage-v2.png",
    "public/heritage-divider-v2.png",
    "public/motif-panels-v2.png",
    "public/videos/longji-terraces-pexels-6981414.mp4",
    "public/videos/handloom-pexels-3967186.mp4",
    "public/heritage/weave/zhuang-brocade-loom-binyang-hero.webp",
    "public/heritage/song/dong-grand-song-smithsonian-01.webp",
    "public/heritage/song/dong-grand-song-qiandongnan-circle.webp",
    "public/heritage/song/dong-grand-song-children-competition.webp",
    "public/heritage/build/chengyang-village-overview.webp",
    "public/heritage/build/chengyang-yongji-bridge.webp",
    "public/heritage/build/sanjiang-drum-tower-wide.webp",
    "public/heritage/landscape/guilin-li-river-hero.webp",
  ];
  await Promise.all(assets.map((asset) => access(new URL(`../${asset}`, import.meta.url))));
  await assert.rejects(access(new URL("public/_sites-preview", templateRoot)));
});
