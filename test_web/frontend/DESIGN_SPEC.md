# 🎨 Design Specification - Hotel Management System v2.0

## Color Palette

### Primary Colors

```
┌─────────────────────────────────────────────────────────┐
│ PRIMARY BROWN                                           │
│ #8B6F47                                                 │
│ RGB: (139, 111, 71)                                     │
│ Usage: Primary buttons, active tabs, headings, icons    │
│ ████████████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ DARK BROWN                                              │
│ #5D4E37                                                 │
│ RGB: (93, 78, 55)                                       │
│ Usage: Navbar, footer, text, borders                    │
│ ███████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ SECONDARY ACCENT                                        │
│ #D4A574                                                 │
│ RGB: (212, 165, 116)                                    │
│ Usage: Borders, secondary buttons, accents              │
│ █████████████░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ LIGHT BEIGE (Background)                                │
│ #F5F1E8                                                 │
│ RGB: (245, 241, 232)                                    │
│ Usage: Page backgrounds, card backgrounds               │
│ ███░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│ WHITE                                                   │
│ #FFFFFF                                                 │
│ RGB: (255, 255, 255)                                    │
│ Usage: Cards, buttons, main backgrounds                 │
│ ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
└─────────────────────────────────────────────────────────┘
```

### Accent Colors

```
Danger: #d63031 (Red) - For delete/logout buttons
Success: (Green when needed) - For confirmations
Info: Brown shades - For information messages
```

## Typography

### Font Family
- Primary: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
- Fallback: Arial, sans-serif

### Font Sizes

| Element | Size | Weight | Usage |
|---------|------|--------|-------|
| H1 | 2.5rem | 600 | Page titles |
| H2 | 2.0rem | 600 | Section headers |
| H3 | 1.5rem | 600 | Card titles |
| H4 | 1.2rem | 600 | Sub-headers |
| Body | 1rem | 400 | Regular text |
| Small | 0.9rem | 400 | Helper text |

### Font Weights
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

## Spacing System

### Margins & Padding
```
xs: 4px
sm: 8px
md: 12px
lg: 16px
xl: 20px
2xl: 30px
3xl: 40px
```

### Usage Examples
- Card padding: 20px
- Section spacing: 40px
- Form input padding: 12px
- Button padding: 10px 20px

## Border Radius

| Component | Radius | Usage |
|-----------|--------|-------|
| Buttons | 8px | Standard buttons |
| Cards | 8px | Content cards |
| Inputs | 6px | Form fields |
| Badges | 20px | Category tags |

## Shadows

### Card Shadow
```css
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
```

### Hover Shadow (Elevated)
```css
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
```

### Modal Shadow
```css
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
```

## Gradients

### Primary Gradient (Headers)
```css
background: linear-gradient(135deg, #8B6F47 0%, #5D4E37 100%);
```

### Hover Gradient (Buttons)
```css
background: linear-gradient(135deg, #8B6F47 0%, #5D4E37 100%);
opacity: 0.9 on hover;
```

## Buttons

### Primary Button
- Background: #8B6F47
- Text: White
- Padding: 10px 20px
- Border Radius: 8px
- Hover: Gradient + Shadow

### Secondary Button
- Background: White
- Border: 2px solid #8B6F47
- Text: #8B6F47
- Padding: 10px 20px
- Hover: Light beige background

### Small Button
- Padding: 8px 12px
- Font Size: 0.85rem

## Forms

### Input Fields
- Border: 2px solid #D4A574
- Padding: 12px
- Border Radius: 6px
- Focus: Border #8B6F47, shadow 0 0 0 3px rgba(139,111,71,0.1)

### Labels
- Font Weight: 600
- Color: #5D4E37
- Margin Bottom: 8px

### Error States
- Border Color: #d63031
- Text Color: #d63031
- Background: #ffebee

## Cards

### Standard Card
- Background: White
- Border Radius: 8px
- Padding: 20px
- Shadow: 0 2px 8px rgba(0,0,0,0.1)
- Hover: translateY(-8px), shadow upgrade

### Card Header
- Background: Linear gradient (brown)
- Height: 120px
- Display: Flex, center content

## Navigation

### Navbar
- Background: Linear gradient (dark brown to primary)
- Height: 60px
- Padding: 15px 0
- Position: Sticky, top: 0
- Z-index: 100

### Tab Buttons (Active)
- Background: Linear gradient
- Color: White
- Border: None

### Tab Buttons (Inactive)
- Background: White
- Border: 2px solid #D4A574
- Color: #8B6F47

## Animations

### Transition
- Duration: 0.3s
- Timing: ease

### Fade In
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

### Slide Up
```css
@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
```

### Hover Transform
```css
transform: translateY(-2px);
transition: all 0.3s ease;
```

## Responsive Breakpoints

```
Mobile Small: < 480px
Mobile: 480px - 767px
Tablet: 768px - 1199px
Desktop: 1200px+
Desktop Large: 1920px+
```

### Grid System

| Breakpoint | Columns | Gap |
|------------|---------|-----|
| Mobile | 1 | 15px |
| Tablet | 2-3 | 20px |
| Desktop | 3-4 | 25px |

## Component States

### Button States
- Default: Base styles
- Hover: Shadow + transform
- Active: Highlighted
- Disabled: Opacity 0.6, cursor not-allowed

### Input States
- Default: Border #D4A574
- Focus: Border #8B6F47, shadow glow
- Error: Border #d63031, red text
- Disabled: Gray text, no interaction

### Card States
- Default: Static
- Hover: Elevated (shadow + transform)
- Active: Highlighted border or bg

## Icons

- Provider: Font Awesome 6.4
- Size: 1rem to 3rem (depending on usage)
- Color: Inherits from text color or brown

## Modal Dialog

### Overlay
- Background: rgba(0,0,0,0.5)
- Position: Fixed, full screen
- Z-index: 1000

### Modal Content
- Background: White
- Border Radius: 8px
- Padding: 30px
- Max Width: 500px
- Box Shadow: 0 2px 8px rgba(0,0,0,0.1)

### Close Button
- Position: Absolute top-right
- Background: None
- Border: None
- Cursor: Pointer

## Accessible Design

### Color Contrast
- Brown text on white: 4.5:1 ✓
- White text on brown: 6:1 ✓
- Sufficient for WCAG AA

### Touch Targets
- Minimum: 44x44px
- Buttons: 48x48px (actual size)
- Spacing: 8px between interactive elements

### Semantic HTML
- Use proper heading hierarchy
- Form labels for inputs
- Alt text for images
- ARIA labels where needed

## Consistency Rules

1. **Colors**: Always use defined palette
2. **Spacing**: Use multiples of 4px
3. **Typography**: Follow font size system
4. **Shadows**: Use predefined levels
5. **Border Radius**: Use 6px, 8px, 20px
6. **Animations**: All 0.3s ease
7. **Gradients**: Maintain angle 135deg
8. **Breakpoints**: Mobile-first approach

## Dark Mode (Future)

Reserved for future implementation:
- Invert brightness
- Adjust contrast
- Keep brown/white aesthetic
- Toggle in settings

## Print Styles

When printing:
- Hide navbar/footer
- Remove shadows
- White backgrounds
- Black text
- Remove decorative elements

---

## Usage Examples

### Primary Brown CTA Button
```html
<button class="btn btn-primary">Book Now</button>
```

### Secondary Navigation Tab
```html
<button class="tab-button">Hotels</button>
```

### Form Input
```html
<input class="form-input" type="text" placeholder="...">
```

### Card Component
```html
<div class="card">
  <h3>Title</h3>
  <p>Content</p>
</div>
```

### Modal
```html
<div class="modal-overlay">
  <div class="modal-content">Modal content</div>
</div>
```

---

**Design Version**: 2.0
**Last Updated**: July 25, 2026
**Color Scheme**: Brown & White (#8B6F47 primary)
**Status**: Ready for Implementation ✅
