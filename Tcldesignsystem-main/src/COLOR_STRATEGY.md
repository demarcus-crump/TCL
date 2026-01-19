# Third Coast Labs Color Strategy

## Core Principle

**The portfolio is 100% monochrome. Products introduce domain accents.**

---

## Portfolio Shell Colors

### Noir Mode (Dark Theme)
```
Background:     #0a0a0a  (--neutral-950)
Surface:        rgba(18, 18, 18, 0.70)
Text Primary:   rgba(255, 255, 255, 0.92)
Text Secondary: rgba(255, 255, 255, 0.66)
Text Tertiary:  rgba(255, 255, 255, 0.46)
Border:         rgba(255, 255, 255, 0.12)
Border Strong:  rgba(255, 255, 255, 0.20)
```

### Paper Mode (Light Theme)
```
Background:     #ffffff  (--neutral-0)
Surface:        rgba(247, 247, 247, 0.70)
Text Primary:   rgba(0, 0, 0, 0.92)
Text Secondary: rgba(0, 0, 0, 0.66)
Text Tertiary:  rgba(0, 0, 0, 0.46)
Border:         rgba(0, 0, 0, 0.12)
Border Strong:  rgba(0, 0, 0, 0.20)
```

### Status Colors (Functional Only)
```
Success: #22c55e  (green - only for status badges)
Warning: #f59e0b  (yellow - only for status badges)
Danger:  #ef4444  (red - only for destructive actions)
```

**Note:** Status colors are **not decorative**. They convey meaning (live/beta/error).

---

## Product Accent Colors

Colors appear **only** when you add products. Each product gets ONE accent color.

### Domain Color Map

| Domain | Color Name | Hex | RGB | Use Case |
|--------|-----------|-----|-----|----------|
| **Exploration / Validation** | Teal | `#2dd4bf` | `45, 212, 191` | Market research, idea validators, creative exploration |
| **Finance / Operations** | Gold | `#d4a574` | `212, 165, 116` | Dashboards, analytics, financial tools, metrics |
| **Health / Performance** | Lime | `#84cc16` | `132, 204, 22` | Fitness apps, health tracking, performance monitoring |
| **Security / Infrastructure** | Cyan | `#06b6d4` | `6, 182, 212` | DevOps tools, monitoring, security, infrastructure |
| **Creator Tools** | Violet | `#8b5cf6` | `139, 92, 246` | Design tools, editors, content creation platforms |

### Where Product Accents Appear

```tsx
<ProductCard
  accent="#2dd4bf"  // ← Product accent color
  // Affects:
  // - Product name (when status="live")
  // - Launch button border
  // - Hover states on card
/>
```

**Accents are isolated to ProductCards** - they don't bleed into the shell.

---

## Visual Hierarchy

### The Stack (Top to Bottom)

```
┌─────────────────────────────────────┐
│  PORTFOLIO SHELL (100% Monochrome)  │
│  - Navigation                       │
│  - Hero section                     │
│  - Section headers                  │
│  - Buttons (white/black)            │
│  - Footer                           │
│  - All UI chrome                    │
└─────────────────────────────────────┘
             ↓ Contains ↓
┌─────────────────────────────────────┐
│  PRODUCT CARDS (Introduce Color)    │
│  - Teal product                     │
│  - Gold product                     │
│  - Violet product                   │
└─────────────────────────────────────┘
```

### Why This Works

1. **Monochrome shell** = Neutral stage, doesn't compete
2. **Colored products** = Stars, immediately visible
3. **Clear separation** = Easy to see what's portfolio vs. product
4. **Scalable** = Can add 10+ products with different colors without clash

---

## Color Usage Rules

### ✅ DO Use Monochrome For:

- Navigation bars
- Hero sections
- Section headers (001, 002, 003)
- Primary/secondary/ghost buttons
- Borders and dividers
- Glass panels
- Footer elements
- TCL Badge
- Theme toggle
- All UI chrome

### ✅ DO Use Product Accents For:

- ProductCard product names (when live)
- ProductCard launch buttons
- ProductCard hover states
- Individual product pages (when you build them)

### ✅ DO Use Status Colors For:

- LIVE badge (green)
- BETA badge (yellow)
- COMING SOON badge (grey)
- Error states (red)
- Success confirmations (green)

### ❌ DON'T Use Colors For:

- Portfolio navigation links
- Portfolio buttons
- Portfolio section decorations
- Footer social links
- Typography accents in hero
- Bullet points in lists (use white/black)

---

## Examples

### Good: Monochrome Shell + Colored Products

```tsx
// Shell (monochrome)
<Button variant="primary">View Products</Button>
// Renders: White button (Noir) or Black button (Paper)

// Product (colored)
<ProductCard accent="#2dd4bf" status="live" />
// Renders: Card with teal accent on name + launch button
```

### Bad: Colored Shell

```tsx
// ❌ Don't do this
<Button style={{ backgroundColor: "#2dd4bf" }}>
  View Products
</Button>
// Adds color to shell, breaks monochrome rule
```

---

## Monochrome Budget

### Portfolio Shell: 100%

```
Total UI elements: 100%
├─ Monochrome:     100% ✅
└─ Colored:        0%
```

### With 3 Products Added: ~95% Monochrome

```
Total page:
├─ Portfolio shell:     90% (monochrome)
├─ Product 1:           3%  (teal accent)
├─ Product 2:           3%  (gold accent)
└─ Product 3:           3%  (violet accent)

Result: 90% monochrome, 10% colored ✅
```

### With 10 Products: ~85% Monochrome

```
Total page:
├─ Portfolio shell:     85% (monochrome)
└─ Products:            15% (various accents)

Still feels monochrome-first ✅
```

**Target:** 85-95% monochrome across entire page.

---

## Testing Checklist

### Visual Scan Test

Open portfolio in browser and scan visually:

- [ ] Navigation bar → Should be pure monochrome
- [ ] Hero section → Should be pure monochrome
- [ ] Section headers → Should be pure monochrome
- [ ] "View Products" button → Should be white (Noir) or black (Paper)
- [ ] System showcase bullets → Should be white/black, not colored
- [ ] Footer → Should be pure monochrome
- [ ] ProductCards → Should have color ONLY if you added products

**If you see ANY teal/gold/violet outside of ProductCards → something is wrong.**

### Theme Switch Test

Toggle Noir ↔ Paper:

- [ ] All monochrome elements should invert properly
- [ ] Product accents should remain consistent (don't change)
- [ ] No color flash or weird transitions
- [ ] Logo switches correctly

### Product Addition Test

Add a ProductCard with teal accent:

- [ ] Product name shows teal (if status="live")
- [ ] Launch button border is teal
- [ ] Card hover shows teal highlight
- [ ] Rest of portfolio stays monochrome

---

## Migration from Colored Shell

If you already started building with teal buttons, here's how to fix:

### Find and Replace

1. **Buttons:**
   ```tsx
   // Before
   bg-[var(--color-accent)]
   
   // After
   bg-[var(--color-text-primary)]
   ```

2. **Hover States:**
   ```tsx
   // Before
   hover:text-[var(--color-accent)]
   
   // After
   hover:text-[var(--color-text-primary)]
   ```

3. **Decorative Elements:**
   ```tsx
   // Before
   <span className="text-[var(--color-accent)]">—</span>
   
   // After
   <span className="text-[var(--color-text-primary)]">—</span>
   ```

### Check globals.css

```css
/* Should be: */
--color-accent: rgba(255, 255, 255, 0.92);

/* NOT: */
--color-accent: #2dd4bf; /* ❌ Wrong */
```

---

## Philosophy

### Why Pure Monochrome?

1. **Luxury** - High-end brands use restrained color (Apple, Porsche, Tom Ford)
2. **Focus** - Color draws attention; monochrome directs attention to content
3. **Timeless** - Monochrome doesn't go out of style
4. **Scalable** - Works with ANY product color palette
5. **Signature** - Instantly recognizable as Third Coast Labs

### The "Stage" Metaphor

```
Broadway Theater:
- Stage (black, neutral)    ← Portfolio Shell
- Performers (colorful)     ← Your Products
- Spotlights (white)        ← CTAs/Focus

Without neutral stage, performers don't pop.
Without colored performers, stage is empty.

Balance = monochrome stage + vibrant performers.
```

---

## Quick Reference

### CSS Variables to Use

**For Portfolio Shell:**
```css
var(--color-text-primary)     /* White/black text */
var(--color-text-secondary)   /* Medium grey text */
var(--color-text-tertiary)    /* Light grey labels */
var(--color-bg)               /* Background */
var(--color-surface)          /* Cards/panels */
var(--color-border)           /* Borders */
```

**For Products:**
```tsx
accent="#2dd4bf"  /* Teal */
accent="#d4a574"  /* Gold */
accent="#84cc16"  /* Lime */
accent="#06b6d4"  /* Cyan */
accent="#8b5cf6"  /* Violet */
```

---

## Summary

| Element | Colors | Rationale |
|---------|--------|-----------|
| **Portfolio Shell** | Black, White, Grey | Neutral stage for products |
| **Product Cards** | Domain Accents | Introduce color per product |
| **Status Badges** | Green, Yellow, Grey | Functional, not decorative |
| **Overall Page** | 85-95% Monochrome | Monochrome-first aesthetic |

**The portfolio is the stage. Products are the stars. Color is earned, not given.**

---

**Third Coast Labs // Neo-Brutalist Noir Techno-Editorial**  
**Color Strategy v1.0**
