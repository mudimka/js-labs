import { delay } from './async-utils.js';

let ppl = ['ann', 'bob', 'kate'];

console.log('foreach:')
ppl.forEach(async (name) => {
    await delay(10);
    console.log(`Hello, ${name}`);
});
console.log('foreach finished')

await delay(50);

console.log('for ... of:')
for (const name of ppl) {
    await delay(10);
    console.log(`Hello, ${name}`);
}
console.log('for ... of finished')

console.log('Promise.all + map:')
await Promise.all(
    ppl.map(async(name) => {
        await delay(10);
        console.log(`Hello, ${name}`);
}))
console.log('Promise.all + map finished')


