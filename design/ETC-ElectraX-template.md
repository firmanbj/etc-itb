# ETC Lab — "ElectraX-style" design template

Reference: https://electrax.webflow.io/ (Webflow template "ElectraX", made by Aaron Rudyk, Webflow).
Tokens below were read from the template's own stylesheet (electrax.webflow.shared.css) and from
screenshots, 15 Dec 2026. Only the **style** is borrowed (type scale, spacing, colour logic, card
shapes, motion). No ElectraX images, text, logo or code are copied into the ETC site.

---

## 1. Character

Monochrome, gallery-like, "luxury engineering". Almost no colour: off-white and black surfaces,
grey cards, very large light-weight uppercase display type, a lot of empty space, and photographs
doing the talking (dark, high-contrast product shots). Buttons are thin outlined rectangles or
underlined text links with a ↗ arrow.

For ETC: the flame, rig and CFD photographs become the "product shots"; the colour comes only
from them (orange NH₃ flames, blue CH₄ flames, CFD maps).

---

## 2. Tokens (from the ElectraX stylesheet)

### Neutrals
| Token | ElectraX value | Use |
|---|---|---|
| `--ex-white` | `#ffffff` | page background, sections |
| `--ex-offwhite` | `#f6f6f6` | hero background |
| `--ex-card` | `#f1f1f1` | cards, grey feature boxes |
| `--ex-stroke` | `#d4d4d4` | button borders, dots, dividers |
| `--ex-grey-dark` | `#6f6c67` | captions |
| `--ex-black` | `#010002` | dark "statement" sections, black cards |
| `--ex-text` | `#333333` | headings, body |
| `--ex-text-medium` | `#444444` | paragraphs |
| `--ex-text-light` | `#666666` | labels |
| hover overlay | `#0000001a` | button hover |

### Accent palette (defined in ElectraX but barely used; we use it as ETC theme coding)
| ElectraX token | Value | ETC research theme |
|---|---|---|
| orange `#d5902c` / light `#f8efe2` | | Non-Carbon Fuel Combustion |
| green `#73992e` / light `#e1e7d6` | | Sustainable Fuels & H₂ |
| blue `#3076ac` / light `#e0e9f0` | | Carbon Mineralization (or keep ETC teal) |
| pink `#b23c8b` / light `#f1e5ed` | | Power System Dynamics |
| red `#ca4949` / light `#f8e2e2` | | alerts only |

ETC option: keep ETC blue `#1565c0` as the single link/active colour (recommended, brand continuity).

### Typography
| Role | ElectraX | ETC proposal |
|---|---|---|
| Display (hero) | Work Sans 300, UPPERCASE, `calc(5rem + 3vh)`, line-height 1.05 | Work Sans 300 uppercase **or** Arimo 400 uppercase (keeps the Arimo rule) |
| Statement text | Inter 300, `calc(1vh + 2.5rem)`, lh 1.25, on black | same |
| H2 | Inter 500, 2.5rem, lh 1.3 | same |
| H3 | 2.25rem / 500 | same |
| H4 | 1.25rem / 600 | same |
| Label (kicker) | 1rem / 500, letter-spacing .04em, `#666` | same, plus the ETC pulsing dot |
| Body | Inter 400, 1.125rem (18px) / 1rem (16px), lh 1.5 | Inter (or Arimo) |
| Nav | Work Sans 400, .9rem, letter-spacing .02em | same |

Responsive steps: display 4rem (≤991px), 3rem (≤767px); H2 2rem → 1.75rem.

### Shape, spacing, layout
- Radius: cards **1.5rem** (1rem on mobile), news/image cards 1rem, buttons **4px**, social icons round.
- Section padding: **8rem** top/bottom (6rem on tablet/mobile).
- Container: max **84rem** (1344px), side padding 2rem (1.5rem on phones).
- Grids: CSS grid, gaps 2.5rem → 2rem → 1.25rem.
- No shadows. Depth comes from grey vs white vs black surfaces and photos.

### Components
- **Nav**: transparent bar over the hero (position absolute), wordmark left, small links, one outlined CTA.
- **Primary button**: transparent, 1.5px `#d4d4d4` border, 4px radius, padding 1rem 1.5rem, Work Sans.
- **Tertiary link**: underlined text + ↗ arrow icon ("Discover the ElectraX ↗").
- **Large feature card**: grey `#f1f1f1`, radius 1.5rem, title top-left in grey, big photo inside.
- **Small card**: image on top, text under; **black variant** with white text.
- **Statement section**: full-width black with a dark photograph, huge light text (~50vw tall).
- **Image carousel**: row of dark photos, radius 1rem, bleeding off the right edge.
- **Feature list**: small icon + H5 + paragraph rows, plus one grey note box.
- **News card**: 4:5 photo card, radius 1rem, date row with 6px grey dot separators.
- **CTA section**: black with photo, text and button bottom-right.
- **Footer**: white, large wordmark, columns of plain links, round grey social buttons.

### Motion
- Text and cards fade/slide in on scroll; hero display text reveals line by line.
- News cards: `transition: transform .5s` (gentle lift/zoom on hover).
- Nav links: opacity transition .3s.

---

## 3. Mapping to the ETC home page

| ETC section now | ElectraX-style version |
|---|---|
| Hero (light gradient, plant drawing, particles) | Off-white hero, **huge uppercase light title** "NON-CARBON FUELS FOR THERMAL POWER", one wide dark flame photo below; particles kept, drifting over the photo |
| Stats row (Helix) | Plain row of large light numbers on white, thin `#d4d4d4` dividers, no cards |
| Six sectors | Grey feature cards (1.5rem radius), one large card with a rig photo + small cards; one black card |
| Photo band | **Statement section**: black, turbine photo, big light sentence |
| Who we are + team photo | Two-column: H2 + text + "Meet the team ↗" link; photo in a rounded grey card |
| Research themes | Image carousel of the four theme photos (dark), title under each |
| Collaboration map | Grey card container, no shadow |
| How we work | Feature list with icons (Question → Publish) + grey note box |
| News | 4:5 photo news cards with dot-separated date/category |
| CTA band | Black CTA section with a flame photo, text bottom-right |
| Footer | White footer, ETC wordmark, link columns |

### ETC elements to keep (standing preference)
1. Pulsing blue dot on labels.
2. Particles in the home hero.
3. Capsule buttons with arrow → **conflicts** with ElectraX's 4px rectangular buttons. Choose one.
4. Cards lifting on hover → ElectraX has no shadows; use a small lift + photo zoom without shadow.

---

## 4. Decisions needed before building
1. **Buttons**: ETC capsules with arrow (keep) or ElectraX thin rectangles?
2. **Display font**: Work Sans 300 uppercase (as ElectraX) or Arimo uppercase (current ETC rule)?
3. **Colour**: monochrome + ETC blue only (recommended), or add the ElectraX accent set as theme colours?
4. **Scope**: start with `index.html` as a trial layer (`electra.css` + `class="electra"`), replacing the Helix layer on that page only.
