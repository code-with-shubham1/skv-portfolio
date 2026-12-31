const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const reduce=matchMedia('(prefers-reduced-motion: reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine) and (min-width:901px)')
const body=document.body,hero=$('#hero'),visual=$('#visual')
let paused=false
const moving=()=>!paused&&!reduce.matches
function dismiss(){ $('#boot')?.remove() }
setTimeout(dismiss,650);addEventListener('keydown',dismiss,{once:true});addEventListener('pointerdown',dismiss,{once:true})
function clock(){const t=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour12:false});all('time').forEach(n=>n.textContent=t)}
clock();setInterval(clock,1000)
const nav=$('nav'),menu=$('#menu')
function toggle(open){
 body.classList.toggle('menu',open);menu.setAttribute('aria-expanded',open);menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')
 $('main').inert=$('footer').inert=open
 if(open)nav.querySelector('a').focus({preventScroll:true})
}
menu.onclick=()=>toggle(!body.classList.contains('menu'))
all('header a').forEach(a=>a.addEventListener('click',()=>toggle(false)))
addEventListener('keydown',e=>{if(e.key==='Escape'&&body.classList.contains('menu')){toggle(false);menu.focus()}})
const tools=[
 ['HTML5','M3 2h18l-2 18-7 2-7-2Z M16 7H8l.5 5h7l-.5 4-3 1-3-1','I used HTML to structure my recipe website.'],
 ['CSS3','M3 2h18l-2 18-7 2-7-2Z M8 7h8l-1 9-3 1-3-1 M9 11h6','I use CSS for responsive layouts and interactive animation.'],
 ['Core Java','M4 10h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z M17 11h2a3 3 0 0 1-2 6 M9 7Q6 5 10 2 M14 7Q11 5 15 2','I practise problem solving with Core Java.'],
 ['Git','M6 7v10M18 7v2q0 4-6 4T6 17 M6 7a2.5 2.5 0 1 1 .1 0M18 7a2.5 2.5 0 1 1 .1 0M6 22a2.5 2.5 0 1 1 .1 0','Version control for tracking changes to code.'],
 ['GitHub','M9 21v-4c-5 1-7-3-7-6q0-3 2-5l.5-4 4 2q4-1 7 0l4-2 .5 4q2 2 2 5c0 4-3 7-7 6v4M9 19q-4 2-7-2','A place to organise repositories and collaborate on code.'],
 ['VS Code','M2 7l3-2 12 10V9L5 19l-3-2L17 2l5 2v16l-5 2Z','My code editor for web development and Java.'],
 ['Video editing','M2 4h20v16H2Z M6 4v16M18 4v16M2 9h4M2 15h4M18 9h4M18 15h4M10 9l5 3-5 3Z','I’ve edited videos for Vedantu.'],
 ['Problem solving','M9 18h6M10 22h4M9 15c0-3-4-3-4-7a7 7 0 0 1 14 0c0 4-4 4-4 7Z','I practise problem solving in Java and during team hackathons.']
]
tools.forEach(([name,path,desc],i)=>{
 const btn=document.createElement('button');btn.className='tile node'
 btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg>'+name
 btn.setAttribute('aria-pressed',String(!i))
 $('.nodes').append(btn)
})
const commands={help:'Try about, skills, work, contact or clear.',about:'B.Tech CSE · CSJMU, Kanpur · Hindi & English',skills:tools.map(t=>t[0]).join(' · '),work:'Recipe website · CSS animation · Vedantu',contact:'shubhamvermamau55@gmail.com',clear:''}
$('form').onsubmit=e=>{e.preventDefault();const c=$('#command'),k=c.value.trim().toLowerCase()||'help';$('output').textContent=Object.hasOwn(commands,k)?commands[k]:'Unknown command. Type help.';c.value='';c.focus()}
for(let i=0;i<23;i++)$('.sculpture').insertAdjacentHTML('beforeend','<i style="--n:'+i+'"></i>')
const data=[
 ['Recipe website','I built a responsive recipe website with HTML and CSS. HTML defines the content and CSS adapts the layout to different screen sizes.','Illustrative cover · HTML and CSS'],
 ['CSS animation project','I created interactive animations using modern CSS. The motion study above illustrates how changing rotation and depth can turn a stack of flat shapes into a moving form.','Illustrative motion study · CSS'],
 ['Vedantu','I worked as a video editor on videos for Vedantu.','Illustrative cover · Video editing']
]
const dialog=$('dialog'),inside=$('#inside')
function show(kind,title){
 $('#kind').textContent=kind
 const h=document.createElement('h3');h.id='title';h.textContent=title;inside.append(h)
 dialog.showModal();dialog.scrollTop=0;body.classList.remove('viewing')
 if(moving())dialog.animate([{transform:'translateY(48px) scale(.94)',opacity:0},{transform:'translateY(-5px) scale(1.008)',opacity:1,offset:.68},{transform:'none'}],{duration:420,easing:'ease-out'})
}
all('.project').forEach(btn=>btn.onclick=()=>{
 const i=Number(btn.dataset.id),[name,desc,note]=data[i]
 inside.replaceChildren(btn.querySelector('.frame').cloneNode(true))
 show(btn.querySelector('.index').textContent+' / '+btn.querySelector('small').textContent,name)
 for(const text of [desc,note]){const p=document.createElement('p');p.textContent=text;inside.append(p)}
})
all('.photo').forEach(btn=>btn.onclick=()=>{const img=btn.querySelector('img').cloneNode();img.className='full';img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label','Zoom '+img.alt);img.setAttribute('aria-pressed','false');img.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();img.click()}};img.loading='eager';inside.replaceChildren(img);show(btn.dataset.caption||'PHOTO',img.alt);dialog.classList.add('lightbox');if(moving())img.animate([{opacity:0,transform:'scale(.9)'},{opacity:1,transform:'scale(1)'}],{duration:480,easing:'cubic-bezier(.2,.85,.25,1)'})})
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
dialog.onclose=()=>{dialog.classList.remove('lightbox');inside.replaceChildren()}
let toastTimer
$('#copyEmail').onclick=async()=>{
 const t=$('#toast'),mail=$('.contacts a')
 try{await navigator.clipboard.writeText(mail.textContent);t.textContent='COPIED!';$('#copyEmail').classList.add('copied')}
 catch{const r=document.createRange();r.selectNodeContents(mail);getSelection().removeAllRanges();getSelection().addRange(r);t.textContent='Email selected. Copy with Ctrl/Cmd + C.'}
 clearTimeout(toastTimer);t.classList.add('show');toastTimer=setTimeout(()=>{t.classList.remove('show');$('#copyEmail').classList.remove('copied')},2000)
}
function decode(el){
 if(!moving()||el.busy)return
 const node=el.firstChild.nodeType===3?el.firstChild:el.lastChild
 if(node.nodeType!==3)return
 if(el.classList.contains('cta'))el.style.width=el.offsetWidth+'px'
 if(!el.hasAttribute('aria-label')&&!el.closest('h1'))el.setAttribute('aria-label',el.textContent)
 el.busy=true;const raw=node.data,chars='01ABCDEF',start=performance.now()
 function frame(now){
 const progress=(now-start)/320
 if(progress>=1||!moving()){node.data=raw;el.style.removeProperty('width');el.busy=false;return}
 node.data=Array.from(raw,(c,i)=>i<raw.length*progress||!/[a-z]/i.test(c)?c:chars[Math.floor(Math.random()*8)]).join('')
 requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
all('h1 b').forEach((el,i)=>setTimeout(()=>decode(el),450+100*i))
all('nav a,.cta').forEach(el=>el.onpointerenter=e=>{if(e.pointerType==='mouse')decode(el)})

const links=all('nav a'),pill=$('nav i'),sections=all('main section')
let ticking=false
function update(){
 ticking=false
 const y=scrollY,h=innerHeight,max=document.documentElement.scrollHeight-h
 $('#progress').style.transform='scaleX('+Math.min(1,y/Math.max(1,max))+')'
 let id=sections.filter(s=>s.getBoundingClientRect().top<h*.4).pop()?.id
 if(y>=max-4)id='contact'
 const active=links.find(l=>l.hash==='#'+id)
 for(const l of links)if(l===active)l.setAttribute('aria-current','location');else l.removeAttribute('aria-current')
 pill.style.opacity=active?1:0
 if(active)pill.style.transform='translateX('+active.offsetLeft+'px) scaleX('+active.offsetWidth/100+')'
 const progress=Math.min(1,Math.max(0,y/Math.max(1,max)))
 const up=$('#up')
 up.classList.toggle('visible',y>h*.5)
 up.inert=y<=h*.5
 const poly=['50% 50%']
 for(let j=0;j<=8;j++){
  const alpha=Math.PI*2*Math.min(j/8,progress)
  poly.push((50+72*Math.sin(alpha))+'% '+(50-72*Math.cos(alpha))+'%')
 }
 up.firstChild.style.clipPath='polygon('+poly.join(',')+')'
 visual.style.transform=moving()?'translateY('+Math.min(y*.08,70)+'px)':'none'
}
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(update)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',()=>{if(innerWidth>850)toggle(false);schedule()})
new ResizeObserver(schedule).observe(body);update()
const io=new IntersectionObserver(items=>items.forEach(({isIntersecting,target})=>{
 if(isIntersecting){if(moving())target.classList.add('reveal');io.unobserve(target)}
}),{threshold:.06})
all('.block h2,.tile,.experience').forEach((el,i)=>{el.style.setProperty('--delay',(el.matches('.project')?Number(el.dataset.id)*95:i%3*65)+'ms');io.observe(el)})
let tx=0,ty=0,rx=0,ry=0,cursorFrame
function follow(){
 rx+=(tx-rx)*.22;ry+=(ty-ry)*.22
 $('#ring').style.transform='translate3d('+(rx-14)+'px,'+(ry-14)+'px,0)'
 if(Math.abs(tx-rx)+Math.abs(ty-ry)>0.3)cursorFrame=requestAnimationFrame(follow);else cursorFrame=null
}
document.addEventListener('pointermove',e=>{
 if(!fine.matches||!moving()||e.pointerType!=='mouse'){body.classList.remove('pointer');return}
 tx=e.clientX;ty=e.clientY
 if(!body.classList.contains('pointer')){rx=tx;ry=ty;body.classList.add('pointer')}
 $('#dot').style.transform='translate3d('+(tx-2.5)+'px,'+(ty-2.5)+'px,0)'
 $('#spot').style.transform='translate3d('+(tx-310)+'px,'+(ty-310)+'px,0)'
 if(!cursorFrame)follow()
})
document.documentElement.onpointerleave=()=>body.classList.remove('pointer')
all('.tile,.magnetic').forEach(el=>{
 el.addEventListener('pointermove',e=>{
 if(!moving()||!fine.matches||e.pointerType!=='mouse')return
 const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top
 el.style.setProperty('--x',x+'px');el.style.setProperty('--y',y+'px')
 if(el.classList.contains('magnetic'))el.style.transform='translate('+((x-r.width/2)*.11)+'px,'+((y-r.height/2)*.18)+'px)'
 });el.onpointerleave=()=>el.style.removeProperty('transform')
})

// Measure the fixed cell, so tilting never feeds back into the pointer coordinates.
const profile=$('.profile'),portrait=$('.portrait')
const desktopTilt=matchMedia('(hover:hover) and (pointer:fine) and (min-width:901px) and (prefers-reduced-motion:no-preference)')
const shutter=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting){
  profile.classList.add('ready')
  shutter.disconnect()
 }
},{threshold:.12})
shutter.observe(profile)
let tiltFrame=0
function levelPortrait(){
 cancelAnimationFrame(tiltFrame)
 portrait.style.removeProperty('transform')
 portrait.style.removeProperty('--dx')
 portrait.style.removeProperty('--dy')
}
profile.addEventListener('pointermove',event=>{
 if(!desktopTilt.matches||!moving()||event.pointerType!=='mouse')return
 cancelAnimationFrame(tiltFrame)
 tiltFrame=requestAnimationFrame(()=>{
  const rect=profile.getBoundingClientRect()
  const dx=(event.clientX-rect.left)/rect.width-.5
  const dy=(event.clientY-rect.top)/rect.height-.5
  portrait.style.transform='rotateX('+(-dy*7)+'deg) rotateY('+(dx*9)+'deg)'
  portrait.style.setProperty('--dx',dx*9+'px')
  portrait.style.setProperty('--dy',dy*6+'px')
 })
})
for(const event of ['pointerleave','pointercancel','click'])profile.addEventListener(event,levelPortrait)
desktopTilt.addEventListener('change',levelPortrait)
$('#motion').addEventListener('click',levelPortrait)
window.addEventListener('blur',levelPortrait)

// The pivot stays fixed as the visitor drags the badge horizontally.
const pass=$('.pass'),arm=$('.lanyard'),stage=$('.pass-stage'),switches=all('.profile-switch button')
let angle=-5,speed=0,drag=null,frame=0,previous=0,visible=false,limit=14
function paintPass(){arm.style.transform='translateX(-50%) rotate('+angle+'deg)'}
function settle(){
 cancelAnimationFrame(frame)
 angle=-5;speed=previous=0;drag=null
 paintPass()
}
function tick(now){
 if(!moving()||!visible||stage.inert||document.hidden)return settle()
 const dt=previous?Math.min(2,(now-previous)/16.667):1
 previous=now
 speed=(speed-(angle+5)*.018*dt)*Math.pow(.946,dt)
 angle+=speed*dt
 if(Math.abs(angle)>limit){angle=Math.sign(angle)*limit;speed*=-.38}
 if(Math.abs(angle+5)+Math.abs(speed)<.025)return settle()
 paintPass();frame=requestAnimationFrame(tick)
}
function swing(v){
 if(!moving()||drag||stage.inert)return
 cancelAnimationFrame(frame);previous=0;speed=v;frame=requestAnimationFrame(tick)
}
new ResizeObserver(()=>{
 const length=Math.max(54,Math.min(190,(stage.clientHeight-pass.offsetHeight-68)*.68))
 $('.strap').style.setProperty('--strap',length+'px')
 limit=Math.max(7,Math.min(24,Math.atan((stage.clientWidth-pass.offsetWidth-12)/(2*(length+pass.offsetHeight)))*180/Math.PI))
}).observe(stage)
new IntersectionObserver(([entry])=>{
 visible=entry.isIntersecting
 if(visible)swing(1.55);else settle()
},{threshold:.24}).observe(stage)
pass.onpointerdown=e=>{
 if(!moving()||!e.isPrimary||e.button!==0)return
 cancelAnimationFrame(frame)
 drag={x:e.clientX,start:angle,id:e.pointerId,moved:false}
 pass.setPointerCapture(e.pointerId)
}
pass.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dx=e.clientX-drag.x
 if(Math.abs(dx)<4&&!drag.moved)return
 drag.moved=true
 const next=Math.min(limit,Math.max(-limit,drag.start-dx*.18))
 speed=Math.min(1.8,Math.max(-1.8,(next-angle)*.45));angle=next;paintPass()
}
pass.onlostpointercapture=()=>{if(drag){const v=drag.moved?speed:1.7;drag=null;swing(v)}}
pass.onclick=e=>{if(!moving())switches[1].click();else if(!e.detail)swing(1.7)}
switches.forEach((button,i)=>button.onclick=()=>{
 profile.classList.toggle('photo-mode',!!i)
 stage.inert=!!i;$('.float').inert=!i
 switches.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 if(i)settle();else swing(1.5)
})
reduce.addEventListener('change',settle)
$('#motion').addEventListener('click',settle)

// A direct link should open the pass even when the last view was Portrait.
function revealID(instant=false){
 if(stage.inert)switches[0].click()
 profile.focus({preventScroll:true})
 profile.scrollIntoView({block:'start',behavior:instant||!moving()?'instant':'smooth'})
}
$('.id-shortcut').addEventListener('click',event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
 event.preventDefault()
 if(location.hash!=='#id-view')history.pushState(null,'','#id-view')
 revealID()
})
addEventListener('hashchange',()=>{if(location.hash==='#id-view')revealID()})
if(location.hash==='#id-view'||(!location.hash&&new URLSearchParams(location.search).get('view')==='id-card')){
 addEventListener('load',()=>revealID(true),{once:true})
}
