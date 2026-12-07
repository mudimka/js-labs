import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { parsePort, UsageError } from "../sandbox-02/parsePort.js";
import { requireOption } from "./requireOption.js";

const wrongValues = ['0', '65536', 'abc', '', ' 80', '5.5', '1e3', '-1'];
const correctValues = [
    ['1', 1],
    ['5000', 5000],
    ['65345', 65345],
];

describe('parsePort', () => {
    for (const input of wrongValues) {
        test(input, () => {
            assert.throws(() => parsePort(input), UsageError);
        })
    }

    for (const [input, exepted] of correctValues) {
        test(input, () => {
            assert.equal(parsePort(input), exepted)
        })
    }
}
);

describe('requireOption', () => {
    test('returns the value when it is present', () => {
        assert.equal(requireOption({ port: '5000' }, 'port'), '5000');
    });

    test('throws UsageError with the option name', () => {
        assert.throws(
            () => requireOption({}, 'port'),
            (error) => error instanceof UsageError && error.message === 'Option --port is required',
        );
    })
})

