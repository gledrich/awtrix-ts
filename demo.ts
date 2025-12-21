import { setTimeout } from 'node:timers/promises';
import { Awtrix } from './dist/index.js';

const clockUrl = 'http://SOME_IP_ADDRESS'; // Replace with your Awtrix clock IP address

const clock = new Awtrix(new URL(clockUrl));

// Get status
console.log(await clock.stats());

// Get app loop
console.log(await clock.loop());

// Power on/off
await clock.power(true);
await clock.power(false);

// Hibernate
await clock.sleep(5);

// Switch apps
await clock.nextApp();
await setTimeout(2000);
await clock.previousApp();

// Change settings
await clock.settings({
  automaticAppSwitching: false,
  globalTextColor: [0, 255, 0],
  // ...other settings
});

// Set/clear indicators
await clock.setIndicator({
  color: [255, 0, 0],
  position: clock.Indicators.UpperRight,
  // blink: 500, // blink every 500ms
  // fade: 1000, // fade in duration 1000ms
});
await setTimeout(3000);
await clock.clearIndicator(clock.Indicators.UpperRight);

// Send a notification
await clock.notify({
  text: 'Hello World!',
  icon: '3049',
  pushIcon: clock.PushIcon.MoveOnce,
  effect: clock.Effects.PlasmaCloud,
  repeat: 5
});

await setTimeout(10000);

// Dismiss a notification
await clock.dismissNotification();

// Create/update a custom app
await clock.app('demoApp', {
  text: 'This is a custom app!',
  icon: '1000',
  repeat: 5,
  duration: 3000,
  effect: clock.Effects.TwinklingStars,
  scrollSpeed: 150
});

// Launch the custom app
await clock.launchApp('demoApp');

await setTimeout(20000);

// Display progress bar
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

// Draw Pixels
await clock.notify({
  draw: [
    new clock.draw.Pixel(0, 0, [255, 0, 0]),
    new clock.draw.Line(0, 1, 15, 1, [0, 255, 0]),
    new clock.draw.Rectangle(2, 2, 12, 6, [0, 0, 255]),
    new clock.draw.FilledRectangle(3, 3, 10, 4, [255, 255, 0]),
    new clock.draw.Circle(8, 1, 3, [0, 255, 255]),
    new clock.draw.FilledCircle(8, 3, 2, [255, 0, 255]),
    new clock.draw.Text(0, 1, 'AWTRIX', [255, 255, 255]),
  ]
});
