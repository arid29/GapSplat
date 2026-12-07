/* Page behavior; scientific result data and Gaussian renderer live in results.js. */
const heroVideos=[...document.querySelectorAll('.hero-video')];
const heroVisibility=new Map();
function updateHeroMotion(){
  heroVideos.forEach(v=>{
    if(window.gapMotionPaused||document.hidden||!heroVisibility.get(v))v.pause();
    else v.play().catch(()=>{});
  });
}
const heroObserver=new IntersectionObserver(entries=>{
  entries.forEach(e=>heroVisibility.set(e.target,e.isIntersecting));updateHeroMotion();
},{threshold:.05});
heroVideos.forEach(v=>{v.muted=true;v.playsInline=true;heroObserver.observe(v);});
document.addEventListener('visibilitychange',updateHeroMotion);
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
reducedMotion.addEventListener('change',e=>{
  window.gapMotionPaused=e.matches;document.dispatchEvent(new Event('gap-motion'));updateHeroMotion();
});
updateHeroMotion();
