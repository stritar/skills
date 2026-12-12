---
name: notched-card
description: Builds a card, banner or tile whose corner is cut into a rounded notch that wraps a circular badge (a check, an avatar, a count, an icon), with one continuous border, background, shadow and focus ring that all follow the notch. Uses CSS border-shape with a rounded polygon driven by two custom properties (badge size and gap), gives the point lists for a quarter hug (90 degrees) and a half hug (180 degrees), the badge position, content padding, a mirrored corner, an animated open and close, and a plain rounded-card fallback for browsers without border-shape. Use when a selected, included, verified or featured state should read as part of the card's outline instead of a badge stuck on top, or when asked for a cutout, notch, scooped or inverted corner on a card or banner. Triggers on notched card, notch corner, card cutout, corner cutout, inverted corner, scooped corner, badge in corner, check badge card, selected card, border-shape, polygon round, banner with badge, avatar notch.
license: MIT
metadata:
  author: Denis Stritar with Claude Fable 5.2
  version: "1.0"
  origin: original to the product-design skill registry
  sources: A screen recording of a CSS walkthrough supplied by the maintainer (author not known, viewed 2026-12-10), which is where the two point lists come from; MDN border-shape and polygon() reference pages (read 2026-12-10); Una Kravets, border-shape (una.im, 2026-02-19, read 2026-12-10); rendering checks in Chromium 156 on 2026-12-10
---

# Notched card

A card with a rounded notch in one corner and a round badge sitting in the
notch. The card's border runs around the badge instead of under it, so the
badge reads as part of the card's outline.

Use it for a state the card *has*: selected, included, verified, featured,
new. Typical places are add-on and plan pickers, selectable tiles, promo
banners, and profile cards where the notch holds an avatar.

Do not use it when:

- every card in a list would carry the notch. It marks the exception; on
  every card it is decoration and costs space.
- the card is under about 160px wide or 96px tall. The notch then takes too
  much of it.
- the badge is the only sign of the state. See "Accessibility".

What belongs elsewhere: surface colours and contrast (`better-colors`),
concentric radii and shadow recipes for ordinary cards (`better-ui`), and
motion timing (`animate`).

## How it works

`border-shape` replaces the card's rectangle with any CSS shape. The border,
background, box shadow and outline then follow that shape. The shape here is
a `polygon()` with the `round` keyword, which rounds every corner of the
polygon with one radius.

The trick is to choose the polygon's points so that several rounded corners
join into one arc around the badge:

- The notch radius is the badge radius plus the gap: `--r`.
- `round` uses `--r` for every corner, but the browser shrinks the radius at
  any corner whose sides are too short. So the two small corners where the
  notch meets the card edge come out tighter, and the three other card
  corners come out at `--r`. Nothing else has to be set.
- The polygon's sides around the badge are made exactly long enough for the
  rounding arcs to meet end to end. That is what the `sqrt(2)` and
  `tan(15deg)` factors below do.

Only two values are chosen by hand: the badge size and the gap.

## Markup

The badge is a sibling of the shaped surface, not its child. MDN says a
shaped element clips its own content; Chromium 156 did not clip a positioned
child in testing. A sibling works either way.

```html
<div class="notched">
  <span class="notched__badge" aria-hidden="true"><!-- icon --></span>
  <div class="notched__surface">
    <!-- card content -->
  </div>
</div>
```

## CSS: half hug (180 degrees)

The notch wraps half of the badge. This is the stronger look and the default.

```css
.notched {
  --badge: 1.5em;                               /* badge diameter */
  --gap: 0.25em;                                /* space between badge and card */
  --bw: 1px;                                    /* border width */
  --r: calc(var(--badge) / 2 + var(--gap));     /* notch radius */
  --c: calc(var(--r) * sqrt(2));                /* notch centre, from the corner */
  position: relative;
}

.notched__surface {
  border: var(--bw) solid var(--card-border);
  border-radius: var(--r);                      /* used only by the fallback */
  background: var(--card-surface);
  padding: 1.25em;
  padding-block-start: calc(var(--c) * 2 + 0.5em);
}

.notched__badge {
  position: absolute;
  inset-block-start: calc(var(--c) - var(--badge) / 2 + var(--bw) / 2);
  inset-inline-start: calc(var(--c) - var(--badge) / 2 + var(--bw) / 2);
  inline-size: var(--badge);
  block-size: var(--badge);
  border-radius: 50%;
}

@supports (border-shape: polygon(round 1px, 0 0, 100% 0, 100% 100%)) {
  .notched__surface {
    border-shape: polygon(round var(--r),
      0 var(--c), var(--c) calc(var(--c) * 2),
      calc(var(--c) * 2) var(--c), var(--c) 0,
      100% 0, 100% 100%, 0 100%);
  }
}
```

Reading the point list: the first four points draw a square turned 45
degrees in the top-left corner, with the badge centred in it at
`(--c, --c)`. The last three are the other corners of the card.

With the defaults at a 16px font size: badge 24px, gap 4px, `--r` 16px,
`--c` 22.6px. The notch takes a 45px square out of the corner. The two small
lobes beside the notch come out at about 6.6px radius.

## CSS: quarter hug (90 degrees)

The notch wraps a quarter of the badge, and the badge hangs outside the
card's corner. Quieter, and it costs less of the card.

```css
@supports (border-shape: polygon(round 1px, 0 0, 100% 0, 100% 100%)) {
  .notched--quarter {
    --c: calc(var(--r) * tan(15deg));
    --e: calc(var(--r) + var(--c));
  }
  .notched--quarter .notched__surface {
    padding-block-start: calc(var(--e) + 0.5em);
    border-shape: polygon(round var(--r),
      0 var(--e), calc(var(--c) * 2) var(--e),
      var(--r) var(--r),
      var(--e) calc(var(--c) * 2), var(--e) 0,
      100% 0, 100% 100%, 0 100%);
  }
}
```

Three polygon corners, each turning 30 degrees, round into one 90 degree
arc. The badge position rule is unchanged; with the smaller `--c` the badge
now sticks out past the card's top and left edges by
`--badge / 2 - --c`, about 7.7px at the defaults. Leave that much room
around the card, or a clipping parent will cut the badge.

Keeping the quarter variant inside `@supports` means the fallback always
uses the half-hug position, where the badge sits inside the card.

## Rules

1. **One font size for all three elements.** The lengths are in `em` and
   resolve where they are used. If the badge or surface sets its own
   `font-size`, the badge and the notch stop matching. Set the size on
   `.notched`, or use `rem` or `px` for `--badge` and `--gap`.
2. **Keep the `--bw / 2` in the badge position.** A single shape is measured
   from the middle of the border, the badge from the wrapper's edge. Without
   the half border the badge sits off centre, and it shows from 2px borders
   up. The visible gap is `--gap` minus half the border.
3. **Gap between 2px and 6px.** Under 2px the badge touches the border on
   low-density screens; over 6px the notch looks detached from the badge.
4. **No `border-radius`, `corner-shape`, `border-style` or `border-image` on
   the shaped state.** `border-shape` ignores the first two and always paints
   a solid border in one colour. A dashed "unselected" style has to be done
   another way.
5. **Keep content out of the notch.** The half hug uses a `2 * --c` square,
   the quarter hug an `--e` square. Either pad the top, as above, or pad only
   the start of the first row when the row should sit level with the badge:
   `padding-inline-start: calc(var(--c) * 2 + 0.5em)`.
6. **The card must be larger than the notch.** Keep both sides at least
   `4 * --c`, or the other corners' radii start to shrink.
7. **The notch is not part of the card for the pointer.** In Chromium 156 a
   click in the notch misses the surface and lands on what is behind it. When
   the whole card is one control, put the handler or the label on `.notched`
   so the corner and the badge are still clickable.

## Other corners and right-to-left

Polygon points are physical: `0` is always the left edge, also in
right-to-left text, while `inset-inline-start` flips. For a right-to-left
page, or a notch in the top-right corner, mirror the x values with
`calc(100% - x)` and reverse the order of the notch points:

```css
border-shape: polygon(round var(--r),
  0 0, calc(100% - var(--c)) 0,
  calc(100% - var(--c) * 2) var(--c),
  calc(100% - var(--c)) calc(var(--c) * 2),
  100% var(--c),
  100% 100%, 0 100%);
```

Position the badge with `inset-inline-end` (right-to-left) or `right`
(a fixed top-right notch).

## Opening and closing the notch

Two polygons with the same number of points animate from one to the other.
For a card that gains the notch when it is selected, give the unselected
state the same seven points with the notch collapsed into the corner:

```css
.notched__surface {
  border-shape: polygon(round var(--r),
    0 0, 0 0, 0 0, 0 0, 100% 0, 100% 100%, 0 100%);
  transition: border-shape 200ms ease-out;
}
.notched[data-selected] .notched__surface {
  border-shape: polygon(round var(--r), /* the half-hug points */);
}
@media (prefers-reduced-motion: reduce) {
  .notched__surface { transition: none; }
}
```

Fade or scale the badge in over the same duration. The padding does not
animate with the shape, so reserve the notch's space in both states;
otherwise the content jumps.

## Fallback

`border-shape` is experimental. MDN lists it as limited availability; it
rendered in one Chromium 156 build on 2026-12-10 (an embedded browser, so
this does not prove stable Chrome has it switched on), and there is no sign
of Safari or Firefox support in the sources read. Check current support
before relying on it.

The CSS above already degrades: without `border-shape` the surface is a
plain rounded card and the badge sits inside its top-left corner, in the
space the padding keeps free. Nothing overlaps and nothing is lost. That is
the fallback to ship. Do not rebuild the notch with `clip-path` or a mask:
both cut the border and the shadow off instead of bending them.

## Accessibility

- The shape and the badge are visual. Say the state in text or with a real
  control: a checkbox or radio inside the card, `aria-pressed` on a button,
  or visually hidden text such as "Included". Keep `aria-hidden="true"` on a
  decorative badge.
- The focus outline follows the notch, so the default focus ring works. Do
  not replace it with a box-shadow ring on the wrapper, which would be a
  plain rectangle.
- The border against the page and the badge against the card each need 3:1
  contrast when they carry the state.
- In forced-colors mode the border is drawn in the system colour. Check that
  the badge icon is still visible there; this was not tested.

## Check before handing off

1. Badge centred in the notch, with an even gap all the way round, at the
   real border width.
2. Longest and shortest real content, and the narrowest container: nothing
   enters the notch, nothing scrolls sideways.
3. Focus ring and shadow follow the notch.
4. A click on the badge and in the notch does what a click on the card does.
5. The fallback, by turning the `@supports` block off: plain card, badge
   inside, no overlap with the text.
6. Right-to-left, if the product ships it.

A working page with both variants is in
[assets/demo.html](assets/demo.html).

## Limitations

- Tested in one Chromium build only. The spec is still moving, and how
  content is clipped to the shape is an open question in the CSS working
  group.
- Hug angles other than 90 and 180 degrees need their own point lists; they
  are not derived here.
- One badge in one corner. Two notches on one card need a longer polygon and
  were not worked out.
