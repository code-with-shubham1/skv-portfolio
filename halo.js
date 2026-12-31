(()=>{
 const canvas=$('#dust'),ctx=canvas.getContext('2d'),control=$('#motion')
 const {sin,cos,PI}=Math,T=2*PI
 let running=0,last=0,elapsed=0,visible=true,w=0,x=0,y=0,ax=0,ay=0
 const dust=Array.from({length:850},()=>[Math.random()*T,.22+Math.random()**1.7*.25,Math.random()**3,Math.random()*T])
 const N=112,angles=Array.from({length:N+1},(_,i)=>{const a=T*(i%N)/N;return [cos(a),sin(a),cos(a*2),sin(a*2),cos(a*3),sin(a*3),cos(a*5),sin(a*5)]})
 function size(){
 w=Math.max(1,Math.round(Math.min(1280,canvas.clientWidth*Math.min(devicePixelRatio,1.7))))
 canvas.width=canvas.height=w
 ctx.setTransform(w/1000,0,0,w/1000,w/2,w/2)
 paint()
 }
 function paint(){
 const t=elapsed*.00042
 x+=(ax-x)*.07;y+=(ay-y)*.07
 ctx.clearRect(-500,-500,1000,1000)
 ctx.save();ctx.translate(x*26,y*22)
 const glow=ctx.createRadialGradient(0,0,5,0,0,470)
 glow.addColorStop(0,'#00263233');glow.addColorStop(.54,'#00556955');glow.addColorStop(.76,'#00334544');glow.addColorStop(1,'#00182200')
 ctx.fillStyle=glow;ctx.fillRect(-480,-480,960,960)
 ctx.globalCompositeOperation='lighter'
 for(let k=0;k<4;k++){
 ctx.fillStyle=['#29caec35','#42d8ff55','#42eaff99','#a1ffffde'][k]
 ctx.beginPath()
 for(let i=k;i<dust.length;i+=4){
 const [a,r,s,phase]=dust[i],theta=a+t*.08+s*.25,rad=1000*r+13*sin(t+phase)
 const q=.42+s*1.95
 ctx.rect(cos(theta)*rad,sin(theta)*rad,q,q)
 }
 ctx.fill()
 }
 ctx.rotate(-.53+.13*sin(t*.8)+x*.19)
 // Project a flowing family of closed curves, then layer luminous particles over the filaments.
 for(let j=0;j<28;j++){
 const a=T*j/28
 const u=cos(a),v=sin(a)
 const p=a+t*.65+x*.7,q=2*a-t*.83+y*.8,b=3*a+t*.5
 const c1=cos(p),s1=sin(p),c2=cos(q),s2=sin(q),c3=cos(b),s3=sin(b)
 const rad=323+18*u+17*sin(p*2),shift=26*sin(a-t*.66)
 ctx.beginPath()
 for(let i=0;i<=N;i++){
 const [C,S,C2,S2,C3,S3,C5,S5]=angles[i]
 const r=rad+10*(S2*c1+C2*s1)+8*(C3*c2-S3*s2)+9*(S5*c3+C5*s3)
 const px=C*r+shift+25*v*S2
 const py=S*r+10*v*C+20*c2
 ctx.lineTo(px,py)
 }
 ctx.strokeStyle=j%7===0?'rgba(85,244,255,.63)':u>0?'rgba(0,209,255,.33)':'rgba(0,134,215,.25)'
 ctx.lineWidth=j%7===0?1.15:.85;ctx.stroke()
 if(j%4===0){ctx.lineWidth=6;ctx.strokeStyle='rgba(0,163,221,.055)';ctx.stroke()}
 }
 ctx.restore()
 }
 function frame(now){
 if(visual.classList.contains("rotating")){running=requestAnimationFrame(frame);last=0;return}
 if(last&&now-last<31){running=requestAnimationFrame(frame);return}
elapsed+=last?Math.min(now-last,48):0;last=now;paint();running=requestAnimationFrame(frame)
 }
 function sync(){
 cancelAnimationFrame(running);last=0
 body.classList.remove('pointer')
 if(moving()&&visible&&!document.hidden)running=requestAnimationFrame(frame)
 else paint()
 schedule()
 }
 hero.addEventListener('pointermove',e=>{
 if(!moving()||visual.classList.contains("rotating"))return
 const r=hero.getBoundingClientRect()
 ax=((e.clientX-r.left)/r.width-.5)*2;ay=((e.clientY-r.top)/r.height-.5)*2
 })
 hero.onpointerleave=()=>{ax=ay=0}
 control.onclick=()=>{
 paused=!paused;control.classList.toggle('still',paused);body.classList.toggle('paused',paused)
 control.title=paused?'Resume animation':'Pause animation';control.setAttribute('aria-label',control.title);sync()
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(visual)
 document.addEventListener('visibilitychange',sync);reduce.addEventListener('change',sync)
 new ResizeObserver(size).observe(visual);size();sync()
})()
