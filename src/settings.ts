import * as transitions from './transitions.js';

export interface SettingsPayload {
  ATIME?: number; // Duration an app is displayed in seconds.
  TEFF?: typeof transitions.Transition; // Choose between app transition effects.
  TSPEED?: number; // Time taken for the transition to the next app in milliseconds.
  TCOL?: string | number[]; // Global text color.
  TMODE?: number; // Changes the time app style.
  CHCOL?: string | number[]; // Calendar header color of the time app.
  CBCOL?: string | number[]; // Calendar body color of the time app.
  CTCOL?: string | number[]; // Calendar text color in the time app.
  WD?: boolean; // Enable or disable the weekday display.
  WDCA?: string | number[]; // Active weekday color.
  WDCI?: string | number[]; // Inactive weekday color.
  BRI?: number; // Matrix brightness.
  ABRI?: boolean; // Automatic brightness control.
  ATRANS?: boolean; // Automatic switching to the next app.
  CCORRECTION?: number[]; // Color correction for the matrix.
  CTEMP?: number[]; // Color temperature for the matrix.
  TFORMAT?: string; // Time format for the TimeApp.
  DFORMAT?: string; // Date format for the DateApp.
  SOM?: boolean; // Start the week on Monday.
  CEL?: boolean; // Shows the temperature in Celsius (Fahrenheit when false).
  BLOCKN?: boolean; // Block physical navigation keys (still sends input to MQTT).
  UPPERCASE?: boolean; // Display text in uppercase.
  TIME_COL?: string | number[]; // Text color of the time app. Use 0 for global text color.
  DATE_COL?: string | number[]; // Text color of the date app. Use 0 for global text color.
  TEMP_COL?: string | number[]; // Text color of the temperature app. Use 0 for global text color.
  HUM_COL?: string | number[]; // Text color of the humidity app. Use 0 for global text color.
  BAT_COL?: string | number[]; // Text color of the battery app. Use 0 for global text color.
  SSPEED?: number; // Scroll speed modification.
  TIM?: boolean; // Enable or disable the native time app (requires reboot).
  DAT?: boolean; // Enable or disable the native date app (requires reboot).
  HUM?: boolean; // Enable or disable the native humidity app (requires reboot).
  TEMP?: boolean; // Enable or disable the native temperature app (requires reboot).
  BAT?: boolean; // Enable or disable the native battery app (requires reboot).
  MATP?: boolean; // Enable or disable the matrix. Similar to power endpoint but without the animation.
  VOL?: number; // Allows to set the volume of the buzzer and DFplayer.
  OVERLAY?: string; // Sets a global effect overlay (cannot be used with app specific overlays).
}

export interface Settings {
  appTime?: number;
  transitionEffect?: typeof transitions.Transition;
  transitionSpeed?: number;
  globalTextColor?: string | number[];
  timeAppStyle?: number;
  calendarHeaderColor?: string | number[];
  calendarBodyColor?: string | number[];
  calendarTextColor?: string | number[];
  weekdayDisplay?: boolean;
  activeWeekdayColor?: string | number[];
  inactiveWeekdayColor?: string | number[];
  matrixBrightness?: number;
  automaticBrightnessControl?: boolean;
  automaticAppSwitching?: boolean;
  colorCorrection?: number[];
  colorTemperature?: number[];
  timeFormat?: string;
  dateFormat?: string;
  startWeekOnMonday?: boolean;
  celsiusTemperature?: boolean;
  blockNavigationKeys?: boolean;
  uppercaseText?: boolean;
  timeAppTextColor?: string | number[];
  dateAppTextColor?: string | number[];
  temperatureAppTextColor?: string | number[];
  humidityAppTextColor?: string | number[];
  batteryAppTextColor?: string | number[];
  scrollSpeedModification?: number;
  enableTimeApp?: boolean;
  enableDateApp?: boolean;
  enableHumidityApp?: boolean;
  enableTemperatureApp?: boolean;
  enableBatteryApp?: boolean;
  matrixPower?: boolean;
  volume?: number;
  globalEffectOverlay?: string;
}
