// One local command. Replace the generated bank only after a complete, validated rebuild.
import fs from 'node:fs'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('../../',import.meta.url)))
const check=process.argv.includes('--check')
const stage=fs.mkdtempSync('eddy-review/.candidate-')
const bank='workers/edmund-eddy-review-bank/public/bank',next=stage+'/bank',old=stage+'/previous'
function run(...args){
  const result=spawnSync(process.execPath,args,{stdio:'inherit',env:{...process.env,EDDY_CANDIDATE:next}})
  if(result.error)throw result.error
  if(result.status!==0)throw Error('Check failed for '+args.at(-1))
}
function snapshot(dir){
  const files=fs.readdirSync(dir).sort()
  if(files.some(f=>!/^([a-f0-9]{20}\.bin|catalog\.bin|coverage\.json)$/.test(f)||!fs.lstatSync(dir+'/'+f).isFile()))throw Error('Unexpected files in '+dir)
  return files
}
try{
  run('tools/eddy-review/build.mjs')
  run('tools/eddy-review/audit.mjs')
  run('--test','tools/eddy-review/test.mjs')
  run('tools/eddy-review/test-scale.mjs')
  const before=fs.existsSync(bank)?snapshot(bank):[],after=snapshot(next)
  const equal=JSON.stringify(before)===JSON.stringify(after)&&after.every(name=>fs.readFileSync(bank+'/'+name).equals(fs.readFileSync(next+'/'+name)))
  if(equal)console.log('The bank matches the current course files.')
  else if(check)throw Error('The committed bank differs. Run the refresh command and inspect the new files.')
  else{
    if(fs.existsSync(bank))fs.renameSync(bank,old)
    try{fs.renameSync(next,bank)}
    catch(e){if(fs.existsSync(old))fs.renameSync(old,bank);throw e}
    console.log('Updated the local question bank. Review the changes before release.')
  }
}finally{
  // Preserve the original if a filesystem problem also prevented automatic rollback.
  if(fs.existsSync(old)&&!fs.existsSync(bank))console.error('Recover the previous bank from',old)
  else fs.rmSync(stage,{recursive:true,force:true})
}
