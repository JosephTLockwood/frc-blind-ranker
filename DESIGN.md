# March Madness Blind Picker - Design Rules (`DESIGN.md`)

This file contains the core stylistic rules, aesthetic choices, and interaction patterns for the March Madness Blind Picker application. It is formatted to be consumed by AI design platforms (like Google Stitch) as a foundational styling prompt.

## 1. Aesthetic & Vibe Design
- **Core Concept:** A clean, high-energy, and engaging platform for users to "blindly" pick March Madness tournament teams.
- **Style:** Modern, sleek, dark mode interface. Minimalist but heavily weighted on interaction pop.
- **Themes:** Basketball, tournament brackets, sleek blindfolds, and mystery elements (like a glowing question mark).
- **Tone:** Exciting, sporty, highly interactive, and gamified.

## 2. Color Palette
- **Background / Canvas:** Deep Zinc (`#09090b` or `var(--color-bg)`) - The main application background.
- **Surface / Cards:** Dark Zinc (`#18181b` or `var(--color-surface)`) - Used for floating cards, team selection blocks, and modal window surfaces.
- **Elevated Surfaces:** Lighter Zinc (`#27272a` or `var(--color-surface-elevated)`) - Used for hover states or popovers.
- **Accents:** Emerald Green (`#10b981` or `var(--color-accent)`) - Used for primary actions, selections, and high energy elements.
- **Accent Hover:** Bright Emerald (`#34d399` or `var(--color-accent-hover)`).
- **Borders:** Zinc Border (`#27272a` or `var(--color-border)`).
- **Text:** Off-White (`#fafafa`) for high contrast readability against the dark background.

## 3. Typography
- **Headings Font:** `Outfit`, `Inter`, or `Roboto` (Sans-Serif). Headings should be heavily weighted (`700`, `800`, or `900` weight) with tight letter spacing (`-0.02em`) for a strong athletic feel.
- **Body Font:** `Inter` or system sans-serif (`400`, `500` weight) for high legibility on team lists and picking rules.
- **Hierarchy:** High contrast in sizes. Large bold headers (e.g., `2.5rem`), clear standard body text (e.g., `1rem`).

## 4. UI Layout & Architecture
- **App Container:** Max-width of `1200px`, centered. Use CSS Grid or Flexbox to build out responsive bracket trees.
- **Spacing System:** Rely heavily on an `8px` grid system. Interfaces should feel minimal and breathable.
- **Cards/Brackets:** Teams and picking segments should be housed in soft, rounded container cards on top of the dark background.
  - Border Radius: `8px` or `12px`
  - Base Shadow: Subtle dark drop shadow (`box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.5);`).
  - Dividers: Try to use whitespace rather than hard stroke borders where possible, or use the `--color-border`.

## 5. Interaction Patterns & Animations
- **Hover States:** All interactive elements (buttons, team cards, brackets) must feel alive. On hover they should background color transition to the accent hover (`#34d399`) or elevated surface (`#27272a`) and slightly scale.
- **Transitions:** Smooth, quick micro-animations (`transition: all 0.2s ease-in-out;`) for state changes.
- **Primary Buttons:** Bold Emerald Green (`#10b981`) backgrounds with dark text (`#09090b`). Fully rounded corners (pill-shaped) or tight `8px` radius.
- **Mystery Point State:** For teams not yet selected or hidden to the user, display a prominent placeholder with a bold "Question Mark" icon. The background should be the default surface color (`#18181b`). When revealed, use a quick "flip" or "flash" CSS animation.

## 6. Development Rules 
- All component generation should output clean HTML/CSS or React components (.jsx) using Vanilla CSS, ensuring modern structural tags (`<header>`, `<main>`, `<section>`).
- Emphasize mobile-responsiveness: The bracket UI must horizontally scroll or intelligently collapse on smaller breakpoints.
