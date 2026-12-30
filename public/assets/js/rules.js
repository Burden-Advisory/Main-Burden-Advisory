{const $=i=>document.getElementById(i);
/* ---------- rules ---------- */
const rules=[['Meeting notes','Summarize the discussion and list the action items.','The person who ran the meeting corrects it before it’s filed.','Recording anyone who hasn’t agreed to it.'],['Client emails','Draft a reply from the approved template.','The account lead reads and sends every message.','Advice, pricing or promises the lead hasn’t written.'],['Reports and proposals','Pull a first draft from past work and the project file.','A senior reviewer checks each figure and source.','Reusing another client’s confidential details.'],['Client records','Find missing fields and flag mismatches.','Staff confirm each change before it’s saved.','Pasting records into personal or free AI accounts.']];
const show=n=>{$('ply').innerHTML=['AI may','A person must','Off limits'].map((h,i)=>`<div style="--c:${['#b39a62','#ece8df','#8d949b'][i]}"><h3>${h}</h3><p>${rules[n][i+1]}</p></div>`).join('');[...$('pick').children].forEach((b,i)=>b.setAttribute('aria-pressed',i==n))};
$('pick').innerHTML=rules.map((r,i)=>`<button id="rule${i}" aria-pressed="false">${r[0]}</button>`).join('');
$('pick').onclick=e=>{const b=e.target.closest('button');if(b)show([...$('pick').children].indexOf(b))};show(0);

}
