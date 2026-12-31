;(()=>{
 const spring='cubic-bezier(.18,.82,.28,1.12)'
 const animate=(el,frames,duration=440,easing=spring)=>moving()?el.animate(frames,{duration,easing}):null
 const hover=e=>fine.matches&&e.pointerType==='mouse'&&moving()
 const ring=$('#ring span')
 all('.project,.photo,#expand-face').forEach(el=>{
  el.addEventListener('pointerenter',e=>{
   if(!hover(e))return
   ring.textContent=el.matches('.project')?'VIEW':'OPEN'
   body.classList.add('viewing')
  })
  for(const event of ['pointerleave','pointercancel','click'])el.addEventListener(event,()=>body.classList.remove('viewing'))
 })
 const resetCursor=()=>body.classList.remove('pointer','viewing')
 fine.addEventListener('change',resetCursor)
 reduce.addEventListener('change',resetCursor)
 $('.cta.small').addEventListener('click',e=>{
  if(!moving())return
  const btn=e.currentTarget,r=btn.getBoundingClientRect(),wave=document.createElement('span')
  wave.className='ripple';wave.style.left=(e.detail?e.clientX-r.left:r.width/2)+'px';wave.style.top=(e.detail?e.clientY-r.top:r.height/2)+'px'
  btn.append(wave)
  animate(wave,[{transform:'scale(0)',opacity:.7},{transform:'scale(18)',opacity:0}],550,'ease-out').onfinish=()=>wave.remove()
 })
 const bars=$('.edit i')
 for(let j=0;j<48;j++){
  const el=document.createElement('b')
  el.style.setProperty('--period',(520+((j*89)%520))+'ms')
  el.style.animationDelay=(-j*181)+'ms'
  el.style.height=(30+Math.abs(Math.sin(j*1.1)*Math.cos(j*.32))*70)+'%'
  bars.append(el)
 }
 $('.ved-audio').append(...Array.from(bars.children,b=>b.cloneNode()))
 all('.project').forEach((card,i)=>{
  card.setAttribute('aria-haspopup','dialog')
  card.insertAdjacentHTML('beforeend','<span class="index" aria-hidden="true">0'+(i+1)+'</span><span class="glare"></span><span class="track"></span>')
  const tag=card.querySelector('small')
  tag.textContent=tag.textContent.split(' / ')[1]
  let raf=0
  card.addEventListener('pointermove',e=>{
   if(!hover(e))return
   cancelAnimationFrame(raf)
   raf=requestAnimationFrame(()=>{
    const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5
    card.style.transform='perspective(1100px) translate3d('+x*7+'px,'+(y*6-5)+'px,0) rotateX('+(-y*9)+'deg) rotateY('+x*10+'deg)'
   })
  })
  const rate=k=>card.querySelectorAll('.sculpture i,.edit b').forEach(el=>el.getAnimations().forEach(a=>a.updatePlaybackRate(k)))
  card.addEventListener('pointerenter',e=>{if(hover(e))rate(1.55)})
  function reset(){cancelAnimationFrame(raf);card.style.removeProperty('transform');rate(1)}
  for(const ev of ['pointerleave','pointercancel','click'])card.addEventListener(ev,reset)
  fine.addEventListener('change',reset);reduce.addEventListener('change',reset)
 })
 const nodes=all('.node'),filters=all('.filters button'),readout=$('#readout')
 let typing=0
 function select(i,instant=false){
  cancelAnimationFrame(typing)
  nodes.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
  const text=tools[i][2]
  $('#explain .sr').textContent=text
  if(instant||!moving()){readout.textContent=text;return}
  const start=performance.now()
  function type(now){
   const k=Math.min(text.length,Math.max(1,Math.ceil((now-start)/7)))
   readout.textContent=text.slice(0,k)
   if(k<text.length&&moving())typing=requestAnimationFrame(type)
   else readout.textContent=text
  }
  typing=requestAnimationFrame(type)
 }
 nodes.forEach((el,i)=>{
  el.dataset.group=['dev','dev','dev','tools','tools','tools','creative','dev'][i]
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&fine.matches)select(i)})
  el.onfocus=()=>{if(el.matches(':focus-visible'))select(i)}
  el.onclick=()=>select(i)
 })
 select(0,true)
 filters.forEach(btn=>btn.onclick=()=>{
  const group=btn.textContent.toLowerCase()
  const before=nodes.map(el=>el.hidden?null:el.getBoundingClientRect())
  const old=$('#explain').getBoundingClientRect().top
  filters.forEach(el=>el.setAttribute('aria-pressed',String(el===btn)))
  nodes.forEach(el=>el.hidden=group!=='all'&&group!==el.dataset.group)
  const positions=nodes.map(el=>el.getBoundingClientRect())
  nodes.forEach((el,i)=>{
   if(el.hidden)return
   const a=before[i],b=positions[i]
   animate(el,[a?{transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px)'}:{opacity:0,transform:'scale(.94)'},{transform:'none',opacity:1}],370)
  })
  const dy=old-$('#explain').getBoundingClientRect().top
  if(dy)animate($('#explain'),[{transform:'translateY('+dy+'px)'},{transform:'none'}],380)
  select(nodes.findIndex(el=>!el.hidden))
  schedule()
 })
 const tabs=all('.selector button'),panels=all('.stage article')
 const vertical=matchMedia('(min-width:861px)')
 const orient=()=>$('.selector').setAttribute('aria-orientation',vertical.matches?'vertical':'horizontal')
 orient();vertical.addEventListener('change',orient)
 function selectEntry(i){
  if(!panels[i].hidden)return
  tabs.forEach((tab,k)=>{
   tab.setAttribute('aria-selected',i===k)
   tab.tabIndex=i===k?0:-1
   panels[k].hidden=i!==k
  })
  const [art,copy]=panels[i].children
  animate(art,[{opacity:.25,clipPath:'inset(0 60% 0 0)'},{opacity:1,clipPath:'inset(0)'}],420,'ease-out')
  animate(copy,[{opacity:0,transform:'translateY(15px)'},{opacity:1,transform:'none'}],470)
  schedule()
 }
 tabs.forEach((tab,i)=>{
  tab.onclick=()=>selectEntry(i)
  tab.onkeydown=e=>{
   const n=({ArrowLeft:i-1,ArrowUp:i-1,ArrowRight:i+1,ArrowDown:i+1,Home:0,End:tabs.length-1})[e.key]
   if(n===undefined)return
   e.preventDefault()
   const k=(n+tabs.length)%tabs.length
   tabs[k].focus();selectEntry(k)
  }
 })
 const linkedEntry=new URLSearchParams(location.search).get('entry')
 if(linkedEntry==='vedantu')selectEntry(1)
 if(linkedEntry==='hackathons'||linkedEntry==='btech')selectEntry(linkedEntry==='hackathons'?2:0)
 all('.gallery .photo').forEach(btn=>{
  const img=btn.firstElementChild
  btn.dataset.caption||=(btn.previousElementSibling?'BATCH // ATES-35886':'CAM_01 // SELECTION CENTRE EAST')+' · 08–12 FEB 2026'
  btn.setAttribute('aria-haspopup','dialog')
  const frame=document.createElement('span');frame.className='archive'
  frame.append(img);btn.append(frame)
  frame.insertAdjacentHTML('beforeend','<span class="brackets" aria-hidden="true"><i></i><i></i><i></i><i></i></span>')
  const caption=document.createElement('span')
  caption.className='caption';caption.textContent=btn.dataset.caption.split(' · ')[0]
  btn.append(caption)
 })
 dialog.addEventListener('close',()=>dialog.classList.remove('zoomed'))
 inside.addEventListener('click',e=>{
  if(!e.target.matches('img.full'))return
  e.target.setAttribute('aria-pressed',dialog.classList.toggle('zoomed'))
  animate(e.target,[{opacity:.7,transform:'scale(.975)'},{opacity:1,transform:'none'}],290)
 })
 const observer=new IntersectionObserver(items=>items.forEach(({target,isIntersecting})=>target.classList.toggle('sleep',!isIntersecting)))
 all('.project,.ved-cover').forEach(el=>observer.observe(el))
 new ResizeObserver(schedule).observe($('.experience'))
 document.fonts.ready.then(schedule)
})()

;(()=>{
 const cv=$('#cv-panel'),zoom=$('#cv-zoom'),paper=$('.cv-paper'),pane=$('.cv-scroll')
 function resize(big){
  paper.classList.toggle('large',big)
  zoom.setAttribute('aria-pressed',big)
  zoom.setAttribute('aria-label',big?'Fit to width':'Zoom in')
 }
 $('#view-cv').addEventListener('click',e=>{
  if(!cv.showModal)return
  e.preventDefault()
  resize(false)
  cv.showModal()
  pane.scrollTo(0,0)
  if(moving())cv.animate([{opacity:0,transform:'translateY(12px) scale(.98)'},{opacity:1,transform:'none'}],260)
 })
 zoom.onclick=()=>resize(!paper.classList.contains('large'))
 $('#cv-close').onclick=()=>cv.close()
 cv.onclick=e=>{
  if(e.target!==cv)return
  const r=cv.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)cv.close()
 }
})()
