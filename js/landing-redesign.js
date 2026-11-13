/**
 * landing-redesign.js
 * Oyama Hub — Interatividade Avançada da Landing Page
 *
 * Módulos:
 *  1.  Dados  — Pilares & Dojo Kun
 *  2.  Progress Bar de leitura
 *  3.  Back-to-Top
 *  4.  Navbar (scroll, scrolled-class)
 *  5.  Hamburger menu + foco preso
 *  6.  Scrollspy
 *  7.  Scroll Reveal (IntersectionObserver)
 *  8.  Parallax leve no Hero (requestAnimationFrame)
 *  9.  Counter animado nas meta-stats do Hero
 * 10.  Ink-reveal nos títulos das seções
 * 11.  Pillars — tabs com transição de conteúdo
 * 12.  Dojo Kun — seleção, swipe, teclado
 * 13.  Cursor personalizado (pointer devices)
 * 14.  Hover magnético nos botões primários
 * 15.  Formulário de contato — validação + estados
 */

(function () {
  'use strict';

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     DADOS
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const PILLAR_DATA = {
    kihon: {
      cell1: { label: 'O que você aprende', text: 'Posturas fundamentais (Dachi), deslocamentos, respiração (Ibuki), bloqueios e as primeiras combinações de técnicas de mãos e pés.' },
      cell2: { label: 'Como praticar', text: 'Repetição controlada, atenção à execução e correção contínua. O Kihon não tem adversário — o objetivo é a qualidade do movimento em si.' },
      cell3: { label: 'No Oyama Hub', text: 'Consulte os fundamentos por categoria, revise os pontos de execução e registre o que o Sensei corrigiu no último treino.' }
    },
    kata: {
      cell1: { label: 'O que você aprende', text: 'Sequências completas que integram deslocamento, defesa, ataque e respiração. Cada Kata tem um caminho definido e princípios específicos a desenvolver.' },
      cell2: { label: 'Como praticar', text: 'Lentamente no início, com atenção ao Kime e ao ritmo. Depois, com velocidade e potência, mantendo a qualidade da execução em todas as passagens.' },
      cell3: { label: 'No Oyama Hub', text: 'Estude os Katas organizados por nível de faixa, acompanhe os requisitos de cada graduação e anote suas dificuldades por Kata.' }
    },
    kumite: {
      cell1: { label: 'O que você aprende', text: 'Gestão de distância, leitura do adversário, timing de ataque e defesa, condicionamento de impacto e controle emocional sob pressão real.' },
      cell2: { label: 'Como praticar', text: 'Com respeito e controle. O contato real exige que ambos os praticantes estejam atentos à segurança e à orientação do Sensei em cada momento.' },
      cell3: { label: 'No Oyama Hub', text: 'Registre suas sessões de Kumite, anote situações para revisar com o Sensei e acompanhe sua evolução técnica ao longo do tempo.' }
    }
  };

  const BELT_DATA = {
    branca: {
      title: 'Faixa Branca', kyu: '11º Kyu (Mu-Kyu)', element: 'Base: começo e adaptação',
      philosophy: 'É o começo da prática. O aluno aprende a etiqueta do dojo, a postura de respeito (Rei), a base dos deslocamentos e a forma correta de executar os movimentos.',
      katas: 'Taikyoku Sono Ichi, Taikyoku Sono Ni', time: '3 a 6 meses de treino constante',
      focus: 'Posturas fundamentais (Zenkutsu Dachi), socos diretos (Seiken Tsuki) e chutes frontais (Mae Geri).',
      conditioning: 'Mobilidade básica, fortalecimento geral e condicionamento gradual.', cssClass: 'belt-branca', stripe: ''
    },
    laranja: {
      title: 'Faixa Laranja', kyu: '10º e 9º Kyu', element: 'Base: equilíbrio e estabilidade',
      philosophy: 'Nesta etapa, o aluno consolida a base, aprende a deslocar-se com mais segurança e começa a combinar defesa, postura e ataque sem perder o controle.',
      katas: 'Taikyoku Sono San, Pinan Sono Ichi', time: '6 a 9 meses de prática',
      focus: 'Bloqueios (Jodan Uke, Gedan Barai), chutes circulares baixos (Gedan Mawashi Geri) e postura Kokutsu Dachi.',
      conditioning: 'Resistência geral, agachamentos, exercícios de base e Kumite orientado.', cssClass: 'belt-laranja', stripe: ''
    },
    azul: {
      title: 'Faixa Azul', kyu: '8º e 7º Kyu', element: 'Base: movimentação e fluidez',
      philosophy: 'O praticante passa a trabalhar deslocamento, esquiva e mudança de direção, aprendendo a responder sem ficar preso a uma única posição.',
      katas: 'Pinan Sono Ni, Yantsu', time: '9 a 12 meses após a Laranja',
      focus: 'Esquivas (Tai Sabaki), chute circular médio (Mawashi Geri Chudan) e defesas circulares (Mawashi Uke).',
      conditioning: 'Resistência, mobilidade e Kumite com contato controlado.', cssClass: 'belt-azul', stripe: ''
    },
    amarela: {
      title: 'Faixa Amarela', kyu: '6º e 5º Kyu', element: 'Base: foco e tempo de execução',
      philosophy: 'O aluno refina o Kime, aprende a escolher melhor o momento da técnica e começa a sustentar ritmo e concentração durante o treino.',
      katas: 'Pinan Sono San, Tsuki No Kata', time: '1 ano de treino após a Azul',
      focus: 'Golpes com cotovelo (Hiji Ate), chutes altos (Jodan Geri) e controle da distância e tempo de reação.',
      conditioning: 'Resistência de braços e tronco, além de rounds de Kumite com orientação.', cssClass: 'belt-amarela', stripe: ''
    },
    verde: {
      title: 'Faixa Verde', kyu: '4º e 3º Kyu', element: 'Base: coordenação e controle',
      philosophy: 'A prática passa a exigir mais coordenação entre combinações, respiração (Ibuki), deslocamento e leitura da distância durante o Kumite.',
      katas: 'Pinan Sono Shi, Pinan Sono Go, Gekisai Dai', time: '1 ano e meio de prática dedicada',
      focus: 'Combinações complexas (Renraku), chutes giratórios (Ushiro Geri) e estratégias táticas de combate livre.',
      conditioning: 'Resistência específica e rounds de Kumite conforme a orientação do dojo.', cssClass: 'belt-verde', stripe: ''
    },
    marrom: {
      title: 'Faixa Marrom', kyu: '2º Kyu', element: 'Base: refinamento e responsabilidade',
      philosophy: 'O praticante começa a ajudar os mais novos e a revisar suas próprias lacunas. O foco é dar qualidade ao Kihon, ao Kata e ao Kumite, sem pular etapas.',
      katas: 'Saifa, Seienchin, Garyu', time: '2 a 3 anos de prática consistente',
      focus: 'Refinamento de Katas superiores, controle da distância e Kumite com intensidade progressiva.',
      conditioning: 'Resistência específica e sequência de rounds conforme o programa do dojo.', cssClass: 'belt-marrom', stripe: ''
    },
    'marrom-preta': {
      title: 'Faixa Marrom com Ponta Preta', kyu: '1º Kyu', element: 'Base: preparação para o Shodan',
      philosophy: 'Última etapa antes da Faixa Preta. O praticante revisa fundamentos, assume mais responsabilidade no dojo e se prepara para demonstrar consistência técnica.',
      katas: 'Saifa, Seienchin, Garyu, Kanku', time: '2 a 3 anos após a Faixa Marrom comum',
      focus: 'Katas avançados, aplicação dos fundamentos e liderança responsável no dojo.',
      conditioning: 'Condicionamento e rounds de Kumite de acordo com o programa do exame.', cssClass: 'belt-marrom-preta', stripe: 'black'
    },
    preta: {
      title: 'Faixa Preta (Shodan)', kyu: '1º Dan (Yudansha - Senpai)', element: 'Base: continuidade e serviço',
      philosophy: 'O Shodan não encerra o aprendizado. É uma nova responsabilidade: continuar estudando, treinar com regularidade e contribuir para a evolução do dojo.',
      katas: 'Kanku Dai, Seipai, Sushiho, Bassai Dai', time: 'Mínimo de 4 a 6 anos de dedicação ininterrupta',
      focus: 'Kihon, Kata, Bunkai, aplicação técnica e preparação para o exame de Dan.',
      conditioning: 'Condicionamento e Kumite conforme as exigências da organização e do dojo.', cssClass: 'belt-preta', stripe: 'gold'
    }
  };

  const DOJOKUN_DATA = {
    1: {
      num: 'HITOTSU',
      title: 'Fortalecer o coração e o corpo',
      body: 'O primeiro preceito estabelece o propósito central do treinamento: desenvolver resistência interior e exterior em conjunto. No Kyokushin, o treino físico não existe separado do treino de caráter — cada repetição, cada queda, cada exaustão é uma oportunidade de cultivar estabilidade emocional.',
      application: 'Nos momentos em que o treino fica difícil — quando a fadiga aumenta ou a técnica falha — procure manter a postura e continuar com atenção. A constância nas situações adversas é a expressão prática deste preceito.'
    },
    2: {
      num: 'HITOTSU',
      title: 'Compreender o sentido da prática',
      body: 'Treinar sem compreensão é repetir sem aprender. Este preceito orienta o praticante a buscar o porquê por trás de cada técnica, cada regra do dojo e cada decisão do Sensei — desenvolvendo discernimento em vez de obediência cega.',
      application: 'Antes de uma aula, relembre o que foi corrigido na anterior. Depois do treino, anote o que foi trabalhado e o que faz sentido revisar. A reflexão transforma a prática em aprendizado real.'
    },
    3: {
      num: 'HITOTSU',
      title: 'Cultivar disposição e constância',
      body: 'O Kyokushin é construído por quem aparece. Não pelo talento pontual, mas pela presença consistente ao longo do tempo. Este preceito reconhece que o progresso técnico e de caráter é resultado de uma escolha repetida diariamente.',
      application: 'Apareça no dojo mesmo quando a motivação for baixa. Contribua com o treino dos colegas. A disposição que você traz para o tatame influencia o ambiente de todos ao redor.'
    },
    4: {
      num: 'HITOTSU',
      title: 'Respeitar a cortesia e a experiência',
      body: 'O dojo tem hierarquia por uma razão funcional: ela preserva a transmissão do conhecimento. Respeitar os mais experientes não é subordinação cega — é reconhecer que há um caminho percorrido antes de você que merece atenção.',
      application: 'Cuide do Rei (saudação) em todas as entradas, saídas e interações no dojo. Use a força apenas quando necessário e nunca para demonstrar superioridade sobre colegas de treino.'
    },
    5: {
      num: 'HITOTSU',
      title: 'Manter princípios com humildade',
      body: 'A faixa não define o caráter. Um praticante de alta graduação que abandona os princípios do dojo perdeu algo essencial. A humildade não é fraqueza — é a capacidade de continuar aprendendo independentemente do que você já conquistou.',
      application: 'Trate o aluno mais novo com a mesma atenção que gostaria de ter recebido no início. Revisitar os fundamentos básicos com regularidade é sinal de maturidade, não de retrocesso.'
    },
    6: {
      num: 'HITOTSU',
      title: 'Buscar conhecimento com propósito',
      body: 'O estudo técnico e o condicionamento físico têm valor quando servem ao desenvolvimento da pessoa. Este preceito alerta contra a acumulação de técnicas ou de força sem conexão com o propósito mais amplo da prática marcial.',
      application: 'Estude os Katas não apenas para memorizar os movimentos, mas para compreender o que cada passagem revela sobre princípios de combate e de presença. O conhecimento que não é integrado à prática não cumpre seu papel.'
    },
    7: {
      num: 'HITOTSU',
      title: 'Agir com presença e responsabilidade',
      body: 'O caminho do Kyokushin não termina fora do dojo. O último preceito convida o praticante a levar o que foi desenvolvido no treino para as relações, decisões e responsabilidades da vida cotidiana.',
      application: 'Observe como você reage sob pressão fora do treino. A disciplina cultivada no dojo — a calma, a atenção, a responsabilidade — deve gradualmente se tornar parte da forma como você existe no mundo.'
    }
  };

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     UTILITÁRIOS
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const qs = (sel, ctx = document) => ctx.querySelector(sel);
  const qsa = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasPointer = window.matchMedia('(pointer: fine)').matches;

  function clamp(val, min, max) { return Math.min(Math.max(val, min), max); }

  function lerp(a, b, t) { return a + (b - a) * t; }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     1. PROGRESS BAR
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const progressBar = qs('#lp-progress-bar');
  if (progressBar) {
    const updateProgress = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? (window.scrollY / h) * 100 : 0;
      progressBar.style.width = clamp(p, 0, 100) + '%';
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     2. BACK TO TOP
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const backTopBtn = qs('#lp-back-top');
  if (backTopBtn) {
    window.addEventListener('scroll', () => {
      backTopBtn.classList.toggle('is-visible', window.scrollY > 480);
    }, { passive: true });
    backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     3. NAVBAR
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const header = qs('.lp-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }, { passive: true });
  }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     4. HAMBURGER + FOCUS TRAP
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const hamburgerBtn = qs('#hamburgerBtn');
  const navLinks = qs('#navLinks');

  function closeMenu() {
    navLinks.classList.remove('nav-open');
    hamburgerBtn.classList.remove('is-open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }

  if (hamburgerBtn && navLinks) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('nav-open');
      hamburgerBtn.classList.toggle('is-open', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
      if (isOpen) {
        // Move focus to first link
        const first = navLinks.querySelector('a');
        if (first) setTimeout(() => first.focus(), 50);
      }
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', e => {
      if (!hamburgerBtn.contains(e.target) && !navLinks.contains(e.target)) closeMenu();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navLinks.classList.contains('nav-open')) {
        closeMenu();
        hamburgerBtn.focus();
      }
    });
  }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     5. SCROLLSPY
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const spySections = qsa('section[id]');
  const navAnchors = qsa('.lp-nav-link[href^="#"]');

  const scrollspy = () => {
    const mid = window.scrollY + window.innerHeight * 0.4;
    spySections.forEach(sec => {
      const top = sec.offsetTop;
      const bot = top + sec.offsetHeight;
      if (mid >= top && mid < bot) {
        navAnchors.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + sec.id);
        });
      }
    });
  };
  window.addEventListener('scroll', scrollspy, { passive: true });
  scrollspy();

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     6. SCROLL REVEAL (IntersectionObserver)
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const revealEls = qsa('.reveal');
  if (!prefersReduced && typeof IntersectionObserver !== 'undefined') {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.10, rootMargin: '0px 0px -32px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     7. PARALLAX HERO (rAF — só com ponteiro fino)
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  if (!prefersReduced) {
    const heroBg = qs('.lp-hero-bg');
    const heroPhoto = qs('.lp-hero-photo');

    if (heroBg || heroPhoto) {
      let ticking = false;
      window.addEventListener('scroll', () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            const sy = window.scrollY;
            if (heroBg) heroBg.style.transform = `translateY(${sy * 0.25}px)`;
            if (heroPhoto) heroPhoto.style.transform = `translateY(${sy * 0.12}px) scale(1.02)`;
            ticking = false;
          });
          ticking = true;
        }
      }, { passive: true });
    }
  }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     8. COUNTER ANIMADO — meta-stats do hero
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  function animateCounter(el, target, suffix, duration) {
    if (prefersReduced) { el.textContent = target + suffix; return; }
    const start = performance.now();
    const step = now => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3); // ease-out cubic
      el.textContent = Math.round(ease * target) + suffix;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const metaSection = qs('.lp-hero-meta');
  if (metaSection) {
    const counterObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        // 100% | 15+ | 11 Kyu — só os valores numéricos
        const values = metaSection.querySelectorAll('.lp-meta-value');
        const defs = [
          { target: 100, suffix: '%', duration: 1200 },
          { target: 15, suffix: '+', duration: 900 },
          { target: 11, suffix: ' Kyu', duration: 800 }
        ];
        values.forEach((v, i) => {
          if (defs[i]) animateCounter(v, defs[i].target, defs[i].suffix, defs[i].duration);
        });
        counterObs.disconnect();
      }
    }, { threshold: 0.5 });
    counterObs.observe(metaSection);
  }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     9. CURSOR PERSONALIZADO (pointer: fine)
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  if (hasPointer && !prefersReduced) {
    const cursorDot = document.createElement('div');
    const cursorRing = document.createElement('div');
    cursorDot.id = 'lp-cursor-dot';
    cursorRing.id = 'lp-cursor-ring';
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorRing);

    const style = document.createElement('style');
    style.textContent = `
      #lp-cursor-dot, #lp-cursor-ring {
        position: fixed; pointer-events: none; z-index: 9999;
        border-radius: 50%; transform: translate(-50%, -50%);
        will-change: transform;
      }
      #lp-cursor-dot  { width: 6px; height: 6px; background: var(--lp-seal, #9e1b1b); transition: opacity .2s; }
      #lp-cursor-ring {
        width: 30px; height: 30px; border: 1px solid rgba(158,27,27,0.5);
        transition: width .25s, height .25s, border-color .25s, opacity .2s;
      }
      body.landing-page.cursor-hover #lp-cursor-ring {
        width: 48px; height: 48px; border-color: rgba(158,27,27,0.8);
      }
      body.landing-page.cursor-text #lp-cursor-ring {
        width: 60px; height: 60px; border-color: rgba(158,27,27,0.3);
        mix-blend-mode: difference;
      }
    `;
    document.head.appendChild(style);

    let mx = 0, my = 0, rx = 0, ry = 0;

    document.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      cursorDot.style.left = mx + 'px';
      cursorDot.style.top = my + 'px';
    });

    (function ringLoop() {
      rx = lerp(rx, mx, 0.14);
      ry = lerp(ry, my, 0.14);
      cursorRing.style.left = rx + 'px';
      cursorRing.style.top = ry + 'px';
      requestAnimationFrame(ringLoop);
    })();

    const interactiveEls = document.querySelectorAll('a, button, .lp-pillar, .lp-dk-item, .lp-dk-dot, input, select, textarea');
    interactiveEls.forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    document.querySelectorAll('p, h1, h2, h3, blockquote').forEach(el => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-text'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-text'));
    });

    document.addEventListener('mouseleave', () => {
      cursorDot.style.opacity = '0';
      cursorRing.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      cursorDot.style.opacity = '1';
      cursorRing.style.opacity = '1';
    });
  }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     10. HOVER MAGNÉTICO — botões primários
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  if (hasPointer && !prefersReduced) {
    qsa('.lp-btn-primary, .lp-nav-btn-register, .lp-form-submit').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const rect = btn.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = (e.clientX - cx) * 0.35;
        const dy = (e.clientY - cy) * 0.35;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
        btn.style.transition = 'transform .4s var(--lp-ease-spring, cubic-bezier(.22,1,.36,1))';
        setTimeout(() => btn.style.transition = '', 400);
      });
    });
  }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     11. RIPPLE em cliques de botão
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
    .lp-ripple-host { position: relative; overflow: hidden; }
    .lp-ripple {
      position: absolute; border-radius: 50%; background: rgba(255,255,255,0.18);
      transform: scale(0); animation: lp-ripple-anim .55s var(--lp-ease-out, ease-out) forwards;
      pointer-events: none;
    }
    @keyframes lp-ripple-anim { to { transform: scale(3.5); opacity: 0; } }
  `;
  document.head.appendChild(rippleStyle);

  function addRipple(btn) {
    btn.classList.add('lp-ripple-host');
    btn.addEventListener('click', e => {
      if (prefersReduced) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      const ripple = document.createElement('span');
      ripple.className = 'lp-ripple';
      ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;`;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }

  qsa('.lp-btn-primary, .lp-btn-secondary, .lp-nav-btn-register, .lp-form-submit, .lp-dk-dot').forEach(addRipple);

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     12. PILLARS — tabs interativos
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const pillars = qsa('.lp-pillar');
  const panel = qs('#pillars-panel');

  function setPanelCells(data) {
    const ids = ['panel-text-1', 'panel-text-2', 'panel-text-3', 'panel-label-1', 'panel-label-2', 'panel-label-3'];
    const vals = [data.cell1.text, data.cell2.text, data.cell3.text,
    data.cell1.label, data.cell2.label, data.cell3.label];
    ids.forEach((id, i) => { const el = qs('#' + id); if (el) el.textContent = vals[i]; });
  }

  function activatePillar(pillar) {
    const key = pillar.dataset.pillar;
    const wasActive = pillar.classList.contains('is-active');

    pillars.forEach(p => {
      p.classList.remove('is-active');
      p.setAttribute('aria-selected', 'false');
    });

    if (wasActive) {
      if (panel) panel.classList.remove('is-open');
      return;
    }

    pillar.classList.add('is-active');
    pillar.setAttribute('aria-selected', 'true');

    const data = PILLAR_DATA[key];
    if (data && panel) {
      // Fade-swap content
      const cells = panel.querySelectorAll('.lp-panel-cell');
      cells.forEach(c => { c.style.opacity = '0'; c.style.transform = 'translateY(8px)'; });
      panel.classList.remove('is-open');

      requestAnimationFrame(() => {
        setTimeout(() => {
          setPanelCells(data);
          panel.classList.add('is-open');
          setTimeout(() => {
            cells.forEach((c, i) => {
              setTimeout(() => {
                c.style.transition = 'opacity .35s ease, transform .35s ease';
                c.style.opacity = '1';
                c.style.transform = 'translateY(0)';
              }, i * 80);
            });
          }, 60);
        }, 10);
      });
    }
  }

  // Initialize: kihon active + panel open
  (() => {
    const first = qs('.lp-pillar[data-pillar="kihon"]');
    if (first) {
      first.classList.add('is-active');
      first.setAttribute('aria-selected', 'true');
    }
    setPanelCells(PILLAR_DATA.kihon);
    if (panel) panel.classList.add('is-open');
  })();

  pillars.forEach(pillar => {
    pillar.addEventListener('click', () => activatePillar(pillar));

    pillar.addEventListener('keydown', e => {
      const arr = [...pillars];
      const i = arr.indexOf(pillar);
      if (['ArrowRight', 'ArrowDown'].includes(e.key)) {
        e.preventDefault(); arr[(i + 1) % arr.length].focus();
      }
      if (['ArrowLeft', 'ArrowUp'].includes(e.key)) {
        e.preventDefault(); arr[(i - 1 + arr.length) % arr.length].focus();
      }
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activatePillar(pillar); }
    });
  });

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     13. BELT EXPLORER — faixas e navegação por teclado
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const beltTabs = qsa('.lp-belt-tab');
  const beltPanel = qs('#lp-belt-showcase');
  const beltGraphic = qs('#lp-belt-graphic');
  const beltStripes = qs('#lp-belt-stripes');

  function selectBelt(tab, moveFocus = false) {
    const data = BELT_DATA[tab.dataset.belt];
    if (!data || !beltPanel || !beltGraphic) return;

    beltTabs.forEach(item => {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });

    if (moveFocus) tab.focus();
    beltPanel.classList.add('is-changing');
    const updatePanel = () => {
      beltPanel.setAttribute('aria-labelledby', tab.id);
      beltGraphic.className = 'lp-belt-strap ' + data.cssClass;
      beltGraphic.setAttribute('aria-label', data.title);
      qs('#lp-belt-element').textContent = data.element;
      qs('#lp-belt-kyu').textContent = data.kyu;
      qs('#lp-belt-title').textContent = data.title;
      qs('#lp-belt-philosophy').textContent = data.philosophy;
      qs('#lp-belt-katas').textContent = data.katas;
      qs('#lp-belt-time').textContent = data.time;
      qs('#lp-belt-focus').textContent = data.focus;
      qs('#lp-belt-conditioning').textContent = data.conditioning;
      if (beltStripes) {
        beltStripes.replaceChildren();
        if (data.stripe) {
          const stripe = document.createElement('span');
          stripe.className = 'lp-belt-stripe ' + (data.stripe === 'black' ? 'stripe-black' : 'stripe-gold');
          beltStripes.appendChild(stripe);
        }
      }
      beltPanel.classList.remove('is-changing');
    };

    window.setTimeout(updatePanel, prefersReduced ? 0 : 140);
  }

  beltTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectBelt(tab));
    tab.addEventListener('keydown', event => {
      let nextIndex = index;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') nextIndex = (index + 1) % beltTabs.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') nextIndex = (index - 1 + beltTabs.length) % beltTabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = beltTabs.length - 1;
      else return;
      event.preventDefault();
      selectBelt(beltTabs[nextIndex], true);
    });
  });

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    14. DOJO KUN — seleção, teclado, swipe, auto
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const dkItems = qsa('.lp-dk-item');
  const dkDots = qsa('.lp-dk-dot');
  const dkContent = qs('#dk-scroll-content');
  let dkCurrent = 1;
  let dkAutoTimer = null;

  function renderDK(num) {
    const data = DOJOKUN_DATA[num];
    if (!data || !dkContent) return;

    dkContent.classList.add('is-transitioning');

    setTimeout(() => {
      const numEl = qs('#dk-num', dkContent);
      const titleEl = qs('#dk-title', dkContent);
      const bodyEl = qs('#dk-body', dkContent);
      const appEl = qs('#dk-application', dkContent);

      if (numEl) numEl.textContent = data.num;
      if (titleEl) titleEl.textContent = data.title;
      if (bodyEl) bodyEl.textContent = data.body;
      if (appEl) appEl.textContent = data.application;

      dkContent.classList.remove('is-transitioning');
    }, prefersReduced ? 0 : 260);

    // Update list & dots
    dkItems.forEach(item => {
      const p = +item.dataset.precept;
      item.classList.toggle('is-active', p === num);
      item.setAttribute('aria-pressed', String(p === num));
    });
    dkDots.forEach(dot => {
      const p = +dot.dataset.precept;
      dot.classList.toggle('is-active', p === num);
      dot.setAttribute('aria-pressed', String(p === num));
    });
  }

  function setDK(num, resetTimer) {
    num = ((num - 1 + 7) % 7) + 1;
    if (num === dkCurrent) return;
    dkCurrent = num;
    renderDK(num);
    if (resetTimer) restartDKAuto();
  }

  // Auto-advance every 7 s when section visible
  function startDKAuto() {
    if (dkAutoTimer || prefersReduced) return;
    dkAutoTimer = setInterval(() => {
      setDK(dkCurrent < 7 ? dkCurrent + 1 : 1, false);
    }, 7000);
  }

  function stopDKAuto() {
    clearInterval(dkAutoTimer);
    dkAutoTimer = null;
  }

  function restartDKAuto() {
    stopDKAuto();
    setTimeout(startDKAuto, 12000); // restart after 12 s of inactivity
  }

  // Observe section entering viewport
  const dkSection = qs('#dojokun');
  if (dkSection && typeof IntersectionObserver !== 'undefined') {
    const dkSectionObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) startDKAuto();
      else stopDKAuto();
    }, { threshold: 0.2 });
    dkSectionObs.observe(dkSection);
  }

  // Click list items
  dkItems.forEach(item => {
    item.addEventListener('click', () => {
      setDK(+item.dataset.precept, true);
    });
    item.addEventListener('keydown', e => {
      const arr = [...dkItems];
      const i = arr.indexOf(item);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = arr[(i + 1) % arr.length];
        next.focus(); setDK(+next.dataset.precept, true);
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = arr[(i - 1 + arr.length) % arr.length];
        prev.focus(); setDK(+prev.dataset.precept, true);
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault(); setDK(+item.dataset.precept, true);
      }
    });
  });

  // Click dots
  dkDots.forEach(dot => {
    dot.addEventListener('click', () => setDK(+dot.dataset.precept, true));
  });

  // Swipe/drag on scroll panel
  const dkScrollEl = qs('.lp-dk-scroll');
  if (dkScrollEl) {
    let swipeStartX = 0, swipeStartY = 0;

    dkScrollEl.addEventListener('touchstart', e => {
      swipeStartX = e.touches[0].clientX;
      swipeStartY = e.touches[0].clientY;
    }, { passive: true });

    dkScrollEl.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - swipeStartX;
      const dy = e.changedTouches[0].clientY - swipeStartY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 44) {
        if (dx < 0) setDK(dkCurrent + 1, true);  // swipe left → next
        else setDK(dkCurrent - 1, true);   // swipe right → prev
      }
    }, { passive: true });

    // Mouse drag
    let dragStartX = 0, isDragging = false;
    dkScrollEl.addEventListener('mousedown', e => {
      isDragging = true;
      dragStartX = e.clientX;
    });
    document.addEventListener('mouseup', e => {
      if (!isDragging) return;
      isDragging = false;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 60) {
        if (dx < 0) setDK(dkCurrent + 1, true);
        else setDK(dkCurrent - 1, true);
      }
    });
  }

  // Initialize DK
  renderDK(1);

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    15. INK-REVEAL em section headings
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  if (!prefersReduced) {
    const inkStyle = document.createElement('style');
    inkStyle.textContent = `
      .lp-ink-line {
        position: relative; display: inline-block; overflow: hidden;
      }
      .lp-ink-line::after {
        content: '';
        position: absolute; inset: 0;
        background: var(--lp-ink, #12100e);
        transform: translateX(-101%);
        transition: transform 0.5s cubic-bezier(.22,1,.36,1);
      }
      html.light .lp-ink-line::after { background: var(--lp-paper, #f0ebe3); }
      .lp-ink-line.ink-reveal::after { transform: translateX(101%); }
    `;
    document.head.appendChild(inkStyle);

    const headings = qsa('.lp-section-heading, .lp-hero-title');
    if (typeof IntersectionObserver !== 'undefined') {
      const inkObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          // Wrap each text node line in a span
          if (!el.dataset.inked) {
            el.dataset.inked = '1';
            // Wrap whole element
            const wrapper = document.createElement('span');
            wrapper.className = 'lp-ink-line';
            while (el.firstChild) wrapper.appendChild(el.firstChild);
            el.appendChild(wrapper);
            setTimeout(() => wrapper.classList.add('ink-reveal'), 80);
          }
          inkObs.unobserve(el);
        });
      }, { threshold: 0.3 });
      headings.forEach(h => inkObs.observe(h));
    }
  }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    16. FORMULÁRIO DE CONTATO — front-end only
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  const form = qs('#lpContactForm');
  const submitBtn = qs('#lpSubmitBtn');
  const formSuccess = qs('#lpFormSuccess');

  function validateField(input) {
    const errId = input.id.replace('lp-field-', 'lp-error-');
    const errEl = qs('#' + errId);
    let ok = true;

    input.classList.remove('is-error');
    if (errEl) errEl.classList.remove('is-visible');

    const val = input.value.trim();

    if (input.required && !val) {
      ok = false;
    } else if (input.type === 'email' && val) {
      ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    } else if (input.tagName === 'SELECT' && input.required && !val) {
      ok = false;
    } else if (input.tagName === 'TEXTAREA' && val.length > 0 && val.length < 10) {
      ok = false;
    }

    if (!ok) {
      input.classList.add('is-error');
      if (errEl) errEl.classList.add('is-visible');
    }
    return ok;
  }

  if (form) {
    const fields = qsa('.lp-input, .lp-select, .lp-textarea', form);

    fields.forEach(f => {
      f.addEventListener('blur', () => validateField(f));
      f.addEventListener('change', () => validateField(f));
      f.addEventListener('input', () => {
        if (f.classList.contains('is-error')) validateField(f);
      });
    });

    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      fields.forEach(f => { if (!validateField(f)) ok = false; });

      if (!ok) {
        const firstErr = qs('.is-error', form);
        if (firstErr) firstErr.focus();
        // Shake the submit button
        if (!prefersReduced) {
          submitBtn.style.animation = 'none';
          requestAnimationFrame(() => {
            submitBtn.style.animation = 'lp-shake .4s ease';
          });
        }
        return;
      }

      // Loading state
      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;

      setTimeout(() => {
        form.style.transition = 'opacity .3s, transform .3s';
        form.style.opacity = '0';
        form.style.transform = 'translateY(-8px)';

        setTimeout(() => {
          form.style.display = 'none';
          if (formSuccess) {
            formSuccess.classList.add('is-visible');
            formSuccess.setAttribute('tabindex', '-1');
            formSuccess.focus();
          }
        }, 320);
      }, 1400);
    });
  }

  // Shake keyframe
  const shakeStyle = document.createElement('style');
  shakeStyle.textContent = `
    @keyframes lp-shake {
      0%, 100% { transform: translateX(0); }
      20%       { transform: translateX(-5px); }
      40%       { transform: translateX(5px); }
      60%       { transform: translateX(-4px); }
      80%       { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(shakeStyle);

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     16. HERO IMAGE — leve tilt ao mover mouse
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  if (hasPointer && !prefersReduced) {
    const heroFrame = qs('.lp-hero-img-frame');
    if (heroFrame) {
      heroFrame.addEventListener('mousemove', e => {
        const rect = heroFrame.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const rx = clamp((e.clientY - cy) / rect.height * 8, -6, 6);
        const ry = clamp((e.clientX - cx) / rect.width * -8, -6, 6);
        heroFrame.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      heroFrame.addEventListener('mouseleave', () => {
        heroFrame.style.transition = 'transform .6s var(--lp-ease-spring, cubic-bezier(.22,1,.36,1))';
        heroFrame.style.transform = '';
        setTimeout(() => heroFrame.style.transition = '', 600);
      });
    }
  }

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     17. SMOOTH SCROLL para âncoras internas
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  qsa('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const navH = (header ? header.offsetHeight : 68) + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
     18. FOCUS VISIBLE ENHANCEMENTS
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
  document.addEventListener('keydown', e => {
    if (e.key === 'Tab') document.body.classList.add('keyboard-nav');
  });
  document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
  });

  const kbStyle = document.createElement('style');
  kbStyle.textContent = `
    body.landing-page:not(.keyboard-nav) *:focus { outline: none; }
    body.landing-page.keyboard-nav *:focus-visible {
      outline: 2px solid var(--lp-seal, #9e1b1b); outline-offset: 3px;
    }
  `;
  document.head.appendChild(kbStyle);

})();
