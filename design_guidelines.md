# Design Guidelines: Visual Poetry Generator

## Design Approach
**Reference-Based Approach**: Drawing inspiration from creative tools like Figma, Notion, and Adobe Creative Suite, emphasizing intuitive controls and creative expression. The design balances artistic freedom with functional clarity.

## Core Design Elements

### Color Palette
**Primary Colors**: 
- Light mode: 240 15% 20% (deep slate)
- Dark mode: 240 15% 90% (light slate)

**Background Colors**:
- Light mode: 45 25% 97% (warm white)
- Dark mode: 240 15% 8% (deep charcoal)

**Accent Colors**: 280 70% 65% (creative purple) for interactive elements and focus states

### Typography
- **Primary**: Inter (Google Fonts) for UI elements and controls
- **Poetry Display**: Georgia for traditional layouts, JetBrains Mono for experimental forms
- Sizes: text-sm for controls, text-base for content, text-lg for headings

### Layout System
**Spacing Units**: Consistent use of Tailwind units 2, 4, 8, and 12 (p-2, m-4, gap-8, etc.)
- Compact spacing (2-4) for form controls
- Medium spacing (8) for section separation
- Large spacing (12) for major layout divisions

### Component Library

**Navigation & Controls**:
- Clean header with minimal branding
- Slider controls with visual feedback and value indicators
- Toggle buttons for layout modes (traditional ↔ experimental)
- Modal overlay with backdrop blur for settings access

**Form Elements**:
- Dynamic input fields that adapt to poem structure
- Visual indicators showing poem flow/arrangement
- Responsive text areas that grow with content
- Clear visual hierarchy between stanzas/sections

**Layout Visualization**:
- Real-time preview showing poem structure
- Grid guides for alignment assistance
- Subtle visual cues for experimental layouts (curves, angles)
- Print preview mode with clean typography

**Interactive Elements**:
- Range sliders with custom styling and gradient fills
- Random generation button with creative icon
- Print/export controls with clear labeling
- Modal controls for layout customization

### Visual Treatment
**Minimalist Aesthetic**: Clean, distraction-free interface that puts focus on the poetry creation process. Subtle gradients (280 70% 85% to 260 60% 90%) for header backgrounds and control panels.

**Creative Freedom Zones**: The poem layout area uses more experimental visual treatments - curved text paths, scattered arrangements, and organic spacing that responds to the creativity sliders.

**Print Optimization**: Clean, typography-focused print styles that remove UI chrome and emphasize the poem content with professional spacing and hierarchy.

### Key Design Principles
1. **Creative Expression**: Interface adapts from structured to experimental based on user preferences
2. **Immediate Feedback**: Visual changes respond instantly to slider adjustments
3. **Dual Purpose**: Optimized for both digital creation and print output
4. **Intuitive Discovery**: Clear visual cues guide users through layout possibilities
5. **Focus on Content**: UI elements fade into background, emphasizing the poetry itself

### Animations
Minimal and purposeful: smooth transitions on slider changes (300ms ease), gentle fade-ins for modal overlays, and subtle hover states on interactive elements.