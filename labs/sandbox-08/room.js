export class RoomError extends Error {
    constructor(code, message) {
        super(message)
        this.name = 'RoomError';
        this.code = code;
    }
}

export class Room {
    #members = new Map();
    #now;

    constructor({ now = Date.now } = {}) {
        this.#now = now;
    }

    join(nick) {
        if (this.#members.has(nick)) {
            throw new RoomError('NICK_TAKEN', `Nickname "${nick}" is already taken`);
        }
        this.#members.set(nick, { joinedAt: this.#now() });
    }

    leave(nick) {
        return this.#members.delete(nick);
    }

    list() {
        return [...this.#members.keys()];
    }

    joinedAt(nick) {
        return this.#members.get(nick)?.joinedAt ?? null;
    }
}