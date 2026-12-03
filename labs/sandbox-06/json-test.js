const values = {
    'plain object': { nick: 'ann', age: 30 },
    'undefined field': { a: 1, b: undefined },
    function: { run: () => 1 },
    NaN: { x: NaN },
    Date: { at: new Date(0) },
    'array with undefined': [1, undefined, 3],
    'nested string with newline': { text: 'line 1\nline 2' },
};

for (const [label, value] of Object.entries(values)) {
    console.log(`${label.padEnd(28)} → ${JSON.stringify(value)}`);
}

for (const text of ['{"a":1}', "{'a':1}", '{"a":1,}', '', 'null', '[1,2]', '"hi"']) {
    try {
        const result = JSON.parse(text);
        console.log(`JSON.parse of ${text} → ${JSON.stringify(result)}`)
    } catch (error) {
        console.log(`Failde JSON.parse of ${text} → ${error.name}`)
    }
};