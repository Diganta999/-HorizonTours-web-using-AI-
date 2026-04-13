# Design System Strategy: The Elevated Explorer

## 1. Overview & Creative North Star
The Creative North Star for this design system is **"The Digital Concierge."** We are moving away from the cluttered, utility-heavy look of traditional travel booking engines and toward a high-end editorial experience. This system prioritizes the *feeling* of the destination over the mechanics of the transaction.

By utilizing **intentional asymmetry**, generous **whitespace**, and **overlapping glass layers**, we break the standard "box-in-a-box" layout. The UI should feel like a premium travel magazine—sophisticated, breathable, and deeply immersive. We don't just show data; we curate an atmosphere.

---

## 2. Color Philosophy & Surface Logic
The palette is rooted in the serenity of the horizon—deep ocean teals meeting the warmth of a setting sun.

### The "No-Line" Rule
**Prohibit 1px solid borders for sectioning.** To achieve a premium feel, boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section sitting on a `surface` background creates a clear but soft distinction without the "cheapness" of a stroke.

### Surface Hierarchy & Nesting
Treat the UI as physical layers of fine paper or frosted glass. Use the `surface-container` tiers to create depth:
- **Base Level:** `surface` (#faf9fb) for the main canvas.
- **Sectioning:** `surface-container-low` (#f5f3f5) for large content blocks.
- **Active Elements:** `surface-container-highest` (#e3e2e4) for high-priority interactive areas.
- **Floating Context:** `surface-container-lowest` (#ffffff) for cards to create a "lifted" effect.

### The "Glass & Gradient" Rule
Standard flat colors are forbidden for hero moments. 
- **Glassmorphism:** Use semi-transparent `surface` colors with a `backdrop-blur` (12px–20px) for navigation bars and floating overlays.
- **Signature Gradients:** For CTAs and primary accents, use a linear gradient from `primary` (#006384) to `primary_container` (#2e7c9e) at a 135-degree angle. This adds "soul" and prevents the interface from looking static.

---

## 3. Typography
We utilize **Plus Jakarta Sans** for its modern, geometric clarity and **Inter** for functional precision.

*   **Display & Headlines:** Use `display-lg` to `headline-sm` in `plusJakartaSans`. Set these with tighter letter-spacing (-0.02em) to evoke a bespoke editorial feel. This is the "voice" of the brand.
*   **Body & Utility:** Use `body-lg` to `body-sm` in `plusJakartaSans` for readability.
*   **Labels:** Use `label-md` in `inter` (Medium/Semi-Bold) for high-density data, such as flight numbers or price tags, to provide a clean, technical contrast to the flowing headlines.

---

## 4. Elevation & Depth
Depth is a functional tool, not a decorative one.

*   **Tonal Layering:** Instead of shadows, place a `surface-container-lowest` card on a `surface-container-low` background. The subtle 2% shift in brightness is enough for the human eye to perceive hierarchy without visual clutter.
*   **Ambient Shadows:** For "floating" elements like modals or dropdowns, use a shadow with a 32px blur, 0% spread, and 6% opacity. The shadow color must be a tinted version of `on_surface` (a deep navy-grey) to mimic natural light.
*   **The "Ghost Border" Fallback:** If a divider is strictly necessary for accessibility, use the `outline_variant` (#c1c6d7) at **15% opacity**. Never use 100% opaque lines.
*   **Glass Depth:** Overlay a `surface_variant` at 60% opacity with a heavy blur to create a "frosted" pane that allows high-quality travel imagery to bleed through softly, grounding the UI in the location.

---

## 5. Components

### Buttons
- **Primary:** Gradient fill (`primary` to `primary_container`), `full` roundedness, and a subtle white inner glow (0.5px) on the top edge.
- **Secondary:** `surface_container_highest` background with `on_surface` text. No border.
- **Tertiary:** Pure text with `primary` color, using an animated underline that grows from the center on hover.

### Cards & Lists
- **The Content Card:** Forbid divider lines. Separate content using the `xl` (1.5rem) spacing token. 
- **Imagery Focus:** All cards containing imagery must use the `lg` (1rem) corner radius. Images should have a subtle `surface_tint` overlay at 5% to unify them with the brand palette.

### Input Fields
- **Styling:** Use `surface_container_low` for the field background. On focus, transition to `surface_container_lowest` with a 2px `primary` bottom-border only.
- **Micro-interaction:** Labels should float upward and shrink to `label-sm` using a "spring" easing (0.4s duration).

### Navigation (The Glass Rail)
- **Design:** A floating navigation bar using `backdrop-blur` (20px) and a `surface` fill at 70% opacity. 
- **Indicator:** Use the `tertiary` (Sunset Orange) for active state indicators—a small 4px dot below the icon.

---

## 6. Do’s and Don’ts

### Do:
- **Do** use asymmetrical padding (e.g., more padding on the left than the right in hero sections) to create a premium editorial rhythm.
- **Do** use the `tertiary` (#8a4b2f) sunset orange sparingly—only for "Moment of Joy" actions (e.g., 'Book Now' or 'Selection').
- **Do** prioritize high-quality, desaturated photography that complements the `primary` teal tones.

### Don’t:
- **Don’t** use pure black (#000000) for text. Always use `on_surface` (#1b1c1e) to maintain a soft, professional contrast.
- **Don’t** use "Drop Shadows" on cards that are resting on the background. Use Tonal Layering instead.
- **Don’t** use standard 8px grids for everything. Break the grid for images to allow them to "bleed" off-center, creating a sense of movement.
- **Don't** use 100% opaque containers over images; always use glassmorphism to maintain the "The Digital Concierge" transparency.