;(()=>{
 const canvas=$('#dots'),ctx=canvas.getContext('2d'),photo=$('#sculpture img'),button=$('#reveal')
 const bytes=atob(window.portraitCloud||'')
 delete window.portraitCloud
 const bands=Array.from({length:16},()=>[])
 for(let i=0;i<bytes.length;i+=6){
  const x=(bytes.charCodeAt(i)*256+bytes.charCodeAt(i+1)-512)/1280
  const y=(bytes.charCodeAt(i+2)*256+bytes.charCodeAt(i+3))/1280
  const z=(bytes.charCodeAt(i+4)-22)/640
  const a=Math.random()*Math.PI*2,d=.025+Math.random()*.18
  bands[bytes.charCodeAt(i+5)>>4].push(x,y,z,Math.cos(a)*d,Math.sin(a)*d-.05,Math.random()*.35+y*.16)
 }
 const points=bands.map(b=>new Float32Array(b))
 let yaw=0,pitch=0,tx=0,ty=0,progress=0,goal=0,frame=0,last=0,visible=false
 const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>x*x*(3-2*x)
 const layer=$('#revealed'),face=$('#face'),fc=face.getContext('2d')
 const depth=atob(window.headDepth),cols=73,rows=97
 delete window.headDepth
 const vx=new Float32Array(cols*rows),vy=new Float32Array(cols*rows)
 const rowIndex=new Uint16Array(cols)
 let tex,buffer,out,W,H
 // Use one neck pivot for the particle cloud and the textured head.
 function weight(y){return 1-ease(clamp((y-.265)/.105))}
 function prepare(){
  if(!photo.complete||!photo.naturalWidth)return
  W=Math.min(576,Math.max(240,Math.round(canvas.width*.4)))
  H=Math.round(W*1.05)
  face.width=W;face.height=H
  const source=document.createElement('canvas')
  source.width=W;source.height=W
  const g=source.getContext('2d')
  g.imageSmoothingQuality='high'
  g.drawImage(photo,photo.naturalWidth*.5-photo.naturalHeight*.2,0,photo.naturalHeight*.4,photo.naturalHeight*.4,0,0,W,W)
  tex=g.getImageData(0,0,W,W).data
  buffer=fc.createImageData(W,H);out=buffer.data
  wake()
 }
 photo.addEventListener('load',prepare)
 function head(c,s,v,w){
  if(!tex)return
  if(Math.abs(yaw)+Math.abs(pitch)<.001){
   layer.classList.remove('tracking')
   fc.clearRect(0,0,W,H)
   return
  }
  // Rotate the measured 3D surface. The last rows are fixed at the collar.
  for(let j=0;j<rows;j++){
   const y=j/240,a=weight(y)
   for(let i=0;i<cols;i++){
    const p=j*cols+i,x=(i/72-.5)*.34,z=(depth.charCodeAt(p)-100)/600-.035
    vx[p]=(.2+x+a*(x*(c-1)+z*s))*W/.4
    vy[p]=(y+a*((y-.225)*(v-1)-(z*c-x*s)*w))*W/.4+H-W
   }
  }
  out.fill(0);rowIndex.fill(0)
  for(let r=0;r<H;r++){
   let left=0,prevY=0
   for(let i=0;i<cols;i++){
    let j=rowIndex[i],p=i+j*cols
    while(j<95&&vy[p+cols]<r){j++;p+=cols}
    rowIndex[i]=j
    const f=clamp((r-vy[p])/(vy[p+cols]-vy[p]||1))
    const right=vx[p]+f*(vx[p+cols]-vx[p])
    const sy=(j+f)*W/96
    if(i&&right>left){
     const scale=1/(right-left),step=W*.85/72
     for(let x=Math.max(0,Math.ceil(left));x<right&&x<W;x++){
      const t=(x-left)*scale,u=.075*W+(i-1+t)*step,h=prevY+t*(sy-prevY)
      if(h<=0||h>=W)continue
      const src=((h|0)*W+(u|0))*4,dst=(r*W+x)*4
      const fx=u%1,fy=h%1
      for(let b=0;b<4;b++){
       const k=src+b,k2=h>=W-1?k:k+W*4
       const top=tex[k]+fx*(tex[k+4]-tex[k])
       out[dst+b]=top+fy*(tex[k2]+fx*(tex[k2+4]-tex[k2])-top)
      }
     }
    }
    left=right;prevY=sy
   }
  }
  fc.putImageData(buffer,0,0)
  layer.classList.add('tracking')
 }
 function paint(){
  const n=canvas.width
  ctx.clearRect(0,0,n,n)
  layer.style.opacity=ease(clamp((progress-.19)/.7))

  const ax=yaw,ay=pitch
  const c=Math.cos(ax),s=Math.sin(ax),v=Math.cos(ay),w=Math.sin(ay)
  if(progress>.19)head(c,s,v,w)
  if(progress===1)return
  for(let b=0;b<points.length;b++){
   const p=points[b],l=b/15
   const size=Math.max(.95,n*(.00132+.00148*l))
   ctx.fillStyle='rgba('+Math.round(l*l*197)+','+Math.round(185+70*l)+',255,'+(.25+.75*l)+')'
   for(let i=0;i<p.length;i+=6){
    const x=p[i],y=p[i+1],z=p[i+2],f=progress?clamp((progress-p[i+5])/.48):0
    if(f>=1)continue
    const a=weight(y),depth=z-.035
    const u=x+a*(x*(c-1)+depth*s),dy=y+a*((y-.225)*(v-1)-(depth*c-x*s)*w)
    const k=f*f,r=size*(1-k)
    ctx.fillRect((u+.5+p[i+3]*k)*n-r*.5,(dy+p[i+4]*k)*n-r*.5,r,r)
   }
  }
 }
 function tick(now){
  frame=0
  if(!visible||document.hidden)return
  const dt=last?Math.min(70,now-last):16
  last=now
  if(!moving()){progress=goal;yaw=pitch=tx=ty=0}
  const blend=1-Math.exp(-dt/108)
  yaw+=(tx-yaw)*blend;pitch+=(ty-pitch)*blend
  if(progress!==goal)progress=clamp(progress+Math.sign(goal-progress)*dt/840)
  paint()
  if(progress!==goal||Math.abs(yaw-tx)+Math.abs(pitch-ty)>.001)wake()
  else last=0
 }
 function wake(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(tick)}
 hero.addEventListener('pointermove',e=>{
  if(!moving()||(e.pointerType==='touch'&&!visual.contains(e.target)))return
  const r=visual.getBoundingClientRect()
  tx=(clamp((e.clientX-r.left)/r.width)*2-1)*.205
  ty=(clamp((e.clientY-r.top)/r.height)*2-1)*.096
  wake()
 })
 function center(){tx=ty=0;wake()}
 hero.addEventListener('pointerleave',center)
 hero.addEventListener("pointerup",e=>{if(e.pointerType==="touch")center()})
 hero.addEventListener("pointercancel",center)
 button.onclick=()=>{
  goal=1-goal
  button.setAttribute('aria-pressed',String(!!goal))
  button.querySelector('span').textContent=goal?'Show dots':'Reveal'
  center()
 }
 $('#expand-face').onclick=()=>{
  const image=photo.cloneNode()
  image.className='close-up';image.removeAttribute('style')
  inside.replaceChildren(image);show('PORTRAIT','Shubham Kumar Verma')
 }
 $('#motion').addEventListener('click',center)
 new ResizeObserver(()=>{
  canvas.width=canvas.height=Math.min(1440,Math.round(visual.clientWidth*Math.min(devicePixelRatio*1.5,2)))
  prepare()
  wake()
 }).observe(visual)
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;wake()}).observe(visual)
 document.addEventListener('visibilitychange',center);reduce.addEventListener('change',center)
 if(!bytes.length){layer.style.opacity=1;button.hidden=true}
})()
