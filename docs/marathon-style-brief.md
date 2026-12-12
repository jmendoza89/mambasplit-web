# Marathon (2026) Design-Language Brief for the MambaSplit Reskin

Audience: front-end engineer reskinning a bill-splitting app (auth, dashboard group cards, group detail with expenses/members, modals, forms, buttons, alerts). No app code here; tokens and recipes only.

Tag legend used throughout:
- **[C]** Confirmed by a primary or direct secondary source (quoted designers, official site observation).
- **[O]** Observed on marathonthegame.com via a third-party extraction (Withfudge), not a Bungie spec. Treat as accurate-but-unofficial.
- **[F]** Fan-sampled or community-derived (palettes, themes). Approximate.
- **[I]** My inference or proposal. Includes every Google Fonts mapping, every contrast ratio I computed, and every per-faction token.

Research limits: Bungie.net, Space.com, ArtStation, Medium, Aftermath and color-hex returned 403/paywall/truncated pages. Faction-level visual specs, Marathon UI breakdowns by designers, and Behance/Dribbble case studies were not retrievable. Gaps are flagged, not filled with invention.

---

## 1. Art-direction pillars and mood

1. **"Graphic realism"** [C, Joseph Cross, former art director, via Game Post/Creative Bloq coverage]. Two halves: (a) a simplified, deconstructed, universal design language with strong graphic design and color statements and limited materials; (b) realistic proportions, scale, implied function and detail, a grounded world. Cross called it mostly a production-facing term. He also said the look is an excuse to put more typography and graphic design into spaces, and that 2D decals sell scale and function [C, MXD podcast summary].
2. **"Graphic retro futurism"** [C via search snippets of a Space.com/Yahoo interview; page itself 403'd], attributed to Senior Art Director Brian Vinton: retro roots, quirky/odd-but-cool tone, modern tech, digital dithering, 3D-printing-style lattice structures. Studio shorthand: "make weird cool", "Marathon weirdness" [C via ArtStation Magazine snippet].
3. **Named influences** [C, Cross, Game Post/Push Square]: Mirror's Edge, Aeon Flux, Ghost in the Shell, Katsuhiro Otomo, Koji Morimoto, **The Designers Republic**, Chris Cunningham, Metal Gear Solid 2, WipEout, the original Marathon games, plus product/apparel design, photography, cinematography, F1 and MotoGP livery. Other coverage adds Swiss/German graphic design [F, Omarchy repo], Winter-Olympic ski suits, avant-garde animation, "health goth / cyber runway" [C].
4. **Mood**: cold corporate lens on an abandoned colony (Tau Ceti IV) being salvaged; "capitalist apocalypse"; hard-sci-fi corporate horror (Sekiguchi mood, secondary). High contrast, sharp isolated accents, clean geometric shapes, strongly structured compositions [C, Reframe newsletter on ArtStation feature].
5. **Everything is branded**: Runner shells carry bright colors, asymmetry and corporate decals [C, secondary]. Graphic design is a worldbuilding tool [C, ArtStation snippet]. The UI is diegetic: framed as a Runner's imperfect helmet-visor overlay, "busy" and slightly misaligned on purpose [C, KleverOwl analysis].
6. **Reception warning** [C]: critics coined "fontslop" (about 20 font/weight/size/case combinations on one menu page). Bungie UI designer Elliott Gray said the "SAUCE" stays but density, navigation and inventory UX would be fixed. Lesson: the style works as identity; it fails when decoration outranks information. This is the single most important constraint for a money app.

### Corporations / factions (thin evidence)
Confirmed: factions are CyberAcme, Nucaloric, Traxus, Arachne, Sekiguchi, MIDA (plus UESC as the wider authority). They share "the extensive neon color wheel" rather than owning one color each [C, secondary]. Arachne leans blood red / death-cult [C, secondary]. Nucaloric's agent is a plain pink expressionless head [C, secondary]. MIDA is a returning faction from the 1990s games, explosives-themed [C]. Sekiguchi: shells, corporate-horror mood [C, secondary]. CyberAcme: consciousness/shell tech, upgrades [C]. Fan wiki holds logo crops for CyberAcme, MIDA, Sekiguchi, Traxus, UESC (files only; designs not described).
**Gap:** no source I could read gives hex values, logo grammar or per-corp type rules. Section 7 proposes per-faction badge tokens, explicitly **[I] proposed**, so MambaSplit groups can have "corp" color-coding without claiming Bungie fidelity.

---

## 2. Color

### Observed on official site [O]
| Role | Hex | Notes |
|---|---|---|
| Canvas | `#000000` | pure black page |
| Surface (cards, panels) | `#1C1C1C` | |
| Elevated / dividers | `#333333` | hairline borders |
| Ink | `#FFFFFF` | |
| Accent lime | `#C0FE04` | fills, button bg, sidebar, footer links |
| Accent hover | `#C2FE0C` | |

"Lime is the only accent" on the site chrome; color comes from teal/purple/blue-toned dark photography [O].

### Community-sampled palette [F]
`#C2FE0B`/`#C2FE0C` acid yellow-green (multiple independent fan palettes agree within 1 unit); void black `#080A0E`; terminal off-white `#E8EDDF`; magenta `#EA027E`; violet/corporate blue `#3601FB`; cyan `#01FFFF`; orange `#FF5500` (warning/hot marker). A commentary piece also notes the acid yellow-green is unusual in game branding [C, secondary].

### Usage rules [I, derived from the above]
- **Field vs accent**: black/near-black is the field (60-70%), lime is the *single* dominant accent (5-10%), other neons are tiny signal accents (under 3%: tags, status, one chart series).
- Lime is both a **fill** (button, banner, sidebar slab with black text on it) and a **text color on black**. Never lime text on light paper.
- Magenta = "runner signal / identity / you". Cyan = data/scan/links. Orange = warning/hot. Violet = deep structural field or a "corporate" panel, not text on black.
- Photography/illustration gets teal-purple-blue duotone grading; UI chrome stays black/lime.

### Contrast pairings (computed by me, WCAG 2.x ratios) [I]
On `#080A0E`: lime `#C2FE0B` 16.5:1; off-white `#E8EDDF` 16.6:1; cyan `#01FFFF` 15.8:1; orange `#FF5500` 6.2:1; magenta `#EA027E` **4.5:1 (borderline, avoid for small text; use `#FF4FA8` 6.5:1)**; violet `#3601FB` **2.4:1 (fails as text; fill only, or lighten to `#8A6BFF` 5.3:1)**; muted grey `#8B93A1` 6.4:1; hairline `#2B2F36` is 1.5:1 (decorative only); `#4A505A` is only 2.4:1 on `#080A0E` and 2.2:1 on `#141A22` (fails 1.4.11); `#6B7280` (4.1:1 / 3.6:1 on `#141A22`) is the minimum for input/control borders. Other computed: blood red `#D1002A` 3.5:1 on black (badge fill/stripe with glyph only, not text; text variant `#FF3B3B` 5.6:1); dimmer lime `#B6EA09` 13.9:1; lime hover `#D6FF4A` 17.2:1.
On light paper `#EDEBE4`: ink `#0B0B0B` 16.5:1; **lime 1.01:1 (invisible; field-with-ink-text only)**; violet `#3601FB` 6.9:1 (good link/accent); magenta `#EA027E` 3.7:1 (large text only; use `#C7005F` 4.9:1); orange `#FF5500` 2.7:1 (fill only; text variant `#B8360A` 4.9:1); cyan `#00B8B8` 2.1:1 (fill only; text variant `#006F6F` 5.0:1); muted `#6B6B64` 4.5:1 on paper (`#5B5B55` 5.7:1 preferred; below 4.5:1 on `#E2DFD5`, so do not use muted text there).
Text on fills: black on lime 16.4; black on cyan 15.7; black on orange 6.1; black on magenta 4.5; white on magenta 4.4 (use black or 18px+ bold).

---

## 3. Typography

### Identified [C/O]
Fonts In Use attributes (informed attribution, not official credits) [F]:
- **KH Interference** (Regular, Light): primary headline/display; "practically a brand typeface." Withfudge's site scrape instead places it on buttons/tags/compact UI labels [O]. Treat as the quirky technical display/label face.
- **Shapiro Wide 65** (custom): second heading face. Customised glyphs: serif on capital I, curved leg on R, serif on 1. Wide, heavy, grotesque. Site nav/hero use "Marathon Shapiro" [O].
- **IvyPresto Headline Regular**: third heading font, in-game only (a high-contrast serif used as a surprise).
- **Fraktion Mono** (Regular, Medium): body/data text; on the site, labels, readouts, captions [O].
- **TT Interphases Pro**: site body copy [O].
- 1994 original logo: reportedly Modula Tall [F, forum posts], legacy only.

### Site type scale [O]
Hero display 123px/700, line-height 0.8; section 57px/0.85; subhead 39px/0.85; card headline 24px; body 16px/1.5 sentence case; mono data 15px/500, mono label 12px/500, line-height 1.2; buttons 15px. **Display = ALL CAPS, very tight leading (0.8-0.85); body/interface = sentence case.** Mobile: hero ~48px, section ~32px.

### Google Fonts equivalents [I, my mapping; verify availability and licence]
| Role | Marathon face | Closest Google Fonts |
|---|---|---|
| Wide heavy grotesque display | Shapiro Wide | **Archivo** (variable `wdth` 62-125, `wght` up to 900); fallback Archivo Black, Unbounded (more rounded) |
| Quirky square technical display/labels | KH Interference | **Chakra Petch** (600/700), **Tomorrow**, Rajdhani; for 'DIN-ish': Barlow Semi Condensed |
| Mono data/body | Fraktion Mono | **JetBrains Mono**, **Space Mono** (more quirky), Martian Mono (wide), IBM Plex Mono |
| Neutral body | TT Interphases | **Inter** or **Archivo** regular |
| Condensed poster | (Designers Republic feel) | **Big Shoulders Display**, Anton, Barlow Condensed |
| Pixel/dot accent (optional; not confirmed in-game) | n/a | Silkscreen, DotGothic16, VT323 |
| High-contrast serif surprise | IvyPresto | **Instrument Serif** or Playfair Display |

### Patterns to copy [I derived from O/C]
- Display: ALL CAPS, weight 700-900, tracking -0.01 to -0.03em, line-height 0.85-0.95, wide. Labels: mono, caps, tracking +0.06 to +0.12em, 11-12px.
- Numbers/serials: tabular mono, zero-padded (`GRP-0042`, `№ 0007`), prefixed codes, slash and bracket separators (`01 / 04`, `[↗]`, `//`). Money amounts get the biggest, cleanest face (mono or wide grotesque), never decorative.
- **Hard cap: 3 families, max 4 text styles per screen region.** (fontslop lesson)

---

## 4. Layout and graphic devices

- **Radius 0 everywhere** [O]. Hard rectangles, 1px hairlines (white or `#333`), asymmetric split sections, display type beside imagery filling 50-60% width [O].
- **Grid**: large gutters, modular 21px card padding/gutter unit [O]; generous 130px section padding on marketing [O] (shrink for an app). Thin full-width rules and multi-column footer grid separated by 1px white lines [O].
- **Header**: black bar, circular logo left, bracketed nav links with arrows `[↗]`, lime action button far right [O].
- **Lime slab**: right-edge sidebar with rotated (vertical) text and icons [O]; lime info cards with black text [O].
- **Hazard stripes**: diagonal lime/black stripes used as footer decoration [O].
- **Corner/edge devices** [I, consistent with "graphic realism"/Designers Republic vocabulary]: plus/cross marks at card corners, registration ticks, tick-rulers along edges, bracket corners `⌐ ¬`, chamfered (cut) corners via `clip-path`, serial numbers, barcodes, small caps legend text ("SECTOR 04", "REV 1.5"), arrows `→ ↗`, bracket labels `[ENTER]`.
- **Textures** [C for dithering/lattice, I for CSS recipes]: digital dither (checker/Bayer), lattice/grid mesh (cf. "3D-printing lattice"), scanlines, light noise, halftone dots, magenta scan-line over lime dither [F, Omarchy bg]. Glitch = RGB split/offset slices.
- **Shadows**: site cards use a subtle white or lime shadow [O]; prefer hard offset (no blur) shadows `4px 4px 0` in an accent.
- **Stickers/labels**: decals on Runner shells and structures [C]: rectangular tags with mono text, rotated strips, corp logos, warning labels. Keep as small framed labels, 1px border, uppercase mono.
- **Icons**: unconventional, angular, dense; critics found sorting icons too similar [C]. For the app: 1.5-2px stroke, square caps, 24px grid, always paired with text labels.
- **Imagery**: duotone/teal-purple-blue photography on black [O]. For the app, use no photos; use dither/lattice SVG fills instead.
- **Copyright guard** [C]: Bungie admitted in-game environment decals included lifted poster art (Antireal "Aleph" assets) and promised review. **Do not trace or copy game textures, posters, logos, faction marks or the Marathon wordmark.** Build generic devices (ticks, crosshairs, stripes, barcodes) from scratch and use original names/marks for MambaSplit.

---

## 5. UI/HUD and motion

### Observed/confirmed [C/O]
- HUD is diegetic: visor overlay, dense, peripheral, slightly misaligned, utilitarian/raw type [C, KleverOwl; critics].
- Screens exist for lobby, shells menu, CyberAcme overview, HUD, exfiltration, Codex (scrolling text), battle pass, weapon-skin unlock [C, Fonts In Use].
- Complaints: flattened hierarchy, low-contrast key info, noise in motion, competing type styles [C, Joseph Kerr, PC Gamer/GamesRadar]. Defenders: it is the identity [C].
- Site buttons: Filled = lime bg/black text; Ghost = black bg/lime text; Outline = black bg/white text with `#333` border; 15px KH Interference, 0 radius, 16-50px horizontal padding, 44px min touch height [O].

### Translation to web motion [I]
- **Easing/duration**: short, mechanical, stepped. 120-180ms `steps()` or `cubic-bezier(.2,0,0,1)`; avoid soft bounces/springs. Page/modal enter: 160ms clip-path wipe from a corner or `translateY(8px)` + opacity.
- **Hover**: invert (lime fill to black fill + lime border), or 2px offset shadow shifting `translate(-2px,-2px)`. **Focus**: 2px lime outline on dark (violet `#3601FB` on light, 6.9:1) with 2px offset; never remove.
- **Press**: `translate(2px,2px)` and shadow collapse.
- **Loading**: stepped bar (blocks filling), blinking block cursor, `LOADING_` typewriter text. Typewriter reveal 20-30ms/char only for short labels.
- **Glitch/flicker**: reserve for brand moments (logo, success stamp, empty state), 1-2 short bursts (<=300ms), max 3 flashes/second (WCAG 2.3.1). Hide behind `@media (prefers-reduced-motion: reduce)` (replace with static state or a single opacity fade).
- **Sound-of-UI feel** (clicks, tics, data chatter) maps to snappy, quantized motion and monospaced counters ticking numbers. Don't add audio.
- Numbers: count-up balances with `steps()` and tabular figures.

---

## 6. Dos and don'ts, accessibility

**Do**
- Make **amounts, who-owes-whom and primary action** the loudest items on any screen; decoration frames, never competes.
- Keep to 0 radius, 1px lines, one dominant accent, ALL-CAPS display with sentence-case body.
- Put lime only as a fill with black text, or as text on near-black.
- Pair every neon-only status with an icon/word (color is not the only signal).
- Use mono + tabular numbers for money/IDs; zero-pad serials.
- Provide visible focus rings, 44px touch targets, `prefers-reduced-motion`, and `prefers-contrast`/forced-colors fallbacks.

**Don't**
- Don't mix more than 3 families or more than ~4 type styles near each other (the "fontslop" failure).
- Don't set small text in violet on black, magenta below 18px on black, or lime/orange/cyan on light paper.
- Don't layer dither + scanlines + noise behind body text; texture only on large inert surfaces at under 10% opacity.
- Don't use flicker/glitch on content users must read or on repeated interactions; no looping animation over forms.
- Don't use all-caps for sentences or long names (screen-reader/dyslexia/legibility cost); cap the caps to labels and headings. Provide real text, not text baked into SVG, for key data.
- Don't reproduce Bungie marks, wordmarks, faction logos, Shell art or poster textures; do not use the name "Marathon" in the UI.
- Don't use decorative letter-spaced mono for amounts.

**Accessibility pitfalls specific to this aesthetic**: (1) neon on black halation for astigmatic users: offer slightly dimmer lime (`#B6EA09`) and avoid pure `#000`/`#FFF` extremes with huge areas; (2) thin hairlines `#333` on black fail 3:1 for UI boundaries (use `#6B7280` or lighter for input/control borders: 3.6:1 on `--surface-2`, 4.1:1 on `--bg`; `#4A505A` fails at about 2.2-2.4:1); (3) rotated vertical text is hard to read, keep decorative only; (4) lime/black hazard stripes behind text hurt legibility, keep them as separators; (5) autoplaying scanline/noise animations burn battery and trigger vestibular issues, make them static by default.

---

## 7. Two proposed directions for MambaSplit [I, all proposals]

Shared base: 0 radius, Google Fonts, 2-3 families, money = mono tabular.

### Direction A: "Runner Interface" (dark HUD/terminal)

**Tokens**
```
--bg:#080A0E; --surface:#0E1218; --surface-2:#141A22; --line:#6B7280; --line-soft:#2B2F36;
--text:#E8EDDF; --text-muted:#8B93A1;
--accent:#C2FE0B; --accent-ink:#080A0E; --accent-hover:#D6FF4A;
--signal-magenta:#FF4FA8; --signal-cyan:#14D4D4; --signal-orange:#FF5500; --signal-red:#FF3B3B;
--corp-violet:#3601FB; --corp-violet-text:#8A6BFF;
--focus:#01FFFF; --hazard-a:#C2FE0B; --hazard-b:#080A0E;
--font-display:"Archivo",sans-serif;  /* wdth 112-125, wght 800, caps */
--font-label:"Chakra Petch",sans-serif; /* labels/buttons caps 600 */
--font-mono:"JetBrains Mono","Space Mono",monospace; /* body data, money */
```
Body copy may use `--font-mono` 14px or Archivo 400 15px; money always mono, tabular.

**Components**
- **Buttons**: primary = lime fill, black text, caps label font 14px/0.08em, 0 radius, 2px offset hard shadow `#C2FE0B33`; hover inverts to black with lime 1px border + lime text; ghost = transparent, lime text, `--line` border; destructive = outline `--signal-red`, fill on hover; label prefixed with `[ ` / ` ]` or trailing `↗`. Disabled = `--line-soft` text on `--surface`, dashed border.
- **Cards (group cards)**: `--surface`, 1px `--line-soft`, 21px padding, `clip-path` chamfer on top-right (10px), corner plus marks via `::before/::after` SVG, mono serial top-left (`GRP-0042`), display-caps name, big mono balance bottom-right with lime if owed to you, magenta if you owe. Hover: border to lime, lift `translate(-2px,-2px)` with lime hard shadow. Whole card clickable.
- **Inputs**: `--surface-2` fill, 1px `--line`, bottom 2px lime on focus, mono caps 11px label above with `//` prefix, caret = lime block. Error: red border + message with `!` icon. Selects/steppers square.
- **Modals**: black scrim with faint scanline (static), panel `--surface` with 1px lime top rule, chamfered corner, title bar `[ NEW EXPENSE ]` plus tick-ruler, close `[ESC]` label. Enter: clip-path wipe 160ms.
- **Header/nav**: black bar, 1px bottom line, wordmark left in Archivo wide caps, bracketed links `[GROUPS]` `[FRIENDS]` `[ACCOUNT ↗]`, active link = lime underline block; right lime CTA. Mobile: bottom bar or hamburger, 44px targets.
- **Badges**: mono caps 11px, 1px border + 12% tinted fill: SETTLED (cyan), OWES (magenta), OVERDUE (orange), YOU (lime solid). Always icon + word.
- **Alerts**: left 4px stripe + mono prefix: `> ERR_`, `> OK_`, `> WARN_`, `> INFO_`; colors red/lime/orange/cyan on `--surface-2`; `role="alert"` for errors; auto-dismiss never for errors.
- **Lists/tables (expenses, members)**: no zebra; 1px `--line-soft` row rules, mono right-aligned tabular amounts, caps muted column headers with `↓` sort glyph, row hover = `--surface-2` + 2px lime left bar; running-balance column bold. Settled rows use `--text-muted` text (not reduced opacity) plus a "SETTLED" badge, keeping contrast >= 4.5:1.

**Signature motifs (pure CSS/SVG)**
- Hazard stripe divider: `repeating-linear-gradient(135deg, #C2FE0B 0 10px, #080A0E 10px 20px)` 8px tall.
- Tick-ruler: `repeating-linear-gradient(90deg, #4A505A 0 1px, transparent 1px 8px)` with every 5th tick taller via a second layer.
- Corner plus marks: 12px SVG `+` in `::before`.
- Dither background: tiny 4x4 SVG checker pattern at 6% opacity; lattice: two crossed `repeating-linear-gradient` lines at 24px.
- Scanline overlay: `repeating-linear-gradient(0deg, #0000 0 2px, #ffffff08 2px 3px)` (static).
- Barcode: SVG rects of varying widths or `repeating-linear-gradient` bars as footer decoration of cards.
- Lime vertical slab with `writing-mode: vertical-rl` label on dashboard edge (decorative, `aria-hidden`).
- Chamfers: `clip-path: polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,0 100%)`.

**Motion**: stepped 120-160ms; hover invert; typewriter on page title once per session (<=400ms); amount count-up; glitch only on logo hover and success stamp, <=250ms; all behind reduced-motion.

### Direction B: "Corporate Propaganda Zine" (light print/poster)

Inspiration (Designers Republic poster/sticker vocabulary, ticket/label aesthetics) [I]; Marathon's site itself is dark, so B is an extrapolation of the same system onto paper.

**Tokens**
```
--paper:#EDEBE4; --paper-2:#E2DFD5; --card:#FFFFFF; --ink:#0B0B0B; --ink-2:#3A3A36; --muted:#5B5B55; /* 5.7:1 on --paper; use only on paper/card */
--rule:#0B0B0B; --rule-soft:#B8B5A8;
--lime-field:#C2FE0B;          /* fill only, ink text on top */
--violet:#3601FB;              /* link/accent text, 6.9:1 on paper */
--magenta:#EA027E; --magenta-text:#C7005F;
--orange:#FF5500; --orange-text:#B8360A;
--cyan:#01FFFF; --cyan-text:#006F6F;
--danger:#B3002D; --focus:#3601FB;
--font-display:"Archivo",sans-serif; /* wdth 125, wght 900, caps; or "Big Shoulders Display" for condensed posters */
--font-mono:"Space Mono",monospace;  /* labels, money, serials */
--font-body:"Archivo",sans-serif;  /* wdth 100, wght 400; body shares the display family */
/* optional 4th (pull-quotes only, skip if unsure): "Instrument Serif" */
```

**Components**
- **Buttons**: primary = ink fill, paper text, 0 radius, 2px ink border, hard offset shadow `4px 4px 0 var(--violet)`; hover shifts shadow to lime-field; "highlight" button = lime-field fill with ink text and ink 2px border (the only place lime appears prominently); destructive = danger border, danger text, fill on hover. Labels caps mono 13px with trailing `↗`/`→`.
- **Cards (group cards)**: `--card`, 2px ink border, hard shadow `6px 6px 0 var(--ink)`, top strip in a faction color (see below) with mono serial `№ 0042 / REV A`, huge Archivo caps title 28-32px, barcode strip at bottom, rotated "sticker" label (lime field, ink text, slight -3deg) for status. Hover: shadow collapses to 2px.
- **Inputs**: white fill, 2px ink border, caps mono label in a notch tag above the field (like a form box), focus = violet 3px outline + lime-field label background. Error = danger border plus message with `▲`.
- **Modals**: paper-2 panel, 3px ink border, hard 8px shadow, header band in ink with paper caps title `FORM 7-B / NEW EXPENSE`, registration crosshair marks at the 4 corners, scrim = `rgba(11,11,11,.55)` with halftone dots. 
- **Nav/header**: ink top bar (or paper with 3px bottom rule), wordmark in wide caps, nav links as caps mono with bracket-hover, active = lime-field highlighter block behind text; tiny ticker line of fake "NOTICE" text optional (aria-hidden).
- **Badges**: stamp style: 2px border, caps mono, rotated -2deg, lime-field (SETTLED), magenta-text (OWES), orange-fill ink-text (PENDING), violet-fill paper-text (YOU).
- **Alerts**: full-width band with 3px ink border, hazard-stripe left edge (ink/orange or ink/lime), caps mono prefix `NOTICE:`, `ERROR:`; error band = danger border plus bold text on paper (not fill) to keep contrast.
- **Lists/tables**: ruled ledger look: 1px `--rule-soft` rows, 2px ink header rule, mono tabular amounts, caps mono headers, alternating none; row hover = lime-field highlighter on the amount only.

**Signature motifs (pure CSS/SVG)**
- Halftone: `radial-gradient(#0B0B0B 1px, transparent 1.5px)` at 6px size, 10% opacity on paper-2 panels.
- Hazard stripe in ink/orange or ink/lime-field as section dividers.
- Registration/crosshair marks (SVG circle+cross) at corners; plus marks; tick rulers along card edges.
- Barcode and serial strips; vertical rotated side-label (decorative).
- Ticket perforation: dashed 2px border-bottom plus half-circle notches via radial-gradient masks.
- Overprint effect: titles with duplicate `text-shadow: 2px 2px 0 var(--magenta)` kept off body text; offset print "misregistration" on hover only.
- Giant outlined numerals (`-webkit-text-stroke:2px ink`) as background serials (aria-hidden).

**Motion**: print-feel, not glitchy: elements "slap" in with 140ms translate + hard-shadow settle; stamp badges rotate in with a one-step overshoot; no continuous animation; everything off under reduced motion.

### Faction/corp badge tokens for group color-coding [I proposed; NOT Bungie specs]
Offer 6 group accent slots as original "company" colors drawn from the shared neon wheel: `--corp-1 lime #C2FE0B`, `--corp-2 magenta #EA027E`, `--corp-3 cyan #01FFFF`, `--corp-4 orange #FF5500`, `--corp-5 violet #3601FB`, `--corp-6 blood red #D1002A`. Use original names (e.g. "Group colorway 01-06"), a unique 1-letter glyph in a square, never Marathon corp names or marks. Always pair the color with a glyph (color is not the sole signal).

---

## 8. Implementation notes for the engineer [I]
- Define tokens in `:root` and let a `[data-skin="runner"|"zine"]` attribute swap them, so A/B can ship behind a toggle. Keep radius at 0 via `--radius:0`.
- Fonts, one import per skin (load only the active skin's families, `display=swap`): **A (Runner)** = `Archivo:wdth,wght@62..125,100..900` + `Chakra Petch:wght@500;600;700` + `JetBrains Mono:wght@400;500;700`. **B (Zine)** = `Archivo:wdth,wght@62..125,100..900` + `Space Mono:wght@400;700` (optional `Instrument Serif`). Verify family names on fonts.google.com before shipping.
- **Auth screen** (first screen users see; keep the form dominant). A: centred terminal panel (max 420px, chamfered corner, 1px lime top rule) on a static dither/lattice field, title `[ AUTHENTICATE ]`, mono caps field labels, lime primary button, a lime vertical slab at the viewport edge with decorative rotated text (`aria-hidden`), serial/footer line `SESSION 0001 // SECURE`. B: split poster layout: left half a giant outlined Archivo caps wordmark/numeral with halftone and registration marks (decorative), right half a white ruled "form" card (`FORM 1-A / SIGN IN`) with notch-tag labels and an ink primary button with violet hard shadow; lime-field sticker reading `NEW HERE?` for the sign-up toggle. Both: errors as the alert band above the form, `autocomplete`/labels preserved.
- **Google Sign-In** (`VITE_GOOGLE_CLIENT_ID`): do not recolour, reshape or restyle the Google button; Google's branding rules forbid it. Only use options Google Identity Services `renderButton` offers (to verify in current GIS docs: `theme` outline/filled_blue/filled_black, `shape` rectangular/pill, `size`, `text`). Suggestion: A = `filled_black` + `rectangular`; B = `outline` + `rectangular`; surround it with the skin's frame/divider (`// OR //`) rather than altering it.
- Texture via CSS gradients/SVG data URIs; no image assets needed. Respect `prefers-reduced-motion`, `prefers-contrast`, `forced-colors`.
- Test with a contrast checker on every pairing used in the final tokens; the ratios above were computed with WCAG 2.x luminance and should be re-verified after any hex change.

---

## 9. Sources
Confirmed or direct secondary coverage:
- Fonts In Use, Marathon (2026): https://fontsinuse.com/uses/67879/marathon-2026-video-game-1 (fonts; informed attributions)
- The Game Post, art-style influences: https://thegamepost.com/marathon-art-style-mirrors-edge-ghost-in-the-shell/ (graphic realism quote, influences)
- Creative Bloq: https://www.creativebloq.com/3d/video-game-design/bungies-art-director-explains-marathons-controversial-art-style (page truncated; headline only)
- Push Square 2023: https://www.pushsquare.com/news/2023/05/marathon-channelling-mirrors-edge-wipeout-formula-one-with-striking-art-style
- Vice: https://www.vice.com/en/article/bungie-marathon-art-director-responds-to-criticism-that-the-game-is-too-bleak-looking/ (fidelity-to-stylized shift)
- Kotaku, Cross leaving/design shift: https://kotaku.com/marathon-bungie-development-runner-art-2000661234
- MXD Podcast (Cross, typography/decals; snippet only): https://www.iheart.com/podcast/1333-mxd-podcast-316659605/episode/ep-28-world-making-architecture-and-game-design-in-marathon-with-art-director-joseph-cross-330372936
- Space.com/Yahoo interview, graphic retro futurism (403; snippet only): https://www.space.com/entertainment/space-games/bungie-explains-marathons-graphic-retro-futurism-aesthetic-and-the-live-narrative-lessons-it-learned-from-destiny-interview
- ArtStation Magazine, Marathon Art Blast (403; snippet only): https://magazine.artstation.com/2026/06/bungie-marathon-art-blast/
- Reframe newsletter on the same feature: https://buttondown.com/reframe/archive/bury-my-shell-on-tau-ceti-iv/
- ThatFeed on UI designer Elliott Gray "SAUCE": https://thatfeed.com/2026/03/03/1176/marathon-ui-designer-promises-the-sauce-isnt-going-anywhere ; PC Gamer: https://www.pcgamer.com/games/fps/marathon-ui-designer-declares-himself-the-fontslop-merchant-and-promises-bungie-will-never-remove-the-sauce-from-the-ui/
- Joseph Kerr, UI critique: https://josephkerrdesign.com/bungies-overdesigned-uis-what-marathon-gets-wrong/ ; KleverOwl UI analysis: https://kleverowl.com/blog/ui-ux-design/marathon-game-ui-design-principles-busy-interface/ ; GamesRadar "fontslop": https://www.gamesradar.com/games/fps/the-first-ever-fontslop-game-marathon-players-are-already-sick-of-looking-at-the-upcoming-bungie-shooters-eye-sore-ui/
- Official site: https://www.marathonthegame.com (copy/structure only from direct fetch)
- Third-party extraction of site CSS [O]: https://withfudge.com/share/marathonthegame.com-design
- Art-theft/decals controversy: https://www.gameinformer.com/2025/05/16/bungie-confirms-unauthorized-use-of-art-after-artist-claims-her-work-is-present
- Factions: https://www.pcgamesn.com/marathon/factions ; https://www.destructoid.com/marathon-factions-explained-all-factions-in-marathon/ ; https://marathonwiki.org/wiki/factions ; logo file list https://www.marathonwiki.com/Category:Logos

Fan/community [F]:
- Omarchy Marathon theme (hex palette, "Graphic Retro Futurism" notes): https://github.com/Samat220/omarchy-marathon-theme
- color-hex fan palettes (lime values): https://www.color-hex.com/color-palette/1058379 (403 on fetch; values via search snippet)
- Bungie forum, Modula Tall (legacy logo): https://www.bungie.net/en/Forums/Post/34323918

Inference [I]: all contrast ratios, Google Fonts mappings, direction A/B tokens and components, motion specs, faction/colorway tokens, CSS motif recipes.
