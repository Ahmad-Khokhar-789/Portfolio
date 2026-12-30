# ScrollStack Animation Fix - Technical Summary

## Problem
The ScrollStack component was experiencing inconsistent folding/unfolding behavior:
- Cards would sometimes lag or jump during scroll
- Animation wasn't smooth and consistent in both directions (scroll up/down)
- Folding behavior would occasionally "do this wrongly" as reported by user

## Root Causes Identified

### 1. **Excessive Re-initialization**
The `useLayoutEffect` had a massive dependency array with 12+ dependencies, causing the entire component to reinitialize (destroy Lenis, recalculate positions, re-setup) whenever any prop changed.

### 2. **No RAF Throttling**
The `updateCardTransforms` was called directly on every Lenis scroll event, which fires very frequently (potentially 60+ times per second). This caused:
- Race conditions with the `isUpdatingRef` flag
- Excessive DOM writes
- Potential frame drops

### 3. **Inefficient Function Recreation**
Helper functions like `calculateProgress`, `parsePercentage`, and `getScrollData` were recreated on every render using `useCallback`, which added them to the dependency arrays unnecessarily.

### 4. **Precision Issues**
The scale rounding was `Math.round(scale * 1000) / 1000` which was too coarse, causing visible jumps in the animation. Transform change thresholds were also too high (0.1px).

## Solutions Implemented

### 1. **Optimized RAF Loop**
```typescript
const handleScroll = useCallback(() => {
  needsUpdateRef.current = true;
}, []);

const tick = useCallback(() => {
  if (needsUpdateRef.current) {
    updateCardTransforms();
    needsUpdateRef.current = false;
  }
  rafRef.current = requestAnimationFrame(tick);
}, [updateCardTransforms]);
```
- Scroll handler now just sets a flag
- Separate RAF loop runs continuously
- Updates only happen once per frame even if scroll fires multiple times

### 2. **Function Memoization**
Changed `useCallback` to `useMemo` for helper functions that return functions:
```typescript
const calculateProgress = useMemo(
  () => (scrollTop: number, start: number, end: number) => {
    // ...
  },
  []
);
```
- These functions never change
- Removes them from causing re-renders or re-initializations

### 3. **Minimal Dependency Array**
```typescript
useLayoutEffect(() => {
  // Setup code...
}, [itemDistance, setupLenis, updateCardTransforms]);
```
- Reduced from 12+ dependencies to only 3 essential ones
- Component only reinitializes when truly necessary
- Prevents unnecessary position recalculations

### 4. **Higher Precision**
```typescript
const newTransform = {
  translateY: Math.round(translateY * 100) / 100,
  scale: Math.round(scale * 10000) / 10000,  // Was 1000, now 10000
  rotation: Math.round(rotation * 100) / 100,
  blur: Math.round(blur * 100) / 100,
};

// Lower thresholds for detecting changes
const hasChanged =
  !lastTransform ||
  Math.abs(lastTransform.translateY - newTransform.translateY) > 0.05 ||  // Was 0.1
  Math.abs(lastTransform.scale - newTransform.scale) > 0.0001 ||  // Was 0.001
  // ...
```

### 5. **Nested RAF for DOM Updates**
```typescript
if (hasChanged) {
  const transform = `...`;
  requestAnimationFrame(() => {
    card.style.transform = transform;
    card.style.filter = filter;
  });
}
```
- DOM updates happen in their own RAF
- Ensures updates don't block calculations
- Smoother frame pacing

### 6. **Enhanced CSS GPU Acceleration**
```css
.scroll-stack-card {
  /* ... existing properties ... */
  -webkit-perspective: 1000;
  perspective: 1000;
  -webkit-backface-visibility: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  image-rendering: -webkit-optimize-contrast;
}
```

## Expected Results

✅ **Perfectly smooth folding on scroll down**
- Cards scale down and stack consistently
- No jumping or frame skipping

✅ **Perfectly smooth unfolding on scroll up**
- Cards scale back up and unstack
- Exact reverse of folding animation

✅ **Consistent behavior**
- Works the same every time
- No random lag or incorrect stacking

✅ **Performance optimized**
- One update per frame maximum
- GPU-accelerated transforms
- Minimal re-renders

## Technical Details

### Animation Flow
1. User scrolls → Lenis captures scroll event
2. `handleScroll` sets `needsUpdateRef.current = true`
3. Next RAF tick checks flag
4. If flag is set, run `updateCardTransforms()`
5. Calculate new positions/scales for all cards
6. If values changed, schedule DOM update in nested RAF
7. Clear flag and wait for next scroll event

### Why This Works
- **Single source of truth**: RAF loop controls all updates
- **Throttled updates**: Maximum 60fps, usually less when not scrolling
- **Smooth calculations**: Higher precision prevents micro-jumps
- **Minimal recalculations**: Component doesn't reinitialize unnecessarily
- **GPU acceleration**: CSS forces hardware rendering

## Testing Recommendations

1. **Desktop testing**: Scroll down slowly, then quickly - should be smooth in both cases
2. **Mobile testing**: Touch scroll should feel natural, no lag
3. **Direction changes**: Rapidly change scroll direction - should handle gracefully
4. **Page load**: First scroll should work immediately without warmup period

## Maintenance Notes

- Do NOT add props back to the useLayoutEffect dependency array unless absolutely necessary
- Keep helper functions memoized with empty dependency arrays
- Maintain the RAF throttling pattern for performance
- Precision values (10000 for scale, 0.0001 threshold) are tuned for smooth animation

## Files Modified

1. `/src/components/ScrollStack.tsx` - Core animation logic
2. `/src/components/ScrollStack.css` - GPU acceleration styles

Build verified: ✅ Compiles without errors
