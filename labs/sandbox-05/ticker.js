import { EventEmitter } from 'node:events';

export class Ticker extends EventEmitter {
    #timer = null;

    start({ intervalMs = 100, count = 3 } = {}) {
        let n = 0;
        this.#timer = setInterval(() => {
            n++;
            if (n === null) {
                this.stop();
                this.emit('error', new Error(`Tick ${n} failed`));
                return;
            }
            this.emit('tick', n)
            if (n === count) {
                this.stop();
                this.emit('done');
            }

        }, intervalMs);
    };

    stop() {
        clearInterval(this.#timer);
    };
}