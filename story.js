function story(el,cfg){
const D=3000,X=[14,50,86],still=matchMedia('(prefers-reduced-motion: reduce)').matches;
el.className='st';
el.innerHTML='<div class="row m"></div><div class="big"><small></small><span></span></div><div class="stage"><div class="pk"></div></div><div class="cap" aria-live="polite"></div><div class="bar" style="--d:'+D+'ms"></div><div class="row"><button class="go p"></button><button class="b">Back</button><button class="n">Next</button></div>';
const q=s=>el.querySelector(s),stage=q('.stage'),pk=q('.pk');
const nodes=cfg.nodes.map((n,k)=>{const d=document.createElement('div');d.className='nd';d.style.left=(X[k]-14)+'%';d.innerHTML='<b>'+n+'</b><span></span>';stage.appendChild(d);return d});
let m=0,i=0,play=false,t,anim,shown;
cfg.modes.forEach((md,k)=>{const b=document.createElement('button');b.textContent=md.name;b.onclick=()=>{m=k;i=0;play=!still;draw()};q('.m').appendChild(b)});
function draw(){
 clearTimeout(t);if(anim)anim.cancel();
 const steps=cfg.modes[m].steps,s=steps[i];let text=['','',''],big=cfg.start,label=cfg.label,state=['','',''],tone='';
 steps.slice(0,i+1).forEach(x=>{if(x.set)x.set.forEach((v,k)=>{if(v!==null)text[k]=v});if(x.big){big=x.big}if(x.label)label=x.label});
 if(s.state)state=s.state;tone=s.tone||'';
 nodes.forEach((d,k)=>{d.firstChild.textContent=(cfg.modes[m].nodes||cfg.nodes)[k];d.className='nd';void d.offsetWidth;d.className='nd '+state[k];d.lastChild.textContent=text[k]});
 const B=q('.big');B.className='big';if(shown!==big||tone){void B.offsetWidth}B.className='big '+tone;shown=big;B.firstChild.textContent=label;B.lastChild.textContent=big;
 if(s.send){const[a,b,name,lost]=s.send;pk.textContent=name;pk.style.background=lost?'#c2410c':'#231a27';
  const end=lost?(X[a]+X[b])/2:X[b];
  const f=[{left:X[a]+'%',top:'8px',opacity:0},{opacity:1,offset:.12},{left:end+'%',top:'8px',opacity:1,offset:.75},{left:end+'%',top:lost?'44px':'30px',opacity:lost?0:1}];
  anim=pk.animate(f,{duration:still?1:1700,fill:'forwards',easing:'ease-in-out'})}
 const c=q('.cap');c.className='cap';void c.offsetWidth;c.className='cap in';c.textContent=s.cap;
 [...q('.m').children].forEach((b,k)=>b.setAttribute('aria-pressed',k===m));
 q('.bar').innerHTML=steps.map((_,k)=>'<i class="'+(k<i?'done':k===i?(play?'now':'done'):'')+'"></i>').join('');
 const last=i===steps.length-1;
 q('.p').textContent=last?'Watch again':play?'Pause':'Play';
 el.classList.toggle('paused',!play);
 if(play&&!last)t=setTimeout(()=>{i++;draw()},D);
}
q('.p').onclick=()=>{const last=i===cfg.modes[m].steps.length-1;if(last){i=0;play=true}else play=!play;draw()};
q('.n').onclick=()=>{play=false;i=Math.min(i+1,cfg.modes[m].steps.length-1);draw()};
q('.b').onclick=()=>{play=false;i=Math.max(i-1,0);draw()};
draw();
if(!still)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();play=true;draw()}},{threshold:.5}).observe(el);
}
