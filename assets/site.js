'use strict';
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const pointer = matchMedia('(hover: hover) and (pointer: fine)');
if (motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('reveal'); observer.unobserve(entry.target); }
  }), {threshold: 0.12});
  document.querySelectorAll('.hero-copy,.tech-strip,.card,.profile,.intro,.contact > div').forEach(el => observer.observe(el));
}
if (motion.matches && pointer.matches) {
  const cursor = document.createElement('div');
  cursor.className = 'orbit-cursor'; cursor.setAttribute('aria-hidden','true');
  cursor.innerHTML = '<div class="orbit-ring"></div><div class="orbit-dots"></div>';
  for(let i=0;i<8;i++){const dot=document.createElement('i');dot.style.setProperty('--angle',`${i*45}deg`);dot.style.setProperty('--size',`${4-i*.38}px`);cursor.lastElementChild.append(dot);}
  document.body.append(cursor);
  let x=0,y=0,tx=0,ty=0,frame=0,visible=false;
  function animate(){x+=(tx-x)*.28;y+=(ty-y)*.28;cursor.style.transform=`translate3d(${x-19}px,${y-19}px,0)`;if(visible)frame=requestAnimationFrame(animate);else frame=0;}
  function hide(){visible=false;cursor.classList.remove('visible');if(frame)cancelAnimationFrame(frame);frame=0;}
  window.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!motion.matches||!pointer.matches||e.target.closest('input,textarea,select')){hide();return;}tx=e.clientX;ty=e.clientY;if(!visible){x=tx;y=ty;visible=true;cursor.classList.add('visible');}cursor.classList.toggle('active',!!e.target.closest('a,button'));if(!frame)animate();},{passive:true});
  document.documentElement.addEventListener('pointerleave',hide);window.addEventListener('blur',hide);motion.addEventListener('change',hide);pointer.addEventListener('change',hide);
}
const form=document.querySelector('#contact-form');
if(form && window.fetch){form.addEventListener('submit',async e=>{e.preventDefault();const button=form.querySelector('button');const status=document.querySelector('#form-status');button.disabled=true;status.textContent='Sending…';try{const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});if(!response.ok)throw new Error('Submission failed');form.reset();status.textContent='Message sent. Thank you for getting in touch!';}catch{status.textContent='Unable to confirm delivery. Please try again or contact me on LinkedIn.';}finally{button.disabled=false;}});}

const waves = document.querySelector(".waves video");
function syncWaves(){if(!waves)return;if(motion.matches)waves.play().catch(()=>{});else waves.pause();}
syncWaves();motion.addEventListener("change",syncWaves);
