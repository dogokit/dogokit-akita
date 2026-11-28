# UI Animations

Timing, easing, and polish rules that make web interfaces feel native.

Source: Emil Kowalski on why your UI feels cheap, via Icons on Craft

## Stop animating what repeats

- Frequency decides motion. Never animate actions users trigger 100+ times a day
- Never animate keyboard-triggered actions. Motion makes shortcuts feel delayed
- Raycast has zero open or close animation. Instant snap beats delight in power tools
- Every animation needs a job: feedback, spatial context, or state change. Cut pure decoration

## Fix your easing curves

- Never use ease-in for UI. Starting slow makes apps feel laggy right as users watch
- Use ease-out for entering and exiting elements so motion starts fast and feels instant
- Use ease-in-out only when elements already on screen move or morph positions
- Swap weak default CSS curves for strong ones like `cubic-bezier(0.23, 1, 0.32, 1)`

## Keep UI under 300ms

- Stay under 300ms for standard UI. A 180ms dropdown feels far snappier than 400ms
- Match speed to size: buttons 100-160ms, tooltips 125-200ms, dropdowns 150-250ms
- A faster-spinning loader makes waits feel shorter even with identical load times
- Delay the first tooltip to stop accidents, then open adjacent tooltips with 0ms delay

## Respect real-world physics

- Never animate from `scale(0)`. Real objects do not spawn from nothing. Start at `scale(0.95)`
- Add `transform: scale(0.97)` on button `:active` states for immediate tactile confirmation
- Scale popovers from their trigger with `transform-origin`. Keep modals centered
- Add a subtle 2px blur during awkward crossfades so two states blend into one morph

## Make gestures interruptible

- Use CSS transitions or springs, not keyframes. Keyframes restart from zero mid-flight
- Springs keep velocity when users reverse a drag or press Escape mid-motion
- Dismiss drawers on flick velocity (>0.11) or distance, with friction past boundaries
- Capture pointer events on drag and ignore extra touch points so fingers never jump the UI

## Never drop frames under load

- Animate only `transform` and `opacity` so motion stays GPU-bound and skips layout and paint
- Never update a parent CSS variable during drag. It recalculates every child's styles
- CSS animations run off the main thread and stay smooth during heavy page loads

## Handle edge cases invisibly

- Wrap hover effects in `@media (hover: hover)` and `(pointer: fine)` so taps never stick
- Honor `prefers-reduced-motion` by cutting spatial travel while keeping clear fades
- In Sonner, pause timers on hidden tabs and bridge gaps between stacked toasts

## Ship great defaults first

- Most developers never tweak config. Default easing, timing, and styling must ship sharp
- Cut setup friction: mount `<Toaster />` once and call `toast()` anywhere without hooks
- Test at 2-5x slow motion in DevTools, then review again the next day

## Train taste like a muscle

- When working software is abundant, taste becomes the sharpest product moat
- Study tastemakers, use their apps daily, and dissect why details work beyond "vibes"
- Unseen details compound. Users rarely name a 160ms curve, yet they feel cheap UI
