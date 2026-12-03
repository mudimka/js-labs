import { EventEmitter } from 'node:events';

class FakeConnection extends EventEmitter {
  peer = null; // другой конец провода
  isClosed = false;

  constructor(remoteAddress) {
    super();
    this.remoteAddress = remoteAddress;
  }

  send(text) {
    if (this.isClosed) return;
    const peer = this.peer;
    setImmediate(() => { peer.emit('message', text) });
  }

  close() {
    if (this.isClosed) return;
    for (const side of [this, this.peer]) {
      side.isClosed = true;
      setImmediate(() => side.emit('close'));
    }
  }
}

export function createConnectionPair() {
  const client = new FakeConnection('server')
  const server = new FakeConnection('fake-client')
  
  client.peer = server;
  server.peer = client;

  return [client, server];
}