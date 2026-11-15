// Упражнение 1
console.log('A'); // 1
setTimeout(() => console.log('B'), 0); // 7
setImmediate(() => console.log('C')); // 8
Promise.resolve().then(() => console.log('D')); // 4
queueMicrotask(() => console.log('E')); // 5
(async () => {
  console.log('F'); // 2
  await null;
  console.log('G'); // 6
})();
console.log('H'); // 3