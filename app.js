const $=id=>document.getElementById(id)
const paths={
chevron:'M6 9l6 6 6-6',
all:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
movies:'M3 10h18v11H3zM3 10L2 6l18-4 1 4zM6 5l3 3m3-4 3 3',
tv:'M2 6h20v14H2zM8 2l4 4 4-4M7 22h10',
youtube:'M2 6Q2 4 5 4H19Q22 4 22 7V17Q22 20 19 20H5Q2 20 2 17ZM10 9v6l5-3z',
shorts:'M8 2h8q3 0 3 3v14q0 3-3 3H8q-3 0-3-3V5q0-3 3-3ZM10 9v6l5-3z',
reels:'M7 3H17Q21 3 21 7V17Q21 21 17 21H7Q3 21 3 17V7Q3 3 7 3ZM3 9H21M7 3l4 6m2-6 4 6M10 12v5l4-2.5z',
stats:'M4 20v-7h4v7zM10 20V4h4v16zM16 20V9h4v11z',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2M12 17h.01',
calendar:'M3 5H21V21H3ZM7 3v4m10-4v4M3 10h18M8 15h2',
infinity:'M12 12C8 6 2 5 2 12S8 18 12 12 22 5 22 12 16 18 12 12Z',
bulb:'M9 17c0-5-4-4-4-9a7 7 0 0 1 14 0c0 5-4 4-4 9zM10 21h4',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
skip:'M5 5v14l11-7zM19 5v14',close:'M5 5l14 14M5 19L19 5',
on:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
off:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6'}
const icon=i=>'<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[i]+'"/></svg>'
document.querySelectorAll('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)))
function norm(s){
 return s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f'’]/g,'')
  .replace(/&/g,' and ').replace(/[^a-z0-9]+/g,' ').trim()
}
function canonical(s){
 return norm(s).replace(/\b(kitties|feline|kitty|kitten|cats)\b/g,'cat')
  .replace(/\b(pianist|pianos)\b/g,'piano').replace(/\b(playing|played|plays)\b/g,'play')
  .replace(/\b(kid|child|boy|children)\b/g,'kid').replace(/\b(guy|dude|man)\b/g,'man')
  .replace(/\b(puppy|doggy|dogs)\b/g,'dog').replace(/\b(chases|chased|chasing)\b/g,'chase')
  .replace(/\b(dancing|danced|dances)\b/g,'dance').replace(/\b(talking|talks)\b/g,'talk')
  .replace(/\b(nine nine|9 9)\b/g,'99').replace(/\bmr beast\b/g,'mrbeast')
  .replace(/\b(the|a|an|and|of|in|with|on|to|from|at|for|is)\b/g,' ').replace(/\s+/g,' ').trim()
}
// Adjacent swaps count as one edit. Short names have a tighter budget.
function closeEnough(a,b,whole=false){
 if(a===b)return true
 const n=b.length, limit=n<4?0:n<6?1:n<10?2:Math.min(whole?5:3,Math.floor(n*.25))
 if(!limit||a.length<3||Math.abs(a.length-n)>limit)return false
 let prev, row=Array.from({length:n+1},(_,i)=>i)
 for(let i=1;i<=a.length;i++){
  const next=[i]
  for(let j=1;j<=n;j++){
   let cost=Math.min(row[j]+1,next[j-1]+1,row[j-1]+(a[i-1]!==b[j-1]))
   if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])cost=Math.min(cost,prev[j-2]+1)
   next.push(cost)
  }
  prev=row;row=next
 }
 return row[n]<=limit
}
const keys=videos.map(v=>[...new Set([v.name,v.title,...v.aliases].filter(Boolean).map(canonical).filter(Boolean))])
const compact=s=>s.replace(/ /g,'')
const exact=new Map()
keys.forEach((aliases,i)=>aliases.forEach(alias=>{
 const key=compact(alias)
 if(!exact.has(key))exact.set(key,new Set())
 exact.get(key).add(i)
}))
function matches(str,id){
 const q=canonical(str)
 if(!q||/^(movie|film|video|series|tv|show|tv show|clip|scene|no idea|i dont know|idk)$/.test(q))return false
 const flat=compact(q)
 if(exact.has(flat))return exact.get(flat).has(id)
 const sequel=q.match(/^(.+) (?:[2-9]|ii|iii|iv|two|three|four)$/)
 if(sequel&&videos[id].category==='movies'&&canonical(videos[id].name)===sequel[1])return false
 const words=q.split(' ')
 const clean=q.replace(/^(?:i think |maybe |its |it s |it might be |movie |show |probably |my guess |that )+/,'').replace(/ (?:movie|film|tv show|show|series|scene|clip|video|i think|maybe|(?:19|20)\d\d)$/,'')
 return keys[id].some(alias=>{
  const key=compact(alias)
  if(clean===alias)return true
  if(key.length<4)return false
  if(closeEnough(compact(clean),key,true))return true
  const parts=alias.split(' ')
  if(parts.length===1){
   // Avoid accepting common filler words as short titles.
   if(words.includes(alias))return key.length>=5||words.length<=3
   return key.length>=6&&words.some(w=>closeEnough(w,key))
  }
  let remaining=words.slice(),hits=0,letters=0
  for(const word of parts){
   let i=remaining.indexOf(word)
   if(i<0)i=remaining.findIndex(w=>closeEnough(w,word))
   if(i>=0){remaining.splice(i,1);hits++;letters+=word.length}
  }
  return hits===parts.length||(hits>=2&&hits>=parts.length-1&&letters>=key.length*.65)
 })
}
const categories={all:'All clips',movies:'Movies',tv:'TV shows',youtube:'YouTube videos',shorts:'YouTube Shorts',reels:'Instagram Reels'}
const params=new URLSearchParams(location.search)
let category='all',state
function selectCategory(key){
category=Object.hasOwn(categories,key)?key:'all'
state={sound:true,played:0,wins:0,streak:0,best:0,bag:[]}
try{Object.assign(state,JSON.parse(localStorage.getItem('clipdle2-'+category)));state.sound=localStorage.clipSound!=='off'}catch{}
$('category').innerHTML=icon(category)+'<span>'+categories[category]+'</span>'+icon('chevron')
$('category').setAttribute('aria-label','Choose category, '+categories[category])
}
selectCategory(params.get('category'))
function save(){try{localStorage.setItem('clipdle2-'+category,JSON.stringify(state));localStorage.clipSound=state.sound?'on':'off'}catch{}}
let ctx
function beep(freq){
if(!state.sound)return
try{ctx??=new AudioContext();let o=ctx.createOscillator(),g=ctx.createGain();o.type='square';o.frequency.value=freq;g.gain.value=.035;g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.22);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.23)}catch{}
}
function sound(){ $('sound').innerHTML=icon(state.sound?'on':'off');$('sound').ariaLabel=state.sound?'Mute sound':'Enable sound'}
sound();$('sound').onclick=()=>{state.sound=!state.sound;sound();save();beep(660)}
function modal(title,html){$('body').innerHTML='<h2>'+title+'</h2>'+html;document.querySelector('dialog').showModal()}
$('close').onclick=()=>document.querySelector('dialog').close()
$('help').onclick=()=>modal('How to play','<p>Choose a category and guess the clip in three tries. Enter its title or describe what you remember, like “dog chasing deer”. For movies and TV, just the title counts. You can leave out the scene or episode.</p><p>A miss or skip costs one heart and reveals the next still. Movies and TV start with a close-up and get wider each turn. Reels zoom out from a single cover image. A hint is free. The matcher checks common descriptions and typos, so try different wording if needed.</p><p>Daily changes at local midnight. Endless gives you shuffled rounds whenever you like.</p>')
$('stats').onclick=()=>modal('Your stats','<p>Rounds played · '+state.played+'<br>Wins · '+state.wins+'<br>Win rate · '+(state.played?Math.round(state.wins/state.played*100):0)+'%<br>Daily streak · '+state.streak+'<br>Best daily streak · '+state.best+'</p><p>'+categories[category]+' · Saved in this browser.</p>')
function day(){let d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,11,12))/86400000)}
let mode='daily',r,v
function pool(key){return videos.map((v,i)=>key==='all'||v.category===key?i:-1).filter(i=>i>=0)}
$('category').onclick=()=>{
 modal('Choose category','<div class="choices">'+Object.entries(categories).map(([k,name])=>'<button data-key="'+k+'" aria-pressed="'+(k===category)+'">'+icon(k)+name+'<small>'+pool(k).length+'</small></button>').join('')+'</div>')
 document.querySelectorAll('[data-key]').forEach(btn=>btn.onclick=()=>{
 document.querySelector('dialog').close()
 selectCategory(btn.dataset.key);sound();start(mode)
 })
}
function start(m,next=false){
mode=m
const url=new URL(location.href)
url.searchParams.set('category',category)
url.searchParams.set('mode',mode)
history.replaceState(null,'',url)
let n=day(),list=pool(category),id=list[((n%list.length)+list.length)%list.length]
if(state.daily?.day!==n){state.daily={day:n,id,tries:[]};if(state.last<n-1)state.streak=0}
if(state.catalogSize!==list.length){
 state.bag=[]
 state.catalogSize=list.length
}
if(m==='endless'&&(next||!state.endless)){
if(!state.bag.length){
state.bag=list.slice()
for(let j=state.bag.length-1;j>0;j--){
 let k=Math.floor(Math.random()*(j+1))
 ;[state.bag[k],state.bag[j]]=[state.bag[j],state.bag[k]]
}
}
if(state.bag.at(-1)===state.endless?.id&&state.bag.length>1)state.bag.unshift(state.bag.pop())
if(state.bag.at(-1)===id&&state.bag.length>2&&state.bag.at(-2)!==state.endless?.id)state.bag.unshift(state.bag.pop())
state.endless={id:state.bag.pop(),tries:[]}
}
r=state[m];v=videos[r.id]
// Credit previously rejected title guesses in saved rounds once.
if(v.name&&!r.titleChecked){
 const hit=r.tries.findIndex(t=>t&&matches(t,r.id))
 if(hit>=0){
  if(!r.done)state.played++
  if(!r.win){
   state.wins++
   if(m==='daily'){
    state.streak=r.done?1:state.streak+1
    state.last=r.day;state.best=Math.max(state.best,state.streak)
   }
  }
  r.tries.length=hit+1;r.done=true;r.win=true
 }
 r.titleChecked=true
}
$('answer').value='';$('message').textContent=''
for(let a of ['daily','endless'])$(a).setAttribute('aria-pressed',m===a)
size();save();render()
}
$('daily').onclick=()=>start('daily');$('endless').onclick=()=>start('endless')
function render(){
let i=Math.min(2,r.tries.length-(r.win?1:0))
const reel=v.category==='reels',short=v.category==='shorts'
const src=reel?r.id+'.webp':r.id+'-'+i+'.jpg'
$('still').src=src
$('still').style.objectFit=reel?'contain':'cover'
const detail=v.name&&!r.done
const zoom=detail?[v.zoom||(v.category==='movies'?2.6:1.9),1.34,1][i]:1
$('still').style.transformOrigin=(detail&&i===0?v.focus:50)+'% 50%'
$('still').style.transform='scale('+(reel?(r.done?1:[2.4,1.6,1][i]):short?1.14:zoom)+')'
$('still').parentNode.style.backgroundImage=reel?'linear-gradient(#110f27dd,#110f27dd),url('+src+')':'none'
$('label').textContent=(reel?'ZOOM ':'FRAME ')+(i+1)+'/3'
const source=reel?'https://www.instagram.com/reel/'+v.id+'/':short?'https://www.youtube.com/shorts/'+v.id:'https://www.youtube.com/watch?v='+v.id
$('play').hidden=!!r.done;$('result').hidden=!r.done
if(r.done){
$('result').innerHTML='<h2>'+(r.win?'You got it!':'Out of hearts!')+'</h2><a target="_blank" rel="noopener" href="'+source+'">▶ '+v.title+'</a><p>'+(mode==='daily'?'Next daily at midnight':'Endless mode')+' · '+(r.win?r.tries.length:'X')+'/3</p><div class="buttons"><button class="secondary" id="share">Share</button><button class="gold" id="next">'+(mode==='daily'?'Play endless':'Next video')+'</button></div>'
$('next').onclick=()=>start('endless',mode==='endless')
$('share').onclick=async()=>{let s='Clipdle · '+categories[category]+' · '+(mode==='daily'?'Daily #'+(r.day+1):'Endless')+' '+(r.win?r.tries.length:'X')+'/3 '+r.tries.map((t,j)=>r.win&&j===r.tries.length-1?'🟩':t?'🟥':'⬛').join('')+(r.hint?' 💡':'')+'\n'+location.href
try{await navigator.clipboard.writeText(s);$('share').textContent='Copied!'}catch{modal('Share result','<p></p>');$('body').querySelector('p').textContent=s}}
return}
$('hearts').innerHTML=[0,1,2].map(j=>'<svg viewBox="0 0 13 12" aria-hidden="true"><path fill="'+(j<3-i?'#ff5875':'#55496f')+'" d="M1 1h1V0h3v1h1v1h1V1h1V0h3v1h1v1h1v4h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v-1H5v-1H4V9H3V8H2V7H1V6H0V2h1z"/><path fill="#ffffff88" d="M2 2h3v1H3v2H2z"/></svg>').join('')
$('count').textContent='Guess '+(i+1)+' of 3'
$('clue').hidden=!r.hint;$('clue').textContent=v.hint
$('hint').innerHTML=icon('bulb')+(r.hint?'Hide hint':'Hint')
$('skip').lastChild.textContent=i===2?'Give up':reel?'Zoom out':'Skip frame'
$('history').replaceChildren(...r.tries.map(t=>{let a=document.createElement('div');a.textContent=t?'✕   '+t:'Skipped frame';return a}))
}
$('hint').onclick=()=>{r.hint=!r.hint;save();render()}
function guess(t){
if(r.done)return
if(mode==='daily'&&r.day!==day()){start(mode);$('message').textContent='A new daily puzzle has started.';return}
if(t&&r.tries.some(x=>norm(x)===norm(t))){$('message').textContent='Already guessed. Try another description.';return}
r.win=!!t&&matches(t,r.id);r.tries.push(t);r.done=r.win||r.tries.length===3
$('answer').value='';$('message').textContent=t&&!r.done?'Not quite. Try this frame.':''
if(r.done){state.played++;if(r.win)state.wins++
if(mode==='daily'){state.streak=r.win?state.streak+1:0;state.best=Math.max(state.streak,state.best);state.last=r.day}}
beep(r.win?660:t?145:330);if(r.win)setTimeout(()=>beep(990),120)
save();render()
}
$('skip').onclick=()=>guess('')
document.querySelector('form').onsubmit=e=>{e.preventDefault();let t=$('answer').value.trim();if(norm(t))guess(t)}
function size(){$('answer').placeholder=category==='movies'||category==='tv'?(innerWidth<540?'Title or description…':'Just the title or a description…'):innerWidth<540?'Title or description…':'Type a title or describe the video…'}
size();addEventListener('resize',size);start(params.get('mode')==='endless'?'endless':'daily')
setInterval(()=>{if(mode==='daily'&&day()!==r.day)start(mode)},15000)
