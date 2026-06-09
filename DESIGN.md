---
name: Vibrant Sky
colors:
  surface: '#f4faff'
  surface-dim: '#d2dbe1'
  surface-bright: '#f4faff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#ecf5fb'
  surface-container: '#e6eff5'
  surface-container-high: '#e0e9ef'
  surface-container-highest: '#dbe4ea'
  on-surface: '#141d21'
  on-surface-variant: '#3e4850'
  inverse-surface: '#293236'
  inverse-on-surface: '#e9f2f8'
  outline: '#6e7881'
  outline-variant: '#bdc8d1'
  surface-tint: '#00658d'
  primary: '#00658d'
  on-primary: '#ffffff'
  primary-container: '#00aeef'
  on-primary-container: '#003e58'
  inverse-primary: '#82cfff'
  secondary: '#904d00'
  on-secondary: '#ffffff'
  secondary-container: '#fd8b00'
  on-secondary-container: '#603100'
  tertiary: '#705d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#bfa100'
  on-tertiary-container: '#453800'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c6e7ff'
  primary-fixed-dim: '#82cfff'
  on-primary-fixed: '#001e2d'
  on-primary-fixed-variant: '#004c6b'
  secondary-fixed: '#ffdcc3'
  secondary-fixed-dim: '#ffb77d'
  on-secondary-fixed: '#2f1500'
  on-secondary-fixed-variant: '#6e3900'
  tertiary-fixed: '#ffe16d'
  tertiary-fixed-dim: '#e9c400'
  on-tertiary-fixed: '#221b00'
  on-tertiary-fixed-variant: '#544600'
  background: '#f4faff'
  on-background: '#141d21'
  surface-variant: '#dbe4ea'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
rounded:
  sm: 0.5rem
  DEFAULT: 1rem
  md: 1.5rem
  lg: 2rem
  xl: 3rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 40px
  xl: 64px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style
The design system transitions from passive calmness to active energy. It is designed for an audience that values momentum, clarity, and reliability. The aesthetic is **Modern Corporate with a Vibrant edge**, utilizing high-saturation accents against expansive, airy backgrounds to evoke the feeling of an open horizon.

The style prioritizes high-quality typography and "breathable" layouts. It leverages subtle depth through tonal layering rather than heavy shadows, ensuring the UI feels lightweight and fast. The emotional response should be one of optimism and readiness.

## Colors
The palette is dominated by **Sky Blue**, serving as the core driver for primary actions, branding, and active states. 

- **Primary (#00AEEF):** A high-energy blue used for buttons, links, and key iconography.
- **Secondary (#FF8C00):** Sunset Orange, used sparingly for high-attention call-to-actions (CTAs) and notifications.
- **Tertiary (#FFD700):** Sunny Yellow, used for success states, highlights, or secondary accents to maintain the "sky" metaphor.
- **Background:** The interface uses a tiered white-to-blue approach. Base surfaces are pure `#FFFFFF`, while container backgrounds use `#F0F9FF` (Sky Tint) to provide soft contrast without adding visual weight.

## Typography
**Manrope** is used across all levels to maintain a clean, technical yet friendly appearance. 

The type hierarchy is characterized by tight letter-spacing on display styles to create a sense of impact, while body text remains spacious for maximum readability. Bold weights are used strategically for headlines to ground the airy layout. Labels and small captions utilize increased letter-spacing and occasionally uppercase transformations to ensure clear information architecture in dense UI areas.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a soft 8px rhythm. 

- **Desktop:** 12-column grid with 20px gutters and 32px side margins. Max-width for content is capped at 1280px.
- **Mobile:** 4-column grid with 16px side margins. 

The "Airy" feel is achieved through generous vertical padding (`lg` and `xl` units) between sections, preventing the vibrant colors from feeling overwhelming. Elements should generally use the `md` (24px) unit for internal container padding to maintain the soft, spacious aesthetic.

## Elevation & Depth
This design system avoids traditional heavy dropshadows in favor of **Tonal Layers** and **Ambient Glows**. 

Depth is indicated by stacking colors: Level 0 is the light blue tinted background, Level 1 is a white card, and Level 2 is a card with a very subtle, diffused Sky Blue shadow (`rgba(0, 174, 239, 0.08)`). Interactive elements like floating action buttons use a slightly more pronounced shadow to indicate lift. Borders are kept minimal, using 1px strokes in a darker tint of the background color rather than harsh grays.

## Shapes
The shape language is defined by **High Circularity**. 

Following the "Parul" heritage, buttons and input fields utilize a `rounded-full` (pill) aesthetic. Larger containers like cards and modals use the `rounded-xl` (1.5rem / 24px) setting to maintain a friendly, approachable character. This softness balances the high-energy "Vibrant Sky Blue" and prevents the interface from feeling too aggressive or clinical.

## Components
- **Buttons:** Primary buttons are pill-shaped, solid `#00AEEF` with white text. Secondary buttons use a 1.5px stroke of the primary color with a transparent background.
- **Chips/Tags:** Used for filtering and status. These should be semi-transparent versions of the primary or secondary colors (e.g., Sky Blue at 12% opacity with solid Sky Blue text).
- **Cards:** White background, `rounded-xl` corners, and a 1px border of `#D1EEFB`. Use the ambient blue shadow on hover.
- **Inputs:** Pill-shaped with a light `#F0F9FF` fill. On focus, the border transitions to a 2px solid `#00AEEF`.
- **Progress Indicators:** Use the Sunny Yellow (#FFD700) for "in-progress" and Sky Blue for "complete" to maintain the energetic palette.
- **Navigation:** Bottom navigation for mobile uses a blurred backdrop (Glassmorphism) with high-saturation blue icons for the active state.