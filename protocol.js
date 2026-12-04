export const MAX_TEXT_LENGTH = 1000;

const NICK_PATTERN = /^[A-Za-z0-9_-]{1,20}$/;
export const NICK_RULES = '1-20 characters: latin letters, digits, "_" or "-"';

export const ErrorCode = {
    BAD_MESSAGE: 'BAD_MESSAGE',
    UNKNOWN_TYPE: 'UNKNOWN_TYPE',
    NOT_JOINED: 'NOT_JOINED',
    ALREADY_JOINED: 'ALREADY_JOINED',
    INVALID_NICK: 'INVALID_NICK',
    NICK_TAKEN: 'NICK_TAKEN',
    INVALID_TEXT: 'INVALID_TEXT',
    INTERNAL_ERROR: 'INTERNAL_ERROR',
};

export class ProtocolError extends Error {
    constructor(code, message) {
        super(message);
        this.name = 'ProtocolError';
        this.code = code;
    }
}

export const ClientMessage = {
    join: (nick) => ({ type: 'join', nick }),
    msg: (text) => ({ type: 'msg', text }),
    list: () => ({ type: 'list' }),
    leave: () => ({ type: 'leave' }),
};

export const ServerMessage = {
  welcome: (users) => ({ type: 'welcome', users }),
  error: (code, message) => ({ type: 'error', code, message }),
  msg: (from, text, ts = Date.now()) => ({ type: 'msg', from, text, ts }),
  system: (text, ts = Date.now()) => ({ type: 'system', text, ts }),
  users: (users) => ({ type: 'users', users }),
};

export function encode(message) {
  return JSON.stringify(message);
}

export function decode(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new ProtocolError(ErrorCode.BAD_MESSAGE, 'Message is not valid JSON');
  }

  const isObject = typeof data === 'object' && data !== null && !Array.isArray(data);
  if (!isObject || typeof data.type !== 'string') {
    throw new ProtocolError(
      ErrorCode.BAD_MESSAGE,
      'Message must be a JSON object with a string "type" field',
    );
  }
  return data;
}

export function isValidNick(nick) {
  return typeof nick === 'string' && NICK_PATTERN.test(nick);
}

export function validateText(text) {
  if (typeof text !== 'string' || text.trim() === '') {
    return 'Message must not be empty';
  }

  if ([...text].length > MAX_TEXT_LENGTH) {
    return `Message is longer than ${MAX_TEXT_LENGTH} characters`;
  }
  return null;
}