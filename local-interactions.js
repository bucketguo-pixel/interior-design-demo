(()=>{'use strict';
// No original-site network requests; all preview forms remain local.
const root=document.documentElement;root.classList.add('js');
function ready(){
 document.querySelectorAll('form').forEach(form=>{form.addEventListener('submit',event=>{event.preventDefault();event.stopImmediatePropagation();const status=form.querySelector('.hb-form-status')||form.querySelector('small');if(status)status.textContent='Preview only. Nothing was sent or saved.'},{capture:true});});
 document.querySelectorAll('.et_pb_toggle').forEach(toggle=>{const title=toggle.querySelector('.et_pb_toggle_title');if(!title)return;title.setAttribute('role','button');title.tabIndex=0;title.setAttribute('aria-expanded',String(toggle.classList.contains('et_pb_toggle_open')));const switchToggle=()=>{const on=!toggle.classList.contains('et_pb_toggle_open');toggle.classList.toggle('et_pb_toggle_open',on);toggle.classList.toggle('et_pb_toggle_close',!on);title.setAttribute('aria-expanded',String(on))};title.addEventListener('click',switchToggle);title.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();switchToggle()}})});
 // Final defensive check for navigation and form destinations.
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;let u;try{u=new URL(a.getAttribute('href'),location.href)}catch{return}if(u.protocol!==location.protocol||u.host!==location.host){e.preventDefault();e.stopImmediatePropagation()}},{capture:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready,{once:true});else ready();})();
