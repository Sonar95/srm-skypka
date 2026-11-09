---
name: Скупка CRM
description: Light operating workspace for branch staff and administrators
colors:
  primary: "#3168ed"
  primary-hover: "#2459d7"
  canvas: "#f5f7fb"
  surface: "#ffffff"
  ink: "#182438"
  muted: "#637086"
  line: "#e6eaf0"
  field-line: "#dbe1eb"
  selected: "#edf2ff"
  positive: "#22825d"
  negative: "#c74646"
  focus: "#9db7fa"
  tag-blue-ink: "#315ac1"
  tag-green-bg: "#eaf7f0"
  tag-green-ink: "#21744d"
  tag-amber-bg: "#fff4e2"
  tag-amber-ink: "#94621c"
  tag-purple-bg: "#f0edfc"
  tag-purple-ink: "#7757ae"
  tag-gray-bg: "#f0f2f6"
  tag-gray-ink: "#657187"
  tag-red-bg: "#fff0ef"
  tag-red-ink: "#b13f3d"
typography:
  headline:
    fontSize: "29px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-.025em"
  title:
    fontSize: "20px"
    fontWeight: 700
    letterSpacing: "-.015em"
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: "14px"
    lineHeight: 1.5
  table:
    fontSize: "12px"
  label:
    fontSize: "12px"
    fontWeight: 550
  button:
    fontSize: "13px"
    fontWeight: 550
    lineHeight: "20px"
rounded:
  tag: "5px"
  field: "7px"
  control: "8px"
  item: "9px"
  panel: "10px"
  modal: "14px"
spacing:
  xs: "6px"
  sm: "8px"
  control-gap: "10px"
  md: "12px"
  grid: "15px"
  lg: "16px"
  panel-inset: "22px"
  section: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "10px 15px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "10px 15px"
  button-danger:
    backgroundColor: "#fff7f7"
    textColor: "{colors.negative}"
    rounded: "{rounded.control}"
    padding: "10px 15px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "9px 11px"
  navigation-active:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.primary}"
    rounded: "{rounded.control}"
    padding: "12px 13px"
  tag-blue:
    backgroundColor: "{colors.selected}"
    textColor: "{colors.tag-blue-ink}"
    rounded: "{rounded.tag}"
    padding: "3px 8px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "22px"
  table-container:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
  history-rail:
    backgroundColor: "#f8faff"
    padding: "22px 18px"
    width: "290px"
---

# Design System: Скупка CRM

## Overview

**Creative North Star: "Light operating workspace"**

The light operating workspace keeps everyday branch work in a calm, dense, readable frame. White surfaces sit on a pale blue-gray canvas; blue marks actions, links and the current place. The supplied reference informs the workspace character, while the implementation retains its own compact tables and original component treatment.

Rows open a detailed workspace without removing the list context. Comments and history sit beside the record on wide screens and follow it on narrow screens. Photography belongs to real item records, not decorative page backgrounds.

**Key Characteristics:**

- White operational surfaces on a pale blue-gray canvas.
- Compact tables, quiet dividers and tabular monetary values.
- Blue actions and selection, with labeled semantic status colors.
- Right-side record context that stacks on small screens.

## Colors

Cool neutrals make dense information readable; a clear blue provides the action voice. The frontmatter owns exact color values.

### Primary

Action blue is used for primary buttons, linked order numbers, selected navigation, caret and charts. The deeper hover blue is a button state, not an additional brand accent. Pale selected blue supports active navigation and blue tags.

### Neutral

Canvas, surface, ink, muted and line separate the shell, reading planes, content, metadata and boundaries. Muted text, placeholders, table headings and footer metadata now share the corrected slate. Field borders are slightly stronger than panel dividers.

### Semantic accents

Green and red distinguish positive and negative money. Blue, green, amber, purple, gray and red chip pairs label types and informational states. These are semantic support colors rather than competing brand accents.

**The Action Blue Rule.** Use blue for actions, linked records and selected navigation; keep ordinary data surfaces neutral.

## Typography

The body uses the native sans stack recorded in the tokens for compact everyday work. Tables use a smaller reading size; metadata steps down to 11–12px. Page headings use the headline size, dialog headings the title size, and general section headings 14–16px. The mobile page heading is 26px. Monetary values use tabular figures; summary values are 23px and dashboard metrics 28px, reducing to 20px and 24px on mobile.

Document previews deliberately use Georgia with a serif fallback, 12px and 1.65 line height; printed documents use 11pt and 1.35. This distinction belongs to the document canvas, not the app shell.

**The Ledger Rule.** Use tabular numerals and consistent right alignment when amounts are compared.

Existing craft drift not canonized: headings currently inherit the system UI stack, and the brand contains a small uppercase strapline. These are shipped facts, not a reusable display-font or eyebrow prescription. No display font token is invented.

## Layout

The desktop shell has a fixed white sidebar (224px), an aligned main margin and a topbar (77px). The content has 34px horizontal gutters, 31px top padding, 24px bottom padding and a 1900px maximum width. The seed's 72px topbar and 28px heading are superseded by the actual source.

At 1200px and below the sidebar becomes 196px, gutters become 22px, metric cards become two columns, and tables retain a 950px minimum width inside their own scroller. At 800px and below the sidebar is a toggleable 224px drawer and main content has no left margin. Gutters become 16px. The topbar wraps, has an automatic height with a 65px minimum, and retains global search on a full-width second row. This final override takes precedence over the earlier rule hiding search.

Dialogs use 600px, 850px or 1160px widths, at most 92vh. Below 800px they fill the dynamic viewport with square outer corners. All form grids become a single column. Chart, settings and template layouts stack; tab and table navigation remain independently scrollable.

Wide record detail reserves a 290px right history rail, reduced to 255px at the intermediate breakpoint. Creation forms reserve a 240px comments column with a 28px gap. Both follow the record content below 800px. Reused spacing is compact around controls and larger between sections.

## Elevation & Depth

Resting surfaces are distinguished through white fill and fine borders. The shared soft shadow (`0 16px 55px #15264b20`) belongs to menus, search results, dialogs, toast and the mobile drawer. Dialogs use a translucent navy backdrop (`#10244366`). There are no hard offset shadows.

**The Flat Workspace Rule.** Keep resting tables and cards flat; reserve soft shadows for transient overlays and the mobile drawer.

Dialogs enter with an 8px upward settling motion over .2s ease-out. The mobile drawer slides in over .2s. Reduced-motion rules disable animation; the source does not disable the drawer transition, so no broader reduction is claimed.

## Shapes

Controls, fields and labels use restrained rounded rectangles. Actual cards and table containers use the panel radius (10px), replacing the seed's broad 12px panel statement. The root declares a 12px radius variable, but the visible components use their own explicit radii; the unused variable is not promoted into a primitive. Tags have smaller corners, item blocks are intermediate, and dialogs have the largest corners. Avatars and timeline dots are circular. SVG icons are consistent line drawings with a 1.7px stroke.

## Components

### Buttons

Compact labeled controls pair text with optional SVG icons. Primary buttons use action blue and white; secondary buttons use white, a fine border and pale hover fill. Danger buttons use red text on a warm pale fill. Small variants use 6px 10px padding and 12px text. Disabled controls reduce opacity to .45. Keyboard focus has a 3px pale-blue outline with a 2px offset.

### Inputs / Fields

White fields use a subtle stroke, field radius and 39px minimum height. Labels sit above fields with a 6px gap. Placeholders use the corrected muted slate. Textareas resize vertically and start at 82px; contextual comment inputs have their own heights. Error notices combine red text and a pale red surface.

### Navigation

Sidebar destinations use SVG icons, compact labels and a pale-blue selected rectangle. Hover and keyboard focus use the user-requested restrained glass surface: a white-to-blue translucent layer, a fine inset highlight, 10px backdrop blur and a soft 5px offset shadow. The surface settles from scale .98 to 1 over 220ms; text does not move. The selected destination retains its blue fill. Reduced motion removes transitions and transforms. Underlined horizontal tabs provide secondary navigation; active tabs have a 2px blue bottom edge. The narrow-screen drawer preserves the same destinations and selected styling.

### Chips

Small 11px tags use compact padding, a 19px line height and explicit labels. Dot markers may repeat the text color. Informational tag colors remain independent of financial operations.

### Cards / Containers

White bordered cards use the panel radius and 22px padding, becoming 16px on mobile. Summary strips are low, horizontal information bands with internal dividers. Table containers clip their corners while an inner wrapper handles horizontal scrolling.

### Tables

Table text is 12px. Header text is 10px, uppercase, weight 600 with .04em tracking on a very pale background. Header cells use 14px 16px padding; body cells use 17px 16px. Thin separators, pale row hover, linked record numbers and secondary metadata keep rows scannable.

### Record context

History uses a tinted right rail, a left divider and a vertical dotted timeline. Each event exposes actor, action and time. The comment composer sits below the timeline. Creation forms use a separate tinted comments panel with sticky positioning on wide screens, reverting to normal flow on mobile.

## Do's and Don'ts

### Do:

- Do preserve Russian labels and the operational density of the existing workspace.
- Do use labeled status chips so color is accompanied by text.
- Do retain visible keyboard focus and reduce animation for reduced-motion preferences.
- Do preserve horizontal table access on narrow screens and stack form fields.

### Don't:

- Don't introduce promotional hero compositions into operational screens.
- Don't apply overlay shadows to every card or table.
- Don't infer financial state solely from a customizable informational tag.

### Sidebar service shortcuts

MAX, Avito and Telegram use monochrome SVG marks, a shared slate `#53657e`, 44px icon surfaces with 13px corners and compact 10px captions. Link targets remain at least 44px. Sidebar controls use 12px corners; hover shadows use translucent `#244d8412` and `#244d8418`. The sidebar surface transitions from white to `#f3f6fc`, with highlights using white and `#e7effca6`. These material variations are intentional, scoped to the requested sidebar refinement. Service links open the actual external websites in a separate browser window; no credentials are collected by the CRM.

### Client search glass rim

The top-bar client search has a permanent 14px rounded rim, a translucent white/blue surface and a 10px backdrop blur matching the sidebar. Its 44px minimum height and 13px horizontal inset keep the input compact. The rim uses `#d2deee`, a white upper highlight and a gentle offset shadow; hover changes the rim to `#b8cbe6`, focus to the existing focus blue. The visible keyboard shortcut badge is removed. Suggestions align to the full field width and remain above the main content. No scaling; 180ms feedback is disabled for reduced motion.
