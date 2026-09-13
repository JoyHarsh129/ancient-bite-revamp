# The Ancient Bite — Responsive React Rebuild

## Goal
Rebuild the supplied prehistoric fine-dining page at `/` while preserving its structure, branding, interactive feel, reservation flow, and section order. Apply the requested hero framing, exact eight-course menu, dish imagery, watermark removal, reservation styling, and responsive behavior.

## What will be built

### 1. Preserve the supplied experience
- Port the fixed navigation, hero, story, themed menu, dining habitats, countdown/reservation area, footer, dish detail window, and booking confirmation window into the existing React app.
- Preserve anchor navigation, mobile navigation, ambient audio toggle, optional footprint cursor, ground-stomp feedback, menu filters, dish inspection, countdown, party-size controls, reservation validation/confirmation, newsletter feedback, and restrained scroll/entrance motion.
- Respect reduced-motion settings and keep all controls keyboard-accessible.

### 2. Art-directed Rajasaurus hero
- Create a cinematic Rajasaurus image specifically composed with the complete head, snout, neck, crest, and facial features safely inside the frame.
- Use responsive contain/focal-position rules and stable hero dimensions so the animal remains fully visible on desktop, tablet, and mobile.
- Layer the image behind the existing centered title and atmosphere without allowing it to collide with the navigation or actions.
- Remove all `65M` watermark text, graphics, and spacing remnants from the hero and the rest of the page.

### 3. Exact eight-course menu
- Use the eight supplied names, prices, descriptions, and prep labels verbatim.
- Preserve the existing category filters and dish-detail interaction.
- Split the supplied 2-by-4 reference grid into eight clean, consistent dish crops in course order, excluding the text panels from the source grid.
- Present each dish with a fixed image ratio, dark volcanic treatment, and consistent card dimensions so filtering never causes layout shifts.

### 4. Reservation styling only
- Keep every existing field, default, option, party-size rule, required validation, pairing choice, and confirmation behavior intact.
- Restyle only the reservation interface and confirmation window with deep obsidian surfaces, burnished bronze/gold accents, crisp ivory text, and more refined dining typography.
- Keep the reservation interface comfortably scrollable and fully contained on small screens.

### 5. Responsive and quality checks
- Add route-specific title, description, Open Graph, and social metadata for The Ancient Bite.
- Verify desktop, tablet, and mobile layouts for hero framing, text fit, menu filtering, modal fit, form submission, navigation, and animation behavior.
- Check that no `65M` remnant appears and that there are no browser errors or broken interactions.

## Technical details
- Implement the page in the existing TanStack Start route and Tailwind v4 token system.
- Use React state/effects for the original scripted interactions rather than loading the supplied CDN scripts.
- Use project-hosted assets: a generated hero image and eight cropped menu images derived from the uploaded reference grid.
- Keep the page frontend-only; reservation and newsletter confirmations remain in-page demonstrations, matching the supplied source rather than adding persistence.
