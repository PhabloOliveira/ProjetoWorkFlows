(() => {
  // Elements
  const themeToggle = document.getElementById('theme-toggle');
  const doc = document.documentElement;
  const yearEl = document.getElementById('year');
  const accordionBtns = document.querySelectorAll('.faq .q');
  const form = document.getElementById('contact-form');
  const toast = document.getElementById('toast');

  // Init year
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Theme (persist)
  const saved = localStorage.getItem('theme');
  if(saved === 'dark') doc.setAttribute('data-theme','dark');

  themeToggle && themeToggle.addEventListener('click', () => {
    const isDark = doc.getAttribute('data-theme') === 'dark';
    if(isDark){ doc.removeAttribute('data-theme'); localStorage.setItem('theme','light'); }
    else { doc.setAttribute('data-theme','dark'); localStorage.setItem('theme','dark'); }
  });

  // Accordion
  accordionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const content = item.querySelector('.a');
      const open = content.style.display === 'block';
      document.querySelectorAll('.faq .a').forEach(a => a.style.display = 'none');
      if(!open) content.style.display = 'block';
    });
  });

  // Simple email regex
  function validEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  // Form validation and submit
  if(form){
    const name = form.querySelector('#name');
    const email = form.querySelector('#email');
    const message = form.querySelector('#message');

    function validate(){
      let ok = true;
      if(!name.value.trim()){ name.classList.add('invalid'); ok=false } else { name.classList.remove('invalid'); name.classList.add('valid') }
      if(!validEmail(email.value)){ email.classList.add('invalid'); ok=false } else { email.classList.remove('invalid'); email.classList.add('valid') }
      if(!message.value.trim()){ message.classList.add('invalid'); ok=false } else { message.classList.remove('invalid'); message.classList.add('valid') }
      return ok;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if(!validate()){
        showToast('Por favor, corrija os campos em destaque.');
        return;
      }
      // Simulate send
      showToast('Mensagem enviada com sucesso!');
      form.reset();
      [name,email,message].forEach(f=>{f.classList.remove('valid')});
    });
  }

  function showToast(text, ms = 3500){
    toast.textContent = text; toast.style.display = 'block';
    setTimeout(()=>{ toast.style.display = 'none' }, ms);
  }

  // Add keyboard accessibility for accordion
  document.querySelectorAll('.faq .q').forEach(btn => btn.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') btn.click() }));

  // Smooth scroll offset for fixed header (optional)
  // If anchors jump behind header, apply small offset on click
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.startsWith('#')){
        const target = document.querySelector(href);
        if(target){ e.preventDefault(); const y = target.getBoundingClientRect().top + window.scrollY - 70; window.scrollTo({top:y,behavior:'smooth'}); }
      }
    });
  });

})();
