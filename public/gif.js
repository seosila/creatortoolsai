// GIF89a encoder with a fixed RGB332 palette and bounded LZW dictionary resets.
export function encodeGif(width,height,frames,delay=10){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width>2048||height>2048||!frames.length||frames.length>120||width*height*frames.length>16000000)throw Error('GIF size limit');
 const a=[],byte=x=>a.push(x&255),word=x=>{byte(x);byte(x>>8)},ascii=s=>{for(const c of s)byte(c.charCodeAt(0))};
 ascii('GIF89a');word(width);word(height);byte(247);byte(0);byte(0);
 for(let i=0;i<256;i++){byte(Math.round((i>>5)*255/7));byte(Math.round(((i>>2)&7)*255/7));byte((i&3)*85)}
 byte(33);byte(255);byte(11);ascii('NETSCAPE2.0');byte(3);byte(1);word(0);byte(0);
 for(const frame of frames){
  const pixels=frame.data??frame;if(pixels.length!==width*height*4)throw Error('Invalid frame');
  byte(33);byte(249);byte(4);byte(4);word(Math.max(2,Math.min(65535,Math.round(frame.delay??delay))));byte(0);byte(0);
  byte(44);word(0);word(0);word(width);word(height);byte(0);byte(8);
  let bits=0,n=0,packed=[];const code=c=>{bits|=c<<n;n+=9;while(n>=8){packed.push(bits&255);bits>>=8;n-=8}};
  let dict=new Map(),next=258,prefix=-1;code(256);
  for(let i=0;i<pixels.length;i+=4){const color=(pixels[i]&224)|((pixels[i+1]&224)>>3)|(pixels[i+2]>>6);if(prefix<0){prefix=color;continue}const key=prefix*256+color;const found=dict.get(key);if(found!==undefined){prefix=found;continue}code(prefix);if(next<500){dict.set(key,next++)}else{code(256);dict.clear();next=258}prefix=color}if(prefix>=0)code(prefix);
  code(257);if(n)packed.push(bits&255);
  for(let i=0;i<packed.length;i+=255){const block=packed.slice(i,i+255);byte(block.length);a.push(...block)}byte(0);
 }
 byte(59);return new Uint8Array(a);
}
