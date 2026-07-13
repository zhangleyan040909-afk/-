# Design QA — 听见锦纹里的风雨桥 · Cinematic Heritage Redesign

## Source and implementation evidence

- Visual source of truth: `output/design-options/soundscape-timber-merge.png`
- Source copy used by the live site: `public/soundscape-timber-merge.png`
- Desktop homepage: `output/design-qa/home-desktop-1440x900.png`
- Mobile homepage: `output/design-qa/home-mobile-390x844.png`
- Desktop topic page: `output/design-qa/weave-desktop-1440x900.png`
- Mobile topic page: `output/design-qa/build-mobile-390x844.png`
- Combined source + implementation comparison: `output/design-qa/comparison-v1.png`
- Desktop viewport/state: **1440 × 900**, hero after all Framer Motion entrances and background video load
- Mobile viewport/state: **390 × 844**, hero after all entrances; mobile menu also opened and checked separately

## Comparison history

| Pass | Evidence | Finding | Resolution |
| --- | --- | --- | --- |
| 1 | `comparison-v1.png` | Brand palette, serif hierarchy, rice-paper surface, bridge/山水 composition and left narrative align with the source. The first implementation's right-side artwork sat in an overly tall frame. | Re-measured the artwork slot, changed it to a wide scroll proportion, removed screenshot cropping, and used the complete `heritage-divider-v2.png` asset. |
| 2 | `home-desktop-1440x900.png` | Hero hierarchy was clear, but the six independent routes were not all reachable from the primary navigation. | Added “传承人” and a dedicated mobile “进入纹样图谱” route while retaining the template-style central pill. |
| 3 | `weave-desktop-1440x900.png` + `build-mobile-390x844.png` | Topic imagery rendered at natural ratios, but the first editorial header was too sparse and hero credits lost contrast on bright frames. | Reduced editorial padding/type scale, shortened ultra-wide chapters, and placed credits on a high-contrast translucent panel. |

## Visual and interaction checks

- Two full-height sections retain the selected teal/gold/cinnabar, rice-paper,壮锦、侗族木构与山水 visual register rather than adopting the space theme literally.
- Both background videos use the specified manual `requestAnimationFrame` fade loop; neither video has a `loop` attribute or CSS opacity transition.
- The desktop hero, second-screen three-card system, route ribbon, mouse-follow aura, artwork drift, mobile menu, CTA links, and “点亮声景” state were checked in the in-app browser.
- Six independent routes render a unique hero, three additional sourced images, facts, fieldwork checklist, source links, visible image attribution, and related-topic navigation.
- Images preserve their native aspect ratios. The 1920 × 416 Dong panorama uses a full-viewport `cover` treatment with a dedicated layered camera; no stretching, letterboxing, or blank bands are introduced.
- Desktop and mobile views have no observed horizontal overflow, runtime overlay, broken image, or inaccessible nav state.
- Reduced-motion and reduced-transparency fallbacks are present.
- `npm.cmd run lint` passed.
- `npm.cmd run test` passed: production build plus four rendered/interaction/media checks.

## Result

**final result: passed**
