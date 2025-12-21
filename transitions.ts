const Transition = {
  Random: 0,
  Slide: 1,
  Dim: 2,
  Zoom: 3,
  Rotate: 4,
  Pixelate: 5,
  Curtain: 6,
  Ripple: 7,
  Blink: 8,
  Reload: 9,
  Fade: 10
} as const;

export type Transitions = keyof typeof Transition;

export { Transition };
