const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');toggle?.addEventListener('click',()=>{nav.classList.toggle('open');toggle.textContent=nav.classList.contains('open')?'Close':'Menu'});const filter=document.querySelector('#area-filter');filter?.addEventListener('change',()=>{document.querySelectorAll('.area-row').forEach(row=>row.hidden=filter.value!=='All areas'&&row.children[1].textContent!==filter.value)});

const slides=[...document.querySelectorAll('.hero-slide')];
const dots=document.querySelector('.slide-dots');
if(slides.length&&dots){
  let current=0;
  let timer;
  const setSlide=(index)=>{
    current=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>{slide.classList.toggle('active',i===current);slide.setAttribute('aria-hidden',String(i!==current))});
    dots.querySelectorAll('button').forEach((dot,i)=>dot.setAttribute('aria-current',String(i===current)));
  };
  slides.forEach((_,i)=>{
    const dot=document.createElement('button');
    dot.type='button';dot.className='slide-dot';dot.setAttribute('aria-label',`Show photo ${i+1} of ${slides.length}`);
    dot.addEventListener('click',()=>{setSlide(i);restart()});dots.append(dot);
  });
  setSlide(0);
  const stop=()=>{window.clearInterval(timer)};
  const start=()=>{stop();if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=window.setInterval(()=>setSlide(current+1),5500)};
  function restart(){stop();start()}
  document.querySelector('.slide-arrow.previous')?.addEventListener('click',()=>{setSlide(current-1);restart()});
  document.querySelector('.slide-arrow.next')?.addEventListener('click',()=>{setSlide(current+1);restart()});
  const gallery=document.querySelector('.hero-visual');gallery?.addEventListener('mouseenter',stop);gallery?.addEventListener('mouseleave',start);
  gallery?.addEventListener('focusin',stop);gallery?.addEventListener('focusout',start);start();
}
