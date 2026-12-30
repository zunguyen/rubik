# AGENTS.md — Rubik learning website

## Purpose and scope

This repository teaches Rubik 3×3 through interactive practice and readable explanations. The goal is understanding and transfer, not memorizing as many algorithms as possible. Apply these instructions to all changes in this repository. Preserve user-approved design decisions; do not redesign unrelated screens during a content or bug fix.

## Content rules for every lesson (approved December 23, 2026, enforced)

The learner is holding a scrambled cube, knows nothing, and must never have to guess. Read this section before writing or changing any lesson text. Think the instruction through in plain English first, then write it in the Vietnamese a friend would speak. Before shipping, read the rendered page from top to bottom as that learner, for every case.

### 1. One page shape (approved December 24, 2026)
Text comes first and is never hidden behind a button. A lesson gets the learner to their case, shows what to turn, and then says why it works. A list of formulas is not a lesson. **Every piece of knowledge has one of three places (approved by Zu December 24, 2026):** what the learner must know to pick a picture stands before the cases; why a formula works stands at the end, under a heading that starts with "Vì sao"; what is common to all lessons stands in Làm quen. Anything else is left out. There are no recap boxes. tests/lessons.cjs fails when an explanation stands before an instruction. All lessons use this order:
1. **Mục tiêu** (`board.goal`, `board.picture`): one to three sentences, what is done already and what this step does, next to a picture of the cube after the step.
2. What has to be done or understood before looking for a picture (`board.before`, made of `part`): how to hold the cube, which piece to look for, how to read the drawing. A word is explained in the sentence that first uses it.
3. A small cube (`demo`) may show such a step, with its sentences beside it.
4. **Các trường hợp** (`board.how`, `board.groups`): one question about something visible, tabs for the answers, and one case at a time. A case has `id`, `title`, `text` (how to hold the cube), `moves`, `why`, and when needed `times` (the keys show one round and count the rounds), `spoken` (the moves in words, for the seven steps), `follow` (pieces ringed in pink) and `raw` with `flat` (the small view from above, for cases that compare all four sides). Cases cover every situation that can occur, including stuck pieces. A situation where nothing has to be turned is said in `how`, not given a tab.
5. **Xong chưa?** (`done`): a picture of the end, what must be true, and what to do if it is not. A check for a twisted corner or a flipped edge comes before the formula, because afterwards the cube no longer shows it.
6. **Vì sao …?** (`part(['ly-do', …])`): the reason behind the formula, with a `demo`. A short reason stays with its case as "Vì sao?". The reason must be true on the cube engine; tests/lessons.cjs checks the ones we claim.
7. Then the next lesson. No self test and no practice page: Zu had both removed on December 24, 2026. Do not bring them back unasked.

Before writing a lesson, read how at least two established tutorials teach that step (J Perm, cube.academy, Ruwix, Sarah's Beginner Method) and follow the way they split the situations. Then check every claim with the cube engine: tutorials also contain mistakes. Show Zu the plan or a draft and wait for his yes before changing a lesson, the front page or the navigation.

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
| ô vàng nằm ở mặt trên (U), ở mặt bên | úp, "ô nhìn về phía bạn"; ngửa only in "góc ngửa" (OLL) |
| phía trước, bên phải (gần bạn, bên tay phải) | U–F–R, trước–phải |
| xoay tầng trên (U) để…, xoay cả khối để… | căn, xoay cho khớp hình |
| nước (one turn), lần (one full formula), cách cầm | động tác, lượt, hướng cầm |
| chỗ trống (where an F2L pair goes; explain it once on the page) | khe, khe đích |
| mặt đã kín một màu; ô lạc màu (the one tile that does not match its side) | cạnh đúng, cạnh lệch |

Faces carry their letter at the first mention in a paragraph: tầng trên (U), mặt trước (F), mặt phải (R).

### 6. Pictures
- Show only what the learner must look at. Colour those tiles, grey or fade the rest. In the last step nearly every side is finished, so keep real colours there.
- A picture that refers to a piece rings that piece in pink. Two tiles being compared are both ringed. Never write "lấy viên này" without a ring.
- Pictures come from a cube state through `Kit` (assets/lesson-kit.js): `cube()`, `tap()`, `demo()`, and `topDiagram()` for the view from above. Do not write another drawing function.
- **3D first (approved December 24, 2026).** The main picture is the cube as it sits in the hand, and tapping it runs the formula. In the last layer use `Kit.LAST`: what the step is about in full colour, what is finished pale, the rest grey. The view from above (`topDiagram()`) is only an extra, for steps where all four sides must be compared (Khớp cạnh vàng, PLL), and always stands beside a 3D picture with words saying what to see in it (`sides()`). When a side that matters is hidden, turn the picture to the left and say so. tests/lessons.cjs proves that the visible sides are enough for the seven OLL cases.
- A lesson never assumes a step it does not show. CFOP readers skip the seven steps, so making the yellow cross is its own CFOP lesson that recalls step 4; both take their cases from `YELLOW_CROSS`.
- Every mark in a picture (★, ✓, numbers) is explained next to it, or it is removed. A picture seen from the left says so.
- Turn the picture so both things being compared are visible. When checking the white side, flip the cube.
- Long sequences get one row per move or per round: picture after it, the moves, one short sentence.

### 7. F2L data
The lesson lists all 41 cases in `F2L_SHEET` (assets/lessons-cfop.js): left column written out, right column made by `mirror()`, six groups, one line per idea. On the lesson's board they are sorted into four tabs by where the two pieces are (Cả hai ở trên, Góc kẹt, Cạnh kẹt, Kẹt cả hai), and the sentence under the cube is read off the cube by `seen()`, never typed. `F2L_REDUCTIONS` (assets/cfop-lessons.js) holds the 24 cases with both pieces on top for the unlinked practice.html. The empty slot is always at front right. Practice sentences come from `f2lCues()`; never hand-write them.

### 8. Checks
After a change to several lessons, have an independent reader go through every rendered page once as a first-time solver and once as an expert who simulates each claim. Fix every place where they had to guess.

Run all three tests; CI runs them too. `tests/lessons.cjs` reads the formulas from the rendered cards and follows the text on 600 random cubes for the seven steps and 600 for CFOP, and checks the reasons and links. `tests/wording.cjs` fails on banned words, repeated practice names and an outdated guide.html. `tests/lesson-quality.cjs` checks the practice cases. A new rule goes into this section and into a test together. Where older sections below disagree with this one, this one wins.

## Highest priority: help a person solve the cube

The website is for people learning and playing with a physical Rubik, including beginners. Practical usefulness, friendly language and findability take precedence over demonstrating expertise, formal terminology, visual polish or rigid lesson templates.

- Use plain Vietnamese first, English terminology second. Prefer "Làm kín mặt vàng (OLL)" to an unexplained technical heading. Explain only terms that help the current task; repeat short definitions beside the recognition image whenever needed.
- Every case must answer: What am I looking at? How do I hold the cube? What do I turn? When do I stop? What do I do next? A learner should not have to leave the case to answer these questions.
- Use recognition-first navigation labels that are distinguishable without knowing the algorithm name. F2L labels must include the white sticker direction and relevant matching-color pattern, not merely the edge location; group long lists when useful. Keep the current case selector reachable without returning to the top of a long article.
- Lesson and formula page must agree on the selected case, start state, holding orientation, formula and outcome. Derive them from shared case data. If offering an alternate algorithm, label it explicitly and provide a matching example/state; never silently substitute it.
- The formula page lists the lessons by method and links every lesson to its reasons.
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

Review procedure: audit existing lessons as well as new ones. Start with recognition and setup, compare each instruction against the actual case record and cube-engine state, and revise ambiguous wording before changing layout. Check the lesson, the formula page and the practice page for conflicting descriptions. Distinguish verified cases from pending review; do not claim that a whole curriculum has passed when only a subset was checked.

Acceptance test: read each case as a beginner holding an unfamiliar scrambled cube. Can the learner independently identify the case, determine the holding orientation, select the correct formula, execute it, and verify the result? If any answer depends on inference not explained by the text or labeled illustration, revise the instruction before shipping. Check the actual cube-engine start state and transformation, not merely whether the formula solves its inverse-generated state. Apply this test to existing lessons when reviewing or editing them, as well as all new content. User explicitly established this as a site-wide rule, not a PLL-specific exception.

## Site design (approved December 24, 2026; replaces the earlier workspace, breadcrumb and accordion designs)

- **One page, one menu:** everything opens inside index.html, so the header, menu and names are the same everywhere. cong-thuc.html only forwards to `#cong-thuc`. practice.html is still in the repository but nothing links to it.
- **Công thức** (`#cong-thuc`, `#cong-thuc/oll`): two tabs, 7 bước cơ bản and CFOP, then the lessons with the numbers and names of the menu. A lesson opens in place and shows its cases with the titles they have in the lesson. The rows are read from the lesson, never typed again. A formula never appears there under a name the lesson does not use.
- **index.html is an app with hash addresses** (assets/site.js): `#` is the list of lessons, `#oll` a lesson, `#oll/hai-goc-cheo` a case in it. Every jump is a real address, so Back returns to the place the reader left, and a link can point at a single card. Never scroll someone back to the top because they picked a case.
- **Home:** three tabs with the names of the menu: Làm quen, 7 bước cơ bản, CFOP; one list at a time, so nobody scrolls past one group to reach another. The number of tabs stays three: another fast method (Roux, ZZ) becomes a row that opens inside the third tab, and is only listed once its lessons exist. Each tab has an address (`#nhom/giai-nhanh`) and a lesson's back link opens its own tab. Every row has a picture of the cube after that step. Someone who is stuck finds the first picture their cube does not match.
- **Case board (Figma: General UI › Rubik › Wireframe - 1, built December 24, 2026).** The layout of every lesson except Làm quen, which has no cases (assets/board.js, assets/board.css; data in the lesson's `board`). Goal with a picture, tabs for the groups, then one case at a time: cube, words, formula as keys. A tab with two or three cases shows them side by side, each with its picture and a few words (`short`); arrows were removed because they were overlooked. The yellow cross is pale and every other colour grey. On a phone the two columns stack, the tabs stay at the top while the cases are on screen, the three round buttons stand to the right of the cube, and tabs, cube, words and the longest formula fit the 664px that Safari leaves on a 390px iPhone. Changing a case never moves the page, except to bring back a cube that has slipped under the tabs. Sizes, radii and greys come from the frame: read the Figma frame before changing them. A tab with many cases gets `board.pick`: a button under the tabs that drops down the pictures, with a heading for each kind. Choosing another tab opens that list, choosing a picture closes it. The reasons stand below the board.
- **Breadcrumb** on every lesson: group ▾ • lesson ▾, both change the lesson in place. The menu button lists every lesson. CFOP is numbered 1 to 6: Dấu cộng trắng, F2L, Dấu cộng vàng, Làm kín mặt vàng, PLL 1, PLL 2.
- **Two bars on a phone, two questions.** The tabs at the top pick the case, the slim bar at the bottom picks the part of the lesson: Mục tiêu, Các trường hợp, Vì sao. The tabs leave when the cases leave the screen. Between the two bars a whole case must fit at 390 × 664. There is no bar on a wide screen, as in the wireframe. Zu prefers this to a table of contents as long as it fits. A label names what is in that part, not what the reader should feel. It sits at the bottom edge on a phone (46px) and at the top on a wide screen. No large tabs, no floating table of contents.
- **Moving cubes stay small and next to their sentences.** One label everywhere: Play, and Dừng while it runs. Tapping a sentence plays only that part. A card picture turns in place when tapped, then goes back to the case it shows. No cube on this page asks for dragging.
- **Phone first:** check 360 and 390px before anything else. One column, text 16px on every screen (the frame says 14px on a wide screen; 16px approved December 24, 2026), nothing below 14px, targets at least 44px, no sideways scroll. Reading column 680px.
- Tokens are at the top of assets/site.css: #f9f9f9 page, white stages and keys, grey #e8e8e8 lines, grey segment tabs on every page, yellow only for what can be tapped: a yellow round triangle means "tap and the cube turns", on pictures, on Play and on every formula beside a cube. Every named cluster (Sexy Move, Sune, Anti-Sune…) has one name and one colour in every lesson: names in assets/formula-patterns.js, colours in the .k- rules of assets/site.css. The keys stand in their clusters under the name. Pink only rings the pieces being discussed.

## Instructional contract

For each lesson, use the relevant parts of this sequence:
1. Goal and prerequisites: what is already solved and what this step changes.
2. Recognition: which stickers/pieces matter, which to ignore, and how to distinguish cases.
3. Setup: exact holding orientation; distinguish rotating the entire cube from turning U.
4. Movement: use known chunks first, show the complete executable formula and explain any new chunk.
5. Visual transformation: before → intermediate states when helpful → after.
6. Result check: what should be true, what may still be unsolved, and when to skip the algorithm.

Do not force all sections onto short lessons with no meaningful content. Avoid generic instructions such as "match the corners" without identifying the exact stickers and comparison target. Do not confuse the top-middle edge sticker with the fixed center sticker.

Teach first principles, pattern recognition, 80/20, chunking, visual learning and transfer. Prefer reducing an unfamiliar state to a known pattern over adding unrelated algorithms. Distinguish a case (state), movement (operation), and transformation (sequence). Introduce standard terminology alongside clear Vietnamese explanations. Label invented mnemonic names explicitly as mnemonics, not standard speedcubing terminology.

Canonical movement vocabulary includes Sexy Move (R U R' U'), Inverse Sexy (U R U' R'), Sune (R U R' U R U2 R'), Anti-Sune (R U2 R' U' R U' R'), and Sledgehammer (R' F R F'). Reuse FORMULA_PATTERNS in assets/formula-patterns.js; keep chunk labels and colors consistent. T-perm and Y-perm share Sexy Move and the mnemonic Closing chunk (R U R' F'). Never change an algorithm merely to make it look like a familiar chunk. Concatenating chunks must reproduce the original move sequence exactly.

PLL corner recognition: Headlights means the top-left and top-right side-facing stickers of one side face match. Ignore the top-middle edge sticker and the yellow top face. With one matching pair use the verified setup for T-perm; with none use the verified Y-perm setup. If all four side faces have matching pairs, align U to the fixed centers and skip corner permutation. Do not conflate this with yellow headlights in OLL.

## Terminology and glossary

Face names carry their notation letter at the first mention in each paragraph: tầng trên (U), tầng dưới (D), mặt trước (F), mặt sau (B), mặt phải (R), mặt trái (L). Do not repeat the letter in the same paragraph, and leave it out of short labels and headings.

Explain each unfamiliar technical term at its first meaningful use in a lesson, not only in a separate glossary. Keep the English term, expand acronyms, provide a short Vietnamese explanation, and identify what the learner must look at or do. For visual patterns, show the relevant stickers using a labeled diagram. For movements, show the exact notation and distinguish standard names from local mnemonics. Define Headlights as two matching corner stickers at the two ends of the top row on the same side face, like car headlights; distinguish yellow OLL headlights from side-color PLL headlights. Explain Orientation versus Permutation, sticker versus cubie, and setup versus U turns. Avoid assuming the learner already understands English pattern names.

There is no separate glossary. A word is explained on the page where it is first needed and recalled where it is used again.

## Code ownership and implementation

Inspect current files and actual call sites before editing. Existing important locations:
- index.html, assets/site.js, assets/site.css: the lesson site (addresses, home, formula page, bar, players).
- assets/lesson-kit.js: pictures and page parts shared by every lesson.
- assets/lessons-basic.js: Làm quen and the seven steps. assets/lessons-cfop.js: F2L, OLL, PLL.
- assets/lesson-data.js, assets/cfop-lessons.js: the practice cases, also used for the start states and formulas of the lessons and the formula page.
- assets/cube-core.js: canonical cube model, moves, sticker lookup, the 3D picture and the top view.
- guide.html: the lessons without JavaScript. Generated: run `node tools/build-guide.cjs` after every lesson change, never edit it by hand.

Prefer shared parts and data over per-lesson exceptions. Keep scope small; preserve existing formulas and case data unless the task explicitly requires changing them.

## Verification before delivery

- Check JS syntax and inspect all changed call sites. Verify chunks reconstruct their source formulas exactly.
- For new/changed algorithms, use the cube engine to verify the actual start state, recognition cues, required holding orientation, intermediate states if described, and intended result. Confirm previously solved pieces remain solved as required. Generating a start state by inverting a formula alone is insufficient to prove it matches the claimed recognition pattern.
- Test every address, the jump to a case, Back, reload, the next lesson, Play and Dừng, and the formula page.
- Render and inspect desktop and mobile (including narrow widths around 320–390px), long labels/formulas, diagrams, scroll behavior, sticky headers and keyboard focus. Check that article style transfers beyond OLL.
- Do not claim visual, runtime, physical-cube or deployment tests that were not executed. Report actual tests, blockers and remaining limitations separately.
- Keep unfinished teaching content marked as a working draft. Update existing lesson content rather than creating duplicate guides. When a design decision changes, update this file and the shared implementation together.

## Lesson QA gate
- Authored lesson data lives in `assets/lesson-data.js` and `assets/cfop-lessons.js`. Practice reads the same cases; no copied formula or setup data.
- Run `node tests/lesson-quality.cjs`, `node tests/wording.cjs` and `node tests/lessons.cjs` before shipping. Test stage-specific goals and intermediate pairing, not just inverse-generated solutions. Random selection preserves documented orientation. Browser, animation and physical-cube checks remain mandatory manual acceptance.

**Góc ngửa** (Zu, December 24, 2026): in OLL, a corner whose yellow tile faces up. The lesson explains it in its first lines. Do not call it "góc vàng": every corner of the top layer has a yellow tile, so the reader cannot tell which one is meant.

**Đèn pha** is used in PLL 1 only: two tiles of the same colour, whatever the colour, at both ends of the top row of one side. In OLL write "2 ô vàng". On December 25, 2026 Zu took two blue tiles for the OLL case because both lessons used the same word.

**Every cluster explains itself** (Zu, December 25, 2026: learners should understand, not parrot). The reason section opens with a `use` card: Để làm gì, Khi nào dùng (when two clusters are easy to mix up), Đổi cái gì, Giữ cái gì. What it changes and keeps is checked in tests/lessons.cjs. Never say "the pair" or "three corners" without saying which ones, and how to tell them on the cube.

**U-perm is read aloud** (Zu, December 26, 2026): rú ru, ru rú, r′ ú r2. Ú with an accent is U′, u without is U. These are the labels of its three beats; do not go back to describing the turns.

**One place for the reason** (Zu, December 26, 2026): a lesson with a Vì sao section has no Vì sao line under its formulas. Mẹo nhớ and the F2L Cách làm lines stay, they are not reasons. Dấu cộng trắng has no such section, so its lines stay. Checked in tests/lessons.cjs.

**A turn the learner must make is a key** (Zu, December 30, 2026): the U that brings the next corner in Xoay góc vàng was only in a sentence, and leaving it out ruins the cube. A formula shows every turn, and every round when they must be counted.
