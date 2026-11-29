import { Ticker } from "./ticker.js";

const ticker = new Ticker()

ticker.on('tick', (n) => console.log(`Tick ${n}`))
ticker.once('tick', () => console.log('only one tick'))
ticker.on('done', () => console.log('done'))
ticker.start({ count: 3 });
