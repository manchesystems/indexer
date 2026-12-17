export function appendBlock(history,block){
 const hash=v=>typeof v==='string'&&/^0x[0-9a-f]{64}$/i.test(v);
 const valid=b=>b&&Number.isSafeInteger(b.number)&&b.number>=0&&hash(b.hash)&&hash(b.parentHash)&&Array.isArray(b.receipts);
 if(!Array.isArray(history)||!history.every(valid)||!valid(block))throw new TypeError('Invalid block or history');
 const normalized=b=>({...b,hash:b.hash.toLowerCase(),parentHash:b.parentHash.toLowerCase()});
 history=history.map(normalized);block=normalized(block);
 for(let i=1;i<history.length;i++)if(history[i].number!==history[i-1].number+1||history[i].parentHash!==history[i-1].hash)throw new RangeError('Noncanonical history');
 const dup=history.find(b=>b.hash===block.hash);if(dup){if(dup.number!==block.number||dup.parentHash!==block.parentHash)throw new RangeError('Conflicting duplicate');return {history,removed:[],status:'duplicate'}}
 if(!history.length)return {history:[block],removed:[],status:'appended'};
 const i=history.findIndex(b=>b.hash===block.parentHash&&b.number+1===block.number);
 if(i<0)throw new RangeError('Unknown parent; resync required');
 const removed=history.slice(i+1);return {history:[...history.slice(0,i+1),block],removed,status:removed.length?'reorg':'appended'};
}

export async function retryRead(read,{attempts=3,shouldRetry=()=>true}={}){
 if(typeof read!=='function'||!Number.isInteger(attempts)||attempts<1||attempts>10||typeof shouldRetry!=='function')throw new TypeError('Invalid retry options');
 for(let i=1;i<=attempts;i++){try{return await read(i)}catch(error){if(i===attempts||!shouldRetry(error))throw error}}
}

export function checkpoint(history){const last=history.at(-1);return last?{number:last.number,hash:last.hash}:null}
