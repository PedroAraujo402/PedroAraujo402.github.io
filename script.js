/* =========================================================
   PedroDev — Vanilla JS
   FAQ (accordion) | Menu mobile | Reveal on scroll
   ========================================================= */
(function () {
  'use strict';

  /* ---------- Menu mobile ---------- */
  const toggle = document.getElementById('menuToggle');
  const navMobile = document.getElementById('navMobile');

  if (toggle && navMobile) {
    const fecharMenu = function () {
      toggle.classList.remove('aberto');
      navMobile.classList.remove('aberto');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', function () {
      const aberto = navMobile.classList.toggle('aberto');
      toggle.classList.toggle('aberto', aberto);
      toggle.setAttribute('aria-expanded', String(aberto));
    });

    // Fecha ao clicar em qualquer link do menu
    navMobile.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', fecharMenu);
    });
  }

  /* ---------- FAQ (accordion) ---------- */
  const faqLista = document.getElementById('faq-lista');

  if (faqLista) {
    const itens = faqLista.querySelectorAll('.faq-item');

    itens.forEach(function (item) {
      const botao = item.querySelector('.faq-pergunta');
      const resposta = item.querySelector('.faq-resposta');

      botao.addEventListener('click', function () {
        const jaAtivo = item.classList.contains('ativo');

        // Fecha todos (comportamento de sanfona)
        itens.forEach(function (outro) {
          outro.classList.remove('ativo');
          outro.querySelector('.faq-pergunta').setAttribute('aria-expanded', 'false');
          outro.querySelector('.faq-resposta').style.maxHeight = null;
        });

        // Abre o clicado (se não estava aberto)
        if (!jaAtivo) {
          item.classList.add('ativo');
          botao.setAttribute('aria-expanded', 'true');
          resposta.style.maxHeight = resposta.scrollHeight + 'px';
        }
      });
    });
  }

  /* ---------- Reveal ao rolar ---------- */
  const alvos = document.querySelectorAll(
    '.card, .metrica, .projeto, .faq-item, .section-head, .diferencial-texto'
  );

  if ('IntersectionObserver' in window && alvos.length) {
    alvos.forEach(function (el) { el.classList.add('reveal'); });

    const obs = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visivel');
          obs.unobserve(entrada.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    alvos.forEach(function (el) { obs.observe(el); });
  }

  /* ---------- Ano atual no rodapé ---------- */
  const ano = document.getElementById('ano');
  if (ano) { ano.textContent = new Date().getFullYear(); }

})();
