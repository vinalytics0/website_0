// Simple menu-driven embed loader. Uses publish-to-web iframe URLs from embeds.json
(function(){
  const frame = document.getElementById('powerbi-frame');
  const title = document.getElementById('page-title');
  const desc = document.getElementById('page-description');
  let embeds = {};

  fetch('embeds.json').then(r=>r.json()).then(data=>{
    embeds = data;
    // load main default
    loadKey('main','Main Page');
  }).catch(err=>{
    console.error('Failed to load embeds.json',err);
  });

  function loadKey(key, label){
    const data = embeds[key];
    if(!data){
      frame.src = '';
      title.textContent = label || 'Not found';
      desc.textContent = '';
      return;
    }
    frame.src = data.url || data;
    title.textContent = label || key;
    desc.textContent = data.description || '';
    setActive(key);
  }

  function setActive(key){
    // clear all active states
    document.querySelectorAll('.menu-toggle.active').forEach(btn=>{
      btn.classList.remove('active');
    });
    document.querySelectorAll('.submenu a.active').forEach(a=>{
      a.classList.remove('active');
    });
    
    // find and highlight the selected link
    const link = document.querySelector(`[data-key="${key}"]`);
    if(link){
      link.classList.add('active');
      console.log('Highlighted link:', key);
      
      // find parent submenu and parent toggle button
      const submenu = link.closest('.submenu');
      if(submenu){
        submenu.style.display = 'block';
        const toggle = submenu.previousElementSibling;
        if(toggle){
          toggle.classList.add('active');
          console.log('Highlighted toggle');
        }
      }
    }
  }

  // toggle submenu visibility
  document.querySelectorAll('.menu-toggle').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      // expand sidebar if narrow
      if(sidebar.classList.contains('narrow')){
        sidebar.classList.remove('narrow');
      }
      const sub = btn.nextElementSibling;
      if(!sub) return;
      sub.style.display = sub.style.display === 'block' ? 'none' : 'block';
    });
  });

  // submenu clicks
  document.querySelectorAll('.submenu a').forEach(a=>{
    a.addEventListener('click', e=>{
      e.preventDefault();
      const key = a.dataset.key;
      const label = a.textContent;
      loadKey(key,label);
    });
  });

  // sidebar menu toggle
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const sidebar = document.querySelector('.sidebar');
  if(menuToggleBtn){
    menuToggleBtn.addEventListener('click', ()=>{
      sidebar.classList.toggle('narrow');
    });
  }

  // logo click to go home
  const logoBtn = document.getElementById('logo-btn');
  if(logoBtn){
    logoBtn.addEventListener('click', ()=>{
      loadKey('main','Main Page');
    });
  }

})();
