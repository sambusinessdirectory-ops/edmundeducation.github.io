import {courses} from './history.mjs'
const allowed=e=>e&&Object.hasOwn(courses,e.source)&&/^[a-f0-9]{24}$/.test(e.item)&&
  typeof e.ok==='boolean'&&Number.isSafeInteger(e.at)&&e.at>0&&Number.isInteger(e.variant)&&e.variant>=0&&e.variant<=31&&
  [e.id,e.run].every(x=>/^[0-9a-f-]{36}$/.test(x))
const strip=({id,item,run,source,at,ok,variant})=>({id,item,run,source,at,ok,variant})
function dbOpen(){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('edmund-eddy-review-v1',1)
    request.onupgradeneeded=()=>{
      const table=request.result.createObjectStore('events',{keyPath:['owner','id']})
      table.createIndex('owner','owner')
    }
    request.onsuccess=()=>resolve(request.result)
    request.onerror=request.onblocked=()=>reject(Error('storage'))
  })
}
async function store(db,owner,events){
  return new Promise((resolve,reject)=>{
    const tx=db.transaction('events',events?'readwrite':'readonly')
    const table=tx.objectStore('events')
    if(events)for(const e of events)table.put({...strip(e),owner,pending:!!e.pending})
    const records=events?null:table.index('owner').getAll(owner)
    tx.oncomplete=()=>resolve(records?.result)
    tx.onabort=tx.onerror=()=>reject(Error('storage'))
  })
}
// Each event has a stable UUID. Replays, two tabs and aborted responses are idempotent.
export class Journal{
  constructor(owner,api,signal,onChange=()=>{}){
    this.owner=owner;this.api=api;this.signal=signal;this.onChange=onChange
    this.local=false;this.remote=false;this.data=new Map();this.pending=new Set()
    this.tail=Promise.resolve();this.cursor=0;this.saving=0;this.revision=0
  }
  get events(){return [...this.data.values()]}
  async open(){
    if(!this.api)return
    try{
      this.db=await dbOpen()
      const rows=await store(this.db,this.owner)
      this.signal.throwIfAborted()
      for(const e of rows)if(allowed(e)){this.data.set(e.id,strip(e));if(e.pending)this.pending.add(e.id)}
      this.revision++
      this.local=true
    }catch{this.local=false}
    await this.sync()
  }
  async persist(rows){
    if(!this.db)return
    try{await store(this.db,this.owner,rows);this.local=true}catch{this.local=false}
  }
  record(e){
    if(this.signal.aborted||!allowed(e)||this.data.has(e.id))return
    this.data.set(e.id,strip(e))
    this.revision++
    if(!this.api)return
    this.pending.add(e.id)
    this.saving++
    const write=this.persist([{...e,pending:true}])
    this.onChange()
    return write.then(()=>{this.saving--;if(!this.signal.aborted)this.onChange();return this.sync()})
  }
  sync(){
    if(!this.api||this.signal.aborted)return
    const task=async()=>{
      try{
        let more=true
        while(more||this.pending.size){
          this.signal.throwIfAborted()
          const batch=Array.from(this.pending).slice(0,100).map(id=>this.data.get(id))
          const rows=await this.api.rpc('eddy_review_sync',{p_events:batch,p_after:this.cursor})
          this.signal.throwIfAborted()
          if(!Array.isArray(rows)||rows.some((x,i)=>!allowed(x)||!Number.isSafeInteger(x.seq)||x.seq<=(i?rows[i-1].seq:this.cursor)))throw Error('sync')
          for(const e of batch)this.pending.delete(e.id)
          for(const e of rows){
            this.data.set(e.id,strip(e));this.pending.delete(e.id)
            this.cursor=Math.max(this.cursor,e.seq)
          }
          if(rows.length)this.revision++
          await this.persist([...batch,...rows])
          more=rows.length===500
        }
        this.remote=true
      }catch{this.remote=false}
      if(!this.signal.aborted)this.onChange()
    }
    return this.tail=this.tail.then(task,task)
  }
  close(){this.db?.close()}
}
