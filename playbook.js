// Shared player for playbook pages. Each <section class="scene"> may set data-dur (ms).
(function(){
  const scenes=[...document.querySelectorAll('.scene')];
  const DUR=scenes.map(s=>+s.dataset.dur||7000);
  const bars=document.getElementById('bars');
  scenes.forEach((_,i)=>{const b=document.createElement('div');b.className='bar';b.innerHTML='<i></i>';b.onclick=()=>go(i);bars.appendChild(b)});
  const fills=[...bars.querySelectorAll('i')];
  const playBtn=document.getElementById('play');
  let cur=0,start=0,elapsed=0,playing=true,ended=false;

  function go(i){
    cur=Math.max(0,Math.min(scenes.length-1,i));
    scenes.forEach((s,j)=>s.classList.toggle('on',j===cur));
    fills.forEach((f,j)=>f.style.width=j<cur?'100%':'0');
    document.getElementById('count').textContent=(cur+1)+' / '+scenes.length;
    elapsed=0;start=performance.now();
    document.dispatchEvent(new CustomEvent('scene',{detail:cur}));
  }
  function tick(now){
    if(playing){
      const t=elapsed+(now-start);
      fills[cur].style.width=Math.min(100,t/DUR[cur]*100)+'%';
      if(t>=DUR[cur]){
        if(cur<scenes.length-1)go(cur+1);
        else{playing=false;ended=true;playBtn.textContent='Replay';}
      }
    }
    requestAnimationFrame(tick);
  }
  function toggle(){
    if(ended){ended=false;go(0);playing=true;playBtn.textContent='Pause';return;}
    if(playing){elapsed+=performance.now()-start;playing=false;playBtn.textContent='Play';}
    else{start=performance.now();playing=true;playBtn.textContent='Pause';}
  }
  document.getElementById('prev').onclick=()=>{ended=false;go(cur-1)};
  document.getElementById('next').onclick=()=>{ended=false;go(cur+1)};
  playBtn.onclick=toggle;
  document.addEventListener('keydown',e=>{
    if(e.key==='ArrowRight')go(cur+1);
    if(e.key==='ArrowLeft')go(cur-1);
    if(e.key===' '){e.preventDefault();toggle();}
  });
  go(0);requestAnimationFrame(tick);
})();
