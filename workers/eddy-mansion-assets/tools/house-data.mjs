import {readFileSync as read} from 'node:fs'
import {parseObjects} from '../src/resources.js'
import {createHouse,batches,furniture,drapes,bulbs,vessels} from '../src/model.js'
import {obstacles} from '../src/plan.js'
const {meshes,packs}=JSON.parse(read('src/scene.json'))
const fitting=read('public/v1/'+packs.fittings.sha+'.bin')
parseObjects(meshes,new Uint8Array(fitting).buffer)
createHouse()
export {furniture,drapes,bulbs,vessels,obstacles,batches}
export const zones=Object.fromEntries(batches.map(b=>[b.name,{lights:b.userData.sources,halos:b.userData.sparks}]))
