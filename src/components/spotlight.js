// onMouseMove handler for any element with the global `.spot` class:
// feeds the pointer position to the CSS spotlight without touching React state.
export function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}
