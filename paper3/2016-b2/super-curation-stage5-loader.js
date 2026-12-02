(() => {
  'use strict';
  /* Local-review loader; baseline d434c49d800bb289b031609f696e857373128648.
     Runtime provenance is embedded in the deterministic gzip payload. */
  const runtimeUrl='/paper3/2016-b2/stage5-runtime.js.gz?v=20261201-stage5-v3-unified';
  const stage=document.querySelector('.curation-stage-item[data-stage="writing"]');
  const fail=error=>{
    console.error('2016 Stage 5 runtime could not be loaded.',error);
    if(stage){stage.disabled=true;stage.title='三篇寫作模組未能載入，請重新整理頁面。';stage.querySelector('.curation-stage-count').textContent='載入失敗';}
  };
  (async()=>{
    if(typeof DecompressionStream!=='function')throw new Error('This browser does not support gzip runtime decompression.');
    for(let attempt=0;!window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG&&attempt<120;attempt+=1)await new Promise(resolve=>setTimeout(resolve,50));
    if(!window.EDMUND_2016_B2_CURATION_STAGE4_DEBUG)throw new Error('Stage 4 prerequisite handshake timed out.');
    const response=await fetch(runtimeUrl,{cache:'force-cache'});if(!response.ok||!response.body)throw new Error(`Runtime request failed (${response.status}).`);
    const code=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text();
    await new Promise((resolve,reject)=>{const source=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));const script=document.createElement('script');script.src=source;script.onload=()=>{URL.revokeObjectURL(source);script.remove();resolve();};script.onerror=()=>{URL.revokeObjectURL(source);script.remove();reject(new Error('Runtime execution failed.'));};document.head.append(script);});
    if(!window.EDMUND_2016_B2_CURATION_STAGE5_DEBUG)throw new Error('Runtime handshake failed.');stage.disabled=false;
  })().catch(fail);
})();
