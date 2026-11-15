import { describeListenError } from './errors.js';
console.log(describeListenError({ code: 'EADDRINUSE' }, 5000));
console.log(describeListenError({ code: 'EACCES' }, 80));
console.log(describeListenError(new Error('boom'), 5000));