export interface IndicatorPayload {
  color: string | number[];
  position: Indicators;
}

const Indicator = {
  UpperRight: 1,
  CenterRight: 2,
  BottomRight: 3
} as const;

export type Indicators = typeof Indicator[keyof typeof Indicator];
export { Indicator };
