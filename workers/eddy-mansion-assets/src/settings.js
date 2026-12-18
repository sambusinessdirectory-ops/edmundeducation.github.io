const memory=new Map()
export function recall(key,initial=null){
 if(memory.has(key))return memory.get(key)
 try{return JSON.parse(localStorage.getItem('family.v1.'+key))??initial}catch{return initial}
}
export function remember(key,value){
 memory.set(key,value)
 try{localStorage.setItem('family.v1.'+key,JSON.stringify(value))}catch{}
}
