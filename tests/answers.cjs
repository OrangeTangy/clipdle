const fs=require('node:fs')
const assert=require('node:assert/strict')
const vm=require('node:vm')
const app=fs.readFileSync('app.js','utf8')
const {videos,matches}=vm.runInNewContext(fs.readFileSync('videos.js','utf8')+'\n'+app.slice(app.indexOf('function norm'),app.indexOf('const categories'))+'\n;({videos,matches})')
let count=0
videos.forEach((v,i)=>{
 for(const s of [v.title,v.name,...v.aliases].filter(Boolean)){
  assert(matches(s,i),s+' should count for '+v.title)
  count++
 }
 if(v.name){
  assert(matches(v.name.toUpperCase()+'!',i))
  assert(!matches('no idea',i))
  assert(!matches('the movie',i))
 }
 for(const file of v.clock?Object.values(v.presets):v.cover?[v.cover]:v.category==='reels'?[i+'.webp']:[0,1,2].map(j=>i+'-'+j+'.jpg'))assert(fs.existsSync(file),file)
})
for(const [id,inputs] of [
 [1,['Breaking Bad','breakin bad','brekaing baad','breakingbad','i think its breaking bad','Walter White','braking bad']],
 [7,['Shrek','sherk','shrek!','shreck','shrk','the movie shrek','green ogre']],
 [0,['a kitten playing the piano','keybord kat','cat plays a keyboard']],
 [10,['jurasic park','jurassic park']],
 [24,['brooklyn 99','Brooklyn Nine-Nine']],
 [29,['lotr','lord of the rings','lord of rings']]
])for(const s of inputs)assert(matches(s,id),s)
for(const [id,s] of [[1,'Better Call Saul'],[1,'Breaking'],[7,'Toy Story'],[7,'Shark'],[7,'Shark Tale'],[20,'Keyboard Cat'],[7,'Shrek 2']])assert(!matches(s,id),'Too broad: '+s)
console.log(count,'title and alias checks across',videos.length,'videos')
