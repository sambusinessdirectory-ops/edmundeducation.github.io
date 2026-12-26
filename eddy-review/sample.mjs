import {courses} from './history.mjs'
// An explicitly fictional history. Teacher corrections below are authored examples.
// Real login never uses these entries, even if every history service fails.
export const examples=[
 ['We did a research about sleep.','We conducted research on sleep.','Research 通常是不可數名詞，可以配合 conduct 使用。'],
 ['The number of students are increasing.','The number of students is increasing.','主語是單數的 the number。'],
 ['Although it was raining, but we went out.','Although it was raining, we went out.','Although 已交代讓步關係，主句不需要 but。'],
 ['We discussed about the problem.','We discussed the problem.','Discuss 可以直接接賓語。'],
 ['This will make students to feel more confident.','This will make students feel more confident.','Make + 人 + 原形動詞。'],
 ['I look forward to meet you.','I look forward to meeting you.','這裡的 to 是介詞，後面接動名詞。'],
 ['Less people use the library now.','Fewer people use the library now.','People 是可數名詞的複數形式。'],
 ['Public transport is more cheaper.','Public transport is cheaper.','Cheaper 已是比較級。'],
 ['The teacher gave me an advice.','The teacher gave me a piece of advice.','Advice 是不可數名詞。'],
 ['She suggested me to take a break.','She suggested that I take a break.','可用 suggest that 加子句。'],
 ['We arrived to the station at noon.','We arrived at the station at noon.','車站這類地點一般用 arrive at。'],
 ['I am interested to learn more.','I am interested in learning more.','Interested in 後面可接動名詞。']
]
export async function sampleHistory(bank){
  const rows=[],status={}
  for(const source of Object.keys(courses)){
    status[source]='demo'
    function add(unit,id,extra={}){
      const k=rows.length
      rows.push({source,unit,id,key:JSON.stringify([source,unit,id]),ok:k%5!==2,
        at:Date.now()-(1+(k*13)%61)*86400000,...extra})
    }
    const groups=bank.catalog.sources[source]
    if(source==='writing'){
      examples.forEach(([original,model,comment],i)=>add('practice','example-'+i,{original,model,comment,ok:null}))
    }else if(source==='flash'){
      const unit=Object.keys(groups)[0]
      const lesson=await bank.lookup(source,unit)
      lesson.items.slice(0,12).forEach(([front,meaning],index)=>add(unit,'sample-'+index,{front,meaning,index}))
    }else{
      for(const [unit,data] of Object.entries(groups).slice(0,4)){
        for(const id of data.ids.slice(0,3))add(unit,id)
      }
    }
  }
  return {rows,status,omitted:{}}
}
