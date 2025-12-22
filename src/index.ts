import { setTimeout } from 'node:timers/promises';
import * as interaction from './interaction.js';
import * as draw from './draw.js';
import * as transitions from './transitions.js';
import * as indicators from './indicators.js';
import * as settings from './settings.js';
import * as stats from './stats.js';
import * as moodlight from './moodlight.js';

class Awtrix {
    #bootTime = 15 * 1000;
    url: string;
    Transitions = transitions.Transition;
    Indicators = indicators.Indicator;
    Effects = interaction.Effect;
    PushIcon = interaction.PushIcon;
    draw = draw;

    constructor(url: URL) {
        this.url = url.href + 'api';
    }

    async power(power: boolean): Promise<void> {
        await this.post('power', { power });
    }

    async sleep(time: number): Promise<void> {
        await Promise.all([
            await this.post('sleep', { sleep: time }),
            await setTimeout((time * 1000) + this.#bootTime)
        ]);
    }

    async reboot(): Promise<void> {
        await Promise.all([
            await this.post('reboot'),
            await setTimeout(this.#bootTime)
        ]);
    }

    async settings(settings: settings.Settings): Promise<void> {
        await this.post('settings', {
            ATIME: settings.appTime,
            TEFF: settings.transitionEffect,
            TSPEED: settings.transitionSpeed,
            TCOL: settings.globalTextColor,
            TMODE: settings.timeAppStyle,
            CHCOL: settings.calendarHeaderColor,
            CBCOL: settings.calendarBodyColor,
            CTCOL: settings.calendarTextColor,
            WD: settings.weekdayDisplay,
            WDCA: settings.activeWeekdayColor,
            WDCI: settings.inactiveWeekdayColor,
            BRI: settings.matrixBrightness,
            ABRI: settings.automaticBrightnessControl,
            ATRANS: settings.automaticAppSwitching,
            CCORRECTION: settings.colorCorrection,
            CTEMP: settings.colorTemperature,
            TFORMAT: settings.timeFormat,
            DFORMAT: settings.dateFormat,
            SOM: settings.startWeekOnMonday,
            CEL: settings.celsiusTemperature,
            BLOCKN: settings.blockNavigationKeys,
            UPPERCASE: settings.uppercaseText,
            TIME_COL: settings.timeAppTextColor,
            DATE_COL: settings.dateAppTextColor,
            TEMP_COL: settings.temperatureAppTextColor,
            HUM_COL: settings.humidityAppTextColor,
            BAT_COL: settings.batteryAppTextColor,
            SSPEED: settings.scrollSpeedModification,
            TIM: settings.enableTimeApp,
            DAT: settings.enableDateApp,
            HUM: settings.enableHumidityApp,
            TEMP: settings.enableTemperatureApp,
            BAT: settings.enableBatteryApp,
            MATP: settings.matrixPower,
            VOL: settings.volume,
            OVERLAY: settings.globalEffectOverlay
        } as settings.SettingsPayload);
    }

    async resetDefaultSettings(): Promise<void> {
        await this.post('resetSettings');
    }

    async erase(): Promise<void> {
        await this.post('erase');
    }

    async screen(): Promise<string> {
        return this.get('screen');
    }

    async stats(): Promise<stats.Stats> {
        return this.get('stats');
    }

    async effects(): Promise<interaction.Effect[]> {
        return this.get('effects');
    }

    async transitions(): Promise<transitions.Transitions[]> {
        return this.get('transitions');
    }

    async loop(): Promise<{ [app: string]: number; }> {
        return this.get('loop');
    }

    async playMelody(rtttl: string): Promise<void> {
        await this.post('rtttl', { rtttl });
    }

    async playMelodyFile(name: string): Promise<void> {
        await this.post('sound', { sound: name });
    }

    async setIndicator(indicator: indicators.IndicatorPayload): Promise<void> {
        await this.post('indicator' + indicator.position, {
            color: indicator.color,
            blink: indicator.blink,
            fade: indicator.fade
        });
    }

    async clearIndicator(indicator: indicators.Indicators): Promise<void> {
        await this.post('indicator' + indicator);
    }

    async moodlight(setting: moodlight.MoodlightColor | moodlight.MoodlightKelvin): Promise<void> {
        await this.post('moodlight', setting);
    }

    async clearMoodlight(): Promise<void> {
        await this.post('moodlight');
    }

    async notify(notification: interaction.Interaction): Promise<void> {
        await this.post('notify', {
            ...notification,
            draw: notification.draw?.map(item => draw.map(item)),
        } as interaction.InteractionPayload);
    }

    async dismissNotification(): Promise<void> {
        await this.post('notify/dismiss');
    }

    async app(name: string, app: interaction.Interaction): Promise<void> {
        await this.post(`custom?name=${name}`, app);
    }

    async launchApp(name: string): Promise<void> {
        await this.post('switch', { name });
    }

    async nextApp(): Promise<void> {
        await this.post('nextapp');
    }

    async previousApp(): Promise<void> {
        await this.post('previousapp');
    }

    async deleteApp(name: string): Promise<void> {
        await this.post(`custom?name=${name}`);
    }

    async get(endpoint: string): Promise<any> {
        const res = await fetch(`${this.url}/${endpoint}`);

        if (!res.ok) {
            throw new Error(`Failed when calling ${endpoint}: ${res.status}`);
        }

        const data: any = await res.json();
        return data;
    }

    async post(endpoint: string, data?: object): Promise<void> {
        const res = await fetch(`${this.url}/${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            ...(data ? { body: JSON.stringify(data) } : {}),
        });

        if (!res.ok) {
            throw new Error(`Failed when calling ${endpoint}: ${res.status}`);
        }
    }
}

export { Awtrix };
