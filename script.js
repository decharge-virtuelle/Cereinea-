// Cereinea - script.js
// Mobile menu toggle and small helpers

document.addEventListener('DOMContentLoaded', function () {
  // menu toggle
  const toggle = document.querySelectorAll('.menu-toggle');
  const menu = document.querySelectorAll('.nav-menu');

  toggle.forEach(btn => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      // toggle all menus (pages will have one)
      menu.forEach(m => m.classList.toggle('show'));
    });
  });

  // close dropdown on outside click (mobile)
  document.addEventListener('click', function (e) {
    const target = e.target;
    const isMenu = target.closest('.nav') || target.closest('.menu-toggle');
    if (!isMenu) {
      menu.forEach(m => m.classList.remove('show'));
    }
  });
});