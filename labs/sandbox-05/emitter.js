import { EventEmitter } from 'node:events';

const e = new EventEmitter();
e.on('greet', (name) => console.log(`listener 1: hi, ${name}`));
e.on('greet', (name) => console.log(`listener 2: hi, ${name}`));

console.log('before emit');
const hadListeners = e.emit('greet', 'Ann');
console.log(`after emit, had listeners: ${hadListeners}`);
console.log(`nobody listens to "lox": ${e.emit('lox')}`);

const onGreet = () => console.log('listener 3');
e.on('greet', onGreet);
e.off('greet', onGreet); 
console.log(`listeners now: ${e.listenerCount('greet')}`);