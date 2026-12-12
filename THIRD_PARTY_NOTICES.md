# Third-party notices

<!-- GENERATED FILE — do not edit. Source of truth: catalog/index.json. Regenerate with `npm run catalog:build`. -->

This repository vendors third-party agent skills. Each vendored skill retains
its upstream license: the license text is included in the skill directory
(see the `License file` field below), and applies to that skill in place of
the repository license. This file lists every vendored skill with full
provenance. The canonical machine-readable record is `catalog/index.json`.

## a11y-audit

- Upstream: [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills/tree/def84a70fadc3490d80901295a4f1951fdb2cc69/.claude/skills/a11y-audit)
- Author: Thientan Soparat
- Upstream path: `.claude/skills/a11y-audit` at commit `def84a70fadc3490d80901295a4f1951fdb2cc69`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/accessibility/a11y-audit/LICENSE.txt`)
- Local modifications:
  - 2026-08-26 (portability): Upstream SKILL.md references repo-root shared files (accessibility/, scripts/, taste/) that live outside the skill's own directory in the source repo, so the skill is not self-contained on its own. Bundled the specific referenced files into the vendored skill directory at the same relative paths the prose already uses, so no wording had to change and the file references now resolve inside the skill directory. [accessibility/wcag-checklist.md, accessibility/aria-patterns.md, scripts/measure_render.mjs, scripts/verify_states.mjs, scripts/contrast.py, taste/motion-choreography.md]

## a11y-check-code

- Upstream: [ymrl/a11y-check-skills](https://github.com/ymrl/a11y-check-skills/tree/a59f48bbe72c1c4ec710e86ae19f8b39fa4b44f6/skills/a11y-check-code)
- Author: ymrl
- Upstream path: `skills/a11y-check-code` at commit `a59f48bbe72c1c4ec710e86ae19f8b39fa4b44f6`
- Retrieved: 2026-08-26
- License: ISC (license file: `skills/accessibility/a11y-check-code/LICENSE.txt`)
- Local modifications:
  - 2026-09-14 (translation): Upstream is written entirely in Japanese. Translated all prose, the frontmatter description, reference files, the report template, and the comments, usage text and output labels of scripts/contrast.mjs into English so English-reading agents and users can follow it and reports come out in English. Meaning, checklist IDs, rules, code, logic and numbers are unchanged; guidance specific to Japanese pages is kept, stated in English. [SKILL.md, references/README-checklist.md, references/checklist-keyboard.md, references/checklist-reflow.md, references/checklist-semantics.md, references/checklist-spec.md, references/checklist-visual.md, references/report-format.md, references/severity.md, references/component-tracing.md, references/framework-notes.md, scripts/contrast.mjs]

## a11y-check-page

- Upstream: [ymrl/a11y-check-skills](https://github.com/ymrl/a11y-check-skills/tree/a59f48bbe72c1c4ec710e86ae19f8b39fa4b44f6/skills/a11y-check-page)
- Author: ymrl
- Upstream path: `skills/a11y-check-page` at commit `a59f48bbe72c1c4ec710e86ae19f8b39fa4b44f6`
- Retrieved: 2026-08-26
- License: ISC (license file: `skills/accessibility/a11y-check-page/LICENSE.txt`)
- Local modifications:
  - 2026-09-14 (translation): Upstream is written entirely in Japanese. Translated all prose, the frontmatter description, reference files, the report template, and the comments and messages of the bundled scripts into English so English-reading agents and users can follow it and reports come out in English. Meaning, checklist IDs, credential-safety rules, code, logic and numbers are unchanged; guidance specific to Japanese pages is kept, stated in English. assets/axe.min.js is untouched. [SKILL.md, references/README-checklist.md, references/checklist-keyboard.md, references/checklist-reflow.md, references/checklist-semantics.md, references/checklist-spec.md, references/checklist-visual.md, references/report-format.md, references/severity.md, references/playwright-workflow.md, references/auth-and-safety.md, references/injection-snippets.md, scripts/browser.mjs, scripts/run-axe.mjs, scripts/focus-walk.mjs]

## a11y-critic

- Upstream: [zivtech/accessibility-skills](https://github.com/zivtech/accessibility-skills/tree/3ffc2cca364456d09e4daca31f54623b02fe9d93/.claude/skills/a11y-critic)
- Author: zivtech
- Upstream path: `.claude/skills/a11y-critic` at commit `3ffc2cca364456d09e4daca31f54623b02fe9d93`
- Retrieved: 2026-09-29
- License: GPL-3.0-or-later (license file: `skills/accessibility/a11y-critic/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## a11y-planner

- Upstream: [zivtech/accessibility-skills](https://github.com/zivtech/accessibility-skills/tree/3ffc2cca364456d09e4daca31f54623b02fe9d93/.claude/skills/a11y-planner)
- Author: zivtech
- Upstream path: `.claude/skills/a11y-planner` at commit `3ffc2cca364456d09e4daca31f54623b02fe9d93`
- Retrieved: 2026-09-29
- License: GPL-3.0-or-later (license file: `skills/accessibility/a11y-planner/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## a11y-role-audit

- Upstream: [zivtech/accessibility-skills](https://github.com/zivtech/accessibility-skills/tree/817dedeae90324017ece2d2b104332aec9d20656/.claude/skills/a11y-role-audit)
- Author: zivtech
- Upstream path: `.claude/skills/a11y-role-audit` at commit `817dedeae90324017ece2d2b104332aec9d20656`
- Retrieved: 2026-08-26
- License: GPL-3.0-or-later (license file: `skills/accessibility/a11y-role-audit/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## accessible-content

- Upstream: [Owl-Listener/designpowers](https://github.com/Owl-Listener/designpowers/tree/cb00757da9d554591fa78d27aa1854d60a05c4f7/skills/accessible-content)
- Author: MC Dean
- Upstream path: `skills/accessible-content` at commit `cb00757da9d554591fa78d27aa1854d60a05c4f7`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/content-design/accessible-content/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## algorithmic-art

- Upstream: [anthropics/skills](https://github.com/anthropics/skills/tree/3b3fad96af16a10759d930941b4520ba0c40edae/skills/algorithmic-art)
- Author: Anthropic
- Upstream path: `skills/algorithmic-art` at commit `3b3fad96af16a10759d930941b4520ba0c40edae`
- Retrieved: 2026-08-26
- License: Apache-2.0 (license file: `skills/visual-design/algorithmic-art/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## animate

- Upstream: [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/5206a950b715e0cabe7043ea0b2304332b91494e/skills/animate)
- Author: Emil Kowalski
- Upstream path: `skills/animate` at commit `5206a950b715e0cabe7043ea0b2304332b91494e`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/interaction-design/animate/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## animate-expo

- Upstream: [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/5206a950b715e0cabe7043ea0b2304332b91494e/skills/animate-expo)
- Author: Emil Kowalski
- Upstream path: `skills/animate-expo` at commit `5206a950b715e0cabe7043ea0b2304332b91494e`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/interaction-design/animate-expo/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## animation-vocabulary

- Upstream: [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/5206a950b715e0cabe7043ea0b2304332b91494e/skills/animation-vocabulary)
- Author: Emil Kowalski
- Upstream path: `skills/animation-vocabulary` at commit `5206a950b715e0cabe7043ea0b2304332b91494e`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/interaction-design/animation-vocabulary/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## apple-design

- Upstream: [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/5206a950b715e0cabe7043ea0b2304332b91494e/skills/apple-design)
- Author: Emil Kowalski
- Upstream path: `skills/apple-design` at commit `5206a950b715e0cabe7043ea0b2304332b91494e`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/interaction-design/apple-design/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## apple-hig-expert

- Upstream: [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills/tree/8f082544116fc0d014188e521ca40304cdfc86b0/product-team/apple-hig-expert/skills/apple-hig-expert)
- Author: Alireza Rezvani
- Upstream path: `product-team/apple-hig-expert/skills/apple-hig-expert` at commit `8f082544116fc0d014188e521ca40304cdfc86b0`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/interaction-design/apple-hig-expert/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## behavioural-analytics

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/42241ae6e1f74a536a731923b4ea3ec24a3a6a43/design-research/skills/behavioural-analytics)
- Author: Owl-Listener
- Upstream path: `design-research/skills/behavioural-analytics` at commit `42241ae6e1f74a536a731923b4ea3ec24a3a6a43`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/analytics/behavioural-analytics/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## better-accessibility

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/better-accessibility)
- Author: Jakub Krehel
- Upstream path: `skills/better-accessibility` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/accessibility/better-accessibility/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## better-colors

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/better-colors)
- Author: Jakub Krehel
- Upstream path: `skills/better-colors` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/visual-design/better-colors/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## better-interface

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/better-interface)
- Author: Jakub Krehel
- Upstream path: `skills/better-interface` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/orchestration/better-interface/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## better-layout

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/better-layout)
- Author: Jakub Krehel
- Upstream path: `skills/better-layout` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/visual-design/better-layout/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## better-motion

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/db4bc36c5ad3689c880b638a9d97aefee2ce25d4/skills/better-motion)
- Author: Jakub Krehel
- Upstream path: `skills/better-motion` at commit `db4bc36c5ad3689c880b638a9d97aefee2ce25d4`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/interaction-design/better-motion/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## better-typography

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/better-typography)
- Author: Jakub Krehel
- Upstream path: `skills/better-typography` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/visual-design/better-typography/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## better-ui

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/better-ui)
- Author: Jakub Krehel
- Upstream path: `skills/better-ui` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/visual-design/better-ui/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## better-writing

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/better-writing)
- Author: Jakub Krehel
- Upstream path: `skills/better-writing` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/content-design/better-writing/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## break

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/break)
- Author: Jakub Krehel
- Upstream path: `skills/break` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/testing/break/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## build-design

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/build-design)
- Author: Jakub Krehel
- Upstream path: `skills/build-design` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/design-systems/build-design/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## canvas-design

- Upstream: [anthropics/skills](https://github.com/anthropics/skills/tree/3b3fad96af16a10759d930941b4520ba0c40edae/skills/canvas-design)
- Author: Anthropic
- Upstream path: `skills/canvas-design` at commit `3b3fad96af16a10759d930941b4520ba0c40edae`
- Retrieved: 2026-08-26
- License: Apache-2.0 (license file: `skills/visual-design/canvas-design/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## cognitive-accessibility

- Upstream: [Owl-Listener/designpowers](https://github.com/Owl-Listener/designpowers/tree/cb00757da9d554591fa78d27aa1854d60a05c4f7/skills/cognitive-accessibility)
- Author: MC Dean
- Upstream path: `skills/cognitive-accessibility` at commit `cb00757da9d554591fa78d27aa1854d60a05c4f7`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/accessibility/cognitive-accessibility/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## concept-selection

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/42241ae6e1f74a536a731923b4ea3ec24a3a6a43/prototyping-testing/skills/concept-selection)
- Author: Owl-Listener
- Upstream path: `prototyping-testing/skills/concept-selection` at commit `42241ae6e1f74a536a731923b4ea3ec24a3a6a43`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/prototyping/concept-selection/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## conversational-ux

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/20e34c4a587e5eb09fcdf8351fa97b3ad761b31e/interaction-design/skills/conversational-ux)
- Author: Owl-Listener
- Upstream path: `interaction-design/skills/conversational-ux` at commit `20e34c4a587e5eb09fcdf8351fa97b3ad761b31e`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/agentic-ui/conversational-ux/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## create-sound

- Upstream: [raphaelsalaja/audio](https://github.com/raphaelsalaja/audio/tree/d8c04c77eff93e4ff8355b96dfa806f9a8c79b69/skills/create-sound)
- Author: Raphael Salaja
- Upstream path: `skills/create-sound` at commit `d8c04c77eff93e4ff8355b96dfa806f9a8c79b69`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/interaction-design/create-sound/LICENSE.txt`)
- Local modifications:
  - 2026-11-09 (broken-reference): SKILL.md is generated from rules/*.md one directory deeper, and the generator does not re-base relative links, so every monorepo link in it is off by one level and none of the targets exist outside the upstream monorepo. Rewrote the 17 repository-relative links to absolute URLs at the pinned commit (14x .web-kits/core.ts, 1x packages/audio/schemas/patch.schema.json, 1x packages/audio/src/offline.ts -> https://github.com/raphaelsalaja/audio/blob/d8c04c77eff93e4ff8355b96dfa806f9a8c79b69/...), and corrected ../src/analyze.py to src/analyze.py, which is vendored alongside. No prose changed. [SKILL.md]
  - 2026-11-09 (portability): Omitted the upstream build tooling and its inputs, which only serve the author monorepo and duplicate content already inlined in the generated SKILL.md: rules/ (55 rule fragments concatenated into SKILL.md), src/build.mjs, src/extract-tests.mjs, src/validate.mjs, package.json and test-cases.json. Also omitted README.md, which documents the upstream monorepo layout and whose six relative links all point at omitted or out-of-tree files (rules/_sections.md and five ../../packages/... and ../../.web-kits/... paths). SKILL.md links to none of these. src/analyze.py is kept because SKILL.md cites it for the interpret-* steps. [rules/**, src/build.mjs, src/extract-tests.mjs, src/validate.mjs, package.json, test-cases.json, README.md]

## critique-information-density

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/20e34c4a587e5eb09fcdf8351fa97b3ad761b31e/visual-critique/skills/critique-information-density)
- Author: Owl-Listener
- Upstream path: `visual-critique/skills/critique-information-density` at commit `20e34c4a587e5eb09fcdf8351fa97b3ad761b31e`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/testing/critique-information-density/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## customer-journey-mapper

- Upstream: [OneWave-AI/claude-skills](https://github.com/OneWave-AI/claude-skills/tree/82859c0ebaff803889be6ca2efa0834ba8787773/customer-journey-mapper)
- Author: OneWave AI
- Upstream path: `customer-journey-mapper` at commit `82859c0ebaff803889be6ca2efa0834ba8787773`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/research/customer-journey-mapper/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Repository license lives only at repo root (LICENSE), not inside the skill directory. Bundled a copy as LICENSE.txt inside the skill directory so the vendored directory is self-contained. [LICENSE.txt]

## design-and-refine

- Upstream: [its-thepoe/skills](https://github.com/its-thepoe/skills/tree/3172de431451bbad2958b1fd87a79d1ccd39b0e3/design/design-and-refine)
- Author: Oladipupo Ayoola (its-thepoe)
- Upstream path: `design/design-and-refine` at commit `3172de431451bbad2958b1fd87a79d1ccd39b0e3`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/prototyping/design-and-refine/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Repository license lives only at repo root (LICENSE), not inside the skill directory. Bundled a copy as LICENSE.txt inside the skill directory so the vendored directory is self-contained. [LICENSE.txt]

## design-critique

- Upstream: [kirodotdev/kirocrew](https://github.com/kirodotdev/kirocrew/tree/94dfacdb2d584277ddd032fb82636915c2850345/src/kiro_crew/apps/builtins/design_critique/skills/design-critique)
- Author: kirocrew
- Upstream path: `src/kiro_crew/apps/builtins/design_critique/skills/design-critique` at commit `94dfacdb2d584277ddd032fb82636915c2850345`
- Retrieved: 2026-11-09
- License: Apache-2.0 (license file: `skills/testing/design-critique/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (broken-reference): SKILL.md's evidence-pipeline section resolved `<skill-dir>` via a KiroCrew-runtime-specific shell-out (`python3 -c "import kiro_crew, pathlib; print(pathlib.Path(kiro_crew.__file__).parent / 'apps/builtins/design_critique/skills/design-critique')"`), which depends on the kiro_crew Python package and cannot resolve outside the KiroCrew app. Rewrote the paragraph to state that `<skill-dir>` is simply this skill's own directory (the folder containing SKILL.md) -- functionally identical instruction, no host dependency. [SKILL.md]

## design-debt-audit

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/20e34c4a587e5eb09fcdf8351fa97b3ad761b31e/design-ops/skills/design-debt-audit)
- Author: Owl-Listener
- Upstream path: `design-ops/skills/design-debt-audit` at commit `20e34c4a587e5eb09fcdf8351fa97b3ad761b31e`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/design-systems/design-debt-audit/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## design-details

- Upstream: [GeorgeTurp/design-details](https://github.com/GeorgeTurp/design-details/tree/9e5686b0e1e6fc426c5b2d21280eb76e5b41ed14/skills/design-details)
- Author: George Turp
- Upstream path: `skills/design-details` at commit `9e5686b0e1e6fc426c5b2d21280eb76e5b41ed14`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/design-qa/design-details/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## design-handoff

- Upstream: [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins/tree/8c3ec5534fc6948b461c6a0275bdfdb8ab0c9888/design/skills/design-handoff)
- Author: Anthropic
- Upstream path: `design/skills/design-handoff` at commit `8c3ec5534fc6948b461c6a0275bdfdb8ab0c9888`
- Retrieved: 2026-08-29
- License: Apache-2.0 (license file: `skills/design-engineering/design-handoff/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (broken-reference): Upstream SKILL.md links CONNECTORS.md as ../../CONNECTORS.md, resolving two directories above the plugin's per-skill folder (design/CONNECTORS.md, shared across all six design/ skills) — a path that falls outside any single vendored skill directory. Rewrote the link to a same-directory relative path (CONNECTORS.md) and bundled a copy of design/CONNECTORS.md into this skill's own directory so it resolves after vendoring. [SKILL.md, CONNECTORS.md]

## design-motion-principles

- Upstream: [its-thepoe/skills](https://github.com/its-thepoe/skills/tree/3172de431451bbad2958b1fd87a79d1ccd39b0e3/design/design-motion-principles)
- Author: Oladipupo Ayoola (its-thepoe)
- Upstream path: `design/design-motion-principles` at commit `3172de431451bbad2958b1fd87a79d1ccd39b0e3`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/interaction-design/design-motion-principles/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Repository license lives only at repo root (LICENSE), not inside the skill directory. Bundled a copy as LICENSE.txt inside the skill directory so the vendored directory is self-contained. [LICENSE.txt]

## design-negotiation

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/20e34c4a587e5eb09fcdf8351fa97b3ad761b31e/designer-toolkit/skills/design-negotiation)
- Author: Owl-Listener
- Upstream path: `designer-toolkit/skills/design-negotiation` at commit `20e34c4a587e5eb09fcdf8351fa97b3ad761b31e`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/strategy/design-negotiation/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## design-review

- Upstream: [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills/tree/def84a70fadc3490d80901295a4f1951fdb2cc69/.claude/skills/design-review)
- Author: Thientan Soparat
- Upstream path: `.claude/skills/design-review` at commit `def84a70fadc3490d80901295a4f1951fdb2cc69`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/testing/design-review/LICENSE.txt`)
- Local modifications:
  - 2026-08-26 (portability): Upstream SKILL.md references repo-root shared files (workflows/design-review.md, accessibility/wcag-checklist.md, scripts/contrast.py, taste/design-taste.md) outside the skill's own directory. Bundled the specific referenced files into the vendored skill directory at the same relative paths already used in the prose, so no wording had to change. [workflows/design-review.md, accessibility/wcag-checklist.md, scripts/contrast.py, taste/design-taste.md]

## design-system

- Upstream: [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins/tree/8c3ec5534fc6948b461c6a0275bdfdb8ab0c9888/design/skills/design-system)
- Author: Anthropic
- Upstream path: `design/skills/design-system` at commit `8c3ec5534fc6948b461c6a0275bdfdb8ab0c9888`
- Retrieved: 2026-08-29
- License: Apache-2.0 (license file: `skills/design-systems/design-system/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (broken-reference): Upstream SKILL.md links CONNECTORS.md as ../../CONNECTORS.md, resolving two directories above the plugin's per-skill folder (design/CONNECTORS.md, shared across all six design/ skills) — a path that falls outside any single vendored skill directory. Rewrote the link to a same-directory relative path (CONNECTORS.md) and bundled a copy of design/CONNECTORS.md into this skill's own directory so it resolves after vendoring. [SKILL.md, CONNECTORS.md]

## design-system-governance

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/20e34c4a587e5eb09fcdf8351fa97b3ad761b31e/design-systems/skills/design-system-governance)
- Author: Owl-Listener
- Upstream path: `design-systems/skills/design-system-governance` at commit `20e34c4a587e5eb09fcdf8351fa97b3ad761b31e`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/design-systems/design-system-governance/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## design-tokens

- Upstream: [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills/tree/def84a70fadc3490d80901295a4f1951fdb2cc69/.claude/skills/design-tokens)
- Author: Thientan Soparat
- Upstream path: `.claude/skills/design-tokens` at commit `def84a70fadc3490d80901295a4f1951fdb2cc69`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/design-systems/design-tokens/LICENSE.txt`)
- Local modifications:
  - 2026-08-26 (portability): Upstream SKILL.md references repo-root shared files (.claude/rules/tokens-and-color.md, .claude/rules/typography-and-spacing.md, scripts/validate_tokens.py, scripts/contrast.py) outside the skill's own directory. Bundled the specific referenced files into the vendored skill directory at the same relative paths already used in the prose, so no wording had to change. [.claude/rules/tokens-and-color.md, .claude/rules/typography-and-spacing.md, scripts/validate_tokens.py, scripts/contrast.py]

## diagram-design

- Upstream: [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design/tree/6a7f19fcc132b39b126bea90167679b46b14bcc4/skills/diagram-design)
- Author: Cathryn Lavery
- Upstream path: `skills/diagram-design` at commit `6a7f19fcc132b39b126bea90167679b46b14bcc4`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/visual-design/diagram-design/LICENSE.txt`)
- Local modifications:
  - 2026-08-26 (portability): references/type-treemap.md, type-line.md (slopegraph and ridgeline variants), and type-scatter.md (bubble variant) each cite a repo-root scripts/verify-*.py geometry/contrast verifier as a functional gate the agent should run against its generated output, but these scripts live at the repository root (scripts/) rather than inside skills/diagram-design/ and are not among the three extractor scripts the skill directory itself ships. Bundled the five specific referenced verifiers (verify-treemap.py, verify-slopegraph.py, verify-ridgeline.py, verify-dumbbell.py, verify-bubble.py -- all confirmed standalone, stdlib-only Python with no shared-module imports) into the vendored skill's scripts/ directory at the paths the prose already uses, so the citations resolve without any wording change. Did not bundle their test-verify-*.py counterparts (maintainer/CI-only, never invoked from a SKILL.md/reference workflow step) or the many other repo-root scripts/verify-*.py and scripts/test-*.py files that SKILL.md, animation.md, and doctor.md already explicitly gate as 'from a repository checkout' / 'maintainer-checkout mode only', which the installed skill correctly treats as optional. [scripts/verify-treemap.py, scripts/verify-slopegraph.py, scripts/verify-ridgeline.py, scripts/verify-dumbbell.py, scripts/verify-bubble.py]
  - 2026-09-29 (portability): On updating to upstream 57148ac, the new type references (type-heatmap.md, type-waterfall.md, type-line.md streamgraph and bump variants, type-scatter.md beeswarm variant, type-treemap.md marimekko variant and its legend-polarity gate) and export-registry.md cite repo-root scripts/verify-*.py verifiers as functional gates the agent should run against its output. Bundled the eight referenced verifiers (all standalone, stdlib-only Python) into the skill's scripts/ at the paths the prose already uses, so no wording changed; the five verifiers bundled on 2026-08-26 were re-copied from the new commit. Verifiers the skill gates as repository-checkout or maintainer-only remain unbundled. [scripts/verify-heatmap.py, scripts/verify-waterfall.py, scripts/verify-streamgraph.py, scripts/verify-bump.py, scripts/verify-beeswarm.py, scripts/verify-marimekko.py, scripts/verify-skin-polarity.py, scripts/verify-block-registry.py]

## experiment-designer

- Upstream: [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills/tree/8f082544116fc0d014188e521ca40304cdfc86b0/product-team/skills/experiment-designer)
- Author: Alireza Rezvani
- Upstream path: `product-team/skills/experiment-designer` at commit `8f082544116fc0d014188e521ca40304cdfc86b0`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/analytics/experiment-designer/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## explain-interface

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/explain-interface)
- Author: Jakub Krehel
- Upstream path: `skills/explain-interface` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/design-engineering/explain-interface/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## extract-design-md

- Upstream: [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills/tree/0337446dadde6f8c94210444e2aa9d546126480f/plugins/stitch-design/skills/extract-design-md)
- Author: google-labs-code
- Upstream path: `plugins/stitch-design/skills/extract-design-md` at commit `0337446dadde6f8c94210444e2aa9d546126480f`
- Retrieved: 2026-08-26
- License: Apache-2.0 (license file: `skills/design-systems/extract-design-md/LICENSE.txt`)
- Local modifications:
  - 2026-08-26 (portability): No LICENSE file exists inside the skill directory itself; bundled the repository-root Apache-2.0 LICENSE text as LICENSE.txt so the vendored directory is self-contained. [LICENSE.txt]
  - 2026-08-26 (compatibility): Frontmatter name changed from "stitch::extract-design-md" (a plugin-wide namespace prefix with a double colon) to "extract-design-md" so it equals the directory name and satisfies the Agent Skills naming rule (lowercase letters, digits, hyphens). [SKILL.md]

## extract-static-html

- Upstream: [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills/tree/0337446dadde6f8c94210444e2aa9d546126480f/plugins/stitch-design/skills/extract-static-html)
- Author: google-labs-code
- Upstream path: `plugins/stitch-design/skills/extract-static-html` at commit `0337446dadde6f8c94210444e2aa9d546126480f`
- Retrieved: 2026-08-26
- License: Apache-2.0 (license file: `skills/design-engineering/extract-static-html/LICENSE.txt`)
- Local modifications:
  - 2026-08-26 (portability): No LICENSE file exists inside the skill directory itself; bundled the repository-root Apache-2.0 LICENSE text as LICENSE.txt so the vendored directory is self-contained. [LICENSE.txt]
  - 2026-08-26 (compatibility): Frontmatter name changed from "stitch::extract-static-html" (a plugin-wide namespace prefix with a double colon) to "extract-static-html" so it equals the directory name and satisfies the Agent Skills naming rule (lowercase letters, digits, hyphens). [SKILL.md]

## figma-integration

- Upstream: [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills/tree/def84a70fadc3490d80901295a4f1951fdb2cc69/.claude/skills/figma-integration)
- Author: Thientan Soparat
- Upstream path: `.claude/skills/figma-integration` at commit `def84a70fadc3490d80901295a4f1951fdb2cc69`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/design-systems/figma-integration/LICENSE.txt`)
- Local modifications:
  - 2026-08-26 (portability): Upstream SKILL.md references repo-root shared files (workflows/figma-integration.md, scripts/validate_tokens.py) outside the skill's own directory. Bundled the specific referenced files into the vendored skill directory at the same relative paths already used in the prose, so no wording had to change. [workflows/figma-integration.md, scripts/validate_tokens.py]

## find-animation-opportunities

- Upstream: [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/5206a950b715e0cabe7043ea0b2304332b91494e/skills/find-animation-opportunities)
- Author: Emil Kowalski
- Upstream path: `skills/find-animation-opportunities` at commit `5206a950b715e0cabe7043ea0b2304332b91494e`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/testing/find-animation-opportunities/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## fix-layout-shift

- Upstream: [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/8191efe18fc813cc77854c0b7dc10960d18130fa/skills/fix-layout-shift)
- Author: Emil Kowalski
- Upstream path: `skills/fix-layout-shift` at commit `8191efe18fc813cc77854c0b7dc10960d18130fa`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/design-engineering/fix-layout-shift/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## forms

- Upstream: [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills/tree/80c0b852733da6a1b992ee0da72f2784c5797eee/skills/forms)
- Author: Raphael Salaja
- Upstream path: `skills/forms` at commit `80c0b852733da6a1b992ee0da72f2784c5797eee`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/interaction-design/forms/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## frames

- Upstream: [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills/tree/31031e9246a56cadb18e017521ff7e0c16c68050/skills/frames)
- Author: Raphael Salaja
- Upstream path: `skills/frames` at commit `31031e9246a56cadb18e017521ff7e0c16c68050`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/design-engineering/frames/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## frontend-design

- Upstream: [anthropics/skills](https://github.com/anthropics/skills/tree/8a1541c4a3ffa5a20a5a91de0dcf3f0bab1d1ef4/skills/frontend-design)
- Author: Anthropic
- Upstream path: `skills/frontend-design` at commit `8a1541c4a3ffa5a20a5a91de0dcf3f0bab1d1ef4`
- Retrieved: 2026-09-29
- License: Apache-2.0 (license file: `skills/visual-design/frontend-design/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## frontend-design-review

- Upstream: [microsoft/skills](https://github.com/microsoft/skills/tree/7066b58141d8cc66f39356b2ee5bb64d428dcf17/.github/skills/frontend-design-review)
- Author: Microsoft
- Upstream path: `.github/skills/frontend-design-review` at commit `7066b58141d8cc66f39356b2ee5bb64d428dcf17`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/design-qa/frontend-design-review/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## frontend-ui-dark-ts

- Upstream: [microsoft/skills](https://github.com/microsoft/skills/tree/7066b58141d8cc66f39356b2ee5bb64d428dcf17/.github/plugins/azure-sdk-typescript/skills/frontend-ui-dark-ts)
- Author: Microsoft
- Upstream path: `.github/plugins/azure-sdk-typescript/skills/frontend-ui-dark-ts` at commit `7066b58141d8cc66f39356b2ee5bb64d428dcf17`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/design-systems/frontend-ui-dark-ts/LICENSE.txt`)
- Local modifications:
  - 2026-08-26 (portability): Excluded four bundled Segoe UI .ttf font files and two Microsoft Foundry brand-logo PNGs from assets/: Microsoft-proprietary assets with no verifiable open redistribution license, unlike the MIT-licensed text and code. Consumers who need them can fetch them from the upstream repository. [assets/]

## handoff-to-claude-code

- Upstream: [manalkaff/opendesign](https://github.com/manalkaff/opendesign/tree/cecd9bb6b59408cb96a3974449b8e6ef9f5b17bb/skills/handoff-to-claude-code)
- Author: manalkaff
- Upstream path: `skills/handoff-to-claude-code` at commit `cecd9bb6b59408cb96a3974449b8e6ef9f5b17bb`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/design-engineering/handoff-to-claude-code/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Bundled the repo-root MIT LICENSE into the skill directory as LICENSE.txt; the skill directory itself ships no license file. [LICENSE.txt]

## icons

- Upstream: [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills/tree/31031e9246a56cadb18e017521ff7e0c16c68050/skills/icons)
- Author: Raphael Salaja
- Upstream path: `skills/icons` at commit `31031e9246a56cadb18e017521ff7e0c16c68050`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/visual-design/icons/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## iconset

- Upstream: [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills/tree/80c0b852733da6a1b992ee0da72f2784c5797eee/skills/iconset)
- Author: Raphael Salaja
- Upstream path: `skills/iconset` at commit `80c0b852733da6a1b992ee0da72f2784c5797eee`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/visual-design/iconset/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## image-to-code

- Upstream: [its-thepoe/skills](https://github.com/its-thepoe/skills/tree/3172de431451bbad2958b1fd87a79d1ccd39b0e3/design/image-to-code)
- Author: Oladipupo Ayoola (its-thepoe)
- Upstream path: `design/image-to-code` at commit `3172de431451bbad2958b1fd87a79d1ccd39b0e3`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/design-engineering/image-to-code/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Repository license lives only at repo root (LICENSE), not inside the skill directory. Bundled a copy as LICENSE.txt inside the skill directory so the vendored directory is self-contained. [LICENSE.txt]

## improve-animations

- Upstream: [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/5206a950b715e0cabe7043ea0b2304332b91494e/skills/improve-animations)
- Author: Emil Kowalski
- Upstream path: `skills/improve-animations` at commit `5206a950b715e0cabe7043ea0b2304332b91494e`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/testing/improve-animations/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## inclusive-personas

- Upstream: [Owl-Listener/designpowers](https://github.com/Owl-Listener/designpowers/tree/cb00757da9d554591fa78d27aa1854d60a05c4f7/skills/inclusive-personas)
- Author: MC Dean
- Upstream path: `skills/inclusive-personas` at commit `cb00757da9d554591fa78d27aa1854d60a05c4f7`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/research/inclusive-personas/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## interactive-prototype

- Upstream: [manalkaff/opendesign](https://github.com/manalkaff/opendesign/tree/cecd9bb6b59408cb96a3974449b8e6ef9f5b17bb/skills/interactive-prototype)
- Author: manalkaff
- Upstream path: `skills/interactive-prototype` at commit `cecd9bb6b59408cb96a3974449b8e6ef9f5b17bb`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/prototyping/interactive-prototype/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Bundled the repo-root MIT LICENSE into the skill directory as LICENSE.txt; the skill directory itself ships no license file. [LICENSE.txt]

## interface-review

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/interface-review)
- Author: Jakub Krehel
- Upstream path: `skills/interface-review` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/design-qa/interface-review/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## interrupt-ui

- Upstream: [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/8191efe18fc813cc77854c0b7dc10960d18130fa/skills/interrupt-ui)
- Author: Emil Kowalski
- Upstream path: `skills/interrupt-ui` at commit `8191efe18fc813cc77854c0b7dc10960d18130fa`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/interaction-design/interrupt-ui/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## journey-mapper

- Upstream: [joeyvansommeren/journey-mapper](https://github.com/joeyvansommeren/journey-mapper/tree/91ccd841e63609c04ba2dc19211ee1e706ba6fc5/skills/journey-mapper)
- Author: Joey van Sommeren
- Upstream path: `skills/journey-mapper` at commit `91ccd841e63609c04ba2dc19211ee1e706ba6fc5`
- Retrieved: 2026-11-09
- License: Apache-2.0 (license file: `skills/research/journey-mapper/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Repository license lives only at repo root (LICENSE), not inside the skill directory. Bundled a copy as LICENSE.txt inside the skill directory so the vendored directory is self-contained. [LICENSE.txt]

## laws-of-ux

- Upstream: [ali-kk/uxlaws](https://github.com/ali-kk/uxlaws/tree/4defa957c3058b89f4a53dc794865602313c6d97/skills/laws-of-ux)
- Author: ali-kk
- Upstream path: `skills/laws-of-ux` at commit `4defa957c3058b89f4a53dc794865602313c6d97`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/interaction-design/laws-of-ux/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## localization-design

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/20e34c4a587e5eb09fcdf8351fa97b3ad761b31e/design-systems/skills/localization-design)
- Author: Owl-Listener
- Upstream path: `design-systems/skills/localization-design` at commit `20e34c4a587e5eb09fcdf8351fa97b3ad761b31e`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/content-design/localization-design/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## make-a-deck

- Upstream: [manalkaff/opendesign](https://github.com/manalkaff/opendesign/tree/cecd9bb6b59408cb96a3974449b8e6ef9f5b17bb/skills/make-a-deck)
- Author: manalkaff
- Upstream path: `skills/make-a-deck` at commit `cecd9bb6b59408cb96a3974449b8e6ef9f5b17bb`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/visual-design/make-a-deck/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Bundled the repo-root MIT LICENSE into the skill directory as LICENSE.txt; the skill directory itself ships no license file. [LICENSE.txt]

## market-command-matrix

- Upstream: [its-thepoe/skills](https://github.com/its-thepoe/skills/tree/3172de431451bbad2958b1fd87a79d1ccd39b0e3/design/market-command-matrix)
- Author: Oladipupo Ayoola (its-thepoe)
- Upstream path: `design/market-command-matrix` at commit `3172de431451bbad2958b1fd87a79d1ccd39b0e3`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/strategy/market-command-matrix/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Repository license lives only at repo root (LICENSE), not inside the skill directory. Bundled a copy as LICENSE.txt inside the skill directory so the vendored directory is self-contained. [LICENSE.txt]

## motion-system

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/20e34c4a587e5eb09fcdf8351fa97b3ad761b31e/design-systems/skills/motion-system)
- Author: Owl-Listener
- Upstream path: `design-systems/skills/motion-system` at commit `20e34c4a587e5eb09fcdf8351fa97b3ad761b31e`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/design-systems/motion-system/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## onboarding

- Upstream: [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills/tree/96798cf38736ecdba015a1d2b0521b0c8f8f41dd/skills/onboarding)
- Author: Corey Haines
- Upstream path: `skills/onboarding` at commit `96798cf38736ecdba015a1d2b0521b0c8f8f41dd`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/interaction-design/onboarding/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Repository license lives only at repo root (LICENSE), not inside the skill directory. Bundled a copy as LICENSE.txt inside the skill directory so the vendored directory is self-contained. [LICENSE.txt]

## overlays

- Upstream: [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills/tree/80c0b852733da6a1b992ee0da72f2784c5797eee/skills/overlays)
- Author: Raphael Salaja
- Upstream path: `skills/overlays` at commit `80c0b852733da6a1b992ee0da72f2784c5797eee`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/interaction-design/overlays/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## package-my-work

- Upstream: [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills/tree/80c0b852733da6a1b992ee0da72f2784c5797eee/skills/package-my-work)
- Author: Raphael Salaja
- Upstream path: `skills/package-my-work` at commit `80c0b852733da6a1b992ee0da72f2784c5797eee`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/design-engineering/package-my-work/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## parallel-concepts

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/42241ae6e1f74a536a731923b4ea3ec24a3a6a43/prototyping-testing/skills/parallel-concepts)
- Author: Owl-Listener
- Upstream path: `prototyping-testing/skills/parallel-concepts` at commit `42241ae6e1f74a536a731923b4ea3ec24a3a6a43`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/prototyping/parallel-concepts/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## persona

- Upstream: [takechanman1228/claude-persona](https://github.com/takechanman1228/claude-persona/tree/b4be6e641421968943003b84da16327c5c6a14c4/skills/persona)
- Author: Hajime Takeda
- Upstream path: `skills/persona` at commit `b4be6e641421968943003b84da16327c5c6a14c4`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/research/persona/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): In the upstream repo, skills/persona/SKILL.md is the only file inside the Claude-Code-discoverable skills/persona/ directory; the references/, scripts/, and templates/ directories it reads (via paths like references/command-details.md, scripts/validate_panel.py, templates/concept_test.md) live at the repo root instead. SKILL.md's own 'File Organization' section already documents the intended installed layout as one flat directory containing SKILL.md plus references/, scripts/, templates/ (and demo/), so this bundles exactly those three directories into the skill directory at the same relative paths the prose already uses -- no SKILL.md text needed to change. Also bundled requirements.txt and the repo-root LICENSE (as LICENSE.txt) since the skill directory itself ships neither. Deliberately excluded from the bundle: demo/ (four full product-research demo runs, ~150+ files of illustrative example output referenced only anecdotally in error messages and docstrings, never read programmatically during a normal /persona run -- bundling it would blow past the 25-extra-file cap roughly 6x), tests/ (repo unit tests, dev-only), references/test-cases.md (a maintainer manual-QA checklist that itself references the excluded demo/ and tests/ directories), .claude-plugin/, docs/, configs/, assets/, and install/uninstall scripts (repo-level plugin packaging and marketing assets, not read by SKILL.md's own instructions). [references/adherence-check-prompt.md, references/command-details.md, references/directory-structure.md, references/persona-generation-prompt-topiconly.md, references/persona-generation-prompt.md, references/persona-schema.md, references/report-template.md, references/sampling-plan-prompt.md, references/segment-inference-prompt.md, references/simulation-prompt.md, references/topic-only-generation-flow.md, scripts/analyze_results.py, scripts/llm_backends.py, scripts/simulate_survey.py, scripts/validate_panel.py, templates/ask.md, templates/brand_perception.md, templates/concept_test.md, templates/custom_survey.md, templates/price_sensitivity.md, templates/usage_habits.md, requirements.txt, LICENSE.txt]

## perspective-audit

- Upstream: [zivtech/accessibility-skills](https://github.com/zivtech/accessibility-skills/tree/3ffc2cca364456d09e4daca31f54623b02fe9d93/.claude/skills/perspective-audit)
- Author: zivtech
- Upstream path: `.claude/skills/perspective-audit` at commit `3ffc2cca364456d09e4daca31f54623b02fe9d93`
- Retrieved: 2026-09-29
- License: GPL-3.0-or-later (license file: `skills/accessibility/perspective-audit/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## pick-ui-library

- Upstream: [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/5206a950b715e0cabe7043ea0b2304332b91494e/skills/pick-ui-library)
- Author: Emil Kowalski
- Upstream path: `skills/pick-ui-library` at commit `5206a950b715e0cabe7043ea0b2304332b91494e`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/design-systems/pick-ui-library/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## platform-conventions

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/20e34c4a587e5eb09fcdf8351fa97b3ad761b31e/ui-design/skills/platform-conventions)
- Author: Owl-Listener
- Upstream path: `ui-design/skills/platform-conventions` at commit `20e34c4a587e5eb09fcdf8351fa97b3ad761b31e`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/interaction-design/platform-conventions/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## product-analytics

- Upstream: [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills/tree/8f082544116fc0d014188e521ca40304cdfc86b0/product-team/skills/product-analytics)
- Author: Alireza Rezvani
- Upstream path: `product-team/skills/product-analytics` at commit `8f082544116fc0d014188e521ca40304cdfc86b0`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/analytics/product-analytics/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## product-discovery

- Upstream: [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills/tree/8f082544116fc0d014188e521ca40304cdfc86b0/product-team/skills/product-discovery)
- Author: Alireza Rezvani
- Upstream path: `product-team/skills/product-discovery` at commit `8f082544116fc0d014188e521ca40304cdfc86b0`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/discovery/product-discovery/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## product-shot

- Upstream: [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills/tree/80c0b852733da6a1b992ee0da72f2784c5797eee/skills/product-shot)
- Author: Raphael Salaja
- Upstream path: `skills/product-shot` at commit `80c0b852733da6a1b992ee0da72f2784c5797eee`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/visual-design/product-shot/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## prototype

- Upstream: [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/5206a950b715e0cabe7043ea0b2304332b91494e/skills/prototype)
- Author: Emil Kowalski
- Upstream path: `skills/prototype` at commit `5206a950b715e0cabe7043ea0b2304332b91494e`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/prototyping/prototype/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## qual-quant-triangulation

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/42241ae6e1f74a536a731923b4ea3ec24a3a6a43/design-research/skills/qual-quant-triangulation)
- Author: Owl-Listener
- Upstream path: `design-research/skills/qual-quant-triangulation` at commit `42241ae6e1f74a536a731923b4ea3ec24a3a6a43`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/research/qual-quant-triangulation/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## redesign-existing-projects

- Upstream: [its-thepoe/skills](https://github.com/its-thepoe/skills/tree/3172de431451bbad2958b1fd87a79d1ccd39b0e3/design/redesign-existing-projects)
- Author: Oladipupo Ayoola (its-thepoe)
- Upstream path: `design/redesign-existing-projects` at commit `3172de431451bbad2958b1fd87a79d1ccd39b0e3`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/visual-design/redesign-existing-projects/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Repository license lives only at repo root (LICENSE), not inside the skill directory. Bundled a copy as LICENSE.txt inside the skill directory so the vendored directory is self-contained. [LICENSE.txt]

## research-planning

- Upstream: [Owl-Listener/designpowers](https://github.com/Owl-Listener/designpowers/tree/cb00757da9d554591fa78d27aa1854d60a05c4f7/skills/research-planning)
- Author: MC Dean
- Upstream path: `skills/research-planning` at commit `cb00757da9d554591fa78d27aa1854d60a05c4f7`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/research/research-planning/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## research-synthesis

- Upstream: [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins/tree/8c3ec5534fc6948b461c6a0275bdfdb8ab0c9888/design/skills/research-synthesis)
- Author: Anthropic
- Upstream path: `design/skills/research-synthesis` at commit `8c3ec5534fc6948b461c6a0275bdfdb8ab0c9888`
- Retrieved: 2026-08-29
- License: Apache-2.0 (license file: `skills/research/research-synthesis/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (broken-reference): Upstream SKILL.md links CONNECTORS.md as ../../CONNECTORS.md, resolving two directories above the plugin's per-skill folder (design/CONNECTORS.md, shared across all six design/ skills) — a path that falls outside any single vendored skill directory. Rewrote the link to a same-directory relative path (CONNECTORS.md) and bundled a copy of design/CONNECTORS.md into this skill's own directory so it resolves after vendoring. [SKILL.md, CONNECTORS.md]

## review-a11y

- Upstream: [maxgfr/ultra11y](https://github.com/maxgfr/ultra11y/tree/b245094b7528f8624cfbf84d00ee05422aeac24e/skills/review-a11y)
- Author: maxgfr
- Upstream path: `skills/review-a11y` at commit `b245094b7528f8624cfbf84d00ee05422aeac24e`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/accessibility/review-a11y/LICENSE.txt`)
- Local modifications:
  - 2026-09-14 (translation): Added English glosses in brackets after French terms in SKILL.md (e.g. « région live » (live region)) so the rule against translating technical tokens reads clearly in English. The French wording, the rule and scripts/ultra11y.mjs are unchanged. [SKILL.md]

## review-animations

- Upstream: [emilkowalski/skills](https://github.com/emilkowalski/skills/tree/5206a950b715e0cabe7043ea0b2304332b91494e/skills/review-animations)
- Author: Emil Kowalski
- Upstream path: `skills/review-animations` at commit `5206a950b715e0cabe7043ea0b2304332b91494e`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/design-qa/review-animations/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## service-blueprint

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/20e34c4a587e5eb09fcdf8351fa97b3ad761b31e/ux-strategy/skills/service-blueprint)
- Author: Owl-Listener
- Upstream path: `ux-strategy/skills/service-blueprint` at commit `20e34c4a587e5eb09fcdf8351fa97b3ad761b31e`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/research/service-blueprint/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## signup

- Upstream: [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills/tree/96798cf38736ecdba015a1d2b0521b0c8f8f41dd/skills/signup)
- Author: Corey Haines
- Upstream path: `skills/signup` at commit `96798cf38736ecdba015a1d2b0521b0c8f8f41dd`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/interaction-design/signup/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Repository license lives only at repo root (LICENSE), not inside the skill directory. Bundled a copy as LICENSE.txt inside the skill directory so the vendored directory is self-contained. [LICENSE.txt]

## silver-evaluate

- Upstream: [thejparsenault/silver-design-framework](https://github.com/thejparsenault/silver-design-framework/tree/47001dc71fb544552b438838159d4c7f7527c404/framework/skills/evaluate)
- Author: JP Arsenault
- Upstream path: `framework/skills/evaluate` at commit `47001dc71fb544552b438838159d4c7f7527c404`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/testing/silver-evaluate/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## silver-ideate

- Upstream: [thejparsenault/silver-design-framework](https://github.com/thejparsenault/silver-design-framework/tree/47001dc71fb544552b438838159d4c7f7527c404/framework/skills/ideate)
- Author: JP Arsenault
- Upstream path: `framework/skills/ideate` at commit `47001dc71fb544552b438838159d4c7f7527c404`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/discovery/silver-ideate/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## silver-measure

- Upstream: [thejparsenault/silver-design-framework](https://github.com/thejparsenault/silver-design-framework/tree/47001dc71fb544552b438838159d4c7f7527c404/framework/skills/measure)
- Author: JP Arsenault
- Upstream path: `framework/skills/measure` at commit `47001dc71fb544552b438838159d4c7f7527c404`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/analytics/silver-measure/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## silver-research

- Upstream: [thejparsenault/silver-design-framework](https://github.com/thejparsenault/silver-design-framework/tree/47001dc71fb544552b438838159d4c7f7527c404/framework/skills/research)
- Author: JP Arsenault
- Upstream path: `framework/skills/research` at commit `47001dc71fb544552b438838159d4c7f7527c404`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/research/silver-research/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## silver-structure

- Upstream: [thejparsenault/silver-design-framework](https://github.com/thejparsenault/silver-design-framework/tree/47001dc71fb544552b438838159d4c7f7527c404/framework/skills/structure)
- Author: JP Arsenault
- Upstream path: `framework/skills/structure` at commit `47001dc71fb544552b438838159d4c7f7527c404`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/information-architecture/silver-structure/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## silver-synthesize

- Upstream: [thejparsenault/silver-design-framework](https://github.com/thejparsenault/silver-design-framework/tree/47001dc71fb544552b438838159d4c7f7527c404/framework/skills/synthesize)
- Author: JP Arsenault
- Upstream path: `framework/skills/synthesize` at commit `47001dc71fb544552b438838159d4c7f7527c404`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/research/silver-synthesize/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## stageshow

- Upstream: [benjitaylor/skills](https://github.com/benjitaylor/skills/tree/299140fafd08df55a9c234e610c3f64af3f45531/stageshow)
- Author: Benji Taylor
- Upstream path: `stageshow` at commit `299140fafd08df55a9c234e610c3f64af3f45531`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/visual-design/stageshow/LICENSE.txt`)
- Local modifications:
  - 2026-11-09 (portability): Upstream's skill-root LICENSE copied to LICENSE.txt to match this registry's licenseFile convention. The original LICENSE is retained byte-identical so NOTICE.md's reference to it stays accurate; both files hold the same MIT text. [LICENSE.txt]

## state-machine

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/state-machine)
- Author: Jakub Krehel
- Upstream path: `skills/state-machine` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/interaction-design/state-machine/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## states

- Upstream: [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills/tree/80c0b852733da6a1b992ee0da72f2784c5797eee/skills/states)
- Author: Raphael Salaja
- Upstream path: `skills/states` at commit `80c0b852733da6a1b992ee0da72f2784c5797eee`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/interaction-design/states/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## stress

- Upstream: [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills/tree/80c0b852733da6a1b992ee0da72f2784c5797eee/skills/stress)
- Author: Raphael Salaja
- Upstream path: `skills/stress` at commit `80c0b852733da6a1b992ee0da72f2784c5797eee`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/testing/stress/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## survey-design

- Upstream: [Owl-Listener/designer-skills](https://github.com/Owl-Listener/designer-skills/tree/20e34c4a587e5eb09fcdf8351fa97b3ad761b31e/design-research/skills/survey-design)
- Author: Owl-Listener
- Upstream path: `design-research/skills/survey-design` at commit `20e34c4a587e5eb09fcdf8351fa97b3ad761b31e`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/research/survey-design/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## synthetic-user-testing

- Upstream: [Owl-Listener/designpowers](https://github.com/Owl-Listener/designpowers/tree/cb00757da9d554591fa78d27aa1854d60a05c4f7/skills/synthetic-user-testing)
- Author: MC Dean
- Upstream path: `skills/synthetic-user-testing` at commit `cb00757da9d554591fa78d27aa1854d60a05c4f7`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/testing/synthetic-user-testing/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## theme-factory

- Upstream: [anthropics/skills](https://github.com/anthropics/skills/tree/3b3fad96af16a10759d930941b4520ba0c40edae/skills/theme-factory)
- Author: Anthropic
- Upstream path: `skills/theme-factory` at commit `3b3fad96af16a10759d930941b4520ba0c40edae`
- Retrieved: 2026-08-26
- License: Apache-2.0 (license file: `skills/visual-design/theme-factory/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## token-build

- Upstream: [plugin87/ux-ui-agent-skills](https://github.com/plugin87/ux-ui-agent-skills/tree/def84a70fadc3490d80901295a4f1951fdb2cc69/.claude/skills/token-build)
- Author: Thientan Soparat
- Upstream path: `.claude/skills/token-build` at commit `def84a70fadc3490d80901295a4f1951fdb2cc69`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/design-systems/token-build/LICENSE.txt`)
- Local modifications:
  - 2026-08-26 (portability): Upstream SKILL.md references repo-root shared files (workflows/token-build.md, scripts/validate_tokens.py, scripts/contrast.py) outside the skill's own directory. Bundled the specific referenced files into the vendored skill directory at the same relative paths already used in the prose, so no wording had to change. [workflows/token-build.md, scripts/validate_tokens.py, scripts/contrast.py]

## ui-design-system

- Upstream: [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills/tree/8f082544116fc0d014188e521ca40304cdfc86b0/product-team/skills/ui-design-system)
- Author: Alireza Rezvani
- Upstream path: `product-team/skills/ui-design-system` at commit `8f082544116fc0d014188e521ca40304cdfc86b0`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/design-systems/ui-design-system/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## ultra11y

- Upstream: [maxgfr/ultra11y](https://github.com/maxgfr/ultra11y/tree/b245094b7528f8624cfbf84d00ee05422aeac24e/skills/ultra11y)
- Author: maxgfr
- Upstream path: `skills/ultra11y` at commit `b245094b7528f8624cfbf84d00ee05422aeac24e`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/accessibility/ultra11y/LICENSE.txt`)
- Local modifications:
  - 2026-09-14 (translation): Added short English glosses in brackets after the first use of each French RGAA term or quoted French tool string in the Markdown prose (e.g. « à évaluer » (to be evaluated)), plus a short English explanation after the verbatim French examples in audit.md, ci.md, dynamic.md and pages.md. The French wording itself, code blocks, JSON examples, sample output, references/standards.md (its table already gives English equivalents) and scripts/ultra11y.mjs are unchanged, because they are normative or match real tool output. [SKILL.md, references/audit.md, references/ci.md, references/devtools.md, references/dynamic.md, references/e2e.md, references/guidance.md, references/judgment.md, references/packs.md, references/pages.md, references/prd.md, references/runbook.md]

## usability-testing

- Upstream: [Owl-Listener/designpowers](https://github.com/Owl-Listener/designpowers/tree/cb00757da9d554591fa78d27aa1854d60a05c4f7/skills/usability-testing)
- Author: MC Dean
- Upstream path: `skills/usability-testing` at commit `cb00757da9d554591fa78d27aa1854d60a05c4f7`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/testing/usability-testing/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## user-research-cookiy

- Upstream: [cookiy-ai/user-research-skill](https://github.com/cookiy-ai/user-research-skill/tree/21eea10a34d3c9b4e711e3d19f0457603dd33e19)
- Author: Cookiy AI
- Upstream path: `.` at commit `21eea10a34d3c9b4e711e3d19f0457603dd33e19`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/research/user-research-cookiy/LICENSE.txt`)
- Local modifications:
  - 2026-08-26 (portability): Vendored SKILL.md and references/ from the repository root rather than the nominal plugin-marketplace skill path plugins/user-research/skills/user-research-cookiy/, which is not a real skill directory but two symlinks (SKILL.md and references) pointing back to the repo root. Symlinks cannot be represented in a copied, self-contained skill directory, so the root files they resolve to were bundled directly at the equivalent relative paths (SKILL.md, references/**). No content was altered. [SKILL.md, references/**]

## ux-researcher-designer

- Upstream: [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills/tree/8f082544116fc0d014188e521ca40304cdfc86b0/product-team/skills/ux-researcher-designer)
- Author: Alireza Rezvani
- Upstream path: `product-team/skills/ux-researcher-designer` at commit `8f082544116fc0d014188e521ca40304cdfc86b0`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/research/ux-researcher-designer/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## ux-writing

- Upstream: [content-designer/ux-writing-skill](https://github.com/content-designer/ux-writing-skill/tree/98cacde4ba2dd10ed28df43a8d53eef1e321c539)
- Author: Christopher Greer
- Upstream path: `.` at commit `98cacde4ba2dd10ed28df43a8d53eef1e321c539`
- Retrieved: 2026-08-26
- License: MIT (license file: `skills/content-design/ux-writing/LICENSE.txt`)
- Local modifications:
  - 2026-08-26 (broken-reference): docs/figma-integration.md linked ../README.md (the upstream repository README, outside the skill directory); repointed to the same file at the pinned upstream commit. [docs/figma-integration.md]

## variant

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/659cc4e5b6df90cfe1f306f5ae1c83fa549e075c/skills/variant)
- Author: Jakub Krehel
- Upstream path: `skills/variant` at commit `659cc4e5b6df90cfe1f306f5ae1c83fa549e075c`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/prototyping/variant/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## viewport-audit

- Upstream: [jakubkrehel/skills](https://github.com/jakubkrehel/skills/tree/db4bc36c5ad3689c880b638a9d97aefee2ce25d4/skills/viewport-audit)
- Author: Jakub Krehel
- Upstream path: `skills/viewport-audit` at commit `db4bc36c5ad3689c880b638a9d97aefee2ce25d4`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/design-qa/viewport-audit/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## viewports

- Upstream: [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills/tree/31031e9246a56cadb18e017521ff7e0c16c68050/skills/viewports)
- Author: Raphael Salaja
- Upstream path: `skills/viewports` at commit `31031e9246a56cadb18e017521ff7e0c16c68050`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/design-qa/viewports/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## vitals

- Upstream: [raphaelsalaja/skills](https://github.com/raphaelsalaja/skills/tree/80c0b852733da6a1b992ee0da72f2784c5797eee/skills/vitals)
- Author: Raphael Salaja
- Upstream path: `skills/vitals` at commit `80c0b852733da6a1b992ee0da72f2784c5797eee`
- Retrieved: 2026-12-12
- License: MIT (license file: `skills/design-engineering/vitals/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## web-artifacts-builder

- Upstream: [anthropics/skills](https://github.com/anthropics/skills/tree/3b3fad96af16a10759d930941b4520ba0c40edae/skills/web-artifacts-builder)
- Author: Anthropic
- Upstream path: `skills/web-artifacts-builder` at commit `3b3fad96af16a10759d930941b4520ba0c40edae`
- Retrieved: 2026-08-26
- License: Apache-2.0 (license file: `skills/design-engineering/web-artifacts-builder/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## web-design-reviewer

- Upstream: [galaxy-dawn/claude-scholar](https://github.com/galaxy-dawn/claude-scholar/tree/6ed46dac03191c7a734f49ed48b41195012098ff/skills/web-design-reviewer)
- Author: Gaorui Zhang
- Upstream path: `skills/web-design-reviewer` at commit `6ed46dac03191c7a734f49ed48b41195012098ff`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/design-qa/web-design-reviewer/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)

## wireframe

- Upstream: [manalkaff/opendesign](https://github.com/manalkaff/opendesign/tree/cecd9bb6b59408cb96a3974449b8e6ef9f5b17bb/skills/wireframe)
- Author: manalkaff
- Upstream path: `skills/wireframe` at commit `cecd9bb6b59408cb96a3974449b8e6ef9f5b17bb`
- Retrieved: 2026-08-29
- License: MIT (license file: `skills/prototyping/wireframe/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (portability): Bundled the repo-root MIT LICENSE into the skill directory as LICENSE.txt; the skill directory itself ships no license file. [LICENSE.txt]

## wireframe-json

- Upstream: [yhassy/wireframe-skill](https://github.com/yhassy/wireframe-skill/tree/948d4331343b18d913d5bc502da72ed0c5f19101)
- Author: yhassy
- Upstream path: `.` at commit `ced7284d5708f7faac7f2a097be4b613d8298192`
- Retrieved: 2026-11-09
- License: MIT (license file: `skills/prototyping/wireframe-json/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (collision-rename): Upstream frontmatter name is 'wireframe', which collides with an already-vendored 'wireframe' skill from manalkaff/opendesign selected earlier in this same research pass (research/manifests/wireframe.json). Renamed this skill's id/frontmatter name to 'wireframe-json' to disambiguate — the two skills do genuinely different things (opendesign's wireframe produces multiple rough divergent low-fi sketches; this one produces one precise, schema-validated, machine-readable wireframe with an editable preview) so both are worth keeping rather than dropping one. [SKILL.md]
  - 2026-08-29 (broken-reference): Upstream SKILL.md hard-codes the install path '.claude/skills/wireframe/' when referencing its own sibling files (wireframe-designer.md in Step 2, and wireframe-template.html in the Step 4 python splice command) — a Claude-Code-specific absolute convention that breaks for any other harness, and would in any case now be wrong after the collision-rename since the installed directory name changes. Rewrote the wireframe-designer.md reference to a same-directory relative path, and replaced the hard-coded template path in the Step 4 script with a '{skill_dir}' placeholder the invoking agent fills in with this skill's own installed directory, with an explanatory sentence added after the code block. [SKILL.md]
  - 2026-09-14 (translation): Translated the Japanese code comments in wireframe-template.html and one label in SKILL.md ("KAI Answer View") into English. README.md had a Japanese half that was a translation of its English half; it was removed rather than kept as a second English copy. No logic, CSS, identifiers or splice markers changed. [README.md, wireframe-template.html, SKILL.md]

## wp-block-themes

- Upstream: [WordPress/agent-skills](https://github.com/WordPress/agent-skills/tree/d87ee6916e740c7960b6959220c0481a41b320c7/skills/wp-block-themes)
- Author: WordPress
- Upstream path: `skills/wp-block-themes` at commit `d87ee6916e740c7960b6959220c0481a41b320c7`
- Retrieved: 2026-08-29
- License: GPL-2.0-or-later (license file: `skills/visual-design/wp-block-themes/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (broken-reference): Upstream SKILL.md step 0 instructed running `node skills/wp-project-triage/scripts/detect_wp_project.mjs`, a script that lives in a sibling skill's directory and does not exist once only skills/wp-block-themes/ is copied. Rewrote both triage-step commands in SKILL.md to reference local `scripts/` paths (`node scripts/detect_wp_project.mjs` and `node scripts/detect_block_themes.mjs`) so the instructions resolve inside the vendored directory. [SKILL.md]
  - 2026-08-29 (portability): Bundled a copy of skills/wp-project-triage/scripts/detect_wp_project.mjs (read in full; local-filesystem-only, no network calls) at scripts/detect_wp_project.mjs so the rewritten SKILL.md reference resolves inside this skill directory, matching the path the link now points to. [scripts/detect_wp_project.mjs]

## wp-patterns

- Upstream: [WordPress/agent-skills](https://github.com/WordPress/agent-skills/tree/d87ee6916e740c7960b6959220c0481a41b320c7/skills/wp-patterns)
- Author: WordPress
- Upstream path: `skills/wp-patterns` at commit `d87ee6916e740c7960b6959220c0481a41b320c7`
- Retrieved: 2026-08-29
- License: GPL-2.0-or-later (license file: `skills/visual-design/wp-patterns/LICENSE.txt`)
- Local modifications:
  - 2026-08-29 (broken-reference): Upstream SKILL.md step 0 instructed running `node skills/wp-project-triage/scripts/detect_wp_project.mjs` and `node skills/wp-block-themes/scripts/detect_block_themes.mjs`, both in sibling skills' directories that do not exist once only skills/wp-patterns/ is copied. Rewrote both commands in SKILL.md to local `scripts/` paths so the instructions resolve inside the vendored directory. [SKILL.md]
  - 2026-08-29 (portability): Bundled copies of skills/wp-project-triage/scripts/detect_wp_project.mjs and skills/wp-block-themes/scripts/detect_block_themes.mjs (both read in full; local-filesystem-only, no network calls) at scripts/detect_wp_project.mjs and scripts/detect_block_themes.mjs so the rewritten SKILL.md references resolve inside this skill directory. [scripts/detect_wp_project.mjs, scripts/detect_block_themes.mjs]

## wpds

- Upstream: [WordPress/agent-skills](https://github.com/WordPress/agent-skills/tree/d87ee6916e740c7960b6959220c0481a41b320c7/skills/wpds)
- Author: WordPress
- Upstream path: `skills/wpds` at commit `d87ee6916e740c7960b6959220c0481a41b320c7`
- Retrieved: 2026-08-29
- License: GPL-2.0-or-later (license file: `skills/design-systems/wpds/LICENSE.txt`)
- Local modifications: none (byte-identical to upstream)
