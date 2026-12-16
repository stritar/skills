# State transition recipes

Each recipe is written for the web: HTML and CSS first, a few lines of plain
JavaScript where CSS cannot know the state, and a React + Motion version where
React would otherwise remove a node at once. Every recipe ships its
reduced-motion version. [`../assets/demo.html`](../assets/demo.html) runs
recipes 1 to 8 and 10 on one page.

The recipes share these tokens and helpers. Use the project's own tokens
instead when it has them; the curves are the registry's `animate` skill.

```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
}
```

```js
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
```

---

## 1. Content swap

A label, icon or short text changes in the same box: Copy to Copied, Follow to
Following, a play icon to pause.

Both states live in the DOM, stacked in one grid cell. The cell is as wide as
the wider state, so the box never changes size (rule 5). The state is an
attribute on the container (rule 1). The hidden layer also gets
`visibility: hidden` once it has faded, which takes it out of the
accessibility tree without any JavaScript.

```html
<button class="swap" data-state="idle" type="button">
  <span class="swap__layer" data-show="idle">Copy link</span>
  <span class="swap__layer" data-show="done">Copied</span>
</button>
```

```css
.swap { display: inline-grid; }
.swap__layer {
  grid-area: 1 / 1;
  /* hidden: how a layer leaves, and where an entering layer starts */
  opacity: 0;
  scale: 0.96;
  filter: blur(2px);
  visibility: hidden;
  transition:
    opacity 120ms var(--ease-out),
    scale 120ms var(--ease-out),
    filter 120ms var(--ease-out),
    visibility 0s linear 120ms;          /* hide only after the fade */
}
.swap[data-state="idle"] .swap__layer[data-show="idle"],
.swap[data-state="done"] .swap__layer[data-show="done"] {
  opacity: 1;
  scale: 1;
  filter: none;
  visibility: visible;
  transition-duration: 180ms, 180ms, 180ms, 0s;   /* arrives slower than the other leaves */
  transition-delay: 0s;
}
@media (prefers-reduced-motion: reduce) {
  .swap__layer { scale: 1; filter: none; }      /* a plain fade stays */
}
```

```js
button.addEventListener('click', async () => {
  await navigator.clipboard.writeText(url);
  button.dataset.state = 'done';
  clearTimeout(button._reset);
  button._reset = setTimeout(() => (button.dataset.state = 'idle'), 2000);
});
```

- No travel here, only scale and blur, so the swap reads the same in both
  directions. When the direction means something (next and previous), use the
  Motion version below with a few pixels of `y`.
- The accessible name follows the visible layer because of `visibility`. A
  screen reader user still needs the outcome announced: give "Copied" to a
  polite status region as well (see the SKILL.md, "Accessibility").
- For two icons, the same structure works with `<svg>` layers.

**React + Motion.** The container stays mounted; only the inner layer is keyed,
which is what `AnimatePresence` is for. `mode="popLayout"` lets the new layer
arrive while the old one leaves, instead of waiting for it.

```tsx
<span className="inline-grid">
  <AnimatePresence mode="popLayout" initial={false}>
    <motion.span
      key={label}
      className="[grid-area:1/1]"
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 4, filter: 'blur(2px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4, filter: 'blur(2px)', transition: { duration: 0.12 } }}
      transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
    >
      {label}
    </motion.span>
  </AnimatePresence>
</span>
```

With `popLayout` the box takes the width of the new label at once. When the two
labels differ in width, give the container a `min-width` that fits the longer
one, or combine with recipe 3.

---

## 2. Value change

A number changes: a price, a count, a score, a total.

Three rules before the motion:

- `font-variant-numeric: tabular-nums` on the number, so its digits do not
  shift sideways as they change.
- A stable width: a `min-width` in `ch` for the widest value you expect.
- The direction carries meaning: a larger value comes in from below, a smaller
  one from above.

```html
<span class="value" data-value="12"><span data-current>12</span></span>
```

```css
.value {
  display: inline-grid;
  overflow: clip;
  font-variant-numeric: tabular-nums;
  min-width: 3ch;
  text-align: end;
}
.value > span { grid-area: 1 / 1; }
```

```js
function setValue(el, next, format = String) {
  const prev = Number(el.dataset.value);
  if (next === prev) return;
  el.dataset.value = next;

  const old = el.querySelector('[data-current]');
  const fresh = document.createElement('span');
  fresh.dataset.current = '';
  fresh.textContent = format(next);
  old.removeAttribute('data-current');
  old.setAttribute('aria-hidden', 'true');
  el.append(fresh);

  if (reduceMotion()) { old.remove(); return; }       // jump straight to the value

  const dir = next > prev ? 1 : -1;
  const timing = { duration: 240, easing: EASE_OUT };
  fresh.animate(
    [{ transform: `translateY(${dir * 70}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }],
    timing,
  );
  const leaving = old.animate(
    [{ transform: 'none', opacity: 1 }, { transform: `translateY(${-dir * 70}%)`, opacity: 0 }],
    timing,
  );
  leaving.onfinish = () => old.remove();
}
```

- Calling `setValue` again mid-animation is safe (rule 7): the newest span is
  always the current one, and every older span finishes leaving and removes
  itself.
- Old and new move together over the same 240ms: here they are one movement,
  the column rolling by one step.
- A counter that changes every second (a timer) does not roll; change the text.
  Rolling every second is motion nobody asked to watch.
- For an odometer where only the changed digits move, use a per-digit library
  rather than hand-rolling one.
- Never make a ticking number a live region. Announce the final value of
  something the user did ("Total updated to 14 euros").

---

## 3. Size change

A box changes size because its content changed: a card grows to show an error,
a panel opens to its natural height.

**Opening from zero to the content's height.** Where `interpolate-size` is
supported, `height: auto` can transition directly:

```css
:root { interpolate-size: allow-keywords; }
.collapsible { height: 0; overflow: clip; transition: height 200ms var(--ease-out); }
.collapsible[data-open] { height: auto; transition-duration: 240ms; }
```

Everywhere else, and as the default when support is unknown, a one-row grid
does the same with no measuring:

```html
<div class="reveal" data-open>
  <div class="reveal__clip">
    <div class="reveal__content">…</div>
  </div>
</div>
```

```css
.reveal {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 200ms var(--ease-out);
}
.reveal[data-open] { grid-template-rows: 1fr; transition-duration: 240ms; }
.reveal__clip { min-height: 0; overflow: clip; }
.reveal__content {
  padding: 12px 16px;               /* padding here, never on .reveal__clip */
  opacity: 0;
  transition: opacity 100ms var(--ease-out);
}
.reveal[data-open] .reveal__content {
  opacity: 1;
  transition: opacity 160ms var(--ease-out) 80ms;   /* fades in once the box has most of its size */
}
@media (prefers-reduced-motion: reduce) {
  .reveal, .reveal__content { transition-duration: 0s; transition-delay: 0s; }
}
```

Padding on the clipping element would stay visible at `0fr`, so the box would
never fully close. Put it on the content inside.

**The content changes while the box stays open.** Neither CSS approach helps
here: the height is `auto` before and after, so nothing transitions. Measure,
change, measure, and animate between the two:

```js
function changeSize(el, update) {
  const from = el.getBoundingClientRect().height;   // the current height, even mid-animation
  el.getAnimations().forEach(a => a.cancel());       // retarget, never queue
  update();
  const to = el.getBoundingClientRect().height;
  if (from === to || reduceMotion()) return;
  el.animate(
    [{ height: `${from}px`, overflow: 'clip' }, { height: `${to}px`, overflow: 'clip' }],
    { duration: to > from ? 240 : 200, easing: EASE_OUT },
  );
}

changeSize(card, () => card.querySelector('.error').hidden = false);
```

Animating `height` costs layout on every frame. That is accepted here because
the size change is the information; keep it to one box at a time.

**React + Motion.** `animate={{ height: 'auto' }}` measures for you, and the
`layout` prop animates a size that follows content.

---

## 4. Async lifecycle

A control goes idle, busy, then done or failed: Save, Send, Pay, Upload.

The button keeps its width and its label while busy. The state shows in one
icon slot that changes from the action's icon to a spinner to a check. The
label changes only for the outcome (Save to Saved), as a content swap.

Following the registry's icon-and-label structure, the container's padding
insets the icon, the label has its own padding, and there is no `gap`.

```html
<button class="act" data-state="idle" type="button">
  <span class="act__icon" aria-hidden="true">
    <svg class="act__glyph act__glyph--idle" viewBox="0 0 16 16"><!-- the action's icon --></svg>
    <svg class="act__glyph act__glyph--busy" viewBox="0 0 16 16">
      <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="2"
              stroke-dasharray="28 10" stroke-linecap="round"/>
    </svg>
    <svg class="act__glyph act__glyph--done" viewBox="0 0 16 16">
      <path d="M3.5 8.5l3 3 6-7" pathLength="1" fill="none" stroke="currentColor"
            stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  </span>
  <span class="act__label swap" data-state="idle">
    <span class="swap__layer" data-show="idle">Save</span>
    <span class="swap__layer" data-show="done">Saved</span>
  </span>
</button>
<p class="visually-hidden" role="status"></p>
```

```css
.act { display: inline-flex; align-items: center; gap: 0; padding-inline: 12px; }
.act__label { padding-inline: 8px 4px; }
.act__icon { display: grid; width: 16px; height: 16px; }
.act__glyph {
  grid-area: 1 / 1; width: 16px; height: 16px;
  opacity: 0; scale: 0.8;
  transition: opacity 120ms var(--ease-out), scale 120ms var(--ease-out);
}
.act[data-state="idle"] .act__glyph--idle,
.act[data-state="done"] .act__glyph--done { opacity: 1; scale: 1; transition-duration: 160ms; }

/* The spinner appears only if the work takes longer than 150ms, so fast saves never flash it */
.act[data-state="busy"] .act__glyph--busy {
  opacity: 1; scale: 1; transition-duration: 160ms; transition-delay: 150ms;
}
.act[data-state="busy"] .act__glyph--idle { opacity: 0; transition-delay: 150ms; }
.act__glyph--busy { animation: act-spin 800ms linear infinite paused; }
.act[data-state="busy"] .act__glyph--busy { animation-play-state: running; }
@keyframes act-spin { to { rotate: 1turn; } }

/* The check draws itself once */
.act__glyph--done path { stroke-dasharray: 1; stroke-dashoffset: 1; }
.act[data-state="done"] .act__glyph--done path {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 240ms var(--ease-out) 60ms;
}
@media (prefers-reduced-motion: reduce) {
  .act__glyph { scale: 1; }
  .act[data-state="done"] .act__glyph--done path { transition: none; }
  /* the spinner keeps turning: it is live status, not decoration */
}
```

```js
async function run(button, task, messages) {
  if (button.dataset.state === 'busy') return;      // ignore repeat presses; do not disable
  const label = button.querySelector('.act__label');
  const status = button.nextElementSibling;
  button.dataset.state = 'busy';
  status.textContent = '';
  try {
    await task();
    button.dataset.state = label.dataset.state = 'done';
    status.textContent = messages.done;              // "Saved"
    setTimeout(() => {
      if (button.dataset.state === 'done') button.dataset.state = label.dataset.state = 'idle';
    }, 2000);
  } catch {
    button.dataset.state = label.dataset.state = 'idle';
    status.textContent = messages.error;             // "Could not save. Try again."
    shake(button);                                    // recipe 10
  }
}
```

- Do not `disable` a busy button: a disabled button is dimmed, takes no focus
  and drops out of the tab order mid-task. Ignore the repeat press instead.
- "Done" holds for at least 1.5s. Return to idle only if the action can be
  repeated; a form that has been sent can stay "Sent".
- The error is a sentence in the status region and, for a form, next to the
  field it concerns. The shake is extra.
- A button with no icon of its own has no slot to show the spinner in. Either
  give it an icon, or stack the spinner over the label in one grid cell and
  accept that the word fades out while busy.

---

## 5. Loaded

A placeholder is replaced by the content it stood for.

Skeleton and content share one grid cell, so the swap cannot change the
layout as long as the skeleton is drawn to the content's geometry: same line
count, same image ratio, same row height.

```html
<section class="load" data-state="loading" aria-busy="true">
  <div class="load__skeleton" aria-hidden="true">…</div>
  <div class="load__content">…</div>
</section>
```

```css
.load { display: grid; }
.load > * { grid-area: 1 / 1; transition: opacity 200ms var(--ease-out), visibility 0s linear 200ms; }
.load[data-state="loading"] .load__content,
.load[data-state="ready"] .load__skeleton { opacity: 0; visibility: hidden; }
.load[data-state="loading"] .load__skeleton,
.load[data-state="ready"] .load__content { opacity: 1; visibility: visible; transition-delay: 0s; }

.load__skeleton .bar { animation: shimmer 1.6s linear infinite; }
.load[data-state="ready"] .load__skeleton .bar { animation: none; }   /* the loop ends with the wait */
@media (prefers-reduced-motion: reduce) {
  .load__skeleton .bar { animation: none; }   /* a still placeholder says "loading" just as well */
}
```

```js
section.dataset.state = 'ready';
section.setAttribute('aria-busy', 'false');
```

- When the real content is taller than its skeleton, wrap the swap in
  `changeSize` from recipe 3, so both happen as one movement.
- Content that arrives in under about 300ms does not need a skeleton at all:
  show nothing for that long, then the content.
- Never stagger the reveal of loaded rows. The user waited once already.

---

## 6. Collection change

Items join, leave or change places in a list.

**An item joins.** `@starting-style` gives the first frame, so an inserted
item grows from no height instead of appearing at full size. The item is a
one-row grid, as in recipe 3.

```css
.row {
  display: grid;
  grid-template-rows: 1fr;
  opacity: 1;
  transition: grid-template-rows 220ms var(--ease-out), opacity 220ms var(--ease-out);
}
@starting-style {
  .list[data-ready] .row { grid-template-rows: 0fr; opacity: 0; }
}
.row > .row__clip { min-height: 0; overflow: clip; }
```

`@starting-style` also applies to rows that are in the page when it first
renders. Scoping it to `.list[data-ready]`, an attribute set after the first
render, keeps the initial list still.

**An item leaves.** The item first fades, then its height closes, and it is
removed when the height transition ends. It takes no input from the moment it
starts leaving.

```css
.row[data-leaving] {
  grid-template-rows: 0fr;
  opacity: 0;
  transition: opacity 100ms var(--ease-out), grid-template-rows 160ms var(--ease-out) 40ms;
}
@media (prefers-reduced-motion: reduce) {
  .row, .row[data-leaving] { transition: opacity 120ms var(--ease-out); }
}
```

```js
function removeRow(row) {
  if (row.contains(document.activeElement)) {
    const next = row.nextElementSibling ?? row.previousElementSibling;
    (next?.querySelector('button, a, [tabindex]') ?? list).focus();   // focus moves first; list has tabindex="-1"
  }
  row.inert = true;
  row.dataset.leaving = '';
  if (reduceMotion()) { setTimeout(() => row.remove(), 120); return; }
  row.addEventListener('transitionend', e => {
    if (e.propertyName === 'grid-template-rows') row.remove();
  });
}
```

**Items change places.** Give each item a unique `view-transition-name`, then
reorder the DOM inside a view transition. The browser moves every item from
its old place to its new one.

```html
<li style="view-transition-name: task-42">…</li>
```

```css
::view-transition-group(*) {
  animation-duration: 260ms;
  animation-timing-function: var(--ease-in-out);
}
```

```js
function reorder(update) {
  if (!document.startViewTransition || reduceMotion()) { update(); return; }
  document.startViewTransition(update);
}
```

`::view-transition-group(*)` applies to every view transition on the page.
Where `view-transition-class` is supported, give the items a class and target
`::view-transition-group(.task)` instead.

**React + Motion.** `<motion.li layout>` animates position changes, and
`AnimatePresence` around the list handles joining and leaving. Leaving items
need the gate from recipe 7.

- Several items removed at once leave together. Do not stagger them.
- Announce the outcome once ("3 tasks deleted"), with an Undo where possible.

---

## 7. Exit safety

A surface that is animating out still covers the page. Until it is gone it can
take clicks meant for the page behind it, keep focus, and stay in the
accessibility tree. The moment the user closes it, it must stop taking input,
even though it is still visible (rule 10). beUI's article "Your closing modal
is still eating clicks" describes the bug in detail.

**Native `<dialog>`.** `allow-discrete` keeps the dialog shown and in the top
layer while it fades. In the Chromium build this recipe was checked in, a click
during that fade already reached the page behind, with or without the last
rule below. `pointer-events: none` on the closed state is there for browsers
that behave differently; it was not tested in Safari or Firefox.

```css
dialog {
  opacity: 0;
  scale: 0.96;
  transition:
    opacity 150ms var(--ease-out),
    scale 150ms var(--ease-out),
    display 150ms allow-discrete,
    overlay 150ms allow-discrete;
}
dialog[open] { opacity: 1; scale: 1; transition-duration: 200ms; }
@starting-style { dialog[open] { opacity: 0; scale: 0.96; } }

dialog::backdrop {
  background: rgb(0 0 0 / 0.4);
  opacity: 0;
  transition: opacity 150ms var(--ease-out), display 150ms allow-discrete, overlay 150ms allow-discrete;
}
dialog[open]::backdrop { opacity: 1; transition-duration: 200ms; }
@starting-style { dialog[open]::backdrop { opacity: 0; } }

dialog:not([open]), dialog:not([open])::backdrop { pointer-events: none; }
@media (prefers-reduced-motion: reduce) { dialog, dialog[open] { scale: 1; } }
```

`dialog.close()` returns focus to the element that was focused before it
opened. Where browser support for `overlay` and `allow-discrete` is missing,
the dialog closes instantly, which is a safe fallback.

**React + Motion.** `AnimatePresence` keeps the last render of a removed child
while it animates out, so props computed from `open` are frozen at their
"open" values. Read `useIsPresent()` instead, in the component that
`AnimatePresence` wraps directly:

```tsx
function Sheet({ onClose, children }) {
  const present = useIsPresent();   // false from the first frame of the exit
  const gate = { inert: !present, style: { pointerEvents: present ? 'auto' : 'none' } } as const;
  return (
    <>
      <motion.div className="backdrop" {...gate} onClick={onClose}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
      <motion.div role="dialog" aria-modal="true" {...gate}
        initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}>
        {children}
      </motion.div>
    </>
  );
}

<AnimatePresence>{open && <Sheet onClose={close} />}</AnimatePresence>
```

Return focus to the trigger in the same handler that sets `open` to false, not
after the exit finishes.

---

## 8. Streamed content

Text or steps arrive over time: an agent's answer, a reasoning trace, a log.

**Text.** Append in chunks, not per character, and fade each chunk in. Never
move text in: the user is reading the lines above.

```css
.stream .chunk { transition: opacity 120ms var(--ease-out); }
@starting-style { .stream .chunk { opacity: 0; } }
.stream[aria-busy="true"]::after {               /* a caret while text is still arriving */
  content: ""; display: inline-block; width: 0.5em; height: 1em;
  vertical-align: text-bottom; background: currentColor;
  animation: caret 1s steps(1) infinite;
}
@keyframes caret { 50% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .stream .chunk { transition: none; }
  .stream[aria-busy="true"]::after { animation: none; }
}
```

```js
let buffer = '';
let scheduled = false;
function onToken(text) {                    // called for every token
  buffer += text;
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {             // at most one chunk per frame
    const chunk = document.createElement('span');
    chunk.className = 'chunk';
    chunk.textContent = buffer;
    stream.append(chunk);
    buffer = '';
    scheduled = false;
    if (followingBottom) scroller.scrollTop = scroller.scrollHeight;
  });
}
```

- **Scroll.** Follow new text only while the user is at the bottom. Once they
  scroll up, stop following and show a "Jump to latest" control.
- **Announcements.** Do not make the stream a live region: it would read every
  chunk. Set `aria-busy="true"` while streaming, and when the answer is
  complete set it to `false` and announce once in a polite status region
  ("Response complete").
- **Markdown.** If chunks are rendered as Markdown, re-render the finished
  block, not every chunk, or formatting will flicker as syntax arrives.

**Waiting before the first token.** A "Thinking" label with a slow shimmer is
live status, so it may loop while it is true. Show elapsed seconds once the wait
is longer than a few seconds, in `tabular-nums`.

```css
.thinking {
  --ink: var(--text-secondary, GrayText);         /* the project's secondary text token */
  background: linear-gradient(90deg, var(--ink) 40%, color-mix(in srgb, var(--ink) 30%, transparent) 50%, var(--ink) 60%)
    0 0 / 300% 100%;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: thinking 2s linear infinite;
}
@keyframes thinking { from { background-position: 100% 0; } to { background-position: 0 0; } }
@media (prefers-reduced-motion: reduce) {
  .thinking { animation: none; background: none; color: var(--ink); }
}
```

When thinking ends, the label becomes a collapsed summary ("Thought for
12s"): a content swap (recipe 1) inside a size change (recipe 3).

**Steps.** A plan or task list that fills in over time is a collection change
(recipe 6) for each new step, with the running step's title shimmering and a
finished step's icon drawing a check (recipe 4).

---

## 9. View swap

A whole region is replaced by different DOM: a tab's panel, a step in a
wizard, a detail view.

```css
.panel { view-transition-name: panel; }
::view-transition-old(panel) { animation: 120ms var(--ease-out) both swap-out; }
::view-transition-new(panel) { animation: 180ms var(--ease-out) both swap-in; }
@keyframes swap-out { to { opacity: 0; } }
@keyframes swap-in { from { opacity: 0; } }
```

```js
function swapView(update) {
  if (!document.startViewTransition || reduceMotion()) { update(); return; }
  document.startViewTransition(update);
}
```

- In React, call `flushSync` inside the callback so the DOM has changed by the
  time the browser takes the "after" snapshot.
- Move focus to the new view's heading after the update, when the swap was the
  user's navigation.
- A crossfade is enough for a view swap. Slides suggest a spatial order; use
  them only when the views have one (wizard steps), with at most a few pixels
  more travel than the content swap.

---

## 10. Attention

A change needs the eye once: a badge appears, a field is invalid, a new row
should be noticed.

**Error shake.** A one-shot effect that must restart every time, which is what
`element.animate()` does cleanly.

```js
function shake(el) {
  if (reduceMotion()) return;              // colour and the message carry the error
  el.animate(
    [{ translate: '0' }, { translate: '-4px' }, { translate: '4px' },
     { translate: '-3px' }, { translate: '3px' }, { translate: '0' }],
    { duration: 320, easing: 'ease-in-out' },
  );
}
```

**A badge appears.** It reports state, so it lands without overshoot.

```css
.badge { transition: opacity 180ms var(--ease-out), scale 180ms var(--ease-out); }
@starting-style { .badge { opacity: 0; scale: 0.8; } }
@media (prefers-reduced-motion: reduce) { .badge { scale: 1; } }
```

**A new row should be noticed.** Change colour, not position: the row's
background starts at a muted accent and fades to its normal colour over 1 to
2s. A colour fade is not motion, so it stays under reduced motion.

- Attention effects never loop.
- One attention effect at a time per area. Two shaking things compete.
