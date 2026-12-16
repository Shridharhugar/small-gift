/* Story navigation. Edit messages in index.html and colours in style.css. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const story = $('story'), finalUI = $('final-ui'), chapters = [...document.querySelectorAll('.chapter')], dots = [...document.querySelectorAll('.progress i')];
  let current = 0, ready = false, failed = false;
  window.portraitActive = true;
  window.hugStartedAt = null;
  const sceneNames = [
    "letter",
    "sorry",
    "proposal",
    "hug",
    "sorry"
];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function burst() {
    if (reduced) return;
    for(let i=0;i<25;i++) {
      const heart=document.createElement('span'); heart.className='burst'; heart.textContent=i%3===0?'✦':'♡'; heart.setAttribute('aria-hidden','true');
      const a=i/25*Math.PI*2, r=65+Math.random()*155;
      heart.style.setProperty('--dx', Math.cos(a)*r+'px'); heart.style.setProperty('--dy', Math.sin(a)*r+'px'); heart.style.setProperty('--rot', Math.random()*100-50+'deg'); heart.style.setProperty('--size', 13+Math.random()*17+'px');
      document.body.append(heart); heart.addEventListener('animationend',()=>heart.remove(),{once:true}); setTimeout(()=>heart.remove(),1600);
    }
  }
  function show(n, focus=true) {
    current = Math.max(0, Math.min(chapters.length-1,n));
    chapters.forEach((ch,i)=>{ch.hidden=i!==current;ch.classList.toggle('active',i===current);});
    dots.forEach((d,i)=>{d.classList.toggle('done',i<current);d.classList.toggle('current',i===current);});
   $('count').textContent =
    String(current + 1).padStart(2, '0') +
    ' — ' +
    String(chapters.length).padStart(2, '0'); $('back').disabled=current===0;
    window.currentASCIIScene = sceneNames[current];
    if(window.loadASCIIScene) window.loadASCIIScene(window.currentASCIIScene);
    if(focus) chapters[current].querySelector('h1').focus({preventScroll:true});
  }
  function replay() { window.dispatchEvent(new Event('portrait-replay')); }
  function refreshLoading() {
    $('finalLoading').hidden=ready;
    $('finalLoading').textContent=failed?'Portrait could not load. Please reopen the complete project.':'Unveiling your portrait…';
  }
  function finale() {
    story.hidden=true; finalUI.hidden=false; $('showWords').hidden=true; window.portraitActive=true; ready=false; failed=false; refreshLoading(); window.currentASCIIScene="portrait"; window.loadASCIIScene("portrait");
    $('restart').focus({preventScroll:true});
  }
  window.addEventListener('portrait-ready',()=>{ready=true;failed=false;refreshLoading();if(window.portraitActive)replay();});
  window.addEventListener('portrait-error',()=>{ready=false;failed=true;refreshLoading();});
  document.querySelectorAll('[data-next]').forEach(btn=>btn.addEventListener('click',()=>{if(btn.hasAttribute('data-celebrate'))burst();show(current+1);}));
  document.querySelectorAll('[data-reply]').forEach(btn=>btn.addEventListener('click',()=>{const chapter=btn.closest('.chapter');chapter.querySelector('.response').textContent=btn.dataset.reply;const optional=chapter.querySelector('.optional');if(optional)optional.hidden=false;}));
  $('back').addEventListener('click',()=>show(current-1));
  $('hugBtn').addEventListener('click',()=>{const chapter=chapters[3];chapter.querySelector('.embrace').classList.add('hugged');window.hugStartedAt=performance.now();chapter.querySelector('.response').textContent='A warm hug, wrapped in a thousand little hearts. ♡';$('hugBtn').innerHTML='Hug sent! <span>♡</span>';burst();});
  $('revealBtn').addEventListener('click', () => {
    show(4);
});
$('finaleBtn').addEventListener('click', finale);
  $('replay').addEventListener('click',replay);
  $('cinema').addEventListener('click',()=>{finalUI.hidden=true;$('showWords').hidden=false;$('showWords').focus();});
  $('showWords').addEventListener('click',()=>{finalUI.hidden=false;$('showWords').hidden=true;$('cinema').focus();});
  $('restart').addEventListener('click',()=>{window.portraitActive=true;window.hugStartedAt=null;chapters[1].querySelector('.response').textContent='No pressure, just my heart speaking.';chapters[2].querySelector('.response').textContent='Your answer is yours, always.';chapters[2].querySelector('.optional').hidden=true;chapters[3].querySelector('.response').textContent='One last thing, just for you.';chapters[3].querySelector('.embrace').classList.remove('hugged');$('hugBtn').innerHTML='Sending you a hug <span>♡</span>';finalUI.hidden=true;$('showWords').hidden=true;story.hidden=false;show(0);});
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && story.hidden) {
        $('restart').click();
    }
});
  show(0,false);
})();
