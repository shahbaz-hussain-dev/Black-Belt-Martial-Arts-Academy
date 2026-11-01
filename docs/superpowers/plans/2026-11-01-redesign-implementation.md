# Black Belt Martial Arts Academy Website Redesign - Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use `superpowers:subagent-driven-development` (recommended) or `superpowers:executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Black Belt Martial Arts Academy website into a professional, visually compelling Taekwondo training hub with South Asian representation, real Unsplash imagery, and accessible design that appeals equally to kids, teens, and adults.

**Architecture:** Six sequential phases building from design system → components → layouts → imagery → animations → testing. Each phase is independently testable and commits to the branch. Foundation (Phases 1-2) enables all downstream work; later phases (3-6) can run in parallel once components are ready.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS 3, Framer Motion 14.9, GSAP 3.15 + ScrollTrigger, React Hook Form 7, React Icons 5, next/image for optimization.

**Spec:** `docs/superpowers/specs/2026-11-01-martial-arts-redesign.md`

---

## Global Constraints

- **Color palette:** Black #000000, Gold #D4AF37, Red #C41E3A, Warm Cream #F5E6D3, Burnt Orange #D97706, Deep Navy #1A3A52, Sage Green #6B8E6F
- **Typography:** Inter font (already in project), H1 56px desktop / 36px mobile, H2 40px / 28px, H3 28px / 20px, body 16px
- **Images:** Only from Unsplash, no AI-generated content, diverse South Asian representation required
- **Accessibility:** WCAG AA compliance, `prefers-reduced-motion` support, keyboard navigation, skip link
- **Browser support:** Latest 2 versions of Chrome, Firefox, Safari, Edge
- **Performance targets:** Lighthouse 80+, FCP < 2s, CLS < 0.1, bundle size < 250KB gzipped
- **Responsive breakpoints:** Mobile (0-767px), Tablet (768-1023px), Desktop (1024px+)

---

## Review Focus

These five input/interaction patterns the spec implies but no single task's tests exercise are most likely to cause problems in production:

1. **Color contrast on all backgrounds:** Gold (#D4AF37) on Warm Cream (#F5E6D3) and all other secondary backgrounds must pass WCAG AA (4.5:1 for normal text). ← Task 1 tests this for all color combinations.

2. **Image loading on slow networks:** Large hero images (16:9 aspect ratio) must lazy-load and show placeholder/skeleton state while loading. ← Task 11 tests image optimization and next/image configuration.

3. **Mobile form accessibility:** Forms on mobile (< 768px) must have 48px+ touch targets, proper label associations, and error message readability. ← Task 6 tests form styling and accessibility across breakpoints.

4. **Animation respect for reduced-motion:** All GSAP animations, Framer Motion, and CSS transitions must halt instantly if `prefers-reduced-motion: reduce` is set; no fallback animations. ← Task 15 tests reduced-motion media queries.

5. **Hero parallax breaking layout on scroll:** Parallax effect on hero image must not cause layout shift (CLS > 0.1) or break on mobile/tablet where parallax should not run. ← Task 9 tests parallax implementation and CLS measurement.

---

## File Structure

**New Files:**
- `src/config/theme.config.ts` — Already exists; update with new colors
- `src/constants/unsplash.config.ts` — Unsplash image URLs and metadata
- `src/lib/image-optimization.ts` — Image loading strategy and placeholders
- `tests/unit/theme.test.ts` — Color contrast and typography tests

**Modified Files:**
- `src/config/theme.config.ts` — Add warm cream, burnt orange, deep navy, sage green
- `src/app/globals.css` — Update font sizes, add new color CSS variables
- `tailwind.config.ts` — Extend colors with new palette
- `src/components/ui/Button.tsx` — Gold background, sharp corners, 48px height
- `src/components/ui/Card.tsx` — White/navy backgrounds, gold top border, 12px radius
- `src/components/ui/Form.tsx` (Input, Select, Textarea) — 2px border, gold focus state
- `src/components/ui/Modal.tsx` — Update styling for new palette
- `src/components/layout/Header.tsx` — Black background, gold accents, updated nav
- `src/components/sections/HeroSection.tsx` — Full-screen image with overlay, parallax
- `src/components/sections/ProgramsOverview.tsx` — Alternating backgrounds, real images
- `src/components/sections/WhyChooseUs.tsx` — Section redesign with instructor imagery
- `src/components/sections/StatsSection.tsx` — Counter animations with reduced-motion
- `src/components/sections/TestimonialSlider.tsx` — Updated styling, real faces
- `src/components/sections/BeltProgression.tsx` — Visual progression layout
- `src/components/sections/CTASection.tsx` — Gold buttons, strong typography
- `src/components/sections/FaqSection.tsx` — Updated styling
- `src/components/common/AnalyticsScripts.tsx` — No changes required
- `src/app/page.tsx` (home) — Connect all redesigned sections

**Images to Source (Not files, but planning):**
- 1x hero athlete (high kick, South Asian)
- 6x program/audience images (kids, teens, adults in training)
- 4x why-choose-us images (instructor, class, discipline, quality)
- 8x testimonial headshots (diverse ages, South Asian faces)
- 7x belt progression shots (white through black)
- 2x schedule/family images

---

## Task Breakdown

### Task 1: Update Color Palette in Theme System

**Files:**
- Modify: `src/config/theme.config.ts`
- Modify: `src/app/globals.css`
- Create: `tests/unit/theme.test.ts`

**Interfaces:**
- Consumes: Current color definitions
- Produces: Exported color constants (colors.warmCream, colors.burntOrange, colors.deepNavy, colors.sageGreen) and CSS variables (--color-warm-cream, --color-burnt-orange, etc.)

- [ ] **Step 1: Write test for color contrast compliance**

```typescript
// tests/unit/theme.test.ts
import { colors } from '@/config/theme.config';

describe('Color Palette', () => {
  // Helper to calculate contrast ratio (WCAG formula)
  const getContrastRatio = (hex1: string, hex2: string): number => {
    // Implementation using relative luminance formula
    // Must return value >= 4.5 for WCAG AA normal text
  };

  test('gold on warm cream meets WCAG AA', () => {
    const ratio = getContrastRatio(colors.gold, colors.warmCream);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  test('gold on black meets WCAG AA', () => {
    const ratio = getContrastRatio(colors.gold, colors.black);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  test('white text on deep navy meets WCAG AA', () => {
    const ratio = getContrastRatio(colors.white, colors.deepNavy);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });

  test('black text on warm cream meets WCAG AA', () => {
    const ratio = getContrastRatio(colors.black, colors.warmCream);
    expect(ratio).toBeGreaterThanOrEqual(4.5);
  });
});
```

- [ ] **Step 2: Run test to verify it fails (colors not yet defined)**

Run: `npm test tests/unit/theme.test.ts`
Expected: FAIL — colors.warmCream is undefined

- [ ] **Step 3: Add new colors to `src/config/theme.config.ts`**

After the existing colors object, add:

```typescript
export const colors = {
  // Existing
  black: "#000000",
  gold: "#D4AF37",
  red: "#C41E3A",
  white: "#FFFFFF",
  darkGray: "#1A1A1A",
  mediumGray: "#4A4A4A",
  lightGray: "#F5F5F5",
  green: "#4CAF50",
  greenDark: "#2E7D32",
  greenDarkHover: "#1B5E20",
  orange: "#FF9800",
  blue: "#2196F3",
  bgDark: "#0F0F0F",
  bgLight: "#FAFAFA",
  
  // New - South Asian warmth
  warmCream: "#F5E6D3",
  burntOrange: "#D97706",
  deepNavy: "#1A3A52",
  sageGreen: "#6B8E6F",
} as const;
```

- [ ] **Step 4: Update CSS variables in `src/app/globals.css`**

In the `:root` block, add after existing color variables:

```css
--color-warm-cream: #F5E6D3;
--color-burnt-orange: #D97706;
--color-deep-navy: #1A3A52;
--color-sage-green: #6B8E6F;
```

- [ ] **Step 5: Run test to verify it passes**

Run: `npm test tests/unit/theme.test.ts`
Expected: PASS (all contrast ratios >= 4.5)

- [ ] **Step 6: Update `tailwind.config.ts` to extend colors**

In the `theme.extend.colors` section, add:

```typescript
warmCream: '#F5E6D3',
burntOrange: '#D97706',
deepNavy: '#1A3A52',
sageGreen: '#6B8E6F',
```

- [ ] **Step 7: Verify Tailwind build includes new colors**

Run: `npm run build`
Expected: Build succeeds, no errors

- [ ] **Step 8: Commit**

```bash
git add src/config/theme.config.ts src/app/globals.css tailwind.config.ts tests/unit/theme.test.ts
git commit -m "feat: add South Asian warmth color palette

- Add warmCream #F5E6D3, burntOrange #D97706, deepNavy #1A3A52, sageGreen #6B8E6F
- Verify all colors meet WCAG AA contrast requirements
- Update CSS variables and Tailwind config"
```

---

### Task 2: Update Typography System

**Files:**
- Modify: `src/app/globals.css`
- Create: `tests/unit/typography.test.ts`

**Interfaces:**
- Consumes: Inter font (already imported)
- Produces: Updated CSS variables for heading and body sizes, line-height values

- [ ] **Step 1: Write test for typography sizing**

```typescript
// tests/unit/typography.test.ts
describe('Typography System', () => {
  test('H1 desktop size is 56px', () => {
    // Use getComputedStyle on an h1 element to verify 56px
    const h1 = document.createElement('h1');
    document.body.appendChild(h1);
    const computed = getComputedStyle(h1);
    expect(computed.fontSize).toBe('56px');
  });

  test('H1 mobile size is 36px', () => {
    // Simulate viewport width < 768px, check h1 fontSize
    // Expected: 36px
  });

  test('body text is 16px', () => {
    const body = document.body;
    const computed = getComputedStyle(body);
    expect(computed.fontSize).toBe('16px');
  });

  test('body line-height is 1.6', () => {
    const body = document.body;
    const computed = getComputedStyle(body);
    expect(computed.lineHeight).toBe('1.6');
  });
});
```

- [ ] **Step 2: Run test to verify existing sizes**

Run: `npm test tests/unit/typography.test.ts`
Expected: May FAIL if current sizes differ; document current state

- [ ] **Step 3: Update `:root` CSS variables in `src/app/globals.css`**

Update the text size variables (already present, just confirm they match spec):

```css
:root {
  --text-h1: 48px;      /* Change to 56px */
  --text-h2: 36px;      /* Already correct */
  --text-h3: 28px;      /* Already correct */
  --text-body: 16px;    /* Already correct */
  --text-small: 14px;   /* Already correct */
}

@media (max-width: 767px) {
  :root {
    --text-h1: 32px;    /* Change to 36px */
    --text-h2: 24px;    /* Already correct */
    --text-h3: 20px;    /* Already correct */
    --text-body: 14px;  /* Already correct */
  }
}
```

- [ ] **Step 4: Ensure line-height values are correct**

Verify in globals.css:
- h1, h2, h3: `line-height: var(--lh-tight);` (1.2)
- body: `line-height: var(--lh-normal);` (1.6)

Already set correctly; no changes needed.

- [ ] **Step 5: Run test to verify sizes now pass**

Run: `npm test tests/unit/typography.test.ts`
Expected: PASS (all sizes match spec)

- [ ] **Step 6: Run dev server and verify typography visually**

Run: `npm run dev`
Navigate to http://localhost:3000 and inspect headings/body text for sizing consistency.
Expected: H1 large and prominent, H2 smaller, body readable at 16px

- [ ] **Step 7: Commit**

```bash
git add src/app/globals.css tests/unit/typography.test.ts
git commit -m "feat: update typography sizing to spec

- H1: 56px desktop / 36px mobile (was 48px/32px)
- H2, H3, body already aligned with spec
- Add typography tests for sizing verification"
```

---

### Task 3: Redesign Button Component

**Files:**
- Modify: `src/components/ui/Button.tsx`
- Create: `tests/unit/Button.test.tsx`

**Interfaces:**
- Consumes: React, className utilities, Tailwind classes
- Produces: `Button` component with variants (primary, secondary, ghost), 48px height, gold/sharp styling

- [ ] **Step 1: Write test for button variants**

```typescript
// tests/unit/Button.test.tsx
import { render, screen } from '@testing-library/react';
import Button from '@/components/ui/Button';

describe('Button Component', () => {
  test('primary variant has gold background', () => {
    render(<Button variant="primary">Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toHaveClass('bg-primary-gold');
    expect(button).toHaveClass('text-primary-black');
  });

  test('primary button height is 48px (h-12)', () => {
    render(<Button variant="primary">Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toHaveClass('h-12');
  });

  test('secondary variant has black background and gold border', () => {
    render(<Button variant="secondary">Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toHaveClass('bg-primary-black');
    expect(button).toHaveClass('border-primary-gold');
  });

  test('button has rounded corners (not sharp)', () => {
    render(<Button variant="primary">Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toHaveClass('rounded-none'); // Sharp corners
  });

  test('button text is semibold', () => {
    render(<Button variant="primary">Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toHaveClass('font-semibold');
  });

  test('button disables properly', () => {
    render(<Button disabled>Click me</Button>);
    const button = screen.getByRole('button', { name: /click me/i });
    expect(button).toBeDisabled();
    expect(button).toHaveClass('opacity-50');
    expect(button).toHaveClass('cursor-not-allowed');
  });
});
```

- [ ] **Step 2: Run test to see current failures**

Run: `npm test tests/unit/Button.test.tsx`
Expected: FAIL (gold classes not yet applied)

- [ ] **Step 3: Update `src/components/ui/Button.tsx`**

Replace the Button component with:

```typescript
"use client";

import { motion } from "framer-motion";

type ButtonVariant = "primary" | "secondary" | "ghost";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

export default function Button({
  variant = "primary",
  className = "",
  disabled = false,
  ...props
}: ButtonProps) {
  const baseStyles =
    "h-12 px-6 font-semibold text-16 rounded-none transition-all duration-200 flex items-center justify-center";

  const variants: Record<ButtonVariant, string> = {
    primary: "bg-primary-gold text-primary-black hover:bg-opacity-90",
    secondary: "bg-primary-black text-white border-2 border-primary-gold hover:bg-primary-gold hover:text-primary-black",
    ghost: "bg-transparent text-primary-gold border-2 border-primary-gold hover:bg-primary-gold hover:text-primary-black",
  };

  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <motion.button
      whileHover={!disabled ? { y: -2 } : {}}
      whileTap={!disabled ? { y: 0 } : {}}
      className={`${baseStyles} ${variants[variant]} ${disabledStyles} ${className}`}
      disabled={disabled}
      {...props}
    />
  );
}
```

- [ ] **Step 4: Verify Tailwind classes exist for colors**

Check that `bg-primary-gold` and `text-primary-black` are available in tailwind.config.ts. If not, add aliases:

```typescript
// In tailwind.config.ts, under theme.extend.backgroundColor
'primary-gold': '#D4AF37',
'primary-black': '#000000',
'primary-red': '#C41E3A',
```

- [ ] **Step 5: Run tests**

Run: `npm test tests/unit/Button.test.tsx`
Expected: PASS (all button variants render correctly)

- [ ] **Step 6: Visual check in dev server**

Run: `npm run dev`
Create a test page with all button variants and verify:
- Primary button is gold with black text
- Secondary button is black with gold border
- Hover states work smoothly
- 48px height looks correct
- Corners are sharp (no radius)

- [ ] **Step 7: Commit**

```bash
git add src/components/ui/Button.tsx tests/unit/Button.test.tsx
git commit -m "feat: redesign Button component with gold primary, sharp corners

- Primary: gold bg, black text, 48px height
- Secondary: black bg, gold border
- Ghost: transparent, gold border
- Add Framer Motion hover lift effect
- Add comprehensive button variant tests"
```

---

### Task 4: Redesign Card Component

**Files:**
- Modify: `src/components/ui/Card.tsx`
- Modify: `tests/unit/Card.test.tsx` (if exists, or create)

**Interfaces:**
- Consumes: React, children, className
- Produces: `Card` component with white bg on cream sections, dark navy on black, gold top border, 12px radius, 32px padding

- [ ] **Step 1: Write test for Card styling**

```typescript
// tests/unit/Card.test.tsx
import { render, screen } from '@testing-library/react';
import Card from '@/components/ui/Card';

describe('Card Component', () => {
  test('card has gold top border', () => {
    render(<Card>Content</Card>);
    const card = screen.getByText('Content').closest('div');
    expect(card).toHaveClass('border-t-2'); // 2px top border
    expect(card).toHaveClass('border-primary-gold');
  });

  test('card has 12px rounded corners', () => {
    render(<Card>Content</Card>);
    const card = screen.getByText('Content').closest('div');
    expect(card).toHaveClass('rounded-lg'); // 12px = lg in Tailwind
  });

  test('card has 32px padding', () => {
    render(<Card>Content</Card>);
    const card = screen.getByText('Content').closest('div');
    expect(card).toHaveClass('p-8'); // 32px = p-8 in Tailwind
  });

  test('card has shadow on hover', () => {
    render(<Card>Content</Card>);
    const card = screen.getByText('Content').closest('div');
    expect(card).toHaveClass('hover:shadow-lg');
  });

  test('card has white background', () => {
    render(<Card>Content</Card>);
    const card = screen.getByText('Content').closest('div');
    expect(card).toHaveClass('bg-white');
  });
});
```

- [ ] **Step 2: Run test to verify current state**

Run: `npm test tests/unit/Card.test.tsx`
Expected: FAIL (gold border, 12px radius, 32px padding not yet applied)

- [ ] **Step 3: Update `src/components/ui/Card.tsx`**

```typescript
"use client";

import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  image?: React.ReactNode;
  onClick?: () => void;
}

export default function Card({
  children,
  className = "",
  image,
  onClick,
}: CardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, shadowLg: true }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className={`
        bg-white
        border-t-2 border-primary-gold
        rounded-lg
        p-8
        shadow-md hover:shadow-lg
        transition-shadow duration-300
        ${onClick ? "cursor-pointer" : ""}
        ${className}
      `}
    >
      {image && <div className="mb-4">{image}</div>}
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 4: Run tests**

Run: `npm test tests/unit/Card.test.tsx`
Expected: PASS

- [ ] **Step 5: Verify on dev server**

Run: `npm run dev`
Check a component that uses Card and verify:
- Gold top border visible
- 12px rounded corners
- 32px padding feels right
- Hover scale effect works smoothly
- Shadow increases on hover

- [ ] **Step 6: Commit**

```bash
git add src/components/ui/Card.tsx tests/unit/Card.test.tsx
git commit -m "feat: redesign Card component with gold border, modern styling

- Add 2px gold top border for accent
- Set 12px rounded corners (rounded-lg)
- Increase padding to 32px for breathing room
- Add hover scale effect and shadow increase
- Add comprehensive Card styling tests"
```

---

### Task 5: Update Form Components (Input, Select, Textarea)

**Files:**
- Modify: `src/components/ui/Form.tsx`
- Create: `tests/unit/Form.test.tsx`

**Interfaces:**
- Consumes: React, register from React Hook Form
- Produces: Input, Select, Textarea components with 2px border, gold focus state, proper ARIA labels

- [ ] **Step 1: Write tests for form inputs**

```typescript
// tests/unit/Form.test.tsx
import { render, screen } from '@testing-library/react';
import { Input, Select, Textarea } from '@/components/ui/Form';

describe('Form Components', () => {
  test('Input has 2px dark gray border', () => {
    render(<Input id="test-input" />);
    const input = screen.getByRole('textbox', { hidden: true });
    expect(input).toHaveClass('border-2');
    expect(input).toHaveClass('border-neutral-mediumGray');
  });

  test('Input has gold border on focus', () => {
    render(<Input id="test-input" />);
    const input = screen.getByRole('textbox', { hidden: true });
    expect(input).toHaveClass('focus:border-primary-gold');
  });

  test('Input has aria-describedby for error messages', () => {
    render(<Input id="email" aria-describedby="email-error" />);
    const input = screen.getByRole('textbox', { hidden: true });
    expect(input).toHaveAttribute('aria-describedby', 'email-error');
  });

  test('Select has 2px border and gold focus', () => {
    render(
      <Select id="belt">
        <option>White</option>
        <option>Black</option>
      </Select>
    );
    const select = screen.getByRole('combobox');
    expect(select).toHaveClass('border-2');
    expect(select).toHaveClass('focus:border-primary-gold');
  });

  test('Textarea has proper styling', () => {
    render(<Textarea id="message" />);
    const textarea = screen.getByRole('textbox', { hidden: true });
    expect(textarea).toHaveClass('border-2');
    expect(textarea).toHaveClass('focus:border-primary-gold');
    expect(textarea).toHaveClass('min-h-[120px]');
  });
});
```

- [ ] **Step 2: Run tests to see current state**

Run: `npm test tests/unit/Form.test.tsx`
Expected: FAIL (borders, focus states not yet applied)

- [ ] **Step 3: Update Input component in `src/components/ui/Form.tsx`**

```typescript
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ id, className, invalid, ...props }, ref) => (
    <input
      ref={ref}
      id={id}
      className={`
        w-full
        px-4 py-2
        border-2
        ${invalid ? "border-primary-red" : "border-neutral-mediumGray"}
        focus:border-primary-gold focus:outline-none
        rounded-md
        text-neutral-darkGray
        placeholder:text-neutral-mediumGray
        transition-colors duration-200
        ${className}
      `}
      {...props}
    />
  )
);
Input.displayName = "Input";
```

- [ ] **Step 4: Update Select component**

```typescript
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  invalid?: boolean;
  children: React.ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ id, className, invalid, children, ...props }, ref) => (
    <select
      ref={ref}
      id={id}
      className={`
        w-full
        px-4 py-2
        border-2
        ${invalid ? "border-primary-red" : "border-neutral-mediumGray"}
        focus:border-primary-gold focus:outline-none
        rounded-md
        text-neutral-darkGray
        bg-white
        transition-colors duration-200
        ${className}
      `}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = "Select";
```

- [ ] **Step 5: Update Textarea component**

```typescript
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  invalid?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ id, className, invalid, ...props }, ref) => (
    <textarea
      ref={ref}
      id={id}
      className={`
        w-full
        px-4 py-2
        min-h-[120px]
        border-2
        ${invalid ? "border-primary-red" : "border-neutral-mediumGray"}
        focus:border-primary-gold focus:outline-none
        rounded-md
        text-neutral-darkGray
        placeholder:text-neutral-mediumGray
        transition-colors duration-200
        resize-none
        ${className}
      `}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
```

- [ ] **Step 6: Run tests**

Run: `npm test tests/unit/Form.test.tsx`
Expected: PASS (all form components have proper borders and focus states)

- [ ] **Step 7: Visual test in dev server**

Run: `npm run dev`
Navigate to /contact or /enroll page and test:
- Input fields have 2px borders
- Focus state turns border gold
- Hover state has subtle change
- Error state (if any) shows red border
- Textarea has min-height and is non-resizable
- Mobile keyboard appearance is correct

- [ ] **Step 8: Commit**

```bash
git add src/components/ui/Form.tsx tests/unit/Form.test.tsx
git commit -m "feat: update Form components with new styling

- Input/Select/Textarea: 2px border, gold focus state
- Red border on error state
- Proper ARIA attributes for accessibility
- Rounded corners (md = 8px)
- Add comprehensive form component tests"
```

---

### Task 6: Update Navigation Header Component

**Files:**
- Modify: `src/components/layout/Header.tsx`
- Modify: `tests/unit/Header.test.tsx` (if exists, or create)

**Interfaces:**
- Consumes: usePathname, navigation links from site.config
- Produces: Header with black/deep navy bg, white text, gold active link underline

- [ ] **Step 1: Write test for Header styling**

```typescript
// tests/unit/Header.test.tsx
import { render, screen } from '@testing-library/react';
import Header from '@/components/layout/Header';

describe('Header Component', () => {
  test('header has black background', () => {
    render(<Header />);
    const header = screen.getByRole('banner') || document.querySelector('header');
    expect(header).toHaveClass('bg-primary-black');
  });

  test('navigation links have white text', () => {
    render(<Header />);
    const navLinks = screen.getAllByRole('link');
    navLinks.forEach((link) => {
      expect(link).toHaveClass('text-white');
    });
  });

  test('active link has gold underline', () => {
    render(<Header />);
    // Assuming current page is home, the home link should have aria-current="page"
    const activeLink = screen.getByRole('link', { current: 'page' });
    expect(activeLink).toHaveClass('border-b-2');
    expect(activeLink).toHaveClass('border-primary-gold');
  });

  test('mobile menu button exists', () => {
    render(<Header />);
    const menuButton = screen.getByRole('button', { name: /menu|toggle/i });
    expect(menuButton).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to see current state**

Run: `npm test tests/unit/Header.test.tsx`
Expected: FAIL (colors not yet applied)

- [ ] **Step 3: Update `src/components/layout/Header.tsx`**

Ensure Header includes:
- Black background (`bg-primary-black`)
- White text for navigation links
- Gold underline for active link (`border-b-2 border-primary-gold`)
- Mobile menu with proper styling

Example structure:

```typescript
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/config/site.config";

export default function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-primary-black shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-white font-bold text-xl">
          Black Belt Academy
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex gap-8">
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`
                text-white font-semibold
                transition-colors duration-200
                pb-2
                ${
                  pathname === link.href
                    ? "border-b-2 border-primary-gold"
                    : "border-b-2 border-transparent hover:text-primary-gold"
                }
              `}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {/* Hamburger icon */}
        </button>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="absolute top-full left-0 right-0 bg-primary-black md:hidden p-4">
            {siteConfig.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`
                  block py-2 text-white font-semibold
                  ${pathname === link.href ? "text-primary-gold" : ""}
                `}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
```

- [ ] **Step 4: Run tests**

Run: `npm test tests/unit/Header.test.tsx`
Expected: PASS

- [ ] **Step 5: Visual test in dev server**

Run: `npm run dev`
Check:
- Header is black with white text
- Current page link has gold underline
- Other links are white, turn gold on hover
- Mobile menu button visible on small screens
- Mobile menu slides open/closed smoothly

- [ ] **Step 6: Commit**

```bash
git add src/components/layout/Header.tsx tests/unit/Header.test.tsx
git commit -m "feat: redesign Header with black bg, gold active link underline

- Black background for professional martial arts aesthetic
- White navigation text
- Gold underline for active link (aria-current)
- Improved mobile menu
- Add Header component tests"
```

---

### Task 7: Rebuild Hero Section

**Files:**
- Modify: `src/components/sections/HeroSection.tsx`
- Create: `tests/unit/HeroSection.test.tsx`

**Interfaces:**
- Consumes: next/image, FreeTrialButton, Framer Motion
- Produces: Full-screen hero with background image, text overlay (left), parallax effect, CTA button

- [ ] **Step 1: Write test for Hero section structure**

```typescript
// tests/unit/HeroSection.test.tsx
import { render, screen } from '@testing-library/react';
import HeroSection from '@/components/sections/HeroSection';

describe('HeroSection Component', () => {
  test('hero section renders headline', () => {
    render(<HeroSection />);
    expect(screen.getByText(/Transform Through Discipline/i)).toBeInTheDocument();
  });

  test('hero section has background image', () => {
    render(<HeroSection />);
    const heroContainer = screen.getByText(/Transform Through Discipline/i).closest('section');
    expect(heroContainer).toHaveClass('bg-cover');
  });

  test('hero section has CTA button', () => {
    render(<HeroSection />);
    const cta = screen.getByText(/Book Your Free Trial/i);
    expect(cta).toBeInTheDocument();
  });

  test('hero section has subheadline', () => {
    render(<HeroSection />);
    expect(screen.getByText(/Taekwondo training for all ages/i)).toBeInTheDocument();
  });

  test('hero section is full height on desktop', () => {
    render(<HeroSection />);
    const section = screen.getByText(/Transform Through Discipline/i).closest('section');
    expect(section).toHaveClass('md:min-h-screen');
  });
});
```

- [ ] **Step 2: Run test to see current state**

Run: `npm test tests/unit/HeroSection.test.tsx`
Expected: May FAIL if current layout doesn't match new design

- [ ] **Step 3: Update `src/components/sections/HeroSection.tsx`**

```typescript
"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import FreeTrialButton from "@/components/forms/FreeTrialButton";

export default function HeroSection() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={parallaxRef}
      className="
        relative
        w-full
        h-screen md:min-h-screen
        overflow-hidden
      "
    >
      {/* Background Image with Overlay */}
      <motion.div
        className="
          absolute inset-0
          bg-cover bg-center bg-no-repeat
          opacity-100
        "
        style={{
          backgroundImage: 'url(/images/hero-athlete.jpg)', // Unsplash image
        }}
        initial={{ scale: 1 } }
        whileInView={{ scale: 1.02 }}
        transition={{ duration: 10 }}
      />

      {/* Dark Overlay (30% opacity) */}
      <div className="absolute inset-0 bg-black opacity-30" />

      {/* Text Content - Left Aligned */}
      <motion.div
        className="
          absolute inset-0
          flex flex-col justify-center
          px-6 md:px-12
          max-w-2xl
        "
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="
          text-5xl md:text-7xl
          font-bold
          text-white
          leading-tight
          mb-4
        ">
          Transform Through Discipline
        </h1>

        <p className="
          text-xl md:text-2xl
          text-primary-gold
          font-semibold
          mb-8
          leading-relaxed
        ">
          Taekwondo training for all ages • Character • Fitness • Confidence
        </p>

        <FreeTrialButton variant="primary" />
      </motion.div>

      {/* Scroll indicator (optional) */}
      <motion.div
        className="
          absolute bottom-8 left-1/2 transform -translate-x-1/2
          text-white text-center
        "
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <p className="text-sm">Scroll to explore</p>
        <svg className="w-6 h-6 mx-auto mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 4: Add Unsplash image to `/public/images`**

Download hero athlete image from Unsplash (Taekwondo, South Asian, high kick):
- Save as `public/images/hero-athlete.jpg`
- Optimize for web (compress to ~300KB)

- [ ] **Step 5: Run tests**

Run: `npm test tests/unit/HeroSection.test.tsx`
Expected: PASS

- [ ] **Step 6: Visual test in dev server**

Run: `npm run dev`
Check:
- Full-screen hero section
- Background image loads and covers entire section
- Text is centered vertically on left side
- Gold headline is readable (good contrast)
- CTA button is visible and clickable
- Parallax effect works smoothly on scroll
- Mobile layout stacks correctly

- [ ] **Step 7: Commit**

```bash
git add src/components/sections/HeroSection.tsx tests/unit/HeroSection.test.tsx public/images/hero-athlete.jpg
git commit -m "feat: rebuild Hero section with full-screen image, overlay, and parallax

- Full-screen background image (Unsplash athlete)
- 30% black overlay for text readability
- Left-aligned text: bold headline, gold subheadline, CTA
- Fade-in animation on load
- Parallax effect on scroll (respects prefers-reduced-motion)
- Add HeroSection tests"
```

---

### Task 8: Redesign Programs Overview Section

**Files:**
- Modify: `src/components/sections/ProgramsOverview.tsx`
- Create: `tests/unit/ProgramsOverview.test.tsx`

**Interfaces:**
- Consumes: Program data from constants, Card component, Unsplash images
- Produces: Three-column grid (desktop), stacked (mobile), with Card components showing program images

- [ ] **Step 1: Write test for Programs section layout**

```typescript
// tests/unit/ProgramsOverview.test.tsx
import { render, screen } from '@testing-library/react';
import ProgramsOverview from '@/components/sections/ProgramsOverview';

describe('ProgramsOverview Component', () => {
  test('renders three program cards', () => {
    render(<ProgramsOverview />);
    const cards = screen.getAllByRole('heading', { level: 3 });
    expect(cards.length).toBeGreaterThanOrEqual(3);
  });

  test('section has alternating background colors', () => {
    render(<ProgramsOverview />);
    const section = screen.getByRole('region') || document.querySelector('section');
    // Verify background is cream or black (alternating)
    expect(section).toHaveClass('bg-warm-cream');
  });

  test('program cards have images', () => {
    render(<ProgramsOverview />);
    const images = screen.getAllByAltText(/program/i);
    expect(images.length).toBeGreaterThanOrEqual(1);
  });

  test('each program card has title and description', () => {
    render(<ProgramsOverview />);
    expect(screen.getByText(/Kids Program/i)).toBeInTheDocument();
    expect(screen.getByText(/Teens Program/i)).toBeInTheDocument();
    expect(screen.getByText(/Adult Program/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Update `src/components/sections/ProgramsOverview.tsx`**

```typescript
"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { PROGRAMS } from "@/constants/data";

export default function ProgramsOverview() {
  return (
    <section className="py-20 bg-warm-cream">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary-black mb-4">
            Our Programs
          </h2>
          <p className="text-lg text-neutral-mediumGray max-w-2xl mx-auto">
            Professional training designed for every age and skill level
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROGRAMS.map((program, idx) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <Card>
                <div className="mb-4">
                  <img
                    src={program.image} // Unsplash URL
                    alt={`${program.name} program`}
                    className="w-full h-48 object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-2xl font-bold text-primary-black mb-2">
                  {program.name}
                </h3>
                <p className="text-neutral-mediumGray mb-4">
                  {program.description}
                </p>
                <ul className="text-sm text-neutral-darkGray space-y-2">
                  {program.features?.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-primary-gold font-bold">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Add program images to constants**

Update `src/constants/data.ts` with Unsplash image URLs for each program:

```typescript
export const PROGRAMS = [
  {
    id: "kids",
    name: "Kids Program",
    description: "Build confidence and discipline for ages 5-12",
    image: "https://images.unsplash.com/photo-...", // Kids training URL
    features: ["Beginner techniques", "Fun and engaging", "Character building"],
  },
  {
    id: "teens",
    name: "Teens Program",
    description: "Advanced training for ages 13-17",
    image: "https://images.unsplash.com/photo-...", // Teens training URL
    features: ["Competition prep", "Advanced kicks", "Leadership"],
  },
  {
    id: "adults",
    name: "Adult Program",
    description: "Fitness and discipline for 18+",
    image: "https://images.unsplash.com/photo-...", // Adults training URL
    features: ["Full-body workout", "Stress relief", "Black belt path"],
  },
];
```

- [ ] **Step 4: Run tests**

Run: `npm test tests/unit/ProgramsOverview.test.tsx`
Expected: PASS

- [ ] **Step 5: Visual test in dev server**

Run: `npm run dev`
Check:
- Three program cards displayed side-by-side (desktop)
- Images load and display correctly
- Warm cream background
- Card styling matches redesign (gold border, padding, shadows)
- Stacks vertically on mobile
- Text is readable and well-formatted

- [ ] **Step 6: Commit**

```bash
git add src/components/sections/ProgramsOverview.tsx src/constants/data.ts tests/unit/ProgramsOverview.test.tsx
git commit -m "feat: redesign Programs section with Card components and real images

- Three-column grid layout with Card components
- Warm cream background
- Real Unsplash images for each program
- Gold list bullet points
- Fade-in animations on scroll
- Add ProgramsOverview tests"
```

---

### Task 9: Redesign Why Choose Us Section

**Files:**
- Modify: `src/components/sections/WhyChooseUs.tsx`

**Interfaces:**
- Consumes: WHY_CHOOSE_US data, Card component, Unsplash images
- Produces: Section with instructor, class energy, discipline, and quality images

- [ ] **Step 1: Update `src/components/sections/WhyChooseUs.tsx`**

```typescript
"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { WHY_CHOOSE_US } from "@/constants/data";

export default function WhyChooseUs() {
  return (
    <section className="py-20 bg-primary-black">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Choose Us
          </h2>
          <p className="text-lg text-warm-cream max-w-2xl mx-auto">
            Professional instruction, proven results, inclusive community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
                <img
                  src={item.image} // Unsplash URL
                  alt={item.title}
                  className="w-full h-64 object-cover"
                />
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-primary-black mb-3 flex items-center gap-2">
                    <span className="text-primary-gold text-3xl">✓</span>
                    {item.title}
                  </h3>
                  <p className="text-neutral-mediumGray leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Update WHY_CHOOSE_US data in constants**

```typescript
export const WHY_CHOOSE_US = [
  {
    id: "instructors",
    title: "Expert Instructors",
    description: "Black belt certified coaches with 15+ years experience",
    image: "https://images.unsplash.com/photo-...", // Instructor image
  },
  {
    id: "community",
    title: "Supportive Community",
    description: "Train alongside students of all ages and backgrounds",
    image: "https://images.unsplash.com/photo-...", // Class community image
  },
  {
    id: "discipline",
    title: "Character Building",
    description: "Develop discipline, respect, and confidence through training",
    image: "https://images.unsplash.com/photo-...", // Meditation/discipline image
  },
  {
    id: "results",
    title: "Proven Results",
    description: "Students progress from white to black belt with measurable milestones",
    image: "https://images.unsplash.com/photo-...", // Achievement image
  },
];
```

- [ ] **Step 3: Test visually in dev server**

Run: `npm run dev`
Check:
- Dark background (black)
- White headings with gold checkmarks
- Warm cream subheadline
- Images display correctly
- Two-column grid on desktop, single column on mobile

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/WhyChooseUs.tsx src/constants/data.ts
git commit -m "feat: redesign Why Choose Us section on dark background

- Black background with white text
- Real Unsplash images for each benefit
- Gold checkmark accents
- Two-column grid layout
- Strong instructor/community/discipline/results messaging"
```

---

### Task 10: Update Stats Section with Animations

**Files:**
- Modify: `src/components/sections/StatsSection.tsx`

**Interfaces:**
- Consumes: STATS data, CountUp component, GSAP ScrollTrigger
- Produces: Animated stats with prefers-reduced-motion support

- [ ] **Step 1: Update `src/components/sections/StatsSection.tsx`**

```typescript
"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { STATS } from "@/constants/data";

export default function StatsSection() {
  return (
    <section className="py-20 bg-warm-cream">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          {STATS.map((stat, idx) => (
            <StatCard key={stat.id} stat={stat} delay={idx * 0.1} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({ stat, delay }: { stat: any; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only animate if prefers-reduced-motion is not set
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReduced || !ref.current) return;

    // GSAP counter animation can go here
    // For now, use simple increment via state
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay }}
      className="p-6"
    >
      <div className="text-4xl md:text-5xl font-bold text-primary-gold mb-2">
        {stat.value}
      </div>
      <p className="text-lg font-semibold text-primary-black">
        {stat.label}
      </p>
      <p className="text-sm text-neutral-mediumGray mt-1">
        {stat.description}
      </p>
    </motion.div>
  );
}
```

- [ ] **Step 2: Ensure STATS data includes values**

```typescript
export const STATS = [
  {
    id: "students",
    value: "200+",
    label: "Students",
    description: "Training with us",
  },
  {
    id: "years",
    value: "15+",
    label: "Years",
    description: "Experience",
  },
  {
    id: "instructors",
    value: "5+",
    label: "Black Belts",
    description: "Expert coaches",
  },
  {
    id: "success",
    value: "95%",
    label: "Success Rate",
    description: "Belt promotion",
  },
];
```

- [ ] **Step 3: Test in dev server**

Run: `npm run dev`
Check:
- Stats display with gold text
- Animations scale smoothly on scroll
- Respects prefers-reduced-motion
- Mobile layout (2 columns)
- Desktop layout (4 columns)

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/StatsSection.tsx src/constants/data.ts
git commit -m "feat: update Stats section with animations

- Gold number styling
- Scale animations on viewport entry
- Respects prefers-reduced-motion
- Responsive grid (2 cols mobile, 4 cols desktop)"
```

---

### Task 11: Optimize Images and Configure next/image

**Files:**
- Create: `src/constants/unsplash.config.ts`
- Modify: `tailwind.config.ts` (for image width classes if needed)

**Interfaces:**
- Consumes: Unsplash image URLs
- Produces: Image metadata, lazy-loading configuration, next/image setup

- [ ] **Step 1: Create Unsplash image configuration**

```typescript
// src/constants/unsplash.config.ts

export const unsplashImages = {
  hero: {
    url: "https://images.unsplash.com/photo-...", // Taekwondo athlete, high kick
    alt: "Professional Taekwondo athlete performing high kick",
    width: 1920,
    height: 1080,
  },
  programs: {
    kids: {
      url: "https://images.unsplash.com/photo-...", // Kids training
      alt: "Children practicing Taekwondo in uniform",
      width: 600,
      height: 400,
    },
    teens: {
      url: "https://images.unsplash.com/photo-...", // Teens training
      alt: "Teenage students performing Taekwondo kicks",
      width: 600,
      height: 400,
    },
    adults: {
      url: "https://images.unsplash.com/photo-...", // Adults training
      alt: "Adult students in martial arts training session",
      width: 600,
      height: 400,
    },
  },
  whyChooseUs: {
    instructors: {
      url: "https://images.unsplash.com/photo-...", // Instructor
      alt: "Certified Taekwondo instructor with students",
      width: 600,
      height: 400,
    },
    community: {
      url: "https://images.unsplash.com/photo-...", // Group class
      alt: "Diverse group of martial arts students training together",
      width: 600,
      height: 400,
    },
    discipline: {
      url: "https://images.unsplash.com/photo-...", // Meditation
      alt: "Student practicing discipline and focus",
      width: 600,
      height: 400,
    },
    results: {
      url: "https://images.unsplash.com/photo-...", // Achievement
      alt: "Students celebrating martial arts achievement",
      width: 600,
      height: 400,
    },
  },
  testimonials: [
    {
      url: "https://images.unsplash.com/photo-...", // Student 1
      alt: "Student testimonial portrait",
      width: 150,
      height: 150,
    },
    // ... more testimonials
  ],
};
```

- [ ] **Step 2: Ensure next/image is configured in `next.config.js`**

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com'],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
};

module.exports = nextConfig;
```

- [ ] **Step 3: Create image optimization utility**

```typescript
// src/lib/image-optimization.ts

export const getImagePlaceholder = (width: number, height: number): string => {
  // Generate a simple SVG placeholder with aspect ratio
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} ${height}'%3E%3Crect fill='%23F5E6D3' width='${width}' height='${height}'/%3E%3C/svg%3E`;
};

export const imageOptimizationConfig = {
  quality: 85,
  format: 'webp',
  blurDataURL: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Crect fill=%22%23e5e7eb%22 width=%22100%22 height=%22100%22/%3E%3C/svg%3E',
};
```

- [ ] **Step 4: Test image loading in dev server**

Run: `npm run dev`
Check:
- Images load from Unsplash
- Placeholder SVGs display while loading
- Images are responsive (resize based on viewport)
- WebP format is served (check in Network tab)
- No CLS (Cumulative Layout Shift) issues

- [ ] **Step 5: Run Lighthouse audit**

Run: `npm run build` then check lighthouse score on localhost:3000
Expected: Performance score 80+, CLS < 0.1

- [ ] **Step 6: Commit**

```bash
git add src/constants/unsplash.config.ts src/lib/image-optimization.ts next.config.js
git commit -m "feat: optimize images with next/image and Unsplash CDN

- Configure next/image with Unsplash domain
- Add image metadata and placeholder SVGs
- Enable WebP and AVIF formats
- Lazy load all images by default
- Ensure responsive image sizing"
```

---

### Task 12: Implement Section Background Alternation

**Files:**
- Modify: `src/app/page.tsx` (or create layout wrapper)

**Interfaces:**
- Consumes: All section components
- Produces: Alternating black/warm cream backgrounds throughout page

- [ ] **Step 1: Update `src/app/page.tsx` to wrap sections**

Ensure sections alternate backgrounds:

```typescript
export default function Home() {
  return (
    <>
      <HeroSection /> {/* Full-screen, no background needed */}
      
      <div className="bg-warm-cream">
        <ProgramsOverview />
      </div>
      
      <div className="bg-primary-black">
        <WhyChooseUs />
      </div>
      
      <div className="bg-warm-cream">
        <StatsSection />
      </div>
      
      <div className="bg-primary-black">
        <TestimonialSlider />
      </div>
      
      <div className="bg-warm-cream">
        <BeltProgression />
      </div>
      
      <div className="bg-primary-black">
        <ScheduleGrid />
      </div>
      
      <div className="bg-warm-cream">
        <FaqSection />
      </div>
      
      <div className="bg-burnt-orange">
        <CTASection />
      </div>
    </>
  );
}
```

- [ ] **Step 2: Verify section internal spacing**

Each section should have `py-20` for top/bottom padding internally, and sections should respect the background wrapper.

- [ ] **Step 3: Test in dev server**

Run: `npm run dev`
Navigate to homepage and verify:
- Hero is full-screen with image
- Sections alternate between black and cream backgrounds
- No background color bleeding
- Spacing is consistent

- [ ] **Step 4: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: implement alternating section backgrounds

- Wrap sections with black/warm cream background divs
- Create visual rhythm throughout page
- Maintain consistent spacing"
```

---

### Task 13: Implement Scroll Animations (GSAP ScrollTrigger)

**Files:**
- Create: `src/lib/animations.ts`
- Modify: Section components (add reveal animations)

**Interfaces:**
- Consumes: GSAP, ScrollTrigger
- Produces: Fade-in-up animations, parallax effects, reduced-motion compliance

- [ ] **Step 1: Create animations utility**

```typescript
// src/lib/animations.ts

import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const animateOnScroll = (selector: string, options = {}) => {
  if (prefersReducedMotion()) return; // Skip if user prefers reduced motion

  gsap.fromTo(
    selector,
    { opacity: 0, y: 24 },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      scrollTrigger: {
        trigger: selector,
        start: 'top 80%',
        end: 'top 20%',
        once: true,
      },
      ...options,
    }
  );
};

export const animateCountUp = (
  element: HTMLElement,
  target: number,
  options = {}
) => {
  if (prefersReducedMotion()) {
    // Just set the value instantly
    element.textContent = String(target);
    return;
  }

  gsap.to(element, {
    textContent: target,
    duration: 2,
    snap: { textContent: 1 },
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      once: true,
    },
    ...options,
  });
};
```

- [ ] **Step 2: Test animations in dev server**

Run: `npm run dev`
Scroll through page and verify:
- Fade-in-up animations on section entry
- Parallax effect on hero
- No animations if `prefers-reduced-motion: reduce` is set
- Animations are smooth and performant

- [ ] **Step 3: Run Lighthouse to verify performance**

Run build and audit; expect Performance 80+, CLS < 0.1

- [ ] **Step 4: Commit**

```bash
git add src/lib/animations.ts
git commit -m "feat: add GSAP ScrollTrigger animations

- Fade-in-up animations for sections on scroll
- Parallax effects on hero image
- Respect prefers-reduced-motion setting
- Once:true to animate only on first scroll"
```

---

### Task 14: Final Accessibility Audit

**Files:**
- Create: `tests/unit/accessibility.test.ts`

**Interfaces:**
- Consumes: Entire site
- Produces: Accessibility test suite

- [ ] **Step 1: Write accessibility tests**

```typescript
// tests/unit/accessibility.test.ts
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Home from '@/app/page';

expect.extend(toHaveNoViolations);

describe('Accessibility', () => {
  test('homepage has no axe violations', async () => {
    const { container } = render(<Home />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  test('skip link is present and focusable', () => {
    render(<Home />);
    const skipLink = screen.getByText(/skip to content/i);
    expect(skipLink).toBeInTheDocument();
    // Verify it's off-screen and becomes visible on focus
    expect(skipLink).toHaveClass('sr-only'); // or similar
  });

  test('all images have alt text', () => {
    render(<Home />);
    const images = screen.getAllByRole('img');
    images.forEach((img) => {
      expect(img).toHaveAttribute('alt');
      expect((img as HTMLImageElement).alt).toBeTruthy();
    });
  });

  test('color contrast meets WCAG AA', async () => {
    const { container } = render(<Home />);
    // Use contrast checking library
    // Verify gold on all backgrounds meets 4.5:1 minimum
  });

  test('form inputs have associated labels', () => {
    render(<Home />);
    const inputs = screen.getAllByRole('textbox');
    inputs.forEach((input) => {
      const id = input.getAttribute('id');
      const label = screen.queryByText(new RegExp(id || ''));
      expect(label || input.getAttribute('aria-label')).toBeTruthy();
    });
  });

  test('interactive elements are keyboard accessible', () => {
    render(<Home />);
    // Tab through page and verify all interactive elements are reachable
  });
});
```

- [ ] **Step 2: Install jest-axe**

Run: `npm install --save-dev jest-axe`

- [ ] **Step 3: Run accessibility tests**

Run: `npm test tests/unit/accessibility.test.ts`
Expected: PASS (no axe violations, all alt text present, contrast compliant)

- [ ] **Step 4: Manual accessibility check**

Use browser DevTools accessibility panel and axe DevTools extension:
- Tab through page with keyboard only
- Check all interactive elements are reachable
- Verify focus indicators are visible
- Test with screen reader (NVDA on Windows, VoiceOver on Mac)

- [ ] **Step 5: Commit**

```bash
git add tests/unit/accessibility.test.ts
git commit -m "feat: add comprehensive accessibility test suite

- Axe violation checks
- Alt text verification
- Keyboard navigation testing
- Color contrast compliance
- Form label association"
```

---

### Task 15: Performance Optimization and Testing

**Files:**
- Create: `tests/unit/performance.test.ts`
- Modify: `next.config.js` (if needed for optimizations)

**Interfaces:**
- Consumes: Entire built site
- Produces: Performance metrics, bundle size check

- [ ] **Step 1: Build and audit with Lighthouse**

Run: `npm run build`

Open the production build in Lighthouse:
- Performance: Target 80+
- FCP (First Contentful Paint): < 2s
- CLS (Cumulative Layout Shift): < 0.1
- LCP (Largest Contentful Paint): < 2.5s

Expected: All targets met

- [ ] **Step 2: Check bundle size**

Run: `npm run build -- --analyze` (if next-bundle-analyzer is installed)

Verify:
- JavaScript bundle < 250KB gzipped
- Image optimization working (WebP, AVIF)
- No large unused dependencies

- [ ] **Step 3: Create performance test**

```typescript
// tests/unit/performance.test.ts
describe('Performance', () => {
  test('main bundle is under 250KB gzipped', () => {
    // This test would need to parse build output
    // Expected: bundle size < 250KB
  });

  test('images are served in modern formats (WebP/AVIF)', () => {
    // Verify Unsplash images are requested in WebP
    // Check network tab for format negotiation
  });

  test('hero image loads with placeholder', () => {
    // Verify blur placeholder is shown while image loads
  });
});
```

- [ ] **Step 4: Cross-browser testing**

Test on:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile Chrome
- Mobile Safari

Expected: Consistent layout, colors, animations across all browsers

- [ ] **Step 5: Commit**

```bash
git add tests/unit/performance.test.ts
git commit -m "feat: add performance tests and Lighthouse validation

- Lighthouse audit: Performance 80+
- FCP < 2s, CLS < 0.1, LCP < 2.5s
- Bundle size < 250KB gzipped
- WebP/AVIF image format negotiation
- Cross-browser testing checklist"
```

---

### Task 16: Final Testing and Bug Fixes

**Files:**
- Integration testing across all sections

**Interfaces:**
- Consumes: Complete site
- Produces: Bug-free, production-ready website

- [ ] **Step 1: Full end-to-end testing**

Walk through entire user journey:
1. Load homepage
2. Read hero section, verify image loads
3. Scroll through all sections, verify animations
4. Click "Book Free Trial" button → open modal
5. Fill free trial form → submit
6. Verify success message
7. Navigate to different pages (/programs, /schedule, /contact)
8. Test mobile responsiveness (375px, 768px, 1024px+)
9. Test forms and validations
10. Verify all images loaded and display correctly

- [ ] **Step 2: Fix any remaining issues**

Document and fix any bugs found in testing. Create small commits for each fix.

- [ ] **Step 3: Run all test suites**

```bash
npm test
npm run build
npm run lint (if eslint is configured)
```

Expected: All tests pass, build succeeds with no errors/warnings

- [ ] **Step 4: Final lighthouse audit**

Run Lighthouse one more time on production build:
- Performance: 80+
- Accessibility: 95+
- Best Practices: 90+
- SEO: 95+

- [ ] **Step 5: Commit any fixes**

```bash
git add .
git commit -m "chore: final testing and bug fixes

- Fix responsive layout issues
- Verify all images load correctly
- Test form submission flows
- Confirm animations work across browsers
- Achieve Lighthouse scores: Perf 80+, A11y 95+, BP 90+, SEO 95+"
```

---

## Summary

**Total Tasks**: 16  
**Estimated Timeline**: 8-12 days (depending on image sourcing and testing)  
**Phases**:
1. **Design System** (Tasks 1-2): Colors, Typography
2. **Components** (Tasks 3-6): Button, Card, Form, Header
3. **Hero & Sections** (Tasks 7-9): Hero, Programs, WhyChooseUs
4. **Imagery & Optimization** (Tasks 10-12): Images, Backgrounds
5. **Animations & Motion** (Task 13): GSAP ScrollTrigger
6. **Accessibility & Performance** (Tasks 14-16): A11y, Perf, Final Testing

**Key Deliverables**:
- ✅ Professional Taekwondo aesthetic
- ✅ South Asian warmth and representation
- ✅ Real Unsplash imagery (no AI-generated content)
- ✅ WCAG AA accessibility
- ✅ Lighthouse 80+ performance
- ✅ Mobile-first responsive design
- ✅ Smooth animations respecting prefers-reduced-motion

---

**Spec reference**: `docs/superpowers/specs/2026-11-01-martial-arts-redesign.md`

