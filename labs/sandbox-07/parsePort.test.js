import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { parsePort, UsageError } from "../sandbox-02/parsePort.js";

const values = ['0', '65536', 'abc', '', ' 80', '5.5', '1e3', '-1'];
describe('parsePort', () => {
    for (const input of values) {
        test(input, () => {
            assert.throws(() => parsePort(input), UsageError);
        })
    }

    const correctValues = [
        ['1', 1],
        ['5000', 5000],
        ['65345', 65345],
    ];

    for (const [input, exepted] of correctValues) {
        test(input, () => {
            assert.equal(parsePort(input), exepted)
        })
    }
}
);


