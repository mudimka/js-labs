import { ServerMessage, decode, encode, isValidNick, validateText } from '../protocol.js';

console.log(encode(ServerMessage.welcome(['ann']))); // {"type":"welcome","users":["ann"]}
console.log(decode('{"type":"msg","text":"hi"}')); // { type: 'msg', text: 'hi' }
console.log(isValidNick('ann'), isValidNick('ann!')); // true false
console.log(validateText('   ')); // Message must not be empty
try {
  decode('null');
} catch (error) {
  console.log(error.name, error.code); // ProtocolError BAD_MESSAGE
}