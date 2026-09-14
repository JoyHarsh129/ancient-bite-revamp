# Ancient Bite — Cinematic Sanctuary Enhancement

## Goal
Enhance the existing page into a peaceful, premium prehistoric sanctuary while preserving its typography, navigation, exact menu, dish imagery, reservation flow, and all current interactions.

## What will change

### 1. Correct the hero composition first
- Replace only the current flattened hero artwork because its source omits the dinosaur’s feet and tail; CSS cannot recover those missing features.
- Create a cinematic full-body Rajasaurus composition with head, tail, feet, and silhouette safely framed at desktop, tablet, and mobile sizes.
- Keep the current copy, buttons, header, and visual hierarchy, with responsive focal positioning and protected text space.
- Add restrained layered motion: slow breathing-like image drift, moving mist, foliage sway, and subtle pointer/scroll parallax. No aggressive or cartoon-like movement.

### 2. Enrich the sanctuary atmosphere
- Add lightweight foreground foliage, mist, warm light, and distant silhouettes using optimized CSS layers rather than a 3D framework.
- Add gentle reveal motion to existing sections and cards without delaying interaction.
- Respect reduced-motion settings and keep all animation transform/opacity based.

### 3. Upgrade the Rajasaurus Sanctuary panel
- Create a dedicated peaceful prehistoric Indian jungle image with ferns, ancient trees, soft sun, mist, and a gentle distant Rajasaurus.
- Use it only in the existing Sanctuary visual window, preserving the surrounding story content and controls.
- Apply responsive positioning, a readability overlay, lazy loading, fixed dimensions, and the existing styled fallback background.

### 4. Ambient audio and restrained sound
- Turn the existing unused music icon concept into a persistent, discreet on/off control.
- Start audio only after a user action, keep volume low, fade smoothly, remember preference locally, and avoid restarting during page interaction.
- Use a lightweight layered ambient soundscape and reserve rare low rumbles/soft confirmation chimes for existing interactions; no loud, frequent, or horror effects.

### 5. Address and directions
- Add `Killa Road, Gwalior, Madhya Pradesh, 474008` to the reservation/visit area with a location icon and Get Directions link.
- Add an elegant map placeholder linking to directions, avoiding a paid map integration or new backend.
- Extend the restaurant metadata with the same exact street and postal address.

### 6. Verification
- Validate desktop, tablet, and mobile framing, including the full dinosaur silhouette and no text/button collisions.
- Check audio opt-in, remembered preference, section reveals, menu filtering, dish details, reservation confirmation, directions link, modal fit, reduced motion, and browser errors.

## Technical details
- Reuse the existing TanStack route and CSS token system; no new framework or heavy animation library.
- Keep the eight-course data, dish assets, habitats, countdown, forms, and modal behavior unchanged.
- Generate and project-host two optimized images: one full-body hero scene and one Sanctuary scene.
- Build audio with browser-native Web Audio after interaction, avoiding a large audio download while providing ambient pads, wildlife texture, low rumble, and soft chimes.
