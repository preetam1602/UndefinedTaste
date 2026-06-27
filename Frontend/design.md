# UndefinedTaste — Design Document

## Brand Identity

**Restaurant Name:** UndefinedTaste  
**Tagline:** *Where Taste Has No Definition*  
**Concept:** A modern dining experience where bold flavors, carefully crafted dishes, and a refined ambience come together to create unforgettable moments.

---

## Aesthetic Direction

**Theme:** Dark Luxury / Refined Modern  
**Tone:** Sophisticated, bold, intimate — a high-end restaurant that feels exclusive yet welcoming.  
**Mood:** Deep navy darkness, warm food photography contrast, clean geometric navigation.

---

## Color Palette

| Role              | Color Value        | Usage                             |
|-------------------|--------------------|-----------------------------------|
| Background        | `#0d0f1e`          | Primary page background           |
| Surface / Cards   | `#151828`          | Nav pill, card backgrounds        |
| Primary Text      | `#ffffff`          | Headings, nav links               |
| Secondary Text    | `#a0a8c3`          | Body copy, subtitles              |
| Accent (Teal)     | `#1a6b72`          | CTA button fill, hover states     |
| Border / Outline  | `rgba(255,255,255,0.2)` | Ghost button border          |
| Highlight         | `#2eb8c2`          | Hover accents, interactive glow   |

---

## Typography

| Element        | Font                        | Weight | Size         |
|----------------|-----------------------------|--------|--------------|
| Logo / Brand   | `Playfair Display`          | 700    | 1.6rem       |
| Hero Headline  | `Playfair Display`          | 900    | clamp(3rem, 6vw, 5.5rem) |
| Body / Tagline | `DM Sans`                   | 400    | 1.05rem      |
| Nav Links      | `DM Sans`                   | 500    | 0.95rem      |
| Buttons        | `DM Sans`                   | 600    | 0.9rem       |

**Font Source:** Google Fonts  
**Rationale:** Playfair Display adds elegance and editorial weight; DM Sans provides clean legibility for UI elements.

---

## Layout & Composition

### Navigation
- Full-width header: logo left-aligned, pill-shaped nav container right-aligned
- Nav pill has a slightly elevated surface color (`#151828`) with border-radius of `50px`
- Nav links spaced evenly inside the pill — no underlines, subtle hover glow

### Hero Section
- **Two-column layout:** text left (40%), food image right (55%)
- Asymmetric: image is taller and visually dominant, breaking into negative space
- Image has a large `border-radius` (20px) and a subtle drop shadow for depth
- CTA buttons sit below the tagline — one filled (primary), one outlined (ghost)

### Spacing System
- Base unit: `8px`
- Section padding: `80px` vertical, `100px` horizontal (desktop)
- Component gap: `24px` standard, `48px` between major elements

---

## Components

### Primary Button — "Explore Our Menu"
- Background: `#1a6b72`
- Text: `#ffffff`
- Border-radius: `50px` (pill)
- Padding: `14px 28px`
- Hover: lighten background, subtle scale transform

### Ghost Button — "Make a Reservation"
- Background: `transparent`
- Border: `2px solid rgba(255,255,255,0.35)`
- Text: `#ffffff`
- Border-radius: `50px`
- Hover: border brightens, light background fill

### Navigation Pill
- Background: `#151828`
- Border-radius: `50px`
- Padding: `12px 32px`
- Links: `#ffffff`, hover color `#2eb8c2`

---

## Motion & Interactions

- **Page Load:** Hero text fades in with upward slide (staggered: headline → body → buttons)
- **Image Entry:** Food image slides in from the right with fade
- **Button Hover:** Scale `1.03`, slight glow shadow
- **Nav Hover:** Link color transitions smoothly over `0.2s`
- **Scroll (future):** Menu cards fade in as they enter the viewport

---

## Responsive Breakpoints

| Breakpoint   | Behavior                                      |
|--------------|-----------------------------------------------|
| `> 1024px`   | Full two-column hero layout                   |
| `768–1024px` | Narrower columns, reduced font sizes          |
| `< 768px`    | Single column, image stacks below text        |
| `< 480px`    | Full-width buttons, compact nav (hamburger)   |

---

## Page Structure

```
<header>          — Logo + Navigation Pill
<main>
  <section#hero>  — Two-column: Headline + CTA | Food Image
  <section#about> — (planned) Story & ambience
  <section#menu>  — (planned) Featured dishes grid
  <section#contact> — (planned) Reservation form + location
<footer>          — Links, social, copyright
```

---

## Assets & Media

- **Hero Image:** Top-down flat-lay of Indian cuisine (curries, samosas, naan, rice, spices)
- **Image Style:** Warm-toned, richly styled food photography on ornate blue ceramic
- **Image Treatment:** Slight vignette on edges, `border-radius: 20px`, box-shadow for lift

---

## Future Design Considerations

- Add grain/noise texture overlay on the dark background for depth
- Introduce a warm amber accent (`#c8860a`) for special dish highlights
- Consider a full-screen video loop background on the hero for premium feel
- Animate a subtle parallax on the food image during scroll
- Dark glassmorphism cards for the menu section
