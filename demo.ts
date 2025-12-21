import { setTimeout } from 'node:timers/promises';
import { Awtrix } from './api.ts';
import { Effect, PushIcon } from './interaction.ts';

const clockUrl = 'http://SOME_IP_ADDRESS'; // Replace with your Awtrix clock IP address

const clock = new Awtrix(new URL(clockUrl));

const stats = await clock.stats();
console.log(stats);

const demoPower = async () => {
  await clock.power(false);
  await setTimeout(2000);
  await clock.power(true);

  await setTimeout(2000);
  await clock.sleep(5);
};

const demoNotify = async () => {
  await clock.notify({
    text: 'Hello World!',
    icon: '3049',
    pushIcon: PushIcon.MoveOnce,
    effect: Effect.PlasmaCloud,
    repeat: 5
  });
};

const demoProgress = async () => {
  for (let i = 0; i <= 100; i++) {
    if (i % 5 === 0) {
      await clock.notify({
        text: `${i}%`,
        progress: i,
        duration: 1
      });
      await setTimeout(500);
    }
  }
};

const createDemoApp = async () => {
  await clock.createApp('demoApp', {
    text: 'This is a custom app!',
    icon: '1000',
    repeat: 5,
    duration: 3000,
    effect: Effect.TwinklingStars,
    scrollSpeed: 150
  });
};

// await demoPower();
await demoNotify();
// await demoProgress();
// createDemoApp();
