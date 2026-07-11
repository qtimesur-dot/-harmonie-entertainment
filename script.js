const events = [
  {date:'2026-07-16',time:'19:00',venue:'Marriott Zikiri',title:'Throwback Thursday',act:'DJ Cat',business:'Marriott'},
  {date:'2026-07-17',time:'20:00',venue:'Marriott Zikiri',title:'Friday Live Experience',act:'Live entertainment',business:'Marriott'},
  {date:'2026-07-23',time:'19:00',venue:'Radisson Hotel Paramaribo',title:'Republic Bank Corporate Event',act:'Q-Time Band',business:'Q-Time'},
  {date:'2026-07-26',time:'13:00',venue:'Marriott',title:'Swim & Eat DJ Promo',act:'DJ Jemaya',business:'Marriott'},
  {date:'2026-08-02',time:'13:00',venue:'Marriott',title:'Swim & Eat DJ Promo',act:'DJ Mario',business:'Marriott'},
  {date:'2026-08-09',time:'13:00',venue:'Marriott',title:'Swim & Eat DJ Promo',act:'DJ Jerry Jay',business:'Marriott'},
  {date:'2026-08-16',time:'13:00',venue:'Marriott',title:'Swim & Eat DJ Promo',act:'DJ Gian',business:'Marriott'},
  {date:'2026-08-23',time:'13:00',venue:'Marriott',title:'Swim & Eat DJ Promo',act:'DJ Cat',business:'Marriott'},
  {date:'2026-08-30',time:'13:00',venue:'Marriott',title:'Swim & Eat DJ Promo',act:'DJ Wesza',business:'Marriott'}
];
const monthNames=['JAN','FEB','MRT','APR','MEI','JUN','JUL','AUG','SEP','OKT','NOV','DEC'];
function renderAgenda(filter='all'){
  const list=document.querySelector('#agenda-list');
  const selected=events.filter(e=>filter==='all'||e.business===filter);
  list.innerHTML=selected.map(e=>{const d=new Date(`${e.date}T12:00:00`);return `<article class="agenda-item"><div class="agenda-date"><strong>${String(d.getDate()).padStart(2,'0')}</strong><span>${monthNames[d.getMonth()]} ${d.getFullYear()}</span></div><div class="agenda-title"><h3>${e.title}</h3><span>${e.act}</span></div><div class="agenda-meta">${e.venue}</div><div class="agenda-time">${e.time}</div></article>`}).join('') || '<p>Er zijn momenteel geen openbare events in deze categorie.</p>';
}
renderAgenda();
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');renderAgenda(btn.dataset.filter)}));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
window.addEventListener('scroll',()=>document.querySelector('.nav-wrap').classList.toggle('scrolled',scrollY>40));
document.querySelector('.menu-btn').addEventListener('click',()=>document.querySelector('.nav-links').classList.toggle('open'));
