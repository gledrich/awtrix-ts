# awtrix-ts

TS wrapper for Awtrix API.

## Awtrix API

The `Awtrix` class provides a TypeScript interface for interacting with the Awtrix device API. It supports device control, settings management, notifications, app switching, indicators, moodlight, and more.

### Usage

```typescript
import { Awtrix } from './api.ts';

const awtrix = new Awtrix(new URL('http://your-awtrix-device-ip'));

await awtrix.power(true); // Turn device on
await awtrix.sleep(10);   // Put device to sleep for 10 seconds
await awtrix.settings({ ... }); // Update device settings
await awtrix.notify({ ... });   // Send a notification
```

### Methods

- `power(power: boolean)`: Turn the device on or off.
- `sleep(time: number)`: Put the device to sleep for a specified time (in seconds).
- `settings(settings: Settings)`: Update device settings.
- `screen()`: Get the current screen content.
- `stats()`: Retrieve device statistics.
- `effects()`: List available effects.
- `transitions()`: List available transitions.
- `loop()`: Get the app loop configuration.
- `playMelody(rtttl: string)`: Play a melody using RTTTL format.
- `playMelodyFile(name: string)`: Play a melody file by name.
- `setIndicator(indicator: IndicatorPayload)`: Set an indicator LED.
- `clearIndicator(indicator: Indicators)`: Clear an indicator LED.
- `moodlight(setting: MoodlightColor | MoodlightKelvin)`: Set moodlight color or temperature.
- `clearMoodlight()`: Turn off moodlight.
- `notify(notification: Interaction)`: Send a notification.
- `dismissNotification()`: Dismiss the current notification.
- `app(name: string, app: Interaction)`: Send a custom app payload.
- `launchApp(name: string)`: Launch an app by name.
- `nextApp()`, `previousApp()`: Switch between apps.

### Other

- All API calls are asynchronous and return Promises.
- The class exposes enums for transitions, indicators, and effects for convenience.
