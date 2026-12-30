{const $=i=>document.getElementById(i);
/* contact form */
if(!$('contact').hasAttribute('data-netlify'))$('contact').hidden=false;
$('contact').onsubmit=async e=>{e.preventDefault();const f=e.target,b=f.querySelector('[type=submit]'),m=$('status');b.disabled=true;m.textContent='Sending\u2026';
try{const r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});if(!r.ok)throw 0;f.reset();m.textContent='Message sent. I\u2019ll reply within two days.'}
catch{m.textContent='That didn\u2019t send. Please try again, or book a time above.'}b.disabled=false};
}
