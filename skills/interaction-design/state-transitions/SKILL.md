---
name: state-transitions
description: Builds the transition between two states of the same piece of UI - a label or icon swapped in place, a number that changes, a box that resizes to new content, a button going idle to busy to done or failed, a skeleton replaced by content, list items added, removed or reordered, streamed agent text, and an overlay that must stop catching clicks while it animates out. Names the change, applies the rules every pair of states shares, picks the cheapest browser mechanism, and ships the reduced-motion version. Use when content changes inside a container that stays on screen, when an async action needs feedback in place, or when a swap makes the layout jump. Opening and closing surfaces are `animate`'s. Triggers on state transition, content swap, label change, icon swap, number change, card resize, height auto, loading button, success state, error shake, skeleton to content, list enter exit, reorder animation, streaming text, thinking indicator, exit blocks clicks, view transition, starting-style.
license: MIT
metadata:
  author: Denis Stritar with Claude Opus 5.5
  version: "1.0"
  origin: original to the product-design skill registry
  sources: The motion guidance published by five component libraries, read 2026-12-16 - beUI Motion Guides (beui.dev/docs/motion-patterns.md, MIT) and its article "Your closing modal is still eating clicks" (2026-11-16); Arc UI motion rules (uiarc.dev/r/skills/arc/motion.md); Kobra house style (kobra.systems/llms.txt); BoardUI motion reference (github.com/BoardUI/boardui, plugins/boardui/skills/boardui/references/motion.md, MIT); the catalogue of transition names on transitions.dev (names only, none of its code or values). MDN pages for @starting-style, transition-behavior, interpolate-size, inert and the View Transition API. The curves and the should-it-animate gate are the registry's `animate` skill. Recipes checked in the Claude desktop app's built-in browser (Chromium) on 2026-12-16.
---

# State transitions

A state transition is what happens when a piece of UI that stays on screen
changes what it shows: a "Copy" label becomes "Copied", a price goes from 12 to
14, a card grows to fit an error message, a row disappears from a list. The
container is the same before and after. Only its content, size or state moves.

This is a different job from opening and closing a surface. A dropdown, modal,
drawer or toast appears from nothing and leaves to nothing. Those recipes are in
`animate` (its RECIPES.md). This skill covers the changes in between, plus the
one thing about closing surfaces that `animate` leaves out: an overlay that is
animating out must stop catching clicks and focus.

What belongs elsewhere:

- Whether something should animate at all: run `animate`'s frequency gate
  first. A change the user triggers 100+ times a day gets no transition.
- Curves and durations: the project's motion tokens, then `animate`'s tables.
  Defining a token scale is `motion-system`.
- Reviewing motion someone else wrote: `review-animations`.
- Whether an agent interface shows the right states at all (approval,
  interruption, undo): `agentic-ui-review`. This skill only moves between them.
- The name of an effect someone describes by feel: `animation-vocabulary`.

## 1. Name the change

Before writing code, say which of these the change is. Each has a recipe in
[references/recipes.md](references/recipes.md); open it at the section named.

| What changes | Family | Recipe section |
| --- | --- | --- |
| A label, icon, short text or view in the same box | Content swap | 1 |
| A number (price, count, timer, score) | Value change | 2 |
| The box's height or width, because its content changed | Size change | 3 |
| A control goes idle, busy, then done or failed | Async lifecycle | 4 |
| A placeholder is replaced by the real content | Loaded | 5 |
| Items join, leave or change places in a list | Collection change | 6 |
| A highlight moves between options (tabs, segmented control) | Selection move | `animate` RECIPES.md, "Tab indicator" |
| A surface closes and the page behind must work again | Exit safety | 7 |
| Text or steps arrive over time from an agent or a stream | Streamed content | 8 |
| A whole view or region is replaced by another | View swap | 9 |
| A change needs the eye's attention once (new badge, invalid field) | Attention | 10 |

If two fit, the change is usually two changes at once (a swap that also
resizes). Do both in one movement, see rule 3.

## 2. The rules every pair of states shares

1. **The container stays mounted.** Drive the change from an attribute on an
   element that is already in the DOM (`data-state="busy"`), not by swapping
   the whole component or changing its React `key`. A remount restarts the
   animation and loses the in-between value. Arc's motion rules make the same
   point. Inner layers may come and go (that is what `AnimatePresence` is for);
   the box that holds them does not.
2. **Transitions, not keyframes, for anything that can change again.**
   A transition retargets from where the value is now. Keyframes restart from
   the beginning, so a second click mid-animation jumps. Keyframes are for
   one-shot moments only: the error shake, the success tick drawing.
3. **One movement per change.** A swap that also resizes does both on the same
   timing, not a fade, then a resize, then a slide. Arc states it as "one
   continuous gesture per interaction".
4. **The old state leaves faster than the new one arrives.** Kobra, Arc, beUI
   and BoardUI all publish this rule. The user is waiting for the new state;
   the old one only has to get out of the way. A good starting ratio: exit at
   about two thirds of the entrance.
5. **Nothing resizes in one frame.** Either reserve the space for the larger
   state (fixed width, `min-width`, a grid cell both states share) or animate
   the size. A label that changes from "Save" to "Saving changes" must not push
   the button next to it.
6. **Short travel.** Content that swaps in place moves at most a few pixels.
   Large slides belong to surfaces entering the screen, not to content
   changing inside a box.
7. **A new change retargets, never queues.** If the state changes again before
   the transition ends, go to the newest state from the current position.
   Never finish the old transition first.
8. **Text announces the change; motion only shows it.** A screen reader does not
   see a crossfade. Put the new state in text (`aria-live="polite"` on a status
   region, an updated accessible name, `aria-busy` while loading). See
   "Accessibility".
9. **Reduced motion is a designed state.** Under `prefers-reduced-motion:
   reduce`, keep opacity and colour changes, drop travel, scale, overshoot and
   loops, and let numbers jump straight to their value. beUI's motion guide and
   Arc's both define it this way. Never leave the reduced version to a later
   change.
10. **Interaction follows the state, not the animation.** The moment a state is
    left, it stops taking input, even while it is still visible. Recipe 7 is
    the overlay case.

## 3. Pick the mechanism

Walk down the list and stop at the first that does the job. Each line is a
browser feature, so check support for the browsers the project targets.

| Need | Mechanism |
| --- | --- |
| Two states of an element that is already on screen | CSS `transition` on the properties, driven by an attribute selector |
| An element that is inserted and should not appear in one frame | `@starting-style` gives the "before" values for its first frame |
| An element that switches `display: none` or leaves the top layer (`<dialog>`, `popover`) | `transition-behavior: allow-discrete` on `display` and `overlay`, with `@starting-style` for the entry |
| Height or width to or from `auto` | `interpolate-size: allow-keywords` on the root; where unsupported, the grid `0fr` to `1fr` recipe |
| A region whose old and new DOM are different nodes | Same-document view transitions (`document.startViewTransition`) |
| Items that change position in a list | Motion's `layout` prop, or a view transition with a `view-transition-name` per item |
| Exit animations in React, where the node would be removed at once | Motion's `AnimatePresence`, with the exit-safety gate from recipe 7 |
| A one-shot effect that must restart on every trigger | `element.animate()` (Web Animations API). It restarts cleanly without the reflow trick |

Do not install a motion library to swap a label. Most of this list is CSS.

## 4. Starting values

Use the project's tokens when it has them. When it does not, these are a
starting point, in line with `animate`'s rule that interface motion stays under
300ms. Curves are `animate`'s: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` for
entering and leaving, `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)` for
movement on screen.

| Family | New state arrives | Old state leaves | Notes |
| --- | --- | --- | --- |
| Content swap | 180ms | 120ms | Up to 4px travel, 2 to 4px blur on both layers |
| Value change | 240ms | 240ms (same movement) | Digits move in the direction of the change |
| Size change | 240ms | 200ms | New content fades in once the box has most of its size |
| Async lifecycle | 160ms per step | 160ms | "Done" holds at least 1.5s before any return to idle |
| Loaded | 200ms crossfade | 200ms | Same geometry before and after; the shimmer stops at once |
| Collection change | 220ms | 160ms | Height closes after the item has faded |
| Streamed content | 120ms per chunk | none | Fade only; never move text the user is reading |
| Attention | one shot, under 400ms | none | Never loops; a colour highlight may fade over 1 to 2s |

These numbers are this skill's own choices, not taken from any of the cited
libraries. Feel-check them at a slower playback speed before shipping, as
`animate` describes.

## 5. Accessibility

- **The new state is in the accessibility tree before the animation ends.**
  Change the text, the accessible name or the `aria-*` state at the start of
  the transition, not in a `transitionend` handler.
- **One status region per area, polite.** Announce outcomes ("Saved", "3 items
  removed", "Payment failed"), not every intermediate value. A counter that
  ticks every second is never a live region; a final result is.
- **`aria-busy="true"`** on a region while its content is being replaced, then
  `false`. A busy button keeps its accessible name; add the status as text in
  a live region or as `aria-describedby`.
- **Focus never sits on something that is leaving.** When the focused item is
  removed from a list, move focus to its neighbour first. When an overlay
  closes, return focus to its trigger as the exit starts.
- **Error states are not motion only.** A shake is extra. The error is text,
  linked with `aria-describedby`, and the field gets `aria-invalid="true"`.
- **Reduced motion keeps the outcome.** A number shows its final value, a swap
  is a plain fade or instant, a shake becomes a colour change.

## 6. Where the sources disagree

- **The exit curve.** Kobra uses an accelerating curve on exits, and BoardUI
  allows `ease-in` on exits only. `animate`, which owns curves in this registry,
  says never `ease-in` on interface motion. Follow `animate` unless the project
  already has an exit token; then use the project's.
- **A busy button's label.** Kobra keeps the label and adds a spinner, and says
  never to swap the label for "Saving…". Arc changes the label to "Saved" once
  the work is done. They describe different moments and do not conflict: keep
  the label while busy, change it for the outcome.
- **Press feedback.** Arc scales presses to about 0.97, Kobra to about 0.99,
  and BoardUI uses a colour step and never scales. Press feedback is `animate`'s
  ("Button press" in its RECIPES.md); this skill does not choose.

## 7. Check before handing off

- [ ] The change is named as one family from section 1.
- [ ] `animate`'s frequency gate passed, or the change is instant.
- [ ] The element stays mounted; the state is an attribute.
- [ ] The old state leaves faster than the new one arrives.
- [ ] Neighbours do not move when the content changes size.
- [ ] Triggering the change twice quickly goes straight to the newest state.
- [ ] A leaving element takes no clicks and no focus.
- [ ] The outcome is announced as text; `aria-busy`, `aria-invalid` and
      accessible names are set at the start of the change.
- [ ] Under `prefers-reduced-motion: reduce`, the outcome is the same and the
      travel, scale and loops are gone.
- [ ] Seen running in a browser, at normal speed and at a slower speed.

## Limitations

- The recipes are written for the web: CSS, the DOM and React with Motion.
  React Native is `animate-expo`'s.
- `interpolate-size`, `@starting-style`, `transition-behavior` and view
  transitions are newer features with uneven support. Each recipe names its
  fallback; check the project's browser targets.
- The starting values in section 4 are judgment, not measured with users.
- The CSS and plain JavaScript recipes were checked with `assets/demo.html` in
  one Chromium build, in the Claude desktop app's built-in browser, light theme,
  at 375px and desktop widths. Safari, Firefox, the dark theme and the
  reduced-motion versions were not checked in a browser.
- The React + Motion snippets were not run.
