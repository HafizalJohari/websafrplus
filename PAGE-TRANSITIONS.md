# Page Transitions

This document describes the page transition system implemented in the SAFR+ website.

## Overview

The page transition system provides smooth fade effects when users navigate between pages, enhancing the user experience without affecting the existing UI or functionality.

## Components

### PageTransition (`components/page-transition.tsx`)

The main component that wraps page content and provides smooth transitions.

**Features:**
- Smooth fade-in/fade-out animations
- Subtle scale and vertical movement effects
- Optimized performance with `willChange` CSS property
- Custom easing curves for natural motion

**Animation Details:**
- **Duration**: 0.35s for enter, 0.25s for exit
- **Easing**: Custom cubic-bezier curve `[0.4, 0.0, 0.2, 1]`
- **Effects**: Opacity, vertical translation, and subtle scale

### LoadingIndicator (`components/loading-indicator.tsx`)

A subtle loading bar that appears during page transitions.

**Features:**
- Thin progress bar (0.5px height)
- Gradient colors matching the site theme
- Non-intrusive design
- Automatic show/hide based on loading state

## Implementation

### Layout Integration

The page transition system is integrated into the root layout:

```tsx
// app/layout.tsx
<PageWrapper>
  <PageTransition>
    {children}
  </PageTransition>
</PageWrapper>
```

### How It Works

1. **Route Detection**: Uses `usePathname()` to detect route changes
2. **State Management**: Tracks previous and current paths
3. **Animation Trigger**: Triggers animations when pathname changes
4. **Loading State**: Shows loading indicator during transitions
5. **Performance**: Uses `AnimatePresence` for optimized animations

## Customization

### Animation Variants

You can customize the animation by modifying the `pageVariants` object in `page-transition.tsx`:

```tsx
const pageVariants = {
  initial: {
    opacity: 0,
    y: 12,
    scale: 0.99
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: [0.4, 0.0, 0.2, 1]
    }
  },
  exit: {
    opacity: 0,
    y: -12,
    scale: 0.99,
    transition: {
      duration: 0.25,
      ease: [0.4, 0.0, 0.2, 1]
    }
  }
}
```

### Loading Indicator

Customize the loading indicator appearance in `loading-indicator.tsx`:

```tsx
// Change colors, height, or duration
className="h-0.5 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-blue-500/10"
```

## Performance Considerations

- Uses `willChange: 'opacity, transform'` for GPU acceleration
- `AnimatePresence` with `mode="wait"` ensures smooth transitions
- Minimal DOM manipulation during transitions
- Debounced loading state to prevent flickering

## Browser Support

- Requires Framer Motion (already installed)
- Works with all modern browsers
- Gracefully degrades if JavaScript is disabled

## Troubleshooting

### Common Issues

1. **Flickering**: Ensure `AnimatePresence` is properly configured
2. **Performance**: Check for heavy components that might affect animation
3. **Z-index conflicts**: Loading indicator uses `z-[60]`

### Debug Mode

To debug transitions, you can add console logs:

```tsx
useEffect(() => {
  console.log('Route changed:', { previousPath, pathname })
}, [pathname, previousPath])
```

## Future Enhancements

Potential improvements:
- Different transition types for different routes
- Page-specific transition animations
- Reduced motion support for accessibility
- Transition direction based on navigation history 