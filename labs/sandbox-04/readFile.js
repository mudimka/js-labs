import { readFile } from 'node:fs'
import { readFile as readFilePromise } from 'node:fs/promises';
import { promisify } from 'node:util';

const path = import.meta.filename;

readFile(path, 'utf8', (error, text) => {
    if (error) {
        console.error(error.message)
        return;
    }
    console.log(`callback: ${text.length} characters`);
})

function readFileManual(file) {
  return new Promise((resolve, reject) => {
    readFile(file, 'utf8', (error, text) => (error ? reject(error) : resolve(text)));
  });
}
console.log(`manual promise: ${(await readFileManual(path)).length} characters`);

const readFileAsync = promisify(readFile);
console.log(`util.promisify: ${(await readFileAsync(path, 'utf8')).length} characters`);
console.log(`fs/promises: ${(await readFilePromise(path, 'utf8')).length} characters`);