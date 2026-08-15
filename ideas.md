# Tasteproof Prototype: Design Directions

## Three Approaches

| Theme Name | Very Brief Intro | Probability |
| --- | --- | --- |
| **Neighbourhood Field Notes** | A tactile city guide that feels like a trusted pocket notebook, with clear evidence cues rather than glossy food advertising. It makes collecting a restaurant memory feel intentional. | 0.06 |
| **Civic Signal** | A map-led civic utility that brings data, provenance, and locality forward through disciplined typographic hierarchy. It feels dependable and calm when making a dining decision. | 0.04 |
| **Kitchen Counter** | A warm, ingredient-led visual language with paper textures and energetic handwritten moments. It celebrates restaurant discovery through a playful editorial lens. | 0.08 |

## Chosen Direction: Neighbourhood Field Notes

### Design Movement

**Contemporary editorial field journal**, borrowing from urban wayfinding systems and independent food journalism rather than conventional directory interfaces.

### Core Principles

1. **Evidence before hype.** Verified-place status, recency, and trend signals receive more visual weight than promotional imagery or social proof.
2. **A useful walkable city tool.** The layout favors one-handed mobile scanning, nearby context, and a clear next action.
3. **Warmly factual.** Material cues such as paper, ink, and stamp geometry make verification feel human without weakening clarity.
4. **Deliberate asymmetry.** Screens use offset labels, narrow information rails, and layered cards instead of default centered marketing panels.

### Color Philosophy

The base is parchment cream and deep ink, evoking a field notebook that can be used in a dim restaurant. **Saffron orange** is reserved for active verification and key actions, creating an ownable signal of a real, in-place moment. Muted celadon carries neutral mapping and calm trend context, while tomato red is used only for alerts or moderation states.

### Layout Paradigm

The experience follows a **map-and-notes composition**. Desktop uses a broad map field plus a narrow editorial evidence rail. Mobile becomes a stacked map, place card, and bottom action dock, allowing the core capture flow to remain accessible at all times.

### Signature Elements

1. A sliced, rounded **verification stamp** that combines an outline pin and check mark.
2. Hairline **map-grid coordinates** and route dashes as low-contrast surface texture.
3. Offset **field labels** in condensed uppercase type that identify evidence, date, and status.

### Interaction Philosophy

Controls should feel like flipping a page or filing a note. Place selection expands the evidence rail, while review capture uses a focused, single-purpose sheet. Every confirmation explains what was stored and why.

### Animation

Elements enter with a quick upward fade, staggered by 45ms. The verification stamp confirms with a restrained 12-degree settling rotation and scale from 0.96 to 1. Review capture appears as a bottom sheet with a 260ms custom ease-out. Motion is disabled or reduced when the operating system requests reduced motion.

### Typography System

**DM Serif Display** carries place names and high-value editorial statements. **Barlow Condensed** gives field labels and navigation a clear, spatial cadence. **Manrope** provides highly legible interface copy. Serif headings have low line-height; labels are letter-spaced and uppercase; interface copy remains concise and direct.

### Brand Essence

**Tasteproof is a location-verified restaurant memory book for people who want their recommendations to mean something.** Its personality is **observant, candid, and grounded**.

### Brand Voice

The voice is concise, practical, and transparent about evidence. Headlines acknowledge the user’s point of view, while CTAs ask for a specific action.

> “Leave a note while the table is still warm.”

> “Check in here to add a verified take.”

### Wordmark & Logo

The mark is an abstract **T formed by a map pin and a folded receipt corner**, appearing as a bold, one-color stamp with a cut-out check. The wordmark pairs a compact serif with a condensed sans descriptor, never a default system font.

### Signature Brand Color

**Saffron Signal, #E87127**. This is the action color for verification, capture, and important evidence states.

## Style Decisions

- **Evidence rail rule:** Every primary place card must surface a verification cue, a recency cue, and a locality cue before any promotional or taste language.
- **Saffron Signal rule:** `#E87127` is reserved for verified/action states, selected map evidence, and the primary capture action. Neutral navigation and decorative marks stay ink, parchment, or celadon.
- **Field-note voice rule:** Microcopy uses observed provenance rather than generic app chrome. “Check required at the table” is preferable to a vague status label.
