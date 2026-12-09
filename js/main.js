/* ==========================================================================
   APERITIVO DE HUESILLO — OVANDO CID (PUPUYA, CHILE)
   Lógica interactiva: Idiomas (ES/EN/PT/RU), Age Gate (+18), Header,
   Carta de Cócteles y Contacto
   ========================================================================== */

(() => {
  'use strict';

  const AGE_STORAGE_KEY = 'ovandocid_age_verified';
  const LANG_STORAGE_KEY = 'ovandocid_lang';
  const SUPPORTED_LANGS = ['es', 'en', 'pt', 'ru'];

  let currentLang = 'es';
  let currentCocktailIndex = 0;
  let rerenderCocktail = null;

  function getPack(lang) {
    const dict = window.OVANDO_I18N || {};
    return dict[lang] || dict.es || null;
  }

  function resolveInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('lang') || '').toLowerCase();
      if (SUPPORTED_LANGS.includes(q)) return q;
    } catch (err) {
      // Ignorar URLSearchParams restringido
    }

    try {
      const saved = (window.localStorage.getItem(LANG_STORAGE_KEY) || '').toLowerCase();
      if (SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (err) {
      // Ignorar almacenamiento restringido
    }

    return 'es';
  }

  function applyLanguage(lang, persist = true) {
    const normalized = SUPPORTED_LANGS.includes(lang) ? lang : 'es';
    const pack = getPack(normalized);
    if (!pack) return;

    currentLang = normalized;

    if (persist) {
      try {
        window.localStorage.setItem(LANG_STORAGE_KEY, normalized);
      } catch (err) {
        // Continuar sin persistencia si localStorage está bloqueado
      }
    }

    document.documentElement.lang = pack.htmlLang;
    document.title = pack.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', pack.metaDesc);

    const ui = pack.ui || {};

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && ui[key] !== undefined) {
        el.textContent = ui[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (key && ui[key] !== undefined) {
        el.innerHTML = ui[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && ui[key] !== undefined) {
        el.setAttribute('placeholder', ui[key]);
      }
    });

    // Actualizar valores legibles de los radios de consulta HORECA
    const typeValues = {
      horeca: ui['form.typeHoreca'],
      events: ui['form.typeEvents'],
      private: ui['form.typePrivate']
    };
    document.querySelectorAll('input[name="tipo"][data-type-key]').forEach((input) => {
      const k = input.getAttribute('data-type-key');
      if (k && typeValues[k]) {
        input.value = typeValues[k];
      }
    });

    // Actualizar estado activo de todos los selectores de idioma (Age Gate, Header, Drawer)
    document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang') === normalized;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    // Re-renderizar la ficha activa de la Carta de Cócteles en el nuevo idioma
    if (typeof rerenderCocktail === 'function') {
      rerenderCocktail(currentCocktailIndex, false);
    }
  }

  window.ovandoSetLang = (lang) => applyLanguage(lang, true);

  function initLanguageSwitcher() {
    document.querySelectorAll('.lang-switch__btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const lang = btn.getAttribute('data-lang');
        if (lang) applyLanguage(lang, true);
      });
    });

    applyLanguage(resolveInitialLang(), false);
  }

  /* ------------------------------------------------------------------------
     1. AGE GATE (+18) CON PERSISTENCIA EN localStorage
     ------------------------------------------------------------------------ */
  function hideAgeGate(persist) {
    const gate = document.getElementById('age-gate');
    if (persist) {
      try {
        window.localStorage.setItem(AGE_STORAGE_KEY, 'true');
      } catch (err) {
        // Continuar la sesión normalmente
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
     3. CARTA DE CÓCTELES INTERACTIVA (MULTILINGÜE)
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
    const dots = Array.from(document.querySelectorAll('.cocktail-dot'));
    const heroCard = document.getElementById('hero-spritz-card');

    if (!stage || tabs.length === 0) return;

    let switchTimer = null;

    const getCocktails = () => {
      const pack = getPack(currentLang);
      return (pack && pack.cocktails) || [];
    };

    const renderMedia = (cocktail) => {
      if (cocktail.image) {
        return `
          <img
            src="${cocktail.image}"
            alt="${cocktail.alt}"
            class="cocktail-stage__img"
            draggable="false"
          />
        `;
      }

      return `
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
      const list = getCocktails();
      const cocktail = list[index];
      if (!cocktail) return;

      mediaEl.innerHTML = renderMedia(cocktail);
      tagEl.textContent = cocktail.tag;
      nameEl.textContent = cocktail.name;
      descEl.textContent = cocktail.description;
      glassEl.textContent = cocktail.glass;
      garnishEl.textContent = cocktail.garnish;
      countEl.textContent = `${cocktail.number} / 0${list.length}`;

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

    const selectCocktail = (index, animate = true, direction = null) => {
      const list = getCocktails();
      if (!list.length) return;

      const normalized = (index + list.length) % list.length;
      if (normalized === currentCocktailIndex && animate) return;

      const inferredDir =
        direction || (normalized > currentCocktailIndex ? 'next' : 'prev');

      currentCocktailIndex = normalized;
      const activeId = list[currentCocktailIndex].id;

      tabs.forEach((tab) => {
        const isActive = tab.dataset.cocktail === activeId;
        tab.classList.toggle('is-active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
        if (isActive && animate && typeof tab.scrollIntoView === 'function') {
          tab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      });

      dots.forEach((dot, idx) => {
        dot.classList.toggle('is-active', idx === currentCocktailIndex);
      });

      if (!animate) {
        updateDOM(currentCocktailIndex);
        return;
      }

      const animClass =
        inferredDir === 'prev' ? 'is-transitioning-prev' : 'is-transitioning-next';

      window.clearTimeout(switchTimer);
      stage.classList.remove('is-transitioning', 'is-transitioning-next', 'is-transitioning-prev');
      stage.classList.add(animClass);
      switchTimer = window.setTimeout(() => {
        updateDOM(currentCocktailIndex);
        stage.classList.remove(animClass);
      }, 200);
    };

    rerenderCocktail = selectCocktail;

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => selectCocktail(idx, true));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = (idx + 1) % tabs.length;
          tabs[next].focus();
          selectCocktail(next, true, 'next');
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = (idx - 1 + tabs.length) % tabs.length;
          tabs[prev].focus();
          selectCocktail(prev, true, 'prev');
        }
      });
    });

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-cocktail-idx'));
        if (!Number.isNaN(idx)) selectCocktail(idx, true);
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => selectCocktail(currentCocktailIndex - 1, true, 'prev'));
    if (nextBtn) nextBtn.addEventListener('click', () => selectCocktail(currentCocktailIndex + 1, true, 'next'));

    // Gesto táctil (swipe horizontal en móvil/tablet sobre toda la ficha del cóctel)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchTracking = false;

    stage.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches || e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchTracking = true;
      },
      { passive: true }
    );

    stage.addEventListener(
      'touchend',
      (e) => {
        if (!touchTracking || !e.changedTouches || !e.changedTouches.length) return;
        touchTracking = false;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;

        // Solo activar si el desplazamiento es claramente horizontal (no interfiere con el scroll vertical)
        if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          if (dx < 0) {
            selectCocktail(currentCocktailIndex + 1, true, 'next');
          } else {
            selectCocktail(currentCocktailIndex - 1, true, 'prev');
          }
        }
      },
      { passive: true }
    );

    // Arrastre horizontal opcional con mouse sobre la fotografía del cóctel en escritorio
    let dragStartX = 0;
    let isDragging = false;

    mediaEl.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      dragStartX = e.clientX;
      isDragging = true;
    });

    window.addEventListener('mouseup', (e) => {
      if (!isDragging) return;
      isDragging = false;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) >= 48) {
        if (dx < 0) {
          selectCocktail(currentCocktailIndex + 1, true, 'next');
        } else {
          selectCocktail(currentCocktailIndex - 1, true, 'prev');
        }
      }
    });

    if (heroCard) {
      heroCard.addEventListener('click', (e) => {
        e.preventDefault();
        selectCocktail(0, false);
        const target = document.getElementById('carta-cocteles');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    // Precargar imágenes reales de los otros cócteles
    getCocktails().forEach((c) => {
      if (c.image) {
        const preload = new Image();
        preload.src = c.image;
      }
    });

    updateDOM(currentCocktailIndex);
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

      const pack = getPack(currentLang);
      const ui = (pack && pack.ui) || {};

      const nombre = form.elements.nombre.value.trim();
      const email = form.elements.email.value.trim();
      const mensaje = form.elements.mensaje.value.trim();
      const tipo = form.elements.tipo.value;

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!nombre || !emailValid || !mensaje) {
        feedback.textContent =
          ui['form.error'] ||
          'Por favor completa tu nombre, un correo electrónico válido y tu mensaje para poder responderte.';
        feedback.classList.add('is-shown');
        return;
      }

      const template =
        ui['form.success'] ||
        'Gracias, {nombre}. Recibimos tu consulta de {tipo} y el equipo de Ovando Cid te responderá muy pronto a {email}.';

      feedback.textContent = template
        .replace('{nombre}', nombre)
        .replace('{tipo}', tipo)
        .replace('{email}', email);
      feedback.classList.add('is-shown');
      form.reset();
    });
  }

  /* ------------------------------------------------------------------------
     INICIALIZACIÓN SEGURA
     ------------------------------------------------------------------------ */
  let initialized = false;
  function bootstrap() {
    if (initialized) return;
    initialized = true;
    initAgeGate();
    initNavigation();
    initCocktails();
    initLanguageSwitcher();
    initReveal();
    initContactForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})();
