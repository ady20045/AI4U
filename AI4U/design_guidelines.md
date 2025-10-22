# AI4U Design Guidelines

## Design Approach

**Hybrid Strategy**: Combining Linear's bold, modern aesthetic for marketing elements with ChatGPT's clean, functional interface for the dashboard. This balances visual impact with productivity-focused usability.

**Key Principle**: Make complex data science feel accessible and inviting through confident modern design while maintaining clarity and efficiency in the working interface.

---

## Color Palette

### Dark Mode Primary (Default)
- **Background Base**: 220 15% 8% (deep slate)
- **Surface**: 220 15% 12% (elevated panels)
- **Surface Elevated**: 220 15% 16% (cards, modals)
- **Border**: 220 10% 25% (subtle divisions)

### Brand Colors
- **Primary**: 250 100% 65% (vibrant purple-blue for CTAs and accents)
- **Primary Hover**: 250 100% 70%
- **Secondary**: 200 100% 55% (cyan for secondary actions)

### Semantic Colors
- **Success**: 142 71% 45% (file upload complete)
- **Warning**: 38 92% 50% (validation warnings)
- **Error**: 0 84% 60% (security violations)
- **Info**: 217 91% 60% (tips, help text)

### Text Hierarchy
- **Primary Text**: 220 10% 95% (main content)
- **Secondary Text**: 220 8% 65% (labels, metadata)
- **Tertiary Text**: 220 6% 45% (timestamps, hints)

### Gradient Backgrounds
- **Hero Gradient**: From 250 100% 65% to 200 100% 55% (diagonal 135deg)
- **Card Shine**: Subtle overlay from 0 0% 100% at 0% opacity to 10% opacity

---

## Typography

### Font Families
- **Primary**: 'Inter', sans-serif (body, UI elements)
- **Display**: 'Space Grotesk', sans-serif (hero text, large headings)
- **Mono**: 'JetBrains Mono', monospace (code, data cells)

### Type Scale
- **Hero**: text-7xl font-bold (landing page title)
- **H1**: text-4xl font-bold (page headers)
- **H2**: text-2xl font-semibold (section titles)
- **H3**: text-xl font-semibold (card headers)
- **Body Large**: text-base (default reading)
- **Body**: text-sm (UI labels, chat messages)
- **Caption**: text-xs (timestamps, metadata)

---

## Layout System

### Spacing Primitives
**Core units**: 2, 4, 6, 8, 12, 16, 24 (Tailwind scale)
- **Micro spacing**: p-2, gap-2 (tight groups)
- **Standard spacing**: p-4, gap-4, mb-4 (default)
- **Section spacing**: py-8, my-8 (component separation)
- **Page spacing**: py-16, px-8 (page margins)
- **Hero spacing**: py-24 (landing sections)

### Grid System
- **Dashboard**: 20/80 split (sidebar/main) on desktop
- **Landing**: max-w-7xl centered container
- **Feature Grid**: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- **Chat Messages**: max-w-3xl centered in main area

---

## Component Library

### Navigation & Sidebar
- **Sidebar**: Fixed left, h-screen, bg-surface with subtle border-r
- **New Chat Button**: Full-width, primary color, rounded-lg, mb-4
- **Chat List Items**: Hover state with bg-surface-elevated, truncate text, show timestamp on hover
- **User Profile**: Bottom of sidebar, flex layout with avatar + name + logout

### Buttons
- **Primary CTA**: bg-primary, text-white, px-6 py-3, rounded-lg, shadow-lg with glow effect
- **Secondary**: border border-primary/50, text-primary, backdrop-blur
- **Ghost**: text-secondary hover:bg-surface-elevated
- **Icon Buttons**: p-2, rounded-md, hover:bg-surface-elevated

### Forms & Inputs
- **Text Input**: bg-surface-elevated, border border-border, rounded-lg, px-4 py-2.5, focus:ring-2 focus:ring-primary
- **File Upload Zone**: Dashed border (border-dashed border-2 border-border), p-8, rounded-xl, hover:border-primary transition
- **Password Strength**: Progress bar below input, colored segments (red/yellow/green)

### Cards
- **Glassmorphism**: backdrop-blur-xl, bg-surface/60, border border-white/10, rounded-2xl
- **Feature Cards**: p-6, hover:translate-y-[-4px] transition, shadow-xl
- **Chat Message**: p-4, rounded-lg, bg-surface (AI) or bg-primary/10 (user)

### Chat Interface
- **Message Container**: Space-y-4, pb-32 (bottom padding for input)
- **Input Area**: Fixed bottom, bg-background/95, backdrop-blur, border-t, p-4
- **Send Button**: Absolute right-2, rounded-full, bg-primary, p-2.5

### CSV Upload Component
- **Preview Table**: Fixed header, max-h-64, overflow-auto, text-xs font-mono
- **Progress Bar**: h-2, rounded-full, bg-success with animated width
- **Upload Status**: Flex items with icon + filename + size + remove button

### Overlays & Modals
- **Backdrop**: bg-black/60, backdrop-blur-sm
- **Modal**: max-w-lg, bg-surface, rounded-2xl, p-6, shadow-2xl
- **Toast Notifications**: Top-right, slide-in animation, auto-dismiss after 4s

---

## Visual Effects & Animations

### Landing Page Animations
- **3D Hero Text**: Framer Motion with scale + rotate3d, perspective-1000
- **Floating Shapes**: Random gentle movement using animate loop, opacity pulse
- **Scroll Reveals**: Fade in + slide up (y: 40 to 0) on scroll into view
- **Feature Cards**: Stagger children by 100ms, hover scale-105

### Dashboard Interactions
- **Page Transition**: Fade (opacity 0 to 1) in 200ms
- **Chat Message Appear**: Slide from bottom (y: 20) + fade, duration 150ms
- **Sidebar Toggle**: Slide transform (-100% to 0) in 300ms ease-out
- **Loading States**: Skeleton pulse animation, shimmer effect on cards

### Micro-interactions
- **Button Hover**: Slight scale (1.02), brightness increase, shadow spread
- **Input Focus**: Ring animation, border color transition in 150ms
- **File Drop**: Border color pulse when dragover
- **Success Feedback**: Checkmark icon with bounce animation

### Performance Notes
- Use `will-change` sparingly
- Prefer transform/opacity animations (GPU accelerated)
- Limit simultaneous animations to 3-4 elements
- Disable animations on prefers-reduced-motion

---

## Landing Page Structure

### Hero Section (100vh)
- **Background**: Gradient overlay + floating geometric shapes (10-15 shapes, varying sizes)
- **Content**: Centered, z-10
  - 3D animated "AI4U" logo/text with glow effect
  - Tagline: text-2xl text-secondary mb-4
  - Description: max-w-2xl text-lg text-tertiary mb-8
  - CTA: Large primary button with arrow icon

### Features Section (py-24)
- **4-Column Grid** on desktop, 2 on tablet, 1 on mobile
- **Each Card**: Icon (text-4xl mb-4), Title (text-xl font-semibold mb-2), Description (text-sm text-secondary)
- Glassmorphism effect with hover 3D tilt

### How It Works Section (py-24)
- **3 Steps**: Numbered circles with connecting lines
- Upload → Analyze → Insights flow
- Screenshots or animated mockups

### Trust Section (py-16)
- **Security Badges**: Grid of security features (encrypted, validated, private)
- **Stats**: "10MB max files", "100K row support", "Enterprise-grade security"

### Final CTA (py-24)
- Centered, gradient background
- "Start Analyzing Your Data Today" heading
- Primary CTA button + "No credit card required" subtext

---

## Images

### Hero Section
- **Large Background Image**: Abstract data visualization or 3D geometric pattern, overlay with gradient (opacity 20-30%)
- Alternatively: Animated gradient mesh or particle system (WebGL/Canvas)

### Features Section
- **Icons Only**: Use Heroicons for feature cards (ChartBarIcon, SparklesIcon, TrendingUpIcon, LockClosedIcon)

### How It Works
- **Product Screenshots**: 3 images showing CSV upload interface, chat interaction, and results visualization
- Style: Rounded corners (rounded-xl), shadow-2xl, subtle border

### Trust/Security Section
- **Badge Icons**: Shield, lock, checkmark graphics
- Use SVG icons, not photos

---

## Dashboard Layout Specifications

### Sidebar (w-80, fixed)
- **New Chat**: Sticky top, mb-4
- **Chat History**: Scrollable area (overflow-y-auto, h-[calc(100vh-200px)])
- **Each Item**: p-3, rounded-lg, hover:bg-surface-elevated, flex justify-between
- **User Section**: Absolute bottom, p-4, border-t

### Main Chat Area (flex-1)
- **Welcome State**: Centered content with sample prompts in grid
- **Active Chat**: Messages from top, input at bottom
- **Message Width**: max-w-3xl mx-auto for readability
- **Spacing**: px-6 py-4 between messages

### CSV Upload Flow
1. Button in input area opens modal
2. Modal shows drag-drop zone
3. After selection: Preview table (first 10 rows)
4. Validate button triggers security check
5. Success: Table confirmed, ready to chat
6. Error: Red toast with specific violation

---

## Accessibility & Polish

- **Focus Indicators**: 2px ring in primary color, offset by 2px
- **Keyboard Navigation**: Tab order follows visual hierarchy, escape closes modals
- **Screen Reader**: Proper ARIA labels on all interactive elements
- **Color Contrast**: All text meets WCAG AA (4.5:1 minimum)
- **Loading States**: Always show loading indicator for async actions (min 300ms display)
- **Empty States**: Friendly illustrations with helpful next-step text
- **Error Messages**: Specific, actionable (not just "Error occurred")