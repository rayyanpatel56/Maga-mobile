// script.js - minimal interactions
document.addEventListener('DOMContentLoaded', function(){
  // highlight active nav link based on location
  const links = document.querySelectorAll('.nav-link');
  const path = location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

  // mobile menu toggle
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => navLinks.classList.toggle('show'));
  }

  // FAQ toggle
  document.querySelectorAll('.question').forEach(q => {
    q.addEventListener('click', () => {
      const ans = q.nextElementSibling;
      if (!ans) return;
      ans.style.display = ans.style.display === 'block' ? 'none' : 'block';
    });
  });

  // simple form handlers to prevent reload and simulate success
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Thanks! This is a demo form (no backend).');
      form.reset();
    });
  });
});
