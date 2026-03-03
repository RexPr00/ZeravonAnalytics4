const body = document.body;
const focusable = 'a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])';

function trapFocus(container, onClose){
  function handler(e){
    if(e.key==='Escape'){onClose();}
    if(e.key!=='Tab') return;
    const nodes=[...container.querySelectorAll(focusable)];
    if(!nodes.length) return;
    const first=nodes[0], last=nodes[nodes.length-1];
    if(e.shiftKey && document.activeElement===first){e.preventDefault(); last.focus();}
    else if(!e.shiftKey && document.activeElement===last){e.preventDefault(); first.focus();}
  }
  container.addEventListener('keydown',handler);
  return ()=>container.removeEventListener('keydown',handler);
}

document.querySelectorAll('[data-dropdown]').forEach(dd=>{
  const btn=dd.querySelector('.lang-btn');
  btn.addEventListener('click',()=>{
    const isOpen=dd.classList.toggle('open');
    btn.setAttribute('aria-expanded',String(isOpen));
  });
});
document.addEventListener('click',e=>{
  document.querySelectorAll('[data-dropdown]').forEach(dd=>{if(!dd.contains(e.target)){dd.classList.remove('open');const b=dd.querySelector('.lang-btn');if(b)b.setAttribute('aria-expanded','false');}})
});

const drawer=document.getElementById('mobile-drawer');
const burger=document.querySelector('.burger');
const closeDrawerBtn=document.querySelector('.drawer-close');
let untrapDrawer=()=>{};
function closeDrawer(){drawer.classList.remove('open');drawer.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false');body.style.overflow='';untrapDrawer();}
function openDrawer(){drawer.classList.add('open');drawer.setAttribute('aria-hidden','false');burger.setAttribute('aria-expanded','true');body.style.overflow='hidden';untrapDrawer=trapFocus(drawer,closeDrawer);drawer.querySelector('.drawer-close').focus();}
if(burger){burger.addEventListener('click',openDrawer);} if(closeDrawerBtn){closeDrawerBtn.addEventListener('click',closeDrawer);} 
drawer?.addEventListener('click',e=>{if(e.target===drawer) closeDrawer();});

const accordion=document.querySelector('[data-accordion]');
accordion?.querySelectorAll('article').forEach((item,i)=>{
  if(i===0) item.classList.add('open');
  item.querySelector('button').addEventListener('click',()=>{
    accordion.querySelectorAll('article').forEach(a=>{a.classList.remove('open');a.querySelector('button').setAttribute('aria-expanded','false');});
    item.classList.add('open'); item.querySelector('button').setAttribute('aria-expanded','true');
  });
});

const modal=document.getElementById('privacy-modal');
const openPrivacy=document.querySelector('[data-open-privacy]');
const closeBtns=[...document.querySelectorAll('.modal-close,.modal-x')];
let untrapModal=()=>{};
function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');body.style.overflow='';untrapModal();}
function openModal(e){e.preventDefault();modal.classList.add('open');modal.setAttribute('aria-hidden','false');body.style.overflow='hidden';untrapModal=trapFocus(modal,closeModal);modal.querySelector('.modal-x').focus();}
openPrivacy?.addEventListener('click',openModal);
closeBtns.forEach(b=>b.addEventListener('click',closeModal));
modal?.addEventListener('click',e=>{if(e.target===modal) closeModal();});

document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',e=>e.preventDefault()));

const io=new IntersectionObserver((entries)=>{entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('show');});},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
