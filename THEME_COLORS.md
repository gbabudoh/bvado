# Bvado Theme Color Scheme

## Brand Colors

- **Primary Color**: `#80b918` (Green)
- **Secondary Color**: `#adb5bd` (Gray)

## Color Usage

### Primary Color (#80b918)
Used for:
- Buttons and CTAs
- Links and hover states
- Active states
- Brand elements (banner, region switcher)
- Accent highlights

### Secondary Color (#adb5bd)
Used for:
- Borders and dividers
- Subtle backgrounds
- Disabled states
- Secondary text

## Tailwind CSS Classes

The theme colors are available as Tailwind utility classes:

### Primary Color Classes
- `bg-primary` - Primary background (#80b918)
- `text-primary` - Primary text color
- `border-primary` - Primary border color
- `bg-primary-50` through `bg-primary-900` - Primary color shades
- `hover:bg-primary-600` - Darker primary on hover

### Secondary Color Classes
- `bg-secondary` - Secondary background (#adb5bd)
- `text-secondary` - Secondary text color
- `border-secondary` - Secondary border color
- `bg-secondary-50` through `bg-secondary-900` - Secondary color shades

## Color Palette

### Primary Green Shades
- `primary-50`: #f0f9e8 (lightest)
- `primary-100`: #daf2c4
- `primary-200`: #c0ea9c
- `primary-300`: #a6e274
- `primary-400`: #8dd84c
- `primary-500`: #80b918 (base)
- `primary-600`: #6a9a14
- `primary-700`: #547b10
- `primary-800`: #3e5c0c
- `primary-900`: #283d08 (darkest)

### Secondary Gray Shades
- `secondary-50`: #f8f9fa (lightest)
- `secondary-100`: #e9ecef
- `secondary-200`: #dee2e6
- `secondary-300`: #ced4da
- `secondary-400`: #adb5bd (base)
- `secondary-500`: #6c757d
- `secondary-600`: #495057
- `secondary-700`: #343a40
- `secondary-800`: #212529
- `secondary-900`: #0d1117 (darkest)

## Usage Examples

```tsx
// Primary button
<button className="bg-primary text-white hover:bg-primary-600">
  Click Me
</button>

// Primary link
<Link className="text-primary hover:text-primary-700">
  Learn More
</Link>

// Secondary background
<div className="bg-secondary-100">
  Content
</div>

// Gradient banner
<div className="bg-gradient-to-r from-primary-600 to-primary-400">
  Banner
</div>
```

## Updated Components

All components have been updated to use the Bvado theme:
- ✅ Header navigation links
- ✅ Footer links
- ✅ Buttons (checkout, add to cart)
- ✅ Region switcher
- ✅ Region banner
- ✅ Product cards
- ✅ Admin dashboard
- ✅ Banner slider

## Customization

To change colors, update `app/globals.css`:
1. Modify `--bvado-primary` and `--bvado-secondary` CSS variables
2. The color palette will automatically adjust
3. Restart the dev server to see changes

