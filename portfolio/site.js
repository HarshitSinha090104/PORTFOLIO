const button=document.querySelector('.menu'), nav=document.querySelector('nav');
function toggle(open){nav.classList.toggle('open',open);button.setAttribute('aria-expanded',open);button.textContent=open?'×':'☰'}
button.onclick=()=>toggle(!nav.classList.contains('open'));
nav.onclick=()=>toggle(false);
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)};
const marks={
hand:`<path d="M12 29V12H29M71 12H88V29M88 71V88H71M29 88H12V71" stroke="#2462cd"/>
<path d="M36 78 19 54Q17 45 26 48L36 56V25Q40 18 45 25V44 16Q50 8 55 16V44 22Q60 15 65 22V46 33Q71 26 75 33V61Q75 81 56 84Q43 85 36 78Z" fill="#fff"/>
<path d="M25 53 49 72 41 48 50 28 60 48 49 72 70 50" stroke="#3978ea" stroke-width="2.5"/>
<g fill="#1655c3" stroke="none">${[[25,53],[49,72],[41,48],[50,28],[60,48],[70,50]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="4"/>').join('')}</g>`,
shop:`<path fill="#ffb659" d="m15 32 35-17 35 17v38L50 88 15 70Z"/><path fill="#ffdf9e" d="m15 32 35 17 35-17-35-17Z"/><path fill="#f68239" d="m50 49 35-17v38L50 88Z"/><path fill="#fff" d="m30 25 35 17v15l8-4V38L38 21Z"/><path d="m25 59 12 6"/>`,
tasks:`<rect x="10" y="16" width="80" height="68" rx="10" fill="white"/><path d="M10 33H90M36 33V84M63 33V84"/><path d="M20 25h1m7 0h1"/><g stroke="none"><rect x="16" y="40" width="14" height="22" rx="3" fill="#669afa"/><rect x="42" y="40" width="15" height="14" rx="3" fill="#ffb33c"/><rect x="42" y="59" width="15" height="17" rx="3" fill="#ffb33c"/></g><circle cx="78" cy="65" r="18" fill="#23a773"/><path stroke="white" d="m70 65 6 6 10-12"/>`
};
for(const [key,mark] of Object.entries(marks)){
 document.querySelector('.'+key).innerHTML='<svg viewBox="0 0 100 100" fill="none" stroke="#142949" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">'+mark+'</svg>';
}
