import * as draw from './draw.js';

export interface InteractionPayload {
    text?: string; // The text to display
    textCase?: number; // Changes the Uppercase setting. 0=global setting, 1 = forces uppercase; 2 = shows as sent.
    topText?: boolean; // Draw the text on top.
    textOffset?: number; // Sets an offset for the x position of a starting text.
    center?: boolean; // Centers a short, non-scrollable text.
    color?: string | number[]; // The text, bar or line color.
    gradient?: (string | number)[]; // Colorizes the text in a gradient of two given colors.
    blinkText?: number; // Blinks the text in an given interval in ms, not compatible with gradient or rainbow.
    fadeText?: number; // Fades the text on and off in an given interval, not compatible with gradient or rainbow.
    background?: string | number[]; // Sets a background color.
    rainbow?: boolean; // Fades each letter in the text differently through the entire RGB spectrum.
    icon?: string; // The icon ID or filename (without extension) to display on the app. You can also send a 8x8 jpg as Base64 string.
    pushIcon?: PushIcon; // 0 = Icon doesn't move. 1 = Icon moves with text and will not appear again. 2 = Icon moves with text but appears again when the text starts to scroll again.
    repeat?: number; // Sets how many times the text should be scrolled through the matrix before the app ends.
    duration?: number; // Sets how long the app or notification should be displayed.
    hold?: boolean; // Set it to true, to hold your notification on top until you press the middle button or dismiss it via HomeAssistant. This key only belongs to notification.
    sound?: string; // The filename of your RTTTL ringtone file placed in the MELODIES folder (without extension). Or the 4 digit number of your MP3 if you're using a DFplayer.
    rtttl?: string; // Allows to send the RTTTL sound string with JSON.
    loopSound?: boolean; // Loops the sound or RTTTL as long as the notification is running.
    bar?: number[]; // Draws a bargraph. Without icon maximum 16 values, with icon 11 values.
    line?: number[]; // Draws a linechart. Without icon maximum 16 values, with icon 11 values.
    autoscale?: boolean; // Enables or disables autoscaling for bar and linechart.
    barBC?: string | number[]; // Backgroundcolor of the bars.
    progress?: number; // Shows a progress bar. Value can be 0–100.
    progressC?: string | number[]; // The color of the progress bar.
    progressBC?: string | number[]; // The color of the progress bar background.
    pos?: number; // Defines the position of your custom page in the loop, starting at 0 for the first position. This will only apply with your first push. This function is experimental.
    draw?: DrawCommand[]; // Array of drawing instructions. Each object represents a drawing command. See the drawing instructions below.
    lifetime?: number; // Removes the custom app when there is no update after the given time in seconds.
    lifetimeMode?: number; // 0 = deletes the app, 1 = marks it as staled with a red rectangle around the app.
    stack?: boolean; // Defines if the notification will be stacked. false will immediately replace the current notification.
    wakeup?: boolean; // If the Matrix is off, the notification will wake it up for the time of the notification.
    noScroll?: boolean; // Disables the text scrolling.
    clients?: string[]; // Allows forwarding a notification to other AWTRIX devices. Use the MQTT prefix for MQTT and IP addresses for HTTP.
    scrollSpeed?: number; // Modifies the scroll speed. Enter a percentage value of the original scroll speed.
    effect?: Effect; // Shows an effect as background. The effect can be removed by sending an empty string for effect.
    effectSettings?: Record<string, unknown>; // Changes color and speed of the effect.
    save?: boolean; // Saves your custom app into flash and reloads it after boot. Avoid this for custom apps with high update frequencies because the ESP's flash memory has limited write cycles.
    overlay?: string; // Sets an effect overlay (cannot be used with global overlays).
}

export interface Interaction extends Omit<InteractionPayload, 'draw'> {
    draw?: Array<draw.Pixel
        | draw.Line
        | draw.Rectangle
        | draw.FilledRectangle
        | draw.Circle
        | draw.FilledCircle
        | draw.Text
        | draw.Bitmap>;
}

const PushIcon = {
    Static: 0,
    MoveOnce: 1,
    MoveRepeat: 2
} as const;

type PushIcon = typeof PushIcon[keyof typeof PushIcon];

const Effect = {
    BrickBreaker: "BrickBreaker",
    Checkerboard: "Checkerboard",
    Fireworks: "Fireworks",
    PingPong: "PingPong",
    Radar: "Radar",
    Ripple: "Ripple",
    Snake: "Snake",
    TwinklingStars: "TwinklingStars",
    TheaterChase: "TheaterChase",
    ColorWaves: "ColorWaves",
    SwirlOut: "SwirlOut",
    SwirlIn: "SwirlIn",
    LookingEyes: "LookingEyes",
    Matrix: "Matrix",
    Pacifica: "Pacifica",
    Plasma: "Plasma",
    PlasmaCloud: "PlasmaCloud",
    MovingLine: "MovingLine",
    Fade: "Fade"
} as const;

type Effect = typeof Effect[keyof typeof Effect];

export type DrawCommand =
    | { dp: [number, number, string | number[]]; } // Draw Pixel
    | { dl: [number, number, number, number, string | number[]]; } // Draw Line
    | { dr: [number, number, number, number, string | number[]]; } // Draw Rectangle
    | { df: [number, number, number, number, string | number[]]; } // Draw Filled Rectangle
    | { dc: [number, number, number, string | number[]]; } // Draw Circle
    | { dfc: [number, number, number, string | number[]]; } // Draw Filled Circle
    | { dt: [number, number, string, string | number[]]; } // Draw Text
    | { db: [number, number, number, number, (string | number[])[]]; }; // Draw Bitmap

export { PushIcon, Effect };
