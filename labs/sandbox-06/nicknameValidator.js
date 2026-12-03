const NICK_PATTERN = /^[A-Za-z0-9_-]{1,20}$/;

function isValidNick(nick){
    return NICK_PATTERN.test(nick)
}

const cases = [
  ['alice', true],
  ['bob_2', true],
  ['x-y', true],
  ['a'.repeat(20), true],
  ['', false],
  ['a'.repeat(21), false],
  ['two words', false],
  ['Пётр', false],
  ['ann!', false],
  ['ann\n', false],
  [42, true],
  [null, true],
];

for (const [nick, expected] of cases){
    const actual = isValidNick(nick)
    const mark = actual === expected ? 'ok' : 'naaah';
    console.log(`${mark} ${JSON.stringify(nick).padEnd(24)} → ${actual}`);
}