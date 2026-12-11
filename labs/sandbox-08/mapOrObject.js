const ann = {};
const bob = {};

const state = {};
state[ann] = 'ann state';
state[bob] = 'bob state';

console.log('object keys:', Object.keys(state), '-', state[ann]);

const asMap = new Map();
asMap.set(ann, 'ann state')
asMap.set(bob, 'bob state')

console.log('map size:', asMap.size, '-', asMap.get(ann), '|', asMap.get(bob));

const order = new Map([
  ['c', 3],
  ['a', 1],
  ['b', 2],
]);
for (const [key, value] of order) {
  console.log(`${key} = ${value}`);
}
console.log('keys:', [...order.keys()], 'values:', [...order.values()]);

const nicks = new Set(['ann', 'bob', 'ann']);
console.log('set:', [...nicks], 'has bob:', nicks.has('bob'));