# Animated Developer Profile Card

Build a responsive, RPG-inspired profile page in the existing Next.js project with TypeScript, Tailwind CSS, and custom CSS. Keep the interface monochrome so the supplied pixel artwork provides the color.

## Phase 1 — Layout and visual design

- Replace the starter homepage with a centered card about 960px wide, split 30% for the avatar and 70% for the profile.
- Use thin borders, square corners, subtle dividers, generous whitespace, Geist Sans for the name and role, and Geist Mono for labels, tabs, and statistics.
- Stack the avatar above the profile on smaller screens. Update the page title, description, and favicon.

## Phase 2 — Seamless sprite animation

- Use all four horizontal frames of `animated-character-light.png` (2172 × 724) and `animated-character-dark.png` (1774 × 887).
- Clip a 400%-wide strip and use CSS stepped keyframes to cycle through four frames with no empty frame. Start with a 2.4-second loop and a shorter blink.
- Account for different transparent margins to keep the feet aligned and character heights consistent. Preserve crisp pixels, avoid extra floating motion, and show the first frame for reduced motion.

## Phase 3 — Profile information and interactive tabs

- Keep editable content in one typed data object. Display Manas Manthan Rout, Full Stack Developer, and LVL 13.
- Show 13 months of experience, Full Stack class, and React · Node.js · MongoDB in Status.
- Provide illustrative focus, problem solving, and creativity attributes, skills grouped by frontend, backend, and database, and editable developer missions in Quests.
- Add a sliding tab underline and subtle content transitions. Omit Portfolio and Contact until destinations are supplied.

## Phase 4 — Light and dark modes

- Place keyboard-accessible sun and moon controls at the upper right. Follow the system initially and remember manual selections locally.
- Switch between white with near-black text and near-black with off-white text. Match borders, sprite, and character effect to the theme. Use subtle color transitions and preload both sheets.
- Show “Sunlight: -10% Focus” in light mode and “Night Owl: +20% Focus” in dark mode.

## Phase 5 — Verification

- Check four distinct frames, loop boundaries, stable positioning, size, and theme changes for clipping, jitter, and flashing.
- Compare both themes with the reference on desktop, tablet, and mobile down to 320px.
- Verify tabs, keyboard navigation, persistence, and reduced motion. Run `npm run lint` and `npm run build`.
