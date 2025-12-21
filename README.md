# awtrix-ts

TS wrapper for Awtrix API.

## Awtrix API

The `Awtrix` class provides a TypeScript interface for interacting with the Awtrix device API. It supports device control, settings management, notifications, app switching, indicators, moodlight, and more.

### Usage

```typescript
import { Awtrix } from 'awtrix-ts';

const awtrix = new Awtrix(new URL('http://your-awtrix-device-ip'));

await awtrix.power(true); // Turn device on
await awtrix.notify({ text: 'Hello World!' }); // Send a notification
```

### Methods

#### power(power: boolean)

Turn the device on or off.

```typescript
await clock.power(true); // Turn on
await clock.power(false); // Turn off
```

#### reboot()

Reboot the device.

```typescript
await clock.reboot();
```

#### sleep(time: number)

Put the device to sleep for a specified time (in seconds).

```typescript
await clock.sleep(5); // Sleep for 5 seconds
```

#### settings(settings: Settings)

Update device settings.

```typescript
await clock.settings({
  automaticAppSwitching: false,
  globalTextColor: [0, 255, 0],
  // ...other settings
});
```

#### resetDefaultSettings()

Resets the device settings back to default.

```typescript
await clock.resetDefaultSettings();
```

#### erase()

Factory resets the device. Does not modify WiFi settings.

```typescript
await clock.erase();
```

#### screen()

Get the current screen content.

```typescript
const screen = await clock.screen();
```

#### stats()

Retrieve device statistics.

```typescript
console.log(await clock.stats());
```

#### effects()

List available effects.

```typescript
const effects = await clock.effects();
```

#### transitions()

List available transitions.

```typescript
const transitions = await clock.transitions();
```

#### loop()

Get the app loop configuration.

```typescript
console.log(await clock.loop());
```

#### playMelody(rtttl: string)

Play a melody using RTTTL format.

```typescript
await clock.playMelody('d=4,o=5,b=140:c6,e6,g6');
```

#### playMelodyFile(name: string)

Play a melody file by name.

```typescript
await clock.playMelodyFile('melody.mp3');
```

#### setIndicator(indicator: IndicatorPayload)

Set an indicator LED.

```typescript
await clock.setIndicator({
  color: [255, 0, 0],
  position: clock.Indicators.UpperRight,
  // blink: 500,
  // fade: 1000,
});
```

#### clearIndicator(indicator: Indicators)

Clear an indicator LED.

```typescript
await clock.clearIndicator(clock.Indicators.UpperRight);
```

#### moodlight(setting: MoodlightColor | MoodlightKelvin)

Set moodlight color or temperature.

```typescript
await clock.moodlight({ r: 255, g: 255, b: 255 });
```

#### clearMoodlight()

Turn off moodlight.

```typescript
await clock.clearMoodlight();
```

#### notify(notification: Interaction)

Send a notification.

```typescript
await clock.notify({
  text: 'Hello World!',
  icon: '3049',
  pushIcon: clock.PushIcon.MoveOnce,
  effect: clock.Effects.PlasmaCloud,
  repeat: 5,
});
```

#### dismissNotification()

Dismiss the current notification.

```typescript
await clock.dismissNotification();
```

#### app(name: string, app: Interaction)

Send a custom app payload.

```typescript
await clock.app('demoApp', {
  text: 'This is a custom app!',
  icon: '1000',
  repeat: 5,
  duration: 3000,
  effect: clock.Effects.TwinklingStars,
  scrollSpeed: 150,
});
```

#### launchApp(name: string)

Launch an app by name.

```typescript
await clock.launchApp('demoApp');
```

#### nextApp(), previousApp()

Switch between apps.

```typescript
await clock.nextApp();
await setTimeout(2000);
await clock.previousApp();
```

#### Progress Bar Example

Display a progress bar using a custom app:

```typescript
for (let i = 0; i <= 100; i++) {
  if (i % 5 === 0) {
    await clock.app('Progress', {
      text: `${i}%`,
      progress: i,
      duration: 1,
    });
    if (i === 0) {
      await clock.launchApp('Progress');
    }
    if (i === 100) {
      await clock.app('Progress', {
        text: `Done!`,
        color: [0, 255, 0],
      });
    }
    await setTimeout(500);
  }
}
```

### Other

- All API calls are asynchronous and return Promises.
- The class exposes enums for transitions, indicators, and effects for convenience.
