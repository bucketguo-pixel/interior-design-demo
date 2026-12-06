(()=>{'use strict';
const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)');
const veil=document.createElement('div');veil.className='hb-page-veil';veil.setAttribute('aria-hidden','true');document.body.append(veil);
let busy=false,timer=0;const key='hb-motion-arrival';
function reset(){clearTimeout(timer);busy=false;root.classList.remove('hb-leaving','hb-arriving');}
function arrive(){reset();let prior=false;try{const stamp=Number(sessionStorage.getItem(key));prior=stamp>0&&Date.now()-stamp<12000;sessionStorage.removeItem(key)}catch(e){}if(reduced.matches)return;if(prior||location.protocol==='file:'){root.classList.add('hb-arriving');setTimeout(()=>root.classList.remove('hb-arriving'),850)}}
arrive();addEventListener('pageshow',e=>{if(e.persisted)reset()});addEventListener('pagehide',()=>clearTimeout(timer));
const local={has:name=>/^[a-z0-9][a-z0-9-]*\.html$/i.test(name)};
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||reduced.matches)return;const a=e.target.closest?.('a[href]');if(!a||a.hasAttribute('download')||(a.target&&a.target!=='_self'))return;const raw=a.getAttribute('href');if(!raw||raw.startsWith('#'))return;let u;try{u=new URL(raw,location.href)}catch(err){return}const file=u.pathname.split('/').pop();if(!local.has(file)||u.protocol!==location.protocol||u.host!==location.host||u.pathname.slice(0,u.pathname.lastIndexOf('/'))!==location.pathname.slice(0,location.pathname.lastIndexOf('/'))||u.pathname===location.pathname)return;e.preventDefault();if(busy)return;busy=true;root.classList.remove('hb-arriving');root.classList.add('hb-leaving');try{sessionStorage.setItem(key,String(Date.now()))}catch(err){}timer=setTimeout(()=>location.assign(u.href),280);});
})();
