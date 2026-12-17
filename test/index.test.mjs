import test from 'node:test';
import assert from 'node:assert/strict';
import {appendBlock,retryRead,checkpoint} from '../src/index.mjs';
const h=c=>'0x'+c.repeat(64),a={number:0,hash:h('a'),parentHash:h('0'),receipts:[]},b={number:1,hash:h('b'),parentHash:a.hash,receipts:[]};
test('reorg rolls back sibling',()=>assert.equal(appendBlock([a,b],{...b,hash:h('c')}).status,'reorg'));
test('duplicate and checkpoint',()=>{assert.equal(appendBlock([a,b],b).status,'duplicate');assert.equal(checkpoint([a,b]).number,1)});
test('retry succeeds after error',async()=>assert.equal(await retryRead(i=>{if(i===1)throw Error('retry');return i}),2));
