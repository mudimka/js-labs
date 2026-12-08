import { delay, withTimeout } from '../sandbox-04/async-utils.js';
import { test, describe, mock } from "node:test";
import assert from "node:assert/strict";

describe('withTimeout', () => {
    test('быстрый промис проходит со своим значением', async () => {
        const result = await withTimeout(Promise.resolve('ok'), 1000);
        assert.equal(result, 'ok')
    })

    test('медленный отклоняется с кодом "ETIMEDOUT"', async () => {
        const slow = delay(200, 'late');
        await assert.rejects(withTimeout(slow, 100), { code: 'ETIMEDOUT' });
    })

    test('ошибка исходного промиса', async () => {
        const boom = Promise.reject(new Error('boom'))
        await assert.rejects(withTimeout(boom, 100), { message: 'boom' })
    })
})

describe('delay', () => {
    test('delay(60_000) с фиктивными таймерами выполняется мгновенно', async (t) => {
        t.mock.timers.enable({ apis: ['setTimeout'] });

        let resolved = false;
        delay(60_000, 'done').then(() => { resolved = true; });

        assert.equal(resolved, false);

        t.mock.timers.tick(60_000);
        await Promise.resolve();          

        assert.equal(resolved, true);
        t.mock.timers.reset();
    });
});