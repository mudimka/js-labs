import { test, describe } from 'node:test';
import assert from 'node:assert/strict';

import {
  MAX_TEXT_LENGTH,
  ErrorCode,
  ProtocolError,
  ClientMessage,
  ServerMessage,
  encode,
  decode,
  isValidNick,
  validateText,
} from '../../protocol.js';

describe('encode/decode round-trip', () => {
  test('обычное сообщение', () => {
    const msg = { type: 'msg', text: 'hello' };
    assert.deepEqual(decode(encode(msg)), msg);
  });

  test('кириллица', () => {
    const msg = { type: 'msg', text: 'Привет, мир!' };
    assert.deepEqual(decode(encode(msg)), msg);
  });

  test('эмодзи', () => {
    const msg = { type: 'msg', text: 'Привет 👋🌍' };
    assert.deepEqual(decode(encode(msg)), msg);
  });

  test('хелперы ClientMessage/ServerMessage', () => {
    const join = ClientMessage.join('ann');
    assert.deepEqual(decode(encode(join)), join);

    const welcome = ServerMessage.welcome(['ann', 'bob']);
    assert.deepEqual(decode(encode(welcome)), welcome);
  });
});

describe('decode: ошибки BAD_MESSAGE', () => {
  const badInputs = [
    'hello',
    '',
    'null',
    '42',
    '[1]',
    '{"text":"hi"}',
    '{"type":5}',
  ];

  for (const input of badInputs) {
    test(`decode(${JSON.stringify(input)}) → ProtocolError/BAD_MESSAGE`, () => {
      assert.throws(
        () => decode(input),
        (err) => {
          assert.ok(err instanceof ProtocolError, 'должен быть ProtocolError');
          assert.equal(err.code, ErrorCode.BAD_MESSAGE);
          return true;
        },
      );
    });
  }
});

describe('isValidNick', () => {
  const cases = [
    ['ann', true],
    ['john_doe', true],
    ['user-1', true],
    ['A'.repeat(20), true],
    ['A'.repeat(21), false],
    ['', false],
    ['ann\n', false],   // перевод строки
    ['ann ', false],    // пробел в конце
    [' ann', false],    // пробел в начале
    ['ann!', false],    // запрещённый символ
    ['аня', false],     // кириллица не разрешена
    ['a b', false],     // пробел внутри
    [123, false],       // не строка
    [null, false],
    [undefined, false],
  ];

  for (const [nick, expected] of cases) {
    test(`isValidNick(${JSON.stringify(nick)}) === ${expected}`, () => {
      assert.equal(isValidNick(nick), expected);
    });
  }
});

describe('validateText', () => {
  test('обычный текст проходит', () => {
    assert.equal(validateText('hello'), null);
  });

  test('пустая строка - ошибка', () => {
    assert.equal(validateText(''), 'Message must not be empty');
  });

  test('только пробелы - ошибка', () => {
    assert.equal(validateText('   '), 'Message must not be empty');
  });

  test('1000 эмодзи проходят', () => {
    const text = '😀'.repeat(MAX_TEXT_LENGTH);
    assert.equal(validateText(text), null);
  });

  test('1001 эмодзи - ошибка', () => {
    const text = '😀'.repeat(MAX_TEXT_LENGTH + 1);
    assert.equal(
      validateText(text),
      `Message is longer than ${MAX_TEXT_LENGTH} characters`,
    );
  });

  test('не строка - ошибка', () => {
    assert.equal(validateText(null), 'Message must not be empty');
    assert.equal(validateText(42), 'Message must not be empty');
  });
});