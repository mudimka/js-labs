
export class MyEmitter {
    #listeners = new Map();

    on(name, listener) {
        if (!this.#listeners.has(name)) {
            this.#listeners.set(name, [])
        }
        this.#listeners.get(name).push(listener);
    }

    off(name, listener) {
        const list = this.#listeners.get(name) ?? [];

        this.#listeners.set(name, list.filter(
            (item) => item !== listener
        ))
    }

    emit(name, ...args) {
        const list = this.#listeners.get(name) ?? [];

        for (const listener of [...list]) {
            listener(...args);
        }

        return list.length > 0;
    }

    once(name, listener) {
        const wrapper = (...args) => {
            this.off(name, wrapper);
            listener(...args);
        };
        this.on(name, wrapper);
    }
};