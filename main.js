const $=s=>document.querySelector(s)
const projects=[
['S.A.R.A.L.','Multilingual search · RAG','How can someone find a welfare scheme when they don’t know its official name?','I built a search interface that turns government PDFs into eligibility answers with links back to the source. It accepts voice input and supports six Indian languages.','A first search can miss the most relevant passage. Three retrieval strategies query Pinecone with state and central filters. A critic checks the evidence and can ask for up to three revised searches before the system ranks the passages again.','FastAPI · Next.js · LangChain · Pinecone','S.A.R.A.L.-Scheme-Access-Retrieval-Analysis-Layer-','https://s-a-r-a-l-scheme-access-retrieval-a.vercel.app/'],
['NeedGrid','Payments · Backend','What happens if the same donation reaches the ledger twice?','In a two-person PayPal hackathon team, I built the backend, payment integrations and AI workflows. My teammate built the interface. Donors fund specific items and see progress update as payments arrive.','The server verifies PayPal signatures and uses unique database keys to keep duplicate events from changing balances. Amounts are stored in integer cents. A staff member has to approve each AI-drafted refund before the system can move money.','TypeScript · Fastify · PostgreSQL · PayPal','NeedGrid','https://needgrid-web.onrender.com/'],
['ExaAI Agent','AI agents · Hiring tools','How do you make model output predictable enough for another application to use?','At Blink Analytics I built a résumé screening service. It compares a résumé with a job description and uses Exa to enrich candidate profiles. I deployed it to Google Cloud Run.','The agent chooses which profile links to investigate within a fixed number of turns. Pydantic checks the response against a schema, and automated contract tests verify the fields the hiring platform expects.','Python · Google ADK · Gemini · FastAPI','ExAai-SDK-resume-parser'],
['OpenCode Lab','Developer tools · Orchestration','What should one coding agent hand off to the next?','I built a multi-agent software development workflow in OpenCode. A central orchestrator delegates work to specialized agents, including a planner that maps dependencies and records a blueprint.','Each agent runs in its own session with separate context and tool permissions. The written plan gives the next agent an explicit implementation target and makes the handoff easier to inspect.','OpenCode · Agent orchestration · Developer tooling','Multi-agent-system-opencode']
]
const modal=$('dialog')
projects.forEach(([name,group,question,story,detail,stack,path,demo],i)=>{
 const btn=document.createElement('button')
 btn.className='project'
 btn.innerHTML='<small>0'+(i+1)+'</small><strong>'+name+'</strong><span>'+group+'</span><b>↗</b>'
 btn.onclick=()=>{
 $('article').innerHTML='<small>Project 0'+(i+1)+' / 04</small><h2>'+name+'</h2><p><strong>'+question+'</strong></p><p>'+story+'</p><h3>Engineering decisions</h3><p>'+detail+'</p><small>'+stack+'</small><br><a href="https://github.com/Manavv007/'+path+'">View source ↗</a>'+(demo?'<a href="'+demo+'">Live demo ↗</a>':'')
 modal.showModal();modal.scrollTop=0
 }
 $('#list').append(btn)
})
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
let index=0,audio,gain,enabled=false
const still=matchMedia('(prefers-reduced-motion: reduce)'),art=$('#switch'),pic=$('#switch img')
function change(d){
 index=(index+d+3)%3
 pic.src=index+'.webp'
 pic.alt=['Violet metal trefoil knot','Orange ribbed infinity loop','Blue four-lobed metal loop'][index]
 $('output').textContent='0'+(index+1)+' / 03'
 if(!still.matches)art.animate([{opacity:.3,transform:'scale(.82) rotate(-14deg)'},{opacity:1,transform:'none'}],{duration:520,easing:'cubic-bezier(.2,.8,.2,1)'})
}
$('#prev').onclick=()=>change(-1)
$('#next').onclick=art.onclick=()=>change(1)
$('.visual').onkeydown=e=>{if(e.key==='ArrowRight')change(1);if(e.key==='ArrowLeft')change(-1)}
$('#top').onpointermove=e=>{
 if(still.matches||e.pointerType!=='mouse')return
 art.style.setProperty('--rx',(0.5-e.clientY/innerHeight)*16+'deg')
 art.style.setProperty('--ry',(e.clientX/innerWidth-.5)*24+'deg')
}
const clock=()=>{$('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata'})}
clock();setInterval(clock,1000)
$('#sound').onclick=async function(){
 if(!audio){
 audio=new AudioContext();gain=audio.createGain();gain.gain.value=0;gain.connect(audio.destination)
 for(const f of [110,164.81,220,220.32,329.63]){
 const tone=audio.createOscillator();tone.frequency.value=f;tone.connect(gain);tone.start()
 }
 }
 await audio.resume();enabled=!enabled;gain.gain.setTargetAtTime(enabled ? .017 : 0,audio.currentTime,.22)
 this.setAttribute('aria-pressed',enabled);this.innerHTML='<b>▂▅▇▃▆</b> Sound '+(enabled?'on':'off')
}
$('#copy').onclick=async function(){
 try{await navigator.clipboard.writeText('bhavsarmanav14@gmail.com');this.textContent='Copied'}
 catch{const range=document.createRange();range.selectNodeContents($('.email a').firstChild);range.setEnd($('.email a').firstChild,'bhavsarmanav14@gmail.com'.length);getSelection().removeAllRanges();getSelection().addRange(range);this.textContent='Selected'}
 setTimeout(()=>this.textContent='Copy',2200)
}

function orbitalPointer(){
 const ring=document.createElement('div')
 ring.className='orbit'
 ring.setAttribute('aria-hidden','true')
 ring.append(document.createElement('i'))
 document.body.append(ring)
 let x,y,tx,ty,frame=0,previous=0
 function follow(now){
  const k=1-Math.exp(-Math.min(60,now-previous)/48)
  previous=now
  x+=(tx-x)*k
  y+=(ty-y)*k
  ring.style.transform='translate3d('+x+'px,'+y+'px,0)'
  frame=Math.hypot(tx-x,ty-y)>.15?requestAnimationFrame(follow):0
 }
 function hide(){
  cancelAnimationFrame(frame)
  frame=0
  ring.className='orbit'
 }
 function mode(target){
  const state=target?.closest('#switch')?'art':target?.closest('a,button')?'link':'idle'
  if(ring.dataset.mode!==state)ring.dataset.mode=state
 }
 document.addEventListener('pointermove',e=>{
  if(still.matches||e.pointerType!=='mouse'||modal.open){hide();return}
  tx=e.clientX;ty=e.clientY
  if(!ring.classList.contains('visible')){
   x=tx;y=ty
   ring.classList.add('visible')
   follow(performance.now())
  }
  mode(e.target)
  if(!frame){previous=performance.now();frame=requestAnimationFrame(follow)}
 },{passive:true})
 document.addEventListener('scroll',()=>{
  if(ring.classList.contains('visible'))mode(document.elementFromPoint(tx,ty))
 },{passive:true})
 document.addEventListener('pointerdown',e=>e.pointerType==='mouse'?ring.classList.add('down'):hide())
 window.addEventListener('pointerup',()=>ring.classList.remove('down'))
 document.documentElement.addEventListener('pointerleave',hide)
 document.addEventListener('pointercancel',hide)
 document.addEventListener('keydown',hide)
 window.addEventListener('blur',hide)
 still.addEventListener('change',hide)
 new MutationObserver(hide).observe(modal,{attributes:true,attributeFilter:['open']})
}
orbitalPointer()
