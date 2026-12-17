import {appendBlock,checkpoint} from '../src/index.mjs';
const first={number:0,hash:'0x'+'a'.repeat(64),parentHash:'0x'+'0'.repeat(64),receipts:[]};
console.log(checkpoint(appendBlock([],first).history));
