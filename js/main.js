document.addEventListener('DOMContentLoaded',function(){
  var toggle=document.querySelector('.menu-toggle');
  var mobileNav=document.querySelector('.mobile-nav');
  if(toggle&&mobileNav){
    toggle.addEventListener('click',function(){
      var open=mobileNav.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open);
      document.body.style.overflow=open?'hidden':'';
    });
    mobileNav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){
        mobileNav.classList.remove('open');
        toggle.setAttribute('aria-expanded','false');
        document.body.style.overflow='';
      });
    });
  }
  // Active nav
  var path=window.location.pathname.replace(/\/$/,'');
  var file=path.split('/').pop()||'index.html';
  var map={'':'home','index.html':'home','about.html':'about','programs.html':'programs',
    'admissions.html':'admissions','updates.html':'updates','support.html':'support',
    'projects.html':'projects','contact.html':'contact'};
  var active=map[file]||'home';
  document.querySelectorAll('[data-page]').forEach(function(a){
    if(a.dataset.page===active)a.classList.add('active');
  });
  // Forms
  document.querySelectorAll('form').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var btn=f.querySelector('button[type="submit"]');
      var t=btn.textContent;btn.textContent='Sending...';btn.disabled=true;
      setTimeout(function(){btn.textContent='Sent!';
        setTimeout(function(){btn.textContent=t;btn.disabled=false;f.reset()},2000);
      },1000);
    });
  });
});
