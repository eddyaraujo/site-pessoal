// Site pessoal de Eddy Araujo — JS mínimo: tema e menu mobile.
(function () {
  'use strict';

  // Ano automático no rodapé.
  var yearEl = document.getElementById('ano-atual');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Alternância de tema claro/escuro, respeitando o sistema por padrão.
  var toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var root = document.documentElement;
      var current = root.getAttribute('data-theme');
      var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      var isDark = current ? current === 'dark' : systemDark;
      var next = isDark ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) { /* sem armazenamento: tema vale só para esta visita */ }
    });
  }

  // Menu mobile.
  var menuToggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('menu-principal');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
      }
    });
  }
})();
