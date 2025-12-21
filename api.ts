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
        await this.post('power', { power });
    }

    async sleep(time: number): Promise<void> {
        await Promise.all([
            await this.post('sleep', { sleep: time }),
            await setTimeout((time * 1000) + this.#bootTime)
        ]);
    }

    async getScreen(): Promise<string> {
        return this.get('screen');
    }

    async stats(): Promise<Stats> {
        return this.get('stats');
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

    async get(endpoint: string): Promise<any> {
        const response = await fetch(`${this.url}/${endpoint}`);
        const data: any = await response.json();
        return data;
    }

    async post(endpoint: string, data: Record<string, unknown>): Promise<void> {
        await fetch(`${this.url}/${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
    }
}

export { Awtrix as Awtrix };
