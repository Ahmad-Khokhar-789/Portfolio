# ScrollStack Animation Testing Checklist

## ✅ Build Status
- [x] TypeScript compilation: SUCCESS
- [x] Production build: SUCCESS (313ms)
- [x] No errors or warnings

## 🧪 Manual Testing Required

### Desktop Testing
- [ ] **Slow scroll down**: Cards should fold smoothly and consistently
- [ ] **Fast scroll down**: No lag, no jumping, smooth folding
- [ ] **Slow scroll up**: Cards should unfold in exact reverse
- [ ] **Fast scroll up**: Smooth unfolding, no stuttering
- [ ] **Rapid direction changes**: Should handle gracefully without glitches
- [ ] **Smooth scroll (trackpad)**: Natural feel, 60fps animation
- [ ] **Mouse wheel scroll**: Discrete steps should still look smooth

### Mobile/Tablet Testing
- [ ] **Touch scroll down**: Smooth folding with finger movement
- [ ] **Touch scroll up**: Smooth unfolding
- [ ] **Flick/momentum scroll**: Animation keeps up with velocity
- [ ] **Slow drag**: Cards respond immediately to touch
- [ ] **Multi-direction quick scrolls**: No breaking or lag

### Edge Cases
- [ ] **Page load → immediate scroll**: Works without delay
- [ ] **Window resize**: Cards adjust positions correctly
- [ ] **Return to projects section**: Animation resets properly
- [ ] **Tab switch back**: Animation resumes correctly

### Visual Checks
- [ ] All 4 project cards visible
- [ ] Cards stack with proper spacing (28px)
- [ ] Scale transformation smooth (88% base scale)
- [ ] No flickering or flashing
- [ ] No blurry text during animation
- [ ] Z-index order maintained (card 4 on top when stacked)
- [ ] Hover effects still work on buttons and cards

### Performance Checks
- [ ] Open DevTools → Performance tab
- [ ] Record while scrolling through projects section
- [ ] Check FPS: Should maintain 60fps
- [ ] Check layout thrashing: Should be minimal
- [ ] Check paint/composite times: Should be low

## Expected Behavior

### When Scrolling Down
1. Card 1 starts to fold first
2. Each subsequent card folds as you reach its trigger point
3. Cards scale down to ~88% and stack with 28px spacing
4. All cards eventually stack at the top
5. Stack stays pinned while scrolling through the section

### When Scrolling Up
1. Cards unfold in reverse order
2. Each card scales back to 100%
3. Cards return to original positions
4. Animation is mirror-perfect to folding

### Performance Metrics (Target)
- **FPS**: 60fps maintained
- **Frame time**: ~16ms per frame
- **GPU usage**: Moderate (transforms are GPU-accelerated)
- **CPU usage**: Low (RAF-throttled updates)

## Key Improvements Over Previous Version

| Issue | Before | After |
|-------|--------|-------|
| Re-initialization | On every prop change | Only on critical changes |
| Update frequency | On every scroll event | Max once per frame (RAF) |
| Scale precision | 0.001 (1/1000) | 0.0001 (1/10000) |
| Transform threshold | 0.1px | 0.05px |
| Function recreation | Every render | Memoized once |
| DOM updates | Synchronous | RAF-scheduled |

## Quick Browser Console Tests

```javascript
// Check if Lenis is running
window.lenis

// Check scroll position
window.scrollY

// Check if cards are being transformed
document.querySelectorAll('.scroll-stack-card').forEach((card, i) => {
  console.log(`Card ${i}:`, card.style.transform)
})

// Monitor update frequency (should be ~60fps max)
let count = 0;
const startTime = performance.now();
requestAnimationFrame(function countFrames() {
  count++;
  if (performance.now() - startTime > 1000) {
    console.log(`FPS: ${count}`);
    count = 0;
  }
  requestAnimationFrame(countFrames);
});
```

## If Issues Persist

### Cards jumping or lagging:
1. Check browser console for errors
2. Verify Lenis is initialized correctly
3. Check if other scroll libraries are conflicting
4. Disable browser extensions that might affect scrolling

### Animation not smooth:
1. Check FPS in DevTools Performance tab
2. Verify GPU acceleration is working (check paint flashing)
3. Test in incognito mode (disable extensions)
4. Try different browser (Chrome, Firefox, Safari)

### Cards not folding at all:
1. Check if `.scroll-stack-card` elements are found
2. Verify initial positions are calculated
3. Check if Lenis is capturing scroll events
4. Look for JavaScript errors in console

## Support Resources

- **Lenis Documentation**: https://github.com/studio-freight/lenis
- **RAF Performance Guide**: https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame
- **GPU Acceleration**: https://www.chromium.org/developers/design-documents/gpu-accelerated-compositing-in-chrome/

## Sign-off

After testing, mark the results:
- [ ] ✅ All desktop tests passed
- [ ] ✅ All mobile tests passed
- [ ] ✅ All edge cases handled
- [ ] ✅ Performance metrics met
- [ ] ✅ No visual glitches
- [ ] ✅ Ready for production

---
**Last Updated**: $(date)
**Build Version**: Production build 313ms
**Status**: Ready for Testing
