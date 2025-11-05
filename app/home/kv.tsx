import { env } from "cloudflare:workers";

const COUNTER_KEY = "count";

export class Counter {
  static async get(): Promise<number> {
    const raw = await env.KV.get(COUNTER_KEY);
    const count = Number(raw || 0);
    return Number.isSafeInteger(count) ? count : 0;
  }

  static async change(delta: number): Promise<number> {
    if (import.meta.env.DEV) {
      await sleep(500 * Math.random());
    }
    const count = await this.get();
    const newCount = count + delta;
    await env.KV.put(COUNTER_KEY, String(newCount));
    return newCount;
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
