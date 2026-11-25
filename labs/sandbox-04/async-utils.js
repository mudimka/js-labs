// Упражнение 4
export function delay(ms, value){
  return new Promise((resolve) => {
    setTimeout(() => resolve(value), ms);
  });
}

// Упражнение 6
export function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => {
      reject(Object.assign(new Error(`Timed out after ${ms} ms`), { code: 'ETIMEDOUT' }));
    }, ms);
  });
 
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}