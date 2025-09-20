# AI Bible Study Partner - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Notion's clean, minimalist interface optimized for content consumption and note-taking. This approach prioritizes readability, focus, and seamless interaction between reading and study components.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 220 25% 15% (deep blue-gray for text)
- Background: 0 0% 98% (warm white)
- Panel backgrounds: 0 0% 100% (pure white)
- Borders: 220 15% 90% (subtle gray)
- Accent: 210 100% 50% (blue for interactive elements)

**Dark Mode:**
- Primary: 220 15% 85% (light gray for text)
- Background: 220 25% 8% (dark blue-gray)
- Panel backgrounds: 220 20% 12% (slightly lighter)
- Borders: 220 15% 20% (subtle borders)
- Accent: 210 80% 60% (softer blue)

### Typography
- **Primary Font**: Inter (Google Fonts) for UI elements
- **Scripture Font**: Crimson Text (Google Fonts) for biblical text - serif for enhanced readability
- **Hierarchy**: 
  - Scripture: text-lg leading-relaxed
  - Headings: text-xl font-semibold
  - Body: text-sm leading-normal
  - Captions: text-xs text-muted

### Layout System
**Tailwind Spacing**: Consistent use of 2, 4, 6, and 8 units (p-2, m-4, gap-6, h-8)
- **Grid**: Two-panel layout (50/50 split on desktop, stacked on mobile)
- **Spacing**: Generous whitespace with p-6 for main panels, p-4 for components
- **Margins**: Consistent m-4 between major sections

### Component Library

**Navigation:**
- Clean horizontal navigation with book/chapter dropdowns
- Breadcrumb navigation showing current location
- Minimal borders and subtle hover states

**Scripture Display:**
- Verse cards with subtle borders and hover effects
- Selected verses highlighted with accent color background
- Line numbers in muted text
- Generous line spacing for readability

**Study Panel:**
- Collapsible AI explanation cards with rounded corners
- Chat interface with message bubbles (user: accent color, AI: neutral)
- Note-taking area with Notion-like block editing feel
- Clean form inputs with focus states

**Interactive Elements:**
- Buttons: Minimal style with subtle shadows
- Form inputs: Clean borders with focus accent
- Cards: Subtle elevation with rounded corners
- Loading states: Simple skeleton screens

### Visual Hierarchy
- **Primary focus**: Scripture text should be the hero element
- **Secondary**: AI explanations and study content
- **Tertiary**: Navigation and metadata
- **Consistent contrast ratios**: Minimum 4.5:1 for accessibility

### Responsive Behavior
- **Desktop**: Side-by-side panels (Scripture | Study)
- **Tablet**: Collapsible panels with tab navigation
- **Mobile**: Single column with bottom sheet for study content

### Animations
**Minimal and purposeful:**
- Smooth panel transitions (300ms ease)
- Gentle fade-ins for AI responses
- Subtle hover effects on interactive elements
- No distracting or excessive animations

This design creates a focused, scholarly environment that feels both modern and reverent, optimizing for deep study and contemplation while maintaining excellent usability.