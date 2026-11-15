import { delay } from './async-utils.js'

// Упражнение 2
console.log("Countdown started")

await new Promise((resolve) => {
    let count = 3;
    const interval = setInterval(() => {
        console.log(count);
        count--;

        if (count === 0) {
            clearInterval(interval);
            console.log("Go!");
            resolve();          
        }
    }, 50);
});

// Упражнение 4 - запустится только после "Go!" из упражнения 2 из-за resolve()
for (let i = 3; i > 0; i--) {
    console.log(i);
    await delay(500);
}

console.log(await delay(500, 'Go!'));