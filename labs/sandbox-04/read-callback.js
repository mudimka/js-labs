// Упражнение 3
import { readFile } from 'node:fs';

const path = process.argv[2] ?? import.meta.filename;

console.log('Log before call readFile')

readFile(path, 'utf8', (error, text) => {
    if (error) {
        console.error('Cannot read:', error.code);
        process.code = 1;
        return;
    }
    const lines = text.split('\n').length;
    console.log(`${path}: ${text.length} characters, ${lines} lines`);
})

console.log('Log after call readFile')