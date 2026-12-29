(() => {
  const nav = document.getElementById('site-nav');
  const menu = document.getElementById('menu-toggle');
  if (nav && menu) {
    const close = () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); };
    menu.addEventListener('click',() => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded',String(open));
      menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
    });
    nav.addEventListener('click',e=>{ if(e.target.closest('a')) close(); });
    document.addEventListener('keydown',e=>{if(e.key==='Escape') close();});
    window.addEventListener('resize',()=>{ if(window.innerWidth>880) close();});
  }
  const input=document.querySelector('#pub-search');
  const year=document.querySelector('#pub-year');
  if(!input||!year) return;
  const filters=[...document.querySelectorAll('[data-filter]')];
  const papers=[...document.querySelectorAll('#publication-list .paper')];
  let type='All';
  const update=()=>{
    const q=input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count=0;
    papers.forEach(p=>{
      const text=p.textContent.toLowerCase();
      const show=(type==='All'||p.dataset.type===type)&&(year.value==='All'||p.dataset.year===year.value)&&q.every(w=>text.includes(w));
      p.hidden=!show;
      if(show)count++;
    });
    document.getElementById('pub-count').textContent=count+' '+(count===1?'publication':'publications');
    document.getElementById('pub-empty').hidden=count!==0;
  };
  input.addEventListener('input',update); year.addEventListener('change',update);
  filters.forEach(b=>b.addEventListener('click',()=>{type=b.dataset.filter;filters.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));update();}));
  update();
})();
