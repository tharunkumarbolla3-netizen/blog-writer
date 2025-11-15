# Design Guidelines - Blogging Platform

## Design Approach
**Reference-Based**: This design draws inspiration from modern blogging platforms like Medium and Ghost, with clean typography-focused layouts and card-based post presentations.

## Typography

**Font Families:**
- Primary: Poppins (headings, brand) - weights 400, 600, 700
- Secondary: Inter (body, UI elements) - weights 400, 500, 600
- Tertiary: Playfair Display (editorial headings) - weights 600, 700

**Type Scale:**
- H1: 40px, line-height 1.2
- H2: 28px, line-height 1.3
- Body: 16px, line-height 1.7
- Small: 14px, 12px for copyright/meta

## Color System

**Core Palette:**
- Primary: #3b82f6 (Blue)
- Secondary: #64748b (Slate)
- Accent: #f59e0b (Amber)
- Success: #10b981 (Emerald)
- Warning: #f59e0b (Amber)
- Error: #ef4444 (Red)

**Neutrals:**
- Background: #f8fafc (Light gray)
- Text: #0f172a (Near black)
- Borders: #e2e8f0 (Light gray)
- Muted text: #475569, #64748b

## Layout System

**Spacing Units:** Tailwind-style spacing - primarily use 0.5rem, 1rem, 1.5rem, 2rem, 2.5rem, 3rem increments

**Container Widths:**
- Max content width: 72rem (1152px)
- Article/card grids: Full width with padding
- Form containers: Constrained for readability

**Grid Patterns:**
- Post cards: 3-column grid on desktop, responsive to 2-col and 1-col
- Category filters: Horizontal flex layout with wrapping

## Component Library

**Navigation:**
- Fixed header with white background, subtle shadow
- Logo with icon + text lockup
- Horizontal nav links with hover underlines
- Primary CTA button (blue, rounded)

**Cards:**
- White background with subtle shadow
- Rounded corners (0.5rem)
- Image at top, content below with padding
- Category badge, title, excerpt, metadata row
- Hover state with enhanced shadow

**Forms:**
- Full-width inputs with border and focus ring
- Label above input pattern
- Rich text editor with toolbar
- File upload with image preview
- Radio buttons for visibility settings
- Action buttons aligned right (Cancel, Save Draft, Publish)

**Buttons:**
- Primary: Blue background, white text, rounded, shadow
- Secondary: White/transparent with border
- Sizes: Regular padding 0.5rem 1rem, larger for CTAs
- Icons integrated with text where appropriate

**Toast Notifications:**
- Dialog-based centered overlay
- Icon + title + description layout
- Color-coded by type (success/warning/error)
- Auto-dismiss after 1.8s

**SEO Preview Card:**
- Light gray background
- Shows live title and description preview
- Character limit indicators

## Images

**Homepage Hero:**
- Large decorative illustration/graphic on right side of hero
- Balanced with text content on left
- No specific image provided - use placeholder or abstract illustration

**Post Cards:**
- Featured image at top of each card
- Aspect ratio approximately 16:9
- Placeholder images for demo posts

**Post Creation:**
- Optional featured image upload
- Live preview below upload field
- Supports JPG/PNG formats

## Interactions & States

**Hover States:**
- Nav links: Underline appears
- Buttons: Slight shadow increase
- Cards: Enhanced shadow elevation
- Category filters: Background color change when active

**Active States:**
- Category buttons: Blue border, blue text, light blue background
- Form inputs: Blue focus ring

**Animations:**
- Minimal, purposeful only
- Toast slide-in/fade
- Smooth scroll behavior
- Button hover transitions

## Accessibility

- Semantic HTML structure
- Form labels properly associated
- Focus states clearly visible
- Color contrast meets WCAG standards
- Keyboard navigation supported

## Responsive Behavior

- Desktop-first approach with mobile refinements
- Navigation collapses/adapts on smaller screens
- Post grid: 3-col → 2-col → 1-col
- Form maintains single column throughout
- Hero layout stacks vertically on mobile