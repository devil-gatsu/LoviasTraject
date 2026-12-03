/* GBW HUD 2.2 — observational Colyseus Schema state tracker.
   Reads the standard room-schema handshake and authorized room state frames;
   never alters frames, sends player commands or accesses pixels/cookies.
   No network or game object modification other than transparently wrapping WebSocket constructor.
   Unknown protocol versions fail CLOSED (no position emitted).
*/
(() => {
 'use strict';
 if (window.__GBW_STATE_TRACKER_V22__) return;
 window.__GBW_STATE_TRACKER_V22__ = true;
 const CH='__GBW_STATE_BRIDGE_V22__';
 const primitive = new Set(['string','number','boolean','int8','uint8','int16','uint16','int32','uint32','int64','uint64','float32','float64']);
 const bytesText=new TextDecoder();
 class BinaryReader {
  constructor(bytes){this.b=bytes;this.i=0;this.dv=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength)}
  check(n){if(n<0||this.i+n>this.b.length)throw Error('packet incomplete')}
  u8(){this.check(1);return this.b[this.i++]}
  u16(){this.check(2);const v=this.dv.getUint16(this.i,true);this.i+=2;return v}
  u32(){this.check(4);const v=this.dv.getUint32(this.i,true);this.i+=4;return v}
  read(n){this.check(n);const a=this.b.subarray(this.i,this.i+n);this.i+=n;return a}
  num(){const t=this.u8();if(t<128)return t;if(t>=224)return t-256;
   switch(t){case 0xcc:return this.u8();case 0xcd:return this.u16();case 0xce:return this.u32();case 0xcf:{this.check(8);const n=this.dv.getBigUint64(this.i,true);this.i+=8;return Number(n)}
    case 0xd0:{this.check(1);const x=this.dv.getInt8(this.i);this.i++;return x}
    case 0xd1:{this.check(2);const x=this.dv.getInt16(this.i,true);this.i+=2;return x}
    case 0xd2:{this.check(4);const x=this.dv.getInt32(this.i,true);this.i+=4;return x}
    case 0xd3:{this.check(8);const x=this.dv.getBigInt64(this.i,true);this.i+=8;return Number(x)}
    case 0xca:{this.check(4);const x=this.dv.getFloat32(this.i,true);this.i+=4;return x}
    case 0xcb:{this.check(8);const x=this.dv.getFloat64(this.i,true);this.i+=8;return x}
    default:throw Error('unsupported numeric '+t.toString(16));}
  }
  str(){const t=this.u8();let n;if(t>=160&&t<=191)n=t&31;else if(t===0xd9)n=this.u8();else if(t===0xda)n=this.u16();else if(t===0xdb)n=this.u32();else throw Error('not a string');if(n>150000)throw Error('huge string');return bytesText.decode(this.read(n))}
  val(t){if(t==='string')return this.str();if(t==='boolean')return this.u8()!==0;if(t==='number')return this.num();
   const sizes={int8:1,uint8:1,int16:2,uint16:2,int32:4,uint32:4,int64:8,uint64:8,float32:4,float64:8};const n=sizes[t];if(!n)throw Error('unknown primitive '+t);
   this.check(n);const i=this.i;this.i+=n;
   switch(t){case 'int8':return this.dv.getInt8(i);case 'uint8':return this.dv.getUint8(i);case 'int16':return this.dv.getInt16(i,true);case 'uint16':return this.dv.getUint16(i,true);case 'int32':return this.dv.getInt32(i,true);case 'uint32':return this.dv.getUint32(i,true);case 'float32':return this.dv.getFloat32(i,true);case 'float64':return this.dv.getFloat64(i,true);case 'int64':return Number(this.dv.getBigInt64(i,true));case 'uint64':return Number(this.dv.getBigUint64(i,true))}
  }
 }
 const reflectionTypes={
  0:[{name:'types',type:'array',child:1},{name:'rootType',type:'number'}],
  1:[{name:'id',type:'number'},{name:'extendsId',type:'number'},{name:'fields',type:'array',child:2}],
  2:[{name:'name',type:'string'},{name:'type',type:'string'},{name:'referencedType',type:'number'},{name:'childPrimitive',type:'string'},{name:'quantized',type:'ref',child:3}],
  3:[{name:'min',type:'float64'},{name:'max',type:'float64'},{name:'bits',type:'uint8'},{name:'mode',type:'uint8'}]
 };
 class SchemaDecoder {
  constructor(types,rootType=0){this.types=types;this.rootType=rootType;this.refs=new Map([[0,{kind:'ref',schema:rootType,fields:{}}]]);this.latest=null}
  parse(buf){const r=new BinaryReader(buf);let current=this.refs.get(0);let count=0;
   while(r.i<r.b.length){if(++count>100000)throw Error('excess operations');let op=r.u8();
    if(op===255){const refId=r.num();current=this.refs.get(refId);if(!current)throw Error('unknown reference '+refId);continue}
    if(current.kind==='ref'){
     const opcode=(op>>6)<<6,index=op%(opcode||255),field=this.types[current.schema]?.[index];
     if(!field)throw Error('unknown field '+current.schema+'.'+index);
     if(opcode===64){delete current.fields[field.name];continue}
     current.fields[field.name]=this.decodeValue(r,field,opcode,current.fields[field.name]);
    }else{
     if(op===10){current.items.clear();current.indexes.clear();continue}
     if(op===15&&current.kind==='array')continue;
     // arrays may use move operations; do not guess if one arrives
     if([32,33,96,129,160].includes(op))throw Error('unsupported collection operation '+op);
     const index=r.num();if(!Number.isInteger(index)||index<0||index>100000)throw Error('bad collection index');
     let key=current.indexes.get(index);
     if((op&128)===128){key=current.kind==='map'?r.str():index;current.indexes.set(index,key)}
     if(op===64){if(key!==undefined)current.items.delete(key);current.indexes.delete(index);continue}
     if(key===undefined)throw Error('missing collection index');
     const previous=current.items.get(key);const next=this.decodeValue(r,current.child,(op&192),previous);
     current.items.set(key,next);
    }
   }
   return this.refs.get(0)
  }
  decodeValue(r,field,operation,previous){
   if(primitive.has(field.type))return r.val(field.type);
   if(field.type==='quantized')throw Error('unsupported quantized');
   if(!['array','map','ref','set','collection','stream'].includes(field.type))throw Error('unsupported schema field '+field.type);
   const id=r.num();if(!Number.isInteger(id)||id<0||id>1000000)throw Error('invalid ref');
   let ref=this.refs.get(id);let schema=field.child;
   if(r.i<r.b.length&&r.b[r.i]===213){r.u8();schema=r.num()}
   if(ref){if(ref.kind==='ref'&&field.type==='ref'&&schema!==undefined&&schema!==null)ref.schema=schema;return ref}
   ref=field.type==='ref'?{kind:'ref',schema,fields:{}}:{kind:field.type,child:{type:field.childPrimitive|| (typeof field.child==='number'?'ref':'string'),child:field.child},items:new Map(),indexes:new Map()};
   this.refs.set(id,ref);return ref;
  }
 }
 function fieldsOf(x){return x?.kind==='ref'?x.fields:null}
 function unpackTypeTree(node,depth=0){if(depth>8||!node)return null;
  if(node.kind==='ref'){const o={};for(const [k,v]of Object.entries(node.fields))if(!['__proto__','constructor','prototype'].includes(k))o[k]=unpackTypeTree(v,depth+1);return o}
  if(node.items instanceof Map)return [...node.items.values()].map(x=>unpackTypeTree(x,depth+1));return node}
 function gameTypes(reflection){
  const root=fieldsOf(reflection),types=root?.types;if(types?.kind!=='array')throw Error('invalid reflection root');
  const def={};for(const v of types.items.values()){
   const ob=fieldsOf(v);if(!ob||!Number.isInteger(ob.id))continue;
   const t={id:ob.id,extendsId:ob.extendsId,fields:[]};
   const arr=ob.fields;if(arr?.kind!=='array')continue;
   for(const fd of arr.items.values()){
    const f=fieldsOf(fd);if(!f?.name||!f.type)continue;
    t.fields.push({name:f.name,type:f.type,child:Number.isInteger(f.referencedType)&&f.referencedType>=0?f.referencedType:undefined,childPrimitive:f.childPrimitive});
   }
   def[t.id]=t;
  }
  if(!Object.keys(def).length)throw Error('no schema definitions');
  const memo=new Map();
  function merged(id,seen=new Set()){
   if(memo.has(id))return memo.get(id);if(seen.has(id))throw Error('inheritance cycle');seen.add(id);
   const type=def[id];if(!type)throw Error('unknown schema type '+id);
   const inherited=Number.isInteger(type.extendsId)&&def[type.extendsId]?merged(type.extendsId,seen):[];
   const fields=[...inherited,...type.fields];memo.set(id,fields);seen.delete(id);return fields;
  }
  const result={};for(const id of Object.keys(def))result[id]=merged(Number(id));
  const cameraFields=Object.entries(result).filter(([id,fs])=>fs.some(f=>/camera|viewport|zoom|scroll|worldOffset|viewOffset|screenOffset/i.test(f.name))).map(([id,fs])=>({schema:Number(id),names:fs.filter(f=>/camera|viewport|zoom|scroll|offset/i.test(f.name)).map(f=>f.name)})).slice(0,20);
  return {types:result,rootType:root.rootType||0,metadata:{definitions:Object.keys(result).length,playerFields:Object.values(result).filter(fs=>fs.some(f=>f.name==='x')&&fs.some(f=>f.name==='y')).map(fs=>fs.map(f=>f.name).slice(0,30)),cameraFields}};
 }
 function locatePlayers(root){
  const p=fieldsOf(root)?.players;if(!p||p.kind!=='map')return {players:[],why:'players não é mapa do estado'};
  const players=[];
  for(const [key,v] of p.items){const f=fieldsOf(v);if(!f)continue;
   const safeGauge=(v)=>Number.isFinite(v)&&v>=0&&v<=1e6?v:null;
   // Exact HP/Shield are optional read-only extras for the separate strategy HUD.
   // Never modify room state, player identity, aim, camera or existing positions.
   const obj={id:String(key),x:f.x,y:f.y,username:f.username||f.name||'',controller:f.controller||'',team:f.team||'', mobile:f.mobileId||f.mobile||'',
     hp:safeGauge(f.hp),maxHp:safeGauge(f.maxHp),shield:safeGauge(f.shield),maxShield:safeGauge(f.maxShield)};
   if(Number.isFinite(obj.x)&&Number.isFinite(obj.y))players.push(obj);
  }
  return {players,why:players.length?'':'sem coordenadas x/y decodificadas no estado'};
 }
 const sockets=new Map();let seq=0;
 function emit(type,details){try{window.postMessage({channel:CH,type,details},location.origin)}catch{}}
 function observe(socket,data){if(!(data instanceof ArrayBuffer||ArrayBuffer.isView(data)))return;
  const b=data instanceof ArrayBuffer?new Uint8Array(data):new Uint8Array(data.buffer,data.byteOffset,data.byteLength);
  const t=b[0];if(![10,14,15].includes(t))return;
  try{
   if(t===10){const r=new BinaryReader(b.subarray(1));r.read(r.u8());const ser=bytesText.decode(r.read(r.u8()));if(ser!=='schema')return;
    const reflection=new SchemaDecoder(reflectionTypes);reflection.parse(b.subarray(1+r.i));const result=gameTypes(reflection.refs.get(0));socket.decoder=new SchemaDecoder(result.types,result.rootType);socket.valid=true;socket.schema=result.metadata;
    emit('schema',{ok:true,definitions:result.metadata.definitions,coordinateSchemas:result.metadata.playerFields,cameraFields:result.metadata.cameraFields});
   } else {
    if(!socket.valid){if(!socket.warned){socket.warned=true;emit('position_status',{reason:'patch recebido sem schema inicial válido',packet:t});}return;}
    // Decoding a malformed packet corrupts the shadow state; fail closed.
    socket.decoder.parse(b.subarray(1));
    const p=locatePlayers(socket.decoder.refs.get(0));
    if(!p.players.length){emit('position_status',{reason:p.why});return}
    const humans=p.players.filter(x=>x.controller==='human');
    const self=humans.length===1?humans[0]:null;
    emit('position_state',{players:p.players.length,humans:humans.length,
     positions:p.players.map(v=>({id:String(v.id||'').slice(0,80),username:String(v.username||'').slice(0,48),x:v.x,y:v.y,team:String(v.team).slice(0,20),mobile:String(v.mobile).slice(0,30),controller:String(v.controller).slice(0,20),
      hp:v.hp,maxHp:v.maxHp,shield:v.shield,maxShield:v.maxShield})),
     self:self?{x:self.x,y:self.y,team:self.team,mobile:self.mobile,source:'colyseus-schema'}:null,
     reason:self?'':humans.length>1?'mais de um jogador humano; identificação local pendente':'jogador humano não distinguível no estado'});
   }
  }catch(e){socket.valid=false;emit('schema_error',{reason:String(e?.message||e).slice(0,110),packet:t,bytes:b.length})}
 }
 const Native=window.WebSocket;if(typeof Native!=='function')return;
 window.WebSocket=new Proxy(Native,{construct(target,args,newTarget){
  const ws=Reflect.construct(target,args,newTarget);const url=String(args[0]||'');if(!url.startsWith('wss://'))return ws; emit('socket_seen',{host:new URL(url).hostname});
  const st={valid:false,decoder:null,queue:Promise.resolve()};sockets.set(++seq,st);
  ws.addEventListener('message',event=>{
   // Serial queue preserves JOIN -> FULL_STATE -> PATCH ordering even for Blob frames.
   const data=event.data; st.queue=st.queue.then(async()=>{
    const buffer=data instanceof Blob?await data.arrayBuffer():data;observe(st,buffer);
   }).catch(()=>{st.valid=false;emit('position_status',{reason:'Falha ao processar pacote do estado'})});
  });
  ws.addEventListener('close',()=>{st.valid=false;emit('position_status',{reason:'conexão encerrada'})});
  return ws;
 }});
})();
