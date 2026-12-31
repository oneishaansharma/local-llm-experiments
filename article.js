const root=document.documentElement, theme=document.querySelector('#mode'), menu=document.querySelector('details');
const moon=theme.innerHTML;
function setTheme(dark){
  root.classList.toggle('dark',dark);
  theme.setAttribute('aria-pressed',String(dark));
  theme.innerHTML=dark?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10 3 3M4 20l3-3M17 7l3-3"/></svg>':moon;
}
try{setTheme(localStorage.getItem('llm-theme')==='dark')}catch{}
theme.onclick=()=>{setTheme(!root.classList.contains('dark'));try{localStorage.setItem('llm-theme',root.className)}catch{}};
document.addEventListener('click',e=>{if(!e.target.closest('summary'))menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus()}});
const links=[...document.querySelectorAll('nav a')], headings=[...document.querySelectorAll('h2')];
function update(){
  const progress=scrollY/Math.max(1,root.scrollHeight-innerHeight);
  document.querySelector('#progress').style.width=Math.min(100,progress*100)+'%';
  const active=progress>.999?headings.at(-1):headings.filter(h=>h.getBoundingClientRect().top<innerHeight*.35).at(-1);
  for(const link of links)link.classList.toggle('active',link.hash==='#'+active?.id);
}
update();addEventListener('scroll',update,{passive:true});addEventListener('resize',update);
const tabs=document.querySelectorAll('.tabs button');
tabs.forEach((tab,index)=>tab.onclick=()=>{
  tabs.forEach(t=>t.setAttribute('aria-pressed',String(tab===t)));
  const times=index?[1.08,1.73]:[12.01,2];
  document.querySelectorAll('#bars i').forEach((bar,j)=>{
    bar.style.width=100*times[j]/12.01+'%';
    bar.previousElementSibling.querySelector('b').textContent=times[j].toFixed(2)+' s';
  });
});
