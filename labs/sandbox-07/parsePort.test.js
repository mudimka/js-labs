import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { parsePort } from "../sandbox-02/parsePort.js"


const values = ['0', '65536', 'abc', '', ' 80', '5.5', '1e3', '-1'];
describe('parsePort', () => {
    for (const input of values) {
        test(input, () => {
            assert.throws(() => parsePort(input), UsageError);
        })
    }
}
);
