# How to Add Products to Your TCL Portfolio

## Quick Start (2 Minutes)

### Step 1: Open App.tsx

Find the Products section (search for `id="products"`), around line 110.

### Step 2: Replace Placeholder Card

Replace this:

```tsx
<ProductCard
  index="002.1"
  name="[Product Name]"
  description="AI-powered validation engine for market research and competitor analysis"
  accent="#2dd4bf"
  status="coming-soon"
/>
```

With your real product:

```tsx
<ProductCard
  index="002.1"
  name="MarketMind"
  description="AI-powered market research in 60 seconds. Analyze competitors, validate ideas, export insights."
  accent="#2dd4bf"
  status="live"
  href="https://marketmind.app"
/>
```

### Step 3: Done!

Your product is now live in the portfolio.

---

## Product Card Options

```typescript
<ProductCard
  index="002.1"              // Required: Section index (002.1, 002.2, etc.)
  name="Product Name"        // Required: Product name
  description="Short desc"   // Required: 1-2 sentence description
  accent="#2dd4bf"          // Required: Accent color (see guide below)
  status="live"             // Optional: "live" | "beta" | "coming-soon" (default: "coming-soon")
  href="https://..."        // Optional: Link (only shows if status="live")
/>
```

---

## Choosing the Right Accent Color

Each product should have ONE accent color based on its domain:

| Domain | Color Name | Hex Code | When to Use |
|--------|-----------|----------|-------------|
| **Exploration / Validation** | Teal | `#2dd4bf` | Market research, idea validators, creative exploration tools |
| **Finance / Operations** | Gold | `#d4a574` | Dashboards, analytics, financial tools, business metrics |
| **Health / Performance** | Lime | `#84cc16` | Fitness apps, health tracking, performance monitoring |
| **Security / Infrastructure** | Cyan | `#06b6d4` | DevOps tools, monitoring, security, infrastructure |
| **Creator Tools** | Violet | `#8b5cf6` | Design tools, editors, content creation platforms |

**Example:**
- Product = "Competitor Analysis Tool" → Domain = Exploration → Accent = `#2dd4bf` (Teal)
- Product = "Revenue Dashboard" → Domain = Finance → Accent = `#d4a574` (Gold)

---

## Product Status Guide

### Status: `live`
**When to use:** Product is publicly accessible  
**Shows:** Green "LIVE" badge + "Launch →" button  
**Requires:** `href` prop with product URL

```tsx
<ProductCard
  status="live"
  href="https://yourproduct.com"
  // ... other props
/>
```

### Status: `beta`
**When to use:** Product in private/limited beta  
**Shows:** Yellow "BETA" badge + "Request Access" button (disabled)  
**Note:** Button is non-functional (update with real beta signup later)

```tsx
<ProductCard
  status="beta"
  // href not needed
/>
```

### Status: `coming-soon`
**When to use:** Product in development  
**Shows:** Gray "COMING SOON" badge, no button  
**Default:** If you don't specify status, this is used

```tsx
<ProductCard
  status="coming-soon"
  // or just omit status prop
/>
```

---

## Index Numbering System

Products are numbered hierarchically:

```
002      = Products Section
002.1    = First product
002.2    = Second product
002.3    = Third product
...
```

**Rules:**
- Always start at `002.1` (002 is the section, .1 is first product)
- Increment by 1 for each new product (002.2, 002.3, 002.4...)
- Keep sequential order (don't skip numbers)

---

## Description Writing Guide

Keep descriptions **1-2 sentences, max 20 words**.

### ✅ Good Examples:

```
"AI-powered market research in 60 seconds. Analyze competitors, validate ideas, export insights."

"Real-time analytics dashboard with automated reporting and team collaboration."

"Design system builder for React. Export production-ready components in seconds."
```

### ❌ Bad Examples:

```
"This is a really cool tool that helps you do market research using AI and machine learning to analyze your competitors and their strategies across multiple channels and platforms..."
// Too long, too detailed

"Market research tool"
// Too vague, no value prop

"The best AI-powered validation engine for startups"
// Marketing fluff, no specifics
```

### Formula:
**[What it does] + [Key benefit] + [Optional: How]**

Examples:
- "AI competitor analysis. Get insights in 60 seconds. No manual research."
- "Automated A/B testing for landing pages. Boost conversions by 40%."
- "Design-to-code tool. Ship React components 10x faster."

---

## Full Example: Adding 3 Products

```tsx
{/* In App.tsx, Products section */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  
  {/* Product 1: Live */}
  <ProductCard
    index="002.1"
    name="MarketMind"
    description="AI-powered market research in 60 seconds. Analyze competitors, validate ideas, export insights."
    accent="#2dd4bf"
    status="live"
    href="https://marketmind.app"
  />

  {/* Product 2: Beta */}
  <ProductCard
    index="002.2"
    name="RevenueFlow"
    description="Real-time revenue analytics with automated reporting and forecasting."
    accent="#d4a574"
    status="beta"
  />

  {/* Product 3: Coming Soon */}
  <ProductCard
    index="002.3"
    name="DesignKit"
    description="Design system builder. Export production-ready React components."
    accent="#8b5cf6"
    status="coming-soon"
  />

</div>
```

---

## Advanced: Customizing Product Cards

### Change Status Badge Colors

Edit `/components/ProductCard.tsx`, find `statusConfig`:

```typescript
const statusConfig = {
  live: { label: "LIVE", color: "var(--color-success)" },
  beta: { label: "BETA", color: "var(--color-warning)" },
  "coming-soon": { label: "COMING SOON", color: "var(--color-text-tertiary)" },
};
```

### Add New Status

```typescript
const statusConfig = {
  // ... existing statuses
  "in-development": { label: "IN DEV", color: "#06b6d4" },
};
```

Then use it:

```tsx
<ProductCard status="in-development" />
```

---

## System Compliance Tips

### ✅ Do This:
- Use one accent color per product
- Keep descriptions under 20 words
- Use sequential index numbers (002.1, 002.2, 002.3)
- Match accent to product domain
- Update status as product evolves (coming-soon → beta → live)

### ❌ Don't Do This:
- Use multiple accent colors on one card
- Write long descriptions (breaks visual rhythm)
- Skip index numbers (002.1, 002.3 ← missing 002.2)
- Use accent colors randomly
- Hardcode "launch" URLs in code (use href prop)

---

## Quick Reference: Product Template

Copy-paste this template:

```tsx
<ProductCard
  index="002.X"
  name="Product Name"
  description="What it does. Key benefit in 1-2 sentences."
  accent="#2dd4bf"
  status="coming-soon"
  // href="https://..." (add when live)
/>
```

Replace:
- `002.X` → Sequential number (002.1, 002.2, etc.)
- `Product Name` → Your product name
- `description` → 1-2 sentence value prop
- `accent` → Color from domain table
- `status` → "live" | "beta" | "coming-soon"
- `href` → Uncomment and add URL when live

---

## Troubleshooting

**Q: Product card shows wrong color**  
A: Check that `accent` prop matches hex code exactly (include `#`)

**Q: "Launch" button doesn't appear**  
A: Ensure `status="live"` AND `href="..."` are both set

**Q: Card looks broken on mobile**  
A: Grid is responsive, should stack. Check browser console for errors.

**Q: Index number doesn't show**  
A: Verify `index` prop is a string: `index="002.1"` not `index={2.1}`

**Q: Description is cut off**  
A: Keep under 20 words. Break into 2 sentences if needed.

---

**That's it! You're ready to showcase your products.**

When in doubt, follow the examples. Maintain the signature aesthetic:
- Monochrome-first (cards are neutral)
- Single accent per product
- Clean, concise descriptions
- Clear status communication
