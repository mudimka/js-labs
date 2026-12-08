// ticker.test.js
import { test, describe, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { once, on } from 'node:events';

import { Ticker } from '../sandbox-05/ticker.js';

describe('Ticker', () => {
  let ticker;

  beforeEach(() => {
    ticker = new Ticker();
  });

  afterEach(() => {
    ticker.stop();
  });

  test('последовательность тиков 1, 2, 3 и done', async () => {
    const ticks = [];
    const events = [];

    ticker.on('tick', (n) => {
      ticks.push(n);
      events.push(`tick:${n}`);
    });

    ticker.on('done', () => events.push('done'));

    ticker.start({ intervalMs: 10, count: 3 });

    await once(ticker, 'done'); 

    assert.deepEqual(ticks, [1, 2, 3]);
    assert.deepEqual(events, ['tick:1', 'tick:2', 'tick:3', 'done']);
  });

  test('for await по on(ticker, ...) собирает тики по порядку', async () => {
    const seen = [];
    ticker.start({ intervalMs: 10, count: 3 });

    for await (const [n] of on(ticker, 'tick')) {
      seen.push(n);
      if (n === 3) break;     
    }

    assert.deepEqual(seen, [1, 2, 3]);
  });

  test('failAt - отклонение из once(ticker, "done")', async () => {
    ticker.start({ intervalMs: 10, count: 3, failAt: 2 });

    await assert.rejects(once(ticker, 'done'), { message: /failed/i });
  });
});