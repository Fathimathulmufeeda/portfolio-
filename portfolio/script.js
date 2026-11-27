// marquee: duplicate content for seamless loop
const t=document.getElementById('track');t.innerHTML+=t.innerHTML;
// mobile menu
const m=document.getElementById('menu');
document.getElementById('open').onclick=()=>m.classList.add('open');
document.getElementById('close').onclick=()=>m.classList.remove('open');
m.querySelectorAll('a').forEach(a=>a.onclick=()=>m.classList.remove('open'));
// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// cursor dot with spring
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
  const d=document.getElementById('dot');let x=0,y=0,cx=0,cy=0;
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;d.style.opacity=1});
  (function loop(){cx+=(x-cx)*.18;cy+=(y-cy)*.18;d.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)})();
  document.querySelectorAll('[data-view]').forEach(p=>{
    p.addEventListener('mouseenter',()=>{d.classList.add('big');d.textContent='View'});
    p.addEventListener('mouseleave',()=>{d.classList.remove('big');d.textContent=''});
  });
}
