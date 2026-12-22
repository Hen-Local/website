# Hen Local website design guide

Use the Hen Local Translator workflow drawing as the visual reference for Hen Local. Across the homepage, project pages, and inquiry form, the recurring elements are black pen lines on white, small strokes of vivid color, and the site's existing sans-serif typography.

![Hen Local workflow reference showing a microphone, local translation on a laptop, and bilingual captions at a talk](public/workflow/translation-flow-desktop-en.png)

## Illustration

Draw a person doing something with the product. Use slightly irregular black contours, solid black hair, dot eyes, and simple hands and devices. A few dashes can suggest fabric or movement. Keep the surrounding paper white. Give each scene one accent color and use it on the detail that explains the action, such as an arrow, caption underline, or playback position.

| Subject | Example in this site | Accent detail |
| --- | --- | --- |
| Hen Local | Two people working together at a laptop | Green check marks on their notes |
| Hen Local Translator | A microphone feeds a laptop that sends captions to a screen | Blue arrows and underlines |
| Hen Local Player | A viewer follows a subtitled film on a laptop | Green playback position |
| Hen Local Meeting Minutes | Two speakers in conversation, with captions behind them | Pink speech marks and caption underline |

Start with the existing drawings in [the illustration library](public/illustrations/). When a new subject needs artwork, give the illustrator the workflow reference and a finished spot drawing at the intended size. For a spot, export a 960 × 480 WebP and render it with `SpotIllustration`. Keep important labels in localized HTML. The workflow diagram has separate English and Chinese drawings and a portrait version for phones.

## Color and surfaces

Use the tokens in [globals.css](app/globals.css). Separate major page sections with a single full-width 1 px rule in `--line`. Use white space between cards, features and illustrations within each section. Fine rules also separate navigation and individual FAQ rows. Keep color close to the action it identifies.

| Token | Value | Use |
| --- | --- | --- |
| `--paper` / `--ink` | `#FFFFFF` / `#111111` | Page, headings, drawing backgrounds and outlines |
| `--blue` | `#0003FE` | Hen Local Translator default accent (neon blue), shared Hen Local actions and keyboard focus |
| `--orange` | `#FF5705` | Shared stripe, illustration and form details |
| `--pink` | `#FF0073` | Hen Local Meeting Minutes accent |
| `--green` | `#51F91B` | Hen Local Player accent, shared illustration details and ready indicators |
| `--muted` / `--line` | `#746F66` / black at 16% opacity | Captions, requirements and section dividers |

Use the square logo tile and underlined wordmark from the shared header. The top edge carries a 2 px stripe in four equal segments, from left to right in blue, orange, green, and pink.

The Projects menu opens on mouse hover, tap, or keyboard activation. Use a light blue tint on the open trigger and each project's tint on its menu row. The chevron turns as the list fades into view. Keep both transitions immediate when reduced motion is enabled.

Use the shared SVGs in [Icon.tsx](app/components/Icon.tsx) for all interface arrows. Rotate the same arrow for forward, back, down and external links. Pair the language label with a globe and the same rotating chevron used by Projects.

Use the project accent for its Projects menu swatch, project-page title underline, catalog arrow, and primary action. Use white text on blue buttons and ink text on green and pink. Set `data-project` to the project slug on its page, catalog entry, or menu link so descendants inherit `--project-accent` and `--on-project-accent`. Shared Hen Local actions use blue. Secondary actions use the outlined button. Keep project features on white with square edges. Show real screenshots in their original colors, at their native proportions, with a caption and a link to the full image.

## Typography

English pages use the existing self-hosted **Manrope** variable font. Chinese pages use **PingFang SC** where available, followed by Microsoft YaHei, Noto Sans CJK SC, Arial, and the device's sans-serif fallback. Choose the font once on the document body for the locale. Navigation, buttons, captions, and labels inherit it. Hand lettering belongs inside the illustrations. The font comparison route is a separate design tool.

| Role | Existing style | Desktop treatment |
| --- | --- | --- |
| Page title | `.hero-title` | 32–46 px, weight 650, with an accent underline for emphasis |
| Section heading | `.section-title` | 30–42 px, weight 650. Chinese uses 28–40 px and a taller line height |
| Introduction | `.hero-lede` | 15 px, regular, with a short reading width |
| Small labels / requirements | `.story-label` / `.requirements` | 11 px, semibold label or regular supporting text |
| Actions | `.button` / `.project-link` | 12–13 px, weight 600, with visible keyboard focus |

## Project layouts

The homepage hero links directly to Hen Local Translator. The catalog gives it a full-width feature and places Hen Local Player and Hen Local Meeting Minutes side by side beneath it. At phone widths, stack the projects in reading order. Give each project equal prominence in the Projects menu.

Each catalog card is a single link that includes the sketch, title, and action. Separate cards with white space and a pale tint of the project color. Keep card titles in plain ink. On hover or keyboard focus, deepen the tint and move the action arrow slightly to the right. Keyboard focus also outlines the full card. With reduced motion enabled, use the color and focus cues alone.

Use `ProjectHeading` for the white glass icon, product name and two-line headline on every project page. Use the blue translation mark, green footprints with playback controls, or pink footprints. Keep the highlights inside the icon. Use the full Chinese names 很 Local 本地翻译, 很 Local 播放器 and 很 Local 会议助手 across navigation and catalog cards.

Place product-specific screenshots and features below the introduction. The Hen Local Translator page also carries its live caption demonstration, workflow, inquiry form link, and full conference showcase. Feature GOSIM Shenzhen and AGIC Shenzhen AI Expo on the homepage. Show the entire poster at its original aspect ratio, including the event logo.

When reviewing a change, compare the new artwork directly with the reference above. Open both locales at a desktop width and a narrow phone width. Check that long titles wrap, drawings retain their proportions, the Projects menu is keyboard accessible, and the production pages load only the expected font for their locale.
