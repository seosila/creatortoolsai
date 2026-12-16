import test from 'node:test';
import assert from 'node:assert/strict';
import {countText,makePdf} from '../public/phase1.js';
test('Unicode counts and empty text',()=>{
 assert.equal(countText('').words,0);
 assert.equal(countText('Hola mundo.\n¡Qué tal!','es').words,4);
 assert.equal(countText('👨‍👩‍👧‍👦','de').characters,1);
 assert.equal(countText('eins zwei\r\ndrei','de').lines,2);
});
test('PDF xref is byte-accurate',async()=>{
 const p={width:10,height:20,pageW:595,pageH:842,margin:20,jpeg:Uint8Array.of(255,216,255,217)};
 const b=Buffer.from(await makePdf([p,p]).arrayBuffer()), s=b.toString('latin1');
 assert(s.startsWith('%PDF-1.4'));assert.match(s,/\/Count 2/);
 const n=Number(s.match(/startxref\n(\d+)/)[1]);assert.equal(s.slice(n,n+4),'xref');
 const entries=s.slice(n).split('\n').slice(3,11);entries.forEach((v,i)=>assert(s.slice(Number(v.slice(0,10))).startsWith((i+1)+' 0 obj')));
});
