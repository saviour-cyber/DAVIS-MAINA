# Daviz Ndoha Portfolio — Design Direction

## Three initial approaches

### Signal Architecture
**Very Brief Intro:** A midnight product-engineering editorial that treats every section as a carefully calibrated system. Technical diagrams, dense typographic contrast, and violet signal accents communicate a builder whose work has depth beneath the interface.

**Probability:** 0.07

### Field Notes
**Very Brief Intro:** A warm, documentary-inspired studio journal that foregrounds process, place, and practical product outcomes. It would use editorial photography, paper textures, and restrained industrial typography.

**Probability:** 0.03

### Kinetic Index
**Very Brief Intro:** A sharp monochrome index of work, using bold type, data-like dividers, and bright cyan markers to make the portfolio feel like a design archive in motion.

**Probability:** 0.09

## Chosen approach: Signal Architecture

### Design Movement

**Signal Architecture** combines Swiss editorial hierarchy with contemporary technical-product interfaces. It is a quiet, deliberate dark experience that feels closer to a well-engineered operating surface than a decorative portfolio.

### Core Principles

1. **Information earns emphasis.** Hierarchy comes from typographic scale, careful spacing, and composition—not constant color or animation.
2. **Systems are visible.** Fine grids, node maps, serial numbering, and structured metadata expose the engineering thinking behind the work.
3. **Editorial rhythm over card grids.** Work alternates between broad image fields and tightly composed copy blocks, creating a sense of progression rather than a catalog.
4. **Motion confirms intent.** Small, precise transitions reveal affordances and depth; they never distract from Daviz’s work or respect for reduced-motion preferences.

### Color Philosophy

Near-black is the primary material: it gives the portfolio the focused atmosphere of a technical workspace and lets images, white type, and valuable information feel intentional. The soft white and cool-gray neutrals keep long passages readable without excessive glare. **Signal violet (#7C3AED)** is the owned brand color, used like an electrical current for priority actions, active states, and selected data points. Cyan is a sparing secondary diagnostic accent for system connections and small interface cues—not a competing gradient treatment.

### Layout Paradigm

The site is a sequence of **editorial spans** held by a 12-column invisible technical grid. The hero uses a left-weighted statement and a contained system visual on the right. Further down, work becomes a sequence of alternating split frames: an oversized visual field, a narrow serial-number rail, and a concentrated product narrative. This avoids a generic centralized stack while retaining a consistent 1280px reading width.

### Signature Elements

1. **Signal rails:** Thin horizontal rules, numbered labels, and compact metadata strips that connect sections and projects.
2. **System maps:** Small nodes, ports, and directional lines that make the hero and project imagery feel engineered rather than ornamental.
3. **Prismatic edge:** A selective violet-to-cyan hairline highlight used on primary interactive items and image frame corners.

### Interaction Philosophy

Interactions should feel measured, tactile, and contextual. Buttons shift by a few pixels and arrows track the user’s intention. Project frames gain modest depth and image scale on hover, while the information rail quietly changes color. The mobile navigation becomes a high-contrast, full-screen index rather than a cramped drawer. All hover-only ideas retain a useful keyboard and touch equivalent.

### Animation

Page content enters with 18–28px upward motion and opacity fade using a custom, fast ease-out. Sections reveal only once as they approach the viewport; project metadata staggers by 50ms at most. System-map lines use a slow, almost imperceptible travelling dash, with an entirely still fallback under `prefers-reduced-motion`. Interactive hover transitions stay below 220ms. No bouncing, looping decor, or large parallax effects will be used.

### Typography System

**Space Grotesk** is the display face for names, section headings, serial labels, and high-impact statements; its geometric, technical personality supports the engineering theme. **Manrope** is the body face for readable project narratives and UI labels. Headings use tight tracking and distinctive scale shifts; metadata uses uppercase, tracked labels; prose remains comfortably sized and line-height led. This pairing delivers intentional contrast while avoiding default-portfolio typography.

### Brand Essence

**Daviz Ndoha builds practical, considered digital systems for organizations ready to turn complex operations into useful products.**

Personality: **Purposeful, exacting, forward-looking.**

### Brand Voice

Headlines are direct, specific, and outcomes-oriented. CTAs use a calm, collaborative imperative; microcopy reads like useful engineering annotation rather than marketing filler.

> “Useful software begins with a real-world constraint.”

> “Bring the complex part. We’ll make it workable. ↗”

### Wordmark & Logo

The mark is a compact **D/N signal monogram**: two offset technical brackets form a stylized, interlocking “D” and “N,” with a single violet connector point that suggests a system link. The wordmark uses a custom letter-spaced treatment of DAVIZ, so it reads as a deliberate identity rather than plain body type.

### Signature Brand Color

**Signal Violet — #7C3AED.**

### Asset Strategy

The site will use a custom generated abstract system-map image for the prominent hero field, a generated editorial developer portrait treatment for the About frame, and four distinct generated product-interface stills for the featured case studies. All assets will retain a dark, high-contrast product-engineering palette and will be used only once in their corresponding context.

## Style Decisions

- Conceptual work is presented as a deliberate **product or interface study**, never as incomplete production work; public-facing copy avoids internal production notes such as “pending,” “replace,” and “slot.”
- Every project visual must feel domain-specific and authored within the dark operating-surface language. Signal Violet indicates priority; cyan is limited to diagnostic nodes, rules, and data connections.
- The supplied **Davis Maina** metallic violet/cyan logo is the primary identity asset. The header and footer both present the complete lockup directly against the near-black operating-surface background, without a decorative logo container. WhatsApp remains an intentionally distinct green communications channel.
- Lower-page sections continue the systems motif through index markers, connection rails, and technical panel treatments rather than reverting to generic card layouts.
