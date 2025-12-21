import { setTimeout } from 'node:timers/promises';
import './stats.d.ts';
import * as interaction from './interaction.ts';

class Awtrix {
    #bootTime = 15 * 1000;
    url: string;

    constructor(url: URL) {
        this.url = url.href + 'api';
    }

    async power(power: boolean): Promise<void> {
        await fetch(`${this.url}/power`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ power }),
        });
    }

    async sleep(time: number): Promise<void> {
        await Promise.all([
            await fetch(`${this.url}/sleep`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ sleep: time }),
            }),
            await setTimeout((time * 1000) + this.#bootTime)
        ]);
    }

    async getScreen(): Promise<string> {
        const response = await fetch(`${this.url}/screen`, {
            method: 'GET',
        });
        const data: string = await response.text();
        return data;
    }

    async stats(): Promise<Stats> {
        const response = await fetch(`${this.url}/stats`, {
            method: 'GET',
        });
        const data: Stats = await response.json();
        return data;
    }

    async notify(notification: interaction.Interaction): Promise<void> {
        await fetch(`${this.url}/notify`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(notification),
        });
    }

    async createApp(name: string, app: interaction.Interaction): Promise<void> {
        await fetch(`${this.url}/custom?name=${encodeURIComponent(name)}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(app),
        });
    }
}

export { Awtrix as Awtrix };
