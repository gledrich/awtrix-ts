export interface IndicatorPayload {
  position: Indicators;
  color: string | number[];
  blink?: number; // interval in ms
  fade?: number; // duration in ms
}

const Indicator = {
  UpperRight: 1,
  CenterRight: 2,
  BottomRight: 3
} as const;

export type Indicators = typeof Indicator[keyof typeof Indicator];
export { Indicator };
