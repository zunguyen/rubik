# AGENTS.md — Rubik learning website

## Purpose and scope

This repository teaches Rubik 3×3 through interactive practice and readable explanations. The goal is understanding and transfer, not memorizing as many algorithms as possible. Apply these instructions to all changes in this repository. Preserve user-approved design decisions; do not redesign unrelated screens during a content or bug fix.

## The front page teaches; it is not a playground (December 24, 2026, wins over everything below)

`index.html` + `assets/learn-data.js` + `assets/learn.js` + `assets/learn.css`. It must work for a child holding a scrambled cube.

- One screen is one big picture, one short sentence, one thing to do. If it needs a long explanation, the picture is wrong. Fix the picture.
- Go bottom to top: white cross, layer 1, layer 2, yellow cross, yellow face, corners, edges. One route only. No choice between methods before someone can solve the cube.
- Never show a formula before the learner knows which situation they are in. Ask "which picture looks like your cube?" first.
- A picture that talks about a piece rings that piece in pink and points an arrow at it. Two tiles that are compared are both ringed. Everything that does not matter is grey.
- Turns are shown with an arrow on the cube and words for the hand ("Phải lên", "Trên qua trái"). Letters stay small.
- After every sequence, ask what the cube looks like now. "Not yet" always leads somewhere.
- `tests/learn.cjs` solves 400 scrambled cubes by following the screens literally, and fails on dead ends, unmarked pictures and long text. Keep it passing.
- `chi-tiet.html` is the older app: F2L, every case, quick reference. It is for people who can already solve.

## Content rules for every lesson (approved December 23, 2026, enforced)

The learner is holding a scrambled cube, knows nothing, and must never have to guess. Read this section before writing or changing any lesson text. Think the instruction through in plain English first, then write it in the Vietnamese a friend would speak. Before shipping, read the rendered page from top to bottom as that learner, for every case.

### 1. One page shape
`stepGuide()` builds every step (F2L and the last PLL step have their own builder with the same shape). Do not add other sections.
1. One or two sentences: what this step does.
2. **Chuẩn bị**: how to hold the cube, what to look at, and when the step is already finished.
3. **A question** about something visible, with one picture per answer. The answers cover every situation that can occur.
4. **Làm như sau**: the case name, a picture of the start, where to hold it, the moves.
5. **Xong chưa?**: a picture of the end, what must be true, and what to do if it is not.

### 2. A situation is described with four facts, in this order
1. **Which** face or piece to look for, by something visible ("mặt bên đã kín một màu"), never by a verdict ("cạnh đúng", "cạnh lệch").
2. **Where to put it**: say the place ("đưa mặt đó ra phía sau (B)"). If a finished side is hidden from view, say so.
3. **What to compare with what**: both tiles named, with the colour in the picture.
4. **What the answer means**: each possible answer leads to one named case.

Bad: "Một cạnh đúng · mặt trước cần sang phải". Which edge? Correct compared to what? Where is it now?
Good: "Có 1 mặt bên đã kín một màu. Đưa mặt đó ra phía sau. Nhìn ô lạc màu ở mặt trước: nó cùng màu với mặt phải."

Every "no" needs a way out. If a learner can answer "none", "not yet", or count a number the lesson does not list, the page says what to do next. "If it went wrong" ends with an action, never only with a cause. A check for a twisted corner comes before the formula, because afterwards the cube no longer shows it.

### 3. Case names stand alone
A name appears in tabs, pickers and quick reference without its page. It must say what the learner sees. When a sentence mentions a case name, put it in “…”. No numbers ("cơ bản 1"), no letters, no algorithm name on its own (add it after the description: "1 mặt có 2 ô cùng màu · T-perm").

### 4. Sentences
- Say what the hand does, then what the learner sees: "Đẩy cột phải lên. Góc chạy ra sau và dính vào viên cạnh."
- One action per sentence. No sentence that only repeats the picture or the heading.
- Every new word is explained where it first appears on that page.
- "Đúng", "sai", "khớp" always say with what. "Trong hình" marks anything true only for the picture.
- When a formula makes a mess in the middle, say it is normal and that it repairs itself.

### 5. Words
| Say | Never say |
|---|---|
| ô (one coloured tile), ô tâm | sticker, miếng, tâm alone, ô giữa for the centre |
| góc or viên góc, viên cạnh, viên tâm | cubie; "cạnh" alone for a piece |
| ô vàng nằm ở mặt trên (U), ở mặt bên | ngửa, úp, "ô nhìn về phía bạn" |
| phía trước, bên phải (gần bạn, bên tay phải) | U–F–R, trước–phải |
| xoay tầng trên (U) để…, xoay cả khối để… | căn, xoay cho khớp hình |
| nước (one turn), lần (one full formula), cách cầm | động tác, lượt, hướng cầm |
| chỗ trống (where an F2L pair goes; explain it once on the page) | khe, khe đích |
| mặt đã kín một màu; ô lạc màu (the one tile that does not match its side) | cạnh đúng, cạnh lệch |

Faces carry their letter at the first mention in a paragraph: tầng trên (U), mặt trước (F), mặt phải (R).

### 6. Pictures
- Show only what the learner must look at. Colour those tiles, grey or fade the rest. In the last step nearly every side is finished, so keep real colours there.
- Pictures come from the case state through `stepPicture()`, `focusCube()`, `f2lDiagram()`, `edgeCube()` or `topDiagram()`. Do not write another drawing function.
- Every mark in a picture (★, ✓, numbers) is explained next to it, or it is removed. A picture seen from the left says so.
- Turn the picture so both things being compared are visible. When checking the white side, flip the cube.
- Long sequences get one row per move or per round: picture after it, the moves, one short sentence.

### 7. F2L data
Four easy cases (`F2L_BASICS`) and 20 rows in `F2L_REDUCTIONS` that lead to them. The empty slot is always at front right. Move sentences come from `f2lCues()`; never hand-write them.

### 8. Checks
After a change to several lessons, have an independent reader go through every rendered page once as a first-time solver and once as an expert who simulates each claim. Fix every place where they had to guess.

Run `node tests/lesson-quality.cjs` and `node tests/wording.cjs`. They fail on banned words, missing parts of the page shape, F2L positions that do not exist, and names that need guessing. A new rule goes into this section and into a test together. Where older sections below disagree with this one, this one wins.

## Highest priority: help a person solve the cube

The website is for people learning and playing with a physical Rubik, including beginners. Practical usefulness, friendly language and findability take precedence over demonstrating expertise, formal terminology, visual polish or rigid lesson templates.

- Use plain Vietnamese first, English terminology second. Prefer "Làm kín mặt vàng (OLL)" to an unexplained technical heading. Explain only terms that help the current task; repeat short definitions beside the recognition image whenever needed.
- Every case must answer: What am I looking at? How do I hold the cube? What do I turn? When do I stop? What do I do next? A learner should not have to leave the case to answer these questions.
- Use recognition-first navigation labels that are distinguishable without knowing the algorithm name. F2L labels must include the white sticker direction and relevant matching-color pattern, not merely the edge location; group long lists when useful. Keep the current case selector reachable without returning to the top of a long article.
- Lesson, practice and quick reference must agree on the selected case, start state, holding orientation, formula and outcome. Derive them from shared case data. If offering an alternate algorithm, label it explicitly and provide a matching example/state; never silently substitute it.
- Quick reference must clearly identify the active method, allow switching methods, and take users directly to the relevant explanation/case. Do not make users infer which method they are viewing.
- Review each change using the real task of a learner holding a cube: can they identify their situation, locate the right case, follow it, and check the outcome without unnecessary jumps? Preserve the plain-language explanations that already work. Do not add new components or terminology solely for completeness.

## Mandatory teaching rule: Never make the learner guess

Applies to EVERY lesson, case, foundation explanation, practice cue, diagram and quick-reference entry in Beginner and CFOP, not just PLL. A learner holding a physical cube must be able to follow the instructions without relying on unstated knowledge or asking a follow-up question.

- Write each case setup as actions in order: tìm gì → đưa về đâu → làm công thức. Describe what the learner does, not only what state the cube is in.
- Explain the basis for every decision: what to observe, exactly where to look, what to compare it with, what the comparison means, and which action follows. Do not merely name the desired action.
- Establish the reference frame before using relative directions: which face is up, how to determine front, right, left and back from observable cues, and whether to rotate the whole cube or turn a layer. Do not assume a particular center color is always front.
- Define ambiguous words locally: correct, matched, opposite, adjacent, aligned, flipped, paired and similar terms must identify the pieces/stickers and comparison target. Explain what to ignore.
- For each case, describe prerequisites, distinguishing cues, exact setup, complete movement, expected transformation, result check, and skip/alternative conditions where relevant. Explain how to distinguish easily confused cases side by side.
- Every diagram must answer a concrete question. Label viewpoint, reference faces, relevant stickers, target positions and arrow meanings. If two cases differ, show the actual distinguishing difference in their illustrations; never reuse a generic image that conceals it. Keep text, diagram, selected case and formula synchronized from verified cube states.
- Explain what changes and what stays unchanged. Distinguish a piece's target direction from a face-turn direction. If an action must be repeated or a setup undone, explain when and why to stop.
- Use short, natural Vietnamese sentences, with technical English terms only when useful. Prefer explicit comparisons and concrete examples to vague instructions such as "cầm đúng hướng", "căn theo hình", "cạnh đúng", or "đưa sang phải" without the criteria that establish them.
- The lesson may reuse knowledge already taught, but repeat the minimum actionable cue wherever omitting it would force guessing. Avoid unnecessary repetition and formalism.

Review procedure: audit existing lessons as well as new ones. Start with recognition and setup, compare each instruction against the actual case record and cube-engine state, and revise ambiguous wording before changing layout. Check Read Mode, Practice Mode and Quick Reference for conflicting descriptions. Distinguish verified cases from pending review; do not claim that a whole curriculum has passed when only a subset was checked.

Acceptance test: read each case as a beginner holding an unfamiliar scrambled cube. Can the learner independently identify the case, determine the holding orientation, select the correct formula, execute it, and verify the result? If any answer depends on inference not explained by the text or labeled illustration, revise the instruction before shipping. Check the actual cube-engine start state and transformation, not merely whether the formula solves its inverse-generated state. Apply this test to existing lessons when reviewing or editing them, as well as all new content. User explicitly established this as a site-wide rule, not a PLL-specific exception.

## Canonical design reference

The OLL full-screen lesson is the approved visual reference for all instructional and reference content. Inspect its current implementation in assets/navigation.js before changing a lesson. Reuse the existing shared lesson presentation, site tokens and CSS. Do not create a new visual language per lesson.

- Reading surfaces: calm, editorial article layout; existing paper/background/ink/line tokens; generous whitespace; thin dividers; avoid redundant cards, decorative badges, gradients and shadows.
- Reading column: max-width 800px, centered; responsive horizontal padding. Body 16–17px with line-height 1.7; article title 28–32px, weight 500, letter-spacing -0.3px; section headings 22–24px, weight 500; subheadings approximately 20px. Keep typography roles consistent and use existing tokens where possible.
- Formulas: monospace, neutral base, wrap at sensible chunk boundaries. Color only meaningful movement chunks; pair colors with names, not color alone. The same movement has the same name and color across lessons and quick reference.
- Diagrams: place next to the explanation they support; make them large enough to distinguish stickers. Use 2D face/top diagrams for recognition and 3D for spatial movement. Label U/F/L/R/B/D orientation; distinguish ignored stickers from relevant stickers. Use actual cube states, not invented sticker arrangements.
- Mobile: natural vertical scrolling, no clipped labels, no page-level horizontal overflow, no fixed content heights that truncate text. Controls remain quiet and compact, with adequate touch targets.
- Preserve the existing visual style of the practice workspace, playback and cube controls. Do not apply article styling indiscriminately to interactive controls.

## Navigation contract

There are three distinct destinations:

1. Practice View — interactive cube, case selection, formula and playback.
2. Lesson View — full-screen reading surface; accessible directly from the global curriculum accordion and from the relevant practice step.
3. Reference View (Tra cứu nhanh) — same full-screen reading style as lessons; formula and notation tabs; accessible from global navigation.

Keep the existing method/step controls as the source of truth. Global navigation uses one accordion with three peer groups: Nền tảng, Cơ bản, CFOP. Nền tảng is shared prerequisite knowledge (cube structure, notation, movements), not a child of either method. Exclude intro from both method lists; preserve its existing underlying record for compatibility. Selecting a curriculum item opens its reading view directly. Allow multiple accordion groups to remain expanded; highlight the current item and expand its parent. Tra cứu nhanh and Tự luyện tập remain independent tools. Never duplicate method or step lists for practice versus reading. Place the Bài học / Thực hành segmented control locally at the selected lesson, not in the global navigation; switching view alone preserves cube state.

Lesson breadcrumb: Rubik › knowledge group dropdown › lesson dropdown. Group selects Nền tảng, Beginner or CFOP; lesson selects a foundation section or a valid method step. Use breadcrumb and global menu to navigate lessons; no dedicated previous/next lesson buttons. Every multi-case lesson has a local case selector, using the shared card/dropdown rule below. Use the application's existing case index and openCase handler; choosing a case keeps the reader open, updates the relevant explanation, and synchronizes Practice View. Do not reset the selected case on a view-only switch. For overview articles covering all cases, jump to and highlight the selected case instead of hiding the entire overview. Reader navigation must remain in the reader when switching lessons. Close returns to the current practice state; opening/closing the same lesson must not reset the cube, case, move index or view. Explicit step/case changes may initialize their own state. Stop playback safely before reading.

Do not regress the inline reader into drawers, bottom sheets or small popups. The lesson reader is a nonmodal inline view; quick reference may retain its full-screen dialog. If migrating to route-based pages, preserve deep linking, Back/close semantics, reader navigation, and practice state. Do not claim URL/history support until implemented and tested.

## Instructional contract

For each lesson, use the relevant parts of this sequence:
1. Goal and prerequisites: what is already solved and what this step changes.
2. Recognition: which stickers/pieces matter, which to ignore, and how to distinguish cases.
3. Setup: exact holding orientation; distinguish rotating the entire cube from turning U.
4. Movement: use known chunks first, show the complete executable formula and explain any new chunk.
5. Visual transformation: before → intermediate states when helpful → after.
6. Result check: what should be true, what may still be unsolved, and when to skip the algorithm.
7. Quick reference: concise recognition-to-movement mapping.

Do not force all sections onto short lessons with no meaningful content. Avoid generic instructions such as "match the corners" without identifying the exact stickers and comparison target. Do not confuse the top-middle edge sticker with the fixed center sticker.

Teach first principles, pattern recognition, 80/20, chunking, visual learning and transfer. Prefer reducing an unfamiliar state to a known pattern over adding unrelated algorithms. Distinguish a case (state), movement (operation), and transformation (sequence). Introduce standard terminology alongside clear Vietnamese explanations. Label invented mnemonic names explicitly as mnemonics, not standard speedcubing terminology.

Canonical movement vocabulary includes Sexy Move (R U R' U'), Inverse Sexy (U R U' R'), Sune (R U R' U R U2 R'), Anti-Sune (R U2 R' U' R U' R'), and Sledgehammer (R' F R F'). Reuse FORMULA_PATTERNS in assets/formula-patterns.js; keep chunk labels and colors consistent. T-perm and Y-perm share Sexy Move and the mnemonic Closing chunk (R U R' F'). Never change an algorithm merely to make it look like a familiar chunk. Concatenating chunks must reproduce the original move sequence exactly.

PLL corner recognition: Headlights means the top-left and top-right side-facing stickers of one side face match. Ignore the top-middle edge sticker and the yellow top face. With one matching pair use the verified setup for T-perm; with none use the verified Y-perm setup. If all four side faces have matching pairs, align U to the fixed centers and skip corner permutation. Do not conflate this with yellow headlights in OLL.

## Terminology and glossary

Face names carry their notation letter at the first mention in each paragraph: tầng trên (U), tầng dưới (D), mặt trước (F), mặt sau (B), mặt phải (R), mặt trái (L). Do not repeat the letter in the same paragraph, and leave it out of short labels and headings.

Explain each unfamiliar technical term at its first meaningful use in a lesson, not only in a separate glossary. Keep the English term, expand acronyms, provide a short Vietnamese explanation, and identify what the learner must look at or do. For visual patterns, show the relevant stickers using a labeled diagram. For movements, show the exact notation and distinguish standard names from local mnemonics. Define Headlights as two matching corner stickers at the two ends of the top row on the same side face, like car headlights; distinguish yellow OLL headlights from side-color PLL headlights. Explain Orientation versus Permutation, sticker versus cubie, and setup versus U turns. Avoid assuming the learner already understands English pattern names.

Keep the shared Thuật ngữ Rubik glossary under Nền tảng. Extend the existing glossary in assets/navigation.js rather than creating duplicate glossaries or navigation destinations. The glossary supplements contextual definitions; it never replaces them. Repeat short recognition definitions wherever a learner needs them to act, even if already explained in another lesson or case. Put the definition and its labeled recognition diagram beside the relevant formula; never require jumping to the glossary to understand a case. Reuse the same meaning and visual convention. Keep entries concise and introduce only useful terms.

## Code ownership and implementation

Inspect current files and actual call sites before editing. Existing important locations:
- cong-thuc.html, assets/formulas.js, assets/formulas.css: the formulas to memorise on one page, with a cover mode. Moves and start states are read from the lesson cases by id; never type a formula there.
- guide.html: picture and text copy for browsers without JavaScript. Keep its lesson text in step with lesson-data.js. Never put it back inside a page people open first: it is about 2 MB and showed up on phones while the page loaded.
- chi-tiet.html: the older application, state, lesson rendering, playback, practice navigation.
- assets/navigation.js: global menu, breadcrumbs, full-screen readers, shared article presentation and current OLL/PLL lesson enhancements.
- assets/cfop-lessons.js: CFOP lesson data and cases.
- assets/cube-core.js: canonical cube model, moves, sticker lookup and SVG rendering.
- assets/formula-patterns.js: canonical formula chunks and mnemonic notes.
- assets/reference.js and assets/reference.css: quick reference rendering and styles.
- assets/system.css and other existing stylesheets: shared site tokens and components.

Prefer shared components/styles/data over new per-lesson overrides. Keep original guide event handlers and accessible controls functional. If refactoring CSS out of navigation.js, preserve cascade and remove redundant overrides deliberately; do not add parallel style systems. Keep scope small; preserve existing formulas, case data and user progress unless the task explicitly requires changing them.

## Verification before delivery

- Check JS syntax and inspect all changed call sites. Verify chunks reconstruct their source formulas exactly.
- For new/changed algorithms, use the cube engine to verify the actual start state, recognition cues, required holding orientation, intermediate states if described, and intended result. Confirm previously solved pieces remain solved as required. Generating a start state by inverting a formula alone is insufficient to prove it matches the claimed recognition pattern.
- Test direct lesson access from global nav, breadcrumb method/step switching, Previous/Next, close/return, quick-reference tabs and links; confirm no unintended cube resets and no broken playback.
- Render and inspect desktop and mobile (including narrow widths around 320–390px), long labels/formulas, diagrams, scroll behavior, sticky headers and keyboard focus. Check that article style transfers beyond OLL.
- Do not claim visual, runtime, physical-cube or deployment tests that were not executed. Report actual tests, blockers and remaining limitations separately.
- Keep unfinished teaching content marked as a working draft. Update existing lesson content rather than creating duplicate guides. When a design decision changes, update this file and the shared implementation together.

## User-approved decisions

OLL article style is the canonical reading design (user approved December 22, 2026). Global direct lesson access and full-screen quick reference are required. Movement chunks and explicit 2D recognition diagrams are approved teaching patterns. These are project-specific requirements, not universal design rules.

Accordion curriculum navigation with shared Nền tảng and local Bài học / Thực hành switching was approved by the user on December 22, 2026. Foundation entries may be sections of the existing introduction article rather than new independent records; do not invent duplicated lesson data.

## Responsive workspace refinement (December 22, 2026)

- Foundation is a shared curriculum group at the same hierarchy as Beginner and CFOP; never duplicate it under both methods.
- Desktop and mobile share a centered application shell (target max-width 960px). Practice stacks case tabs, cube viewport and formula panel vertically. Read Mode replaces the practice workspace with a centered article (max-width 800px); no permanent sidebar. Both use the same header, breadcrumb and global accordion popover. A small yellow contextual button switches modes without resetting cube state. The existing reader element is opened nonmodally in document flow; do not restore a full-screen modal or introduce a second navigation system.
- Reader has no previous/next lesson footer; use breadcrumb and global menu. Case navigation is local to the shared case selector. On desktop, every lesson with 2–8 cases uses the same visual card selector; 9 or more uses a compact dropdown (or a grouped picker where appropriate). On mobile, retain a compact select. Hide the selector for one case. Use engine-generated OLL top-view thumbnails for OLL and actual cube-state thumbnails for other steps; never use an OLL-specific UI exception to decide between cards and dropdown.
- Long OLL transformations use separate before → movement → after rows, not a single crowded strip. Never break a movement label into individual letters. Preserve all intermediate states and exact moves.
- Formula rendering uses shared formulaChunks/formulaPatternHTML. Prefer known named patterns, then neutral short groups (up to four moves); wrap between groups when possible. Preserve exact sequence and do not invent algorithm names for arbitrary groups.
- Check the actual longest OLL case on desktop and mobile, footer hierarchy, and practice cube visibility before marking the UI verified.

## Case selection and anchor navigation

- Use the same card anatomy across lessons: recognition diagram, concise case label, visible selected state and accessible pressed state. Let cards wrap; do not stretch a two-case set across the entire reading column. The 2–8 threshold is the current implementation default, not a universal UX rule.
- Selecting a case in Lesson View updates shared case state and smoothly scrolls to its corresponding explanation/recognition section, not back to the selector. Use the shared scrollToReaderAnchor helper for case selection, table of contents, and foundation anchors. Respect prefers-reduced-motion with instant scrolling; keep keyboard focus changes from causing competing scroll jumps. Reserve instant scroll resets for actual page/lesson changes rather than in-page anchor navigation.
- Verify case cards for both OLL step 4 and PLL step 5, larger-case dropdown fallback, anchor offsets below the header, mobile, and reduced-motion behavior in the browser before reporting runtime verification.

## Approved centered workspace (supersedes earlier sidebar/inspector proposals)

User approved the supplied stacked Practice mockup and shared Read Mode on December 22, 2026. Keep one compact wordmark/menu header and one breadcrumb. Yellow document/cube icon is a contextual view switch, not a second global nav. Preserve the mode when navigating to another method lesson; Foundation opens in Read Mode. Keep the cube and its controls above the formula panel, with clear chunk spacing; no persistent inspector or sidebar. Global menu is an anchored, compact accordion popover with outside-click and Escape dismissal. Read Mode scrolls naturally and can offer a per-case return to practice. Do not treat placeholder labels or mockup move sequences as actual lesson data. Preserve shared case and move state on view-only switches. Verify both modes, the menu, mobile reflow, and simulator playback in a real browser before declaring visual/runtime completion.

- Practice is an above-the-fold workspace on ordinary desktop/laptop heights: prioritize simultaneous visibility of case selector, cube, playback and formula. Size the cube against available viewport height, not width alone. Reduce vertical padding before shrinking essential controls; permit natural scroll for unusually long formulas or short viewports rather than clipping. Read Mode is exempt. Verify at 1280×720 and 1440×900 in a browser.

- Read Mode must hide the entire interactive practice workspace (3D playground, practice case tabs, playback controls and formula panel). Keep only shared navigation and lesson content, including instructional formulas and diagrams inside the article. Preserve the hidden simulator DOM and state; restore it when returning to Practice Mode.

- Keep the interface minimal: no visible formula-source footer, previous/next lesson buttons, or separate previous/next move buttons in either workspace. Retain source attribution in repository documentation/source markup, and preserve clickable formula moves, play/pause, restart, case selection, and shared breadcrumb/menu navigation. Keep legacy control nodes if simulator code depends on them; hide them from the UI rather than breaking event handlers.

- Camera controls: users rotate the cube directly by dragging. Keep one cube-icon button to restore the default lesson-specific 3D camera angle without resetting moves or stickers. Do not expose separate top/front/back/bottom angle presets or a redundant orbit icon in the lesson playground.

## Read Mode illustration and TOC consistency

- CFOP steps 3–6 share a flat top-down last-layer diagram language: matching dimensions, tile spacing, muted irrelevant stickers, side strips, and F orientation label. OLL emphasizes yellow orientation; PLL uses actual side sticker colors for relevant corner or edge permutation. Use the same before–chunk–after flow layout and actual cube-engine states; retain specialized recognition diagrams where they explain a different relationship. Interactive 3D belongs primarily to Practice Mode.
- Replace inline underlined lists of section anchors with a single Notion-style floating TOC in Read Mode: quiet short horizontal markers, darker current section, clickable expansion to readable section titles, smooth anchor scrolling and reduced-motion support. Position it in the right reading gutter on wide screens and use a compact accessible floating trigger on narrow screens. Keep case selection distinct from section navigation. Hide the TOC when reading is closed or fewer than two sections exist. No duplicate inline TOC.
- Canonical content max-width is 798px excluding outer padding. Formula panel #F0F0F0; case strip #EDEDED; selected tab white. Case tabs in Practice Mode scroll horizontally at all widths with partial clipping as overflow affordance; no wrapping or Xem thêm menu. Reader visual case cards retain their separate small-set rule.

- The shared header and breadcrumb bar must have identical height, padding, margins, alignment and responsive breakpoints in Read and Practice modes. Never scope shell spacing to a mode; switching views must not shift navigation or the yellow mode button. Only workspace content below the shared navigation changes.

## Lesson QA gate
- Authored lesson data lives in `assets/lesson-data.js` and `assets/cfop-lessons.js`. Practice reads the same cases; no copied formula or setup data.
- Run `node tests/lesson-quality.cjs` and `node tests/wording.cjs` before shipping. Test stage-specific goals and intermediate pairing, not just inverse-generated solutions. Random selection preserves documented orientation. Browser, animation and physical-cube checks remain mandatory manual acceptance.
