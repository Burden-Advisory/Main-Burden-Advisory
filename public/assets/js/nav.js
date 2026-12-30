const m=document.querySelector('.menu'),n=document.getElementById('nav');
const set=o=>{n.classList.toggle('open',o);m.setAttribute('aria-expanded',o)};
m.onclick=()=>set(!n.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){set(false);m.focus()}});
