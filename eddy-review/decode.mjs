// Keep bytes in memory. WebKit can fail to read blob URLs when offline.
export async function unpack(bytes){
  if(bytes[0]!==31||bytes[1]!==139)return JSON.parse(new TextDecoder().decode(bytes))
  const source=new ReadableStream({start(controller){controller.enqueue(bytes);controller.close()}})
  return new Response(source.pipeThrough(new DecompressionStream('gzip'))).json()
}
