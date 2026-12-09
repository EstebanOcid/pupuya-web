/* ==========================================================================
   APERITIVO DE HUESILLO — OVANDO CID (PUPUYA, CHILE)
   Lógica interactiva: Age Gate (+18), Header, Carta de Cócteles y Contacto
   ========================================================================== */

(() => {
  'use strict';

  const AGE_STORAGE_KEY = 'ovandocid_age_verified';

  /* ------------------------------------------------------------------------
     DATOS DE LA CARTA DE CÓCTELES
     Nota: Para reemplazar el placeholder de "Huesillo Sour", guarda la foto
     vertical (proporción 4:5 o 3:4) en assets/images/coctel-huesillo-sour.png
     y actualiza la propiedad `image` del objeto con id: 'sour'.
     ------------------------------------------------------------------------ */
  const COCKTAILS = [
    {
      id: 'spritz',
      number: '01',
      tag: 'N° 01 — Receta Estrella',
      name: 'Huesillo Spritz',
      description:
        'Burbujeante, aéreo y dorado. El emblema de la tarde en la costa, donde la frescura del espumante eleva el perfume natural del huesillo.',
      image: './assets/images/coctel-huesillo-spritz.png',
      alt: 'Huesillo Spritz servido en copa de vino con lámina de huesillo y tomillo fresco bajo luz de verano',
      ingredients: [
        { item: 'Aperitivo de Huesillo', amount: '60 ml' },
        { item: 'Espumante Brut bien frío', amount: '90 ml' },
        { item: 'Agua con gas', amount: '30 ml' }
      ],
      glass: 'Copa de vino amplia con abundante hielo',
      garnish: 'Lámina fina de huesillo y ramita de tomillo fresco',
      steps: [
        'Llena una copa de vino amplia con cubos grandes de hielo cristalino para enfriar la copa.',
        'Vierte el Aperitivo de Huesillo, suma el espumante Brut muy frío y corona con un toque de agua con gas.',
        'Integra con un giro suave de cucharilla y decora con una lámina de huesillo y tomillo fresco.'
      ]
    },
    {
      id: 'tonic',
      number: '02',
      tag: 'N° 02 — Fresco & Botánico',
      name: 'Huesillo Tonic',
      description:
        'Ligero, seco y chispeante. El amargor elegante de la tónica realza la fruta limpia del huesillo sin opacar su suavidad de verano.',
      image: './assets/images/coctel-huesillo-tonic.png',
      alt: 'Huesillo Tonic en copa balón con burbujas doradas, hielo cristalino, tomillo y lámina de huesillo',
      ingredients: [
        { item: 'Aperitivo de Huesillo', amount: '60 ml' },
        { item: 'Agua tónica seca bien fría', amount: '120 ml' },
        { item: 'Piel de pomelo rosado', amount: '1 twist' }
      ],
      glass: 'Copa balón grande con hielo compacto',
      garnish: 'Lámina de huesillo, tomillo fresco y perfume de pomelo',
      steps: [
        'Colma una copa balón con cubos grandes de hielo sólido y gira suavemente para templar el cristal.',
        'Sirve el Aperitivo de Huesillo y vierte el agua tónica despacio por el borde interno para conservar su burbuja fina.',
        'Exprime los aceites de la piel de pomelo sobre la copa y finaliza con tomillo y una lámina de huesillo.'
      ]
    },
    {
      id: 'sour',
      number: '03',
      tag: 'N° 03 — Aterciopelado & Cítrico',
      name: 'Huesillo Sour',
      description:
        'Equilibrio vibrante entre acidez cítrica y textura sedosa. Una lectura de bar boutique que celebra el carácter puro de la fruta chilena.',
      /* REEMPLAZAR PLACEHOLDER: cambiar `null` por './assets/images/coctel-huesillo-sour.png' (proporción vertical 4:5) */
      image: null,
      alt: 'Huesillo Sour en copa coupe con espuma sedosa y lámina fina de huesillo',
      placeholderCaption: 'Fotografía editorial · Proporción vertical 4:5',
      placeholderNote: 'Espacio reservado para la sesión de Huesillo Sour en copa coupe.',
      ingredients: [
        { item: 'Aperitivo de Huesillo', amount: '75 ml' },
        { item: 'Jugo de limón sutil recién exprimido', amount: '25 ml' },
        { item: 'Almíbar ligero de azúcar', amount: '10 ml' },
        { item: 'Aquafaba o clara fresca (opcional)', amount: '15 ml' }
      ],
      glass: 'Copa coupe previamente enfriada',
      garnish: 'Lámina delicada de huesillo apoyada en el borde',
      steps: [
        'Agita todos los ingredientes en coctelera sin hielo durante 10 segundos (dry shake) para crear una espuma fina y pareja.',
        'Añade abundante hielo cristalino y agita con energía por 12 segundos hasta lograr frío intenso.',
        'Realiza un doble colado sobre copa coupe fría y decora con una lámina sutil de huesillo.'
      ]
    },
    {
      id: 'rocas',
      number: '04',
      tag: 'N° 04 — Puro & Mineral',
      name: 'En las Rocas',
      description:
        'La forma más honesta de descubrir 100% huesillo. Sin añadidos ni artificios: solo frío, cristal tallado y la luz ámbar de Pupuya.',
      image: './assets/images/coctel-en-las-rocas.png',
      alt: 'Aperitivo de Huesillo servido puro en vaso bajo de cristal tallado con esfera de hielo cristalino bajo luz dorada',
      ingredients: [
        { item: 'Aperitivo de Huesillo', amount: '90 ml' },
        { item: 'Esfera o bloque grande de hielo', amount: '1 unidad' }
      ],
      glass: 'Vaso bajo (Old Fashioned) de cristal tallado',
      garnish: 'Opcional: un leve perfume de piel de naranja fresca',
      steps: [
        'Coloca una esfera o cubo grande de hielo cristalino en un vaso bajo de cristal.',
        'Vierte el Aperitivo de Huesillo directamente sobre el hielo y deja reposar 20 segundos para que abra su aroma frutal.',
        'Si buscas un matiz cítrico sutil, perfuma el borde con piel de naranja fresca sin sumergirla.'
      ]
    }
  ];

  /* ------------------------------------------------------------------------
     1. AGE GATE (+18) CON PERSISTENCIA EN localStorage
     ------------------------------------------------------------------------ */
  function hideAgeGate(persist) {
    const gate = document.getElementById('age-gate');
    if (persist) {
      try {
        window.localStorage.setItem(AGE_STORAGE_KEY, 'true');
      } catch (err) {
        // En entornos con almacenamiento restringido continuamos la sesión sin bloquear
      }
    }
    if (gate) {
      gate.classList.add('is-hidden');
      gate.setAttribute('aria-hidden', 'true');
      window.setTimeout(() => {
        if (gate.classList.contains('is-hidden')) {
          gate.style.display = 'none';
        }
      }, 680);
    }
    document.body.classList.remove('is-locked');
  }

  function showAgeDenied() {
    const deniedMsg = document.getElementById('age-denied-msg');
    if (deniedMsg) {
      deniedMsg.classList.add('is-shown');
    }
  }

  // Exponer funciones globales como respaldo directo para onclick en cualquier entorno/preview
  window.ovandoConfirmAge = () => hideAgeGate(true);
  window.ovandoDenyAge = () => showAgeDenied();

  function initAgeGate() {
    const gate = document.getElementById('age-gate');
    const confirmBtn = document.getElementById('age-confirm-btn');
    const denyBtn = document.getElementById('age-deny-btn');

    if (!gate || !confirmBtn || !denyBtn) return;

    let isVerified = false;
    try {
      isVerified = window.localStorage.getItem(AGE_STORAGE_KEY) === 'true';
    } catch (err) {
      isVerified = false;
    }

    if (isVerified) {
      gate.classList.add('is-hidden');
      gate.setAttribute('aria-hidden', 'true');
      gate.style.display = 'none';
      document.body.classList.remove('is-locked');
      return;
    }

    document.body.classList.add('is-locked');

    confirmBtn.addEventListener('click', (e) => {
      e.preventDefault();
      hideAgeGate(true);
    });

    denyBtn.addEventListener('click', (e) => {
      e.preventDefault();
      showAgeDenied();
    });
  }

  /* ------------------------------------------------------------------------
     2. HEADER MINIMALISTA & MENÚ MÓVIL
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const toggle = document.getElementById('menu-toggle');
    const drawer = document.getElementById('mobile-drawer');
    const drawerLinks = drawer ? drawer.querySelectorAll('a') : [];
    const desktopLinks = document.querySelectorAll('.site-nav__link');

    const updateHeaderState = () => {
      if (!header) return;
      const scrolled = window.scrollY > 48;
      header.classList.toggle('is-scrolled', scrolled);
    };

    updateHeaderState();
    window.addEventListener('scroll', updateHeaderState, { passive: true });

    const setDrawerOpen = (open) => {
      if (!toggle || !drawer) return;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('is-locked', open);
    };

    if (toggle) {
      toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        setDrawerOpen(!isOpen);
      });
    }

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle && toggle.getAttribute('aria-expanded') === 'true') {
        setDrawerOpen(false);
      }
    });

    // Resaltar enlace activo según la sección en pantalla
    const sections = ['el-aperitivo', 'carta-cocteles', 'origen', 'contacto']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length > 0) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const activeId = entry.target.id;
              desktopLinks.forEach((link) => {
                const isMatch = link.getAttribute('href') === `#${activeId}`;
                link.classList.toggle('is-active', isMatch);
              });
            }
          });
        },
        { rootMargin: '-40% 0px -48% 0px' }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     3. CARTA DE CÓCTELES INTERACTIVA
     ------------------------------------------------------------------------ */
  function initCocktails() {
    const stage = document.getElementById('cocktail-stage');
    const mediaEl = document.getElementById('cocktail-media');
    const tagEl = document.getElementById('cocktail-tag');
    const nameEl = document.getElementById('cocktail-name');
    const descEl = document.getElementById('cocktail-desc');
    const ingredientsEl = document.getElementById('cocktail-ingredients');
    const glassEl = document.getElementById('cocktail-glass');
    const garnishEl = document.getElementById('cocktail-garnish');
    const stepsEl = document.getElementById('cocktail-steps');
    const countEl = document.getElementById('cocktail-count');
    const prevBtn = document.getElementById('cocktail-prev');
    const nextBtn = document.getElementById('cocktail-next');
    const tabs = Array.from(document.querySelectorAll('.cocktail-tab'));
    const heroCard = document.getElementById('hero-spritz-card');

    if (!stage || tabs.length === 0) return;

    let currentIndex = 0;
    let switchTimer = null;

    const renderMedia = (cocktail) => {
      if (cocktail.image) {
        return `
          <img
            src="${cocktail.image}"
            alt="${cocktail.alt}"
            class="cocktail-stage__img"
          />
        `;
      }

      // Placeholder editorial vertical 4:5 (Art Déco) listo para reemplazar
      return `
        <!-- REEMPLAZAR PLACEHOLDER DE ${cocktail.name.toUpperCase()}:
             Configurar image: './assets/images/coctel-huesillo-sour.png' en js/main.js -->
        <div class="cocktail-placeholder" role="img" aria-label="${cocktail.alt}">
          <svg class="deco-sunburst deco-sunburst--tl" aria-hidden="true"><use href="#sunburst-corner" /></svg>
          <svg class="deco-sunburst deco-sunburst--tr" aria-hidden="true"><use href="#sunburst-corner" /></svg>
          <svg class="deco-sunburst deco-sunburst--bl" aria-hidden="true"><use href="#sunburst-corner" /></svg>
          <svg class="deco-sunburst deco-sunburst--br" aria-hidden="true"><use href="#sunburst-corner" /></svg>
          <svg class="cocktail-placeholder__illustration" aria-hidden="true"><use href="#coupe-outline" /></svg>
          <span class="cocktail-placeholder__label">${cocktail.placeholderCaption}</span>
          <p class="cocktail-placeholder__title">${cocktail.name}</p>
          <p class="cocktail-placeholder__note">${cocktail.placeholderNote}</p>
        </div>
      `;
    };

    const updateDOM = (index) => {
      const cocktail = COCKTAILS[index];
      if (!cocktail) return;

      mediaEl.innerHTML = renderMedia(cocktail);
      tagEl.textContent = cocktail.tag;
      nameEl.textContent = cocktail.name;
      descEl.textContent = cocktail.description;
      glassEl.textContent = cocktail.glass;
      garnishEl.textContent = cocktail.garnish;
      countEl.textContent = `${cocktail.number} / 0${COCKTAILS.length}`;

      ingredientsEl.innerHTML = cocktail.ingredients
        .map(
          ({ item, amount }) => `
            <li class="cocktail-ingredients__row">
              <span class="cocktail-ingredients__item">${item}</span>
              <span class="cocktail-ingredients__amount">${amount}</span>
            </li>
          `
        )
        .join('');

      stepsEl.innerHTML = cocktail.steps
        .map(
          (step, idx) => `
            <li class="cocktail-steps__item">
              <span class="cocktail-steps__num">0${idx + 1}</span>
              <span>${step}</span>
            </li>
          `
        )
        .join('');

      stage.setAttribute('aria-labelledby', `tab-${cocktail.id}`);
    };

    const selectCocktail = (index, animate = true) => {
      const normalized = (index + COCKTAILS.length) % COCKTAILS.length;
      if (normalized === currentIndex && animate) return;

      currentIndex = normalized;
      const activeId = COCKTAILS[currentIndex].id;

      tabs.forEach((tab) => {
        const isActive = tab.dataset.cocktail === activeId;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });

      if (!animate) {
        updateDOM(currentIndex);
        return;
      }

      window.clearTimeout(switchTimer);
      stage.classList.add('is-transitioning');
      switchTimer = window.setTimeout(() => {
        updateDOM(currentIndex);
        stage.classList.remove('is-transitioning');
      }, 210);
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectCocktail(idx, true));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = (idx + 1) % tabs.length;
          tabs[next].focus();
          selectCocktail(next, true);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = (idx - 1 + tabs.length) % tabs.length;
          tabs[prev].focus();
          selectCocktail(prev, true);
        }
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => selectCocktail(currentIndex - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => selectCocktail(currentIndex + 1, true));

    // Tarjeta flotante del Hero -> scroll suave y asegura Huesillo Spritz seleccionado
    if (heroCard) {
      heroCard.addEventListener('click', (e) => {
        e.preventDefault();
        selectCocktail(0, false);
        const target = document.getElementById('carta-cocteles');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Precargar imágenes reales de los otros cócteles para transiciones instantáneas
    COCKTAILS.forEach((c) => {
      if (c.image) {
        const preload = new Image();
        preload.src = c.image;
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. ANIMACIONES EDITORIALES SUAVES AL HACER SCROLL
     ------------------------------------------------------------------------ */
  function initReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     5. FORMULARIO HORECA / CONTACTO
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('form-feedback');
    if (!form || !feedback) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nombre = form.elements.nombre.value.trim();
      const email = form.elements.email.value.trim();
      const mensaje = form.elements.mensaje.value.trim();
      const tipo = form.elements.tipo.value;

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!nombre || !emailValid || !mensaje) {
        feedback.textContent =
          'Por favor completa tu nombre, un correo electrónico válido y tu mensaje para poder responderte.';
        feedback.classList.add('is-shown');
        return;
      }

      feedback.textContent = `Gracias, ${nombre}. Recibimos tu consulta de ${tipo} y el equipo de Ovando Cid te responderá muy pronto a ${email}.`;
      feedback.classList.add('is-shown');
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     INICIALIZACIÓN SEGURA (funciona incluso si DOMContentLoaded ya ocurrió)
     ------------------------------------------------------------------------ */
  let initialized = false;
  function bootstrap() {
    if (initialized) return;
    initialized = true;
    initAgeGate();
    initNavigation();
    initCocktails();
    initReveal();
    initContactForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
