function safeParseMessage(text) {
    let data;
    try {
        data = JSON.parse(text)
    } catch (error) {
        return { ok: false, error: 'not valid JSON' };
    }

    const isObject = typeof data === 'object' && data !== null && !Array.isArray(data);

    if (!isObject) {
        return { ok: false, error: 'not a JSON object' };
    }

    if (typeof data.type !== 'string') {
        return { ok: false, error: 'field "type" must be string' };
    }

    return { ok: true, value: data };
}

const inputs = [
    '{"type":"msg","text":"hi"}',
    'hello',
    'null',
    '[1]',
    '42',
    '{"text":"hi"}',
    '{"type":5}',
];

for (const input of inputs){
    console.log(input.padEnd(28), JSON.stringify(safeParseMessage(input)));
}