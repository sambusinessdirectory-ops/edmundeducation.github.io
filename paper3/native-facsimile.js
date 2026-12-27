(()=>{
  'use strict';
  const id=document.body.dataset.reader;
  const key=`edmund-paper3-native-${id}-v1`;
  const pages=[...document.querySelectorAll('.paper-page')];
  const checks=[...document.querySelectorAll('[data-read]')];
  const notes=[...document.querySelectorAll('[data-note]')];
  const zh=document.querySelector('#toggle-zh');
  let saved={};
  try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{};}catch{}
  for(const box of checks)box.checked=saved[`read-${box.dataset.read}`]===true;
  for(const note of notes){
    const stored=saved[`note-${note.dataset.note}`];
    if(note.matches('input[type="radio"],input[type="checkbox"]'))note.checked=stored===true;
    else note.value=stored||'';
  }
  if(saved.zh===false)zh.checked=false;
  function update(){
    for(const counter of document.querySelectorAll('[data-count-for]')){
      const field=document.getElementById(counter.dataset.countFor);
      counter.textContent=`${(field?.value.trim().match(/\S+/g)||[]).length} words`;
    }
    document.body.classList.toggle('hide-zh',!zh.checked);
    document.querySelector('#progress').textContent=`${checks.filter(box=>box.checked).length} / ${checks.length}`;
  }
  function persist(){
    const data={zh:zh.checked};
    for(const box of checks)data[`read-${box.dataset.read}`]=box.checked;
    for(const note of notes)data[`note-${note.dataset.note}`]=note.matches('input[type="radio"],input[type="checkbox"]')?note.checked:(note.dataset.curationManual ?? note.value);
    try{localStorage.setItem(key,JSON.stringify(data));}catch{}
  }
  let timer;
  function schedule(){update();clearTimeout(timer);timer=setTimeout(persist,200);}
  for(const input of [...checks,...notes,zh]){
    input.addEventListener('input',schedule);
    input.addEventListener('change',schedule);
  }
  for(const button of document.querySelectorAll('[data-filter]'))button.addEventListener('click',()=>{
    const type=button.dataset.filter;
    for(const page of pages)page.hidden=type!=='all'&&page.dataset.kind!==type;
    for(const item of document.querySelectorAll('[data-filter]'))item.setAttribute('aria-pressed',String(item===button));
    pages.find(page=>!page.hidden)?.scrollIntoView({block:'start'});
  });
  function onHash(){
    const target=document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if(!target||!target.classList.contains('paper-page'))return;
    if(target.hidden)document.querySelector('[data-filter="all"]').click();
    for(const link of document.querySelectorAll('aside nav a'))link.toggleAttribute('aria-current',link.hash===location.hash);
    target.scrollIntoView({block:'start'});
  }
  window.addEventListener('hashchange',onHash);
  document.querySelector('#print-reader').addEventListener('click',()=>{persist();window.print();});
  if(id==='2023-b2'){
    const launch=document.createElement('button');
    launch.type='button';
    launch.id='curation-launch';
    launch.className='curation-launch';
    launch.textContent='✦ Super Curation';
    launch.setAttribute('aria-label','開啟 2023 B2 Super Curation');
    launch.addEventListener('click',()=>{location.href='/paper3/2023-b2/?curation=1';});
    document.querySelector('.toolbar')?.append(launch);
  }
  if(id==='2021-b2'&&!document.getElementById('paper3-2021-b2-curation-data')){
    const version='20261201-stage4-podcast-boundaries-v10';
    const styles=[
      ['/paper3/2021-b2/super-curation.css', 'paper3-2021-b2-curation-css'],
      ['/paper3/2021-b2/super-curation-category.css', 'paper3-2021-b2-curation-category-css'],
      ['/paper3/2021-b2/super-curation-podcast.css', 'paper3-2021-b2-curation-podcast-css'],
      ['/paper3/2021-b2/super-curation-stage4.css', 'paper3-2021-b2-curation-stage4-css'],
      ['/paper3/2021-b2/super-curation-stage5.css', 'paper3-2021-b2-curation-stage5-css']
    ];
    const scripts=[
      ['/paper3/2021-b2/super-curation-data.js', 'paper3-2021-b2-curation-data'],
      ['/paper3/2021-b2/super-curation-category-data.js', 'paper3-2021-b2-curation-category-data'],
      ['/paper3/2021-b2/dse-listening-2021-transcript.js', 'paper3-2021-b2-listening-transcript'],
      ['/paper3/2021-b2/dse-listening-2021-transcript-zh.js', 'paper3-2021-b2-listening-transcript-zh'],
      ['/paper3/2021-b2/super-curation-podcast-data.js', 'paper3-2021-b2-curation-podcast-data'],
      ['/paper3/2021-b2/super-curation-stage4-data.js', 'paper3-2021-b2-curation-stage4-data'],
      ['/paper3/2021-b2/super-curation-stage5-data.js', 'paper3-2021-b2-curation-stage5-data'],
      ['/paper3/2021-b2/super-curation-stage5-flow.js', 'paper3-2021-b2-curation-stage5-flow']
    ];
    let pending=styles.length+scripts.length;
    const startCuration=()=>{
      pending-=1;
      if(pending>0)return;
      const controller=document.createElement('script');
      controller.src=`/paper3/2021-b2/super-curation.js?v=${version}`;
      controller.id='paper3-2021-b2-curation-controller';
      document.head.append(controller);
    };
    for(const [href,elementId] of styles){
      const css=document.createElement('link');
      css.rel='stylesheet';
      css.href=`${href}?v=${version}`;
      css.id=elementId;
      css.addEventListener('load',startCuration,{once:true});
      css.addEventListener('error',startCuration,{once:true});
      document.head.append(css);
    }
    for(const [src,elementId] of scripts){
      const data=document.createElement('script');
      data.src=`${src}?v=${version}`;
      data.id=elementId;
      data.addEventListener('load',startCuration,{once:true});
      data.addEventListener('error',startCuration,{once:true});
      document.head.append(data);
    }
  }
  window.addEventListener('pagehide',persist);
  update();
  if(location.hash)requestAnimationFrame(onHash);
})();
