function paint(){
const canvas=document.querySelector('canvas'), c=canvas.getContext('2d'),w=canvas.width=Math.round(innerWidth/3),h=canvas.height=Math.round(innerHeight/3)
let seed=33
const rand=()=> (seed=seed*16807%2147483647)/2147483647
function box(x,y,a,b,color){c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),Math.ceil(a),Math.ceil(b))}
const g=c.createLinearGradient(0,0,0,h)
;['#100e23','#181537','#252055','#513c91','#a16acd'].forEach((s,i)=>g.addColorStop([0,.4,.66,.86,1][i],s))
box(0,0,w,h,g)
for(let i=0;i<w*h/510;i++){
let x=rand()*w,y=rand()*h*.85,t=rand()
box(x,y,1,1,t>.75?'#fff0ce':t>.4?'#9c8bc9':'#554c86')
if(t>.935){let color=rand()>.6?'#ffda84':'#baa3ff';box(x-1,y,3,1,color);box(x,y-1,1,3,color);box(x,y,1,1,'white')}
}
for(let i=0;i<2;i++){
let x=w*(i?.84:.14),y=h*(i?.34:.21)
for(let j=0;j<12;j++)box(x+j*2,y-j,2,1,'rgba(178,157,255,'+(1-j/12)*.8+')')
box(x,y-1,1,3,'#f8dbff')
}
for(let i=0;i<25;i++){
let x=rand()*w,y=h*(.59+rand()*.32),r=rand()*32+7
for(let j=0;j<8;j++)box(x+rand()*r,y-Math.floor(rand()*4)*2,rand()*r,2,'#9d75ec20')
}
function tree(x,y,s,color){
box(x-1,y-s,2,s+4,color)
for(let i=0;i<5;i++){
let a=s*(.23+i*.034)
for(let j=0;j<a;j++){let r=Math.floor(j*.48);box(x-r,y-s+i*s*.14+j,2*r+1,1,color)}
}}
for(let layer=0;layer<4;layer++){
let col=['#493777','#322861','#201a45','#100e28'][layer],noise=0
for(let x=0;x<w;x++){
noise=noise*.92+rand()*2-1
let edge=Math.pow(Math.abs(2*x/w-1),2)
let y=h*(.83+layer*.059-edge*(.13-layer*.021))+Math.sin(x/17+layer*5)*6+Math.sin(x/8)*2+noise
box(x,y,1,h,col)
if(layer>1&&rand()<.18)tree(x,y+3,(rand()*.8+.2)*(layer==3?30+edge*32:19),col)
}}
}
paint();addEventListener('resize',paint)
