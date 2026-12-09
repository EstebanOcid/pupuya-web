/* ==========================================================================
   APERITIVO DE HUESILLO — OVANDO CID (PUPUYA, CHILE)
   Diccionario Editorial Multilingüe: ES · EN · PT · RU
   ========================================================================== */

(() => {
  'use strict';

  const TRANSLATIONS = {
    es: {
      htmlLang: 'es-CL',
      metaTitle: 'Aperitivo de Huesillo — Pupuya | Ovando Cid',
      metaDesc:
        'Aperitivo de Huesillo elaborado artesanalmente en Pupuya por Ovando Cid. 100% huesillo real, sin colorantes, sin saborizantes. Descubre nuestra carta de cócteles de verano.',
      ui: {
        'age.brand': 'Aperitivo de Huesillo',
        'age.house': 'Ovando Cid',
        'age.title': 'Bienvenido al verano',
        'age.text':
          'Para entrar y descubrir nuestro Aperitivo de Huesillo, confírmanos que tienes edad legal para consumir alcohol en Chile (+18).',
        'age.confirm': 'Sí, soy mayor de 18',
        'age.deny': 'No todavía',
        'age.denied':
          'Te esperamos cuando llegue el momento. Mientras tanto, disfruta del sol de Pupuya con calma.',
        'age.legal': 'Consumo responsable · Pupuya, Chile',

        'header.main': 'Aperitivo de Huesillo',
        'header.sub': 'Ovando Cid · Chile',
        'nav.aperitivo': 'El Aperitivo',
        'nav.cocktails': 'Carta de Cócteles',
        'nav.origin': 'Origen',
        'nav.contact': 'Contacto',
        'drawer.foot': 'Aperitivo de Huesillo · Ovando Cid · Pupuya',

        'hero.kicker': 'Pupuya, Chile · Ovando Cid',
        'hero.titleHtml': 'El verano <span class="serif-italic">en estado</span> puro',
        'hero.lead':
          'Aperitivo artesanal 100% huesillo. Dorado, luminoso y fiel a la fruta chilena en su expresión más limpia.',
        'hero.cta': 'Descubrir el aperitivo',
        'hero.cardKicker': 'Receta Estrella',
        'hero.cardTitle': 'Huesillo Spritz',
        'hero.cardMeta': 'Espumante · Huesillo · Romero',

        'purity.capLeft': 'Original y Natural · 750 cc',
        'purity.capRight': '100% Fruta Real',
        'purity.kicker': 'Aperitivo de Huesillo — Ovando Cid',
        'purity.titleHtml': 'Solo huesillo. <span class="serif-italic">Nada más.</span>',
        'purity.p1Html':
          'Nacido del sol de verano, nuestro aperitivo se elabora exclusivamente con <strong>huesillo real seleccionado</strong>, respetando intacta su dulzura fresca, su aroma vibrante y su color dorado luminoso natural.',
        'purity.p2Html':
          '<strong>Sin colorantes, sin saborizantes.</strong> Despojamos al huesillo de cualquier artificio para revelar un aperitivo liviano, sofisticado y contemporáneo, pensado para abrir la tarde frente al mar o en terraza.',
        'purity.quote':
          '«La elegancia no está en añadir notas, sino en dejar que la fruta hable con toda su luz.»',
        'purity.l1Label': 'Pureza',
        'purity.l1Value': '100% Huesillo',
        'purity.l2Label': 'Sin añadidos',
        'purity.l2Value': 'Sin colorantes, sin saborizantes',
        'purity.l3Label': 'Carácter',
        'purity.l3Value': 'Dorado y veraniego',

        'cocktails.kicker': 'El Ritual del Aperitivo',
        'cocktails.title': 'Carta de Cócteles',
        'cocktails.intro':
          'Cuatro formas precisas de servir el verano. Proporciones limpias y hielo generoso para acompañar el atardecer.',
        'cocktails.tab1': 'Huesillo Spritz',
        'cocktails.tab2': 'Huesillo Tonic',
        'cocktails.tab3': 'Huesillo Sour',
        'cocktails.tab4': 'En las Rocas',
        'cocktails.ratios': 'Proporciones',
        'cocktails.glass': 'Cristalería',
        'cocktails.garnish': 'Garnish',
        'cocktails.steps': 'Preparación',
        'cocktails.prev': 'Anterior',
        'cocktails.next': 'Siguiente',

        'origin.kicker': 'Origen · Costa de Pupuya, Chile',
        'origin.titleHtml': 'Brisa del Pacífico, <span class="serif-italic">sello Ovando Cid</span>',
        'origin.p1Html':
          'Elaborado en pequeños lotes en Pupuya, donde la luz limpia del litoral se encuentra con la calma de los valles costeros. En <strong>Ovando Cid</strong> trabajamos el tiempo sin apuro: maceración paciente, fruta entera y oficio artesanal.',
        'origin.p2':
          'Cada botella envuelta a mano rinde homenaje al color del verano chileno, trayendo a la mesa el gesto luminoso de compartir sin prisa frente al atardecer.',
        'origin.coords': '34° 00′ S · 71° 53′ O — Pupuya',
        'origin.house': 'Casa Ovando Cid',

        'ribbon.1': '100% Huesillo Real',
        'ribbon.2': 'Sin Colorantes · Sin Saborizantes',
        'ribbon.3': 'Elaborado en Pupuya por Ovando Cid',

        'gallery.kicker': 'Escenas de Verano',
        'gallery.titleHtml': 'Del sol de la tarde <span class="serif-italic">a la noche</span>',
        'gallery.note':
          'Su tono dorado brillante nace únicamente de la fruta y se adapta al ritmo pausado de cada encuentro.',
        'gallery.cap1': 'Atardecer frente al Pacífico',
        'gallery.loc1': 'Pupuya',
        'gallery.cap2': 'La hora dorada en terraza',
        'gallery.loc2': 'Luz natural',
        'gallery.cap3': 'Tarde de piscina & jardín',
        'gallery.loc3': 'Color dorado real',
        'gallery.cap4': 'Brindis al anochecer',
        'gallery.loc4': 'Entre amigos',

        'contact.kicker': 'HORECA & Contacto',
        'contact.titleHtml': 'Lleva el verano <span class="serif-italic">a tu barra</span>',
        'contact.lead':
          'Trabajamos junto a bares de autor, restaurantes, hoteles boutique, matrimonios y amantes del buen aperitivo en todo Chile. Escríbenos para carta HORECA, degustaciones o pedidos directos.',
        'contact.emailLabel': 'Correo directo',
        'contact.igLabel': 'Instagram',
        'contact.houseLabel': 'Casa Elaboradora',
        'contact.houseValue': 'Ovando Cid · Pupuya, Navidad, Chile',
        'form.typeLegend': 'Tipo de consulta',
        'form.typeHoreca': 'Bar / Restaurante',
        'form.typeEvents': 'Eventos',
        'form.typePrivate': 'Particular',
        'form.nameLabel': 'Nombre *',
        'form.namePlaceholder': 'Tu nombre completo',
        'form.emailLabel': 'Correo electrónico *',
        'form.emailPlaceholder': 'nombre@tuempresa.cl',
        'form.venueLabel': 'Local, hotel o evento',
        'form.venuePlaceholder': 'Opcional',
        'form.cityLabel': 'Ciudad / Región',
        'form.cityPlaceholder': 'Ej. Santiago, Matanzas, Viña del Mar',
        'form.messageLabel': 'Mensaje *',
        'form.messagePlaceholder': 'Cuéntanos sobre tu barra, carta o consulta...',
        'form.note': 'Respondemos en menos de 24 horas hábiles.',
        'form.submit': 'Enviar consulta',
        'form.error':
          'Por favor completa tu nombre, un correo electrónico válido y tu mensaje para poder responderte.',
        'form.success':
          'Gracias, {nombre}. Recibimos tu consulta de {tipo} y el equipo de Ovando Cid te responderá muy pronto a {email}.',

        'footer.title': 'Aperitivo de Huesillo',
        'footer.creditHtml':
          'Elaborado artesanalmente en Pupuya, Chile, por la casa elaboradora <strong>Ovando Cid</strong>. 100% huesillo real, sin colorantes, sin saborizantes.',
        'footer.explore': 'Explorar',
        'footer.originLink': 'Origen · Pupuya',
        'footer.contactLink': 'HORECA & Contacto',
        'footer.community': 'Comunidad',
        'footer.copyright': '© 2026 Ovando Cid · Pupuya, Chile. Todos los derechos reservados.',
        'footer.warning': 'Beber con moderación · Prohibida su venta a menores de 18 años (+18)'
      },
      cocktails: [
        {
          id: 'spritz',
          number: '01',
          tag: 'N° 01 — Receta Estrella',
          name: 'Huesillo Spritz',
          description:
            'Burbujeante, aéreo y dorado brillante. El emblema de la tarde en la costa, donde la frescura del espumante eleva el perfume natural del huesillo.',
          image: './assets/images/coctel-huesillo-spritz-real.jpg',
          alt: 'Copa balón de Huesillo Spritz dorado luminoso con hielo cristalino, romero fresco y flor de lavanda',
          ingredients: [
            { item: 'Aperitivo de Huesillo', amount: '60 ml' },
            { item: 'Espumante Brut bien frío', amount: '90 ml' },
            { item: 'Agua con gas', amount: '30 ml' }
          ],
          glass: 'Copa balón o copa de vino amplia con abundante hielo',
          garnish: 'Ramita de romero fresco y flor de lavanda',
          steps: [
            'Llena una copa amplia con cubos grandes de hielo cristalino para enfriar el cristal.',
            'Vierte el Aperitivo de Huesillo, suma el espumante Brut muy frío y corona con un toque de agua con gas.',
            'Integra con un giro suave de cucharilla y decora con romero fresco y una flor de lavanda.'
          ]
        },
        {
          id: 'tonic',
          number: '02',
          tag: 'N° 02 — Fresco & Botánico',
          name: 'Huesillo Tonic',
          description:
            'Ligero, seco y chispeante. El amargor elegante de la tónica realza la fruta limpia y el brillo dorado pálido del huesillo.',
          image: './assets/images/coctel-huesillo-tonic-real.jpg',
          alt: 'Copa de Huesillo Tonic dorado brillante con hielo y burbujas finas sostenida al sol de verano',
          ingredients: [
            { item: 'Aperitivo de Huesillo', amount: '60 ml' },
            { item: 'Agua tónica seca bien fría', amount: '120 ml' },
            { item: 'Piel de pomelo o limón', amount: '1 twist' }
          ],
          glass: 'Copa balón grande con hielo compacto',
          garnish: 'Perfume de piel cítrica fresca o ramita de romero',
          steps: [
            'Colma una copa balón con cubos grandes de hielo sólido y gira suavemente para templar el cristal.',
            'Sirve el Aperitivo de Huesillo y vierte el agua tónica despacio por el borde interno para conservar su burbuja fina.',
            'Exprime suavemente los aceites de la piel cítrica sobre la copa y sirve de inmediato.'
          ]
        },
        {
          id: 'sour',
          number: '03',
          tag: 'N° 03 — Aterciopelado & Cítrico',
          name: 'Huesillo Sour',
          description:
            'Equilibrio vibrante entre acidez cítrica y textura sedosa. Una lectura de bar boutique que celebra el carácter puro de la fruta chilena.',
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
            'La forma más honesta de descubrir 100% huesillo. Sin añadidos ni artificios: solo frío, cristal tallado y la luz dorada de Pupuya.',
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
      ]
    },

    en: {
      htmlLang: 'en',
      metaTitle: 'Huesillo Aperitif — Pupuya | Ovando Cid',
      metaDesc:
        'Artisanal Huesillo Aperitif crafted in Pupuya, Chile by Ovando Cid. 100% real sun-dried huesillo peach, no artificial colors, no flavorings. Explore our summer cocktail menu.',
      ui: {
        'age.brand': 'Huesillo Aperitif',
        'age.house': 'Ovando Cid',
        'age.title': 'Welcome to Summer',
        'age.text':
          'To enter and discover our Huesillo Aperitif, please confirm you are of legal drinking age in your country (+18).',
        'age.confirm': 'Yes, I am 18 or older',
        'age.deny': 'Not yet',
        'age.denied':
          'We will welcome you when the time comes. Until then, enjoy the Pupuya sun unhurried.',
        'age.legal': 'Drink responsibly · Pupuya, Chile',

        'header.main': 'Huesillo Aperitif',
        'header.sub': 'Ovando Cid · Chile',
        'nav.aperitivo': 'The Aperitif',
        'nav.cocktails': 'Cocktail Menu',
        'nav.origin': 'Origin',
        'nav.contact': 'Contact',
        'drawer.foot': 'Huesillo Aperitif · Ovando Cid · Pupuya',

        'hero.kicker': 'Pupuya, Chile · Ovando Cid',
        'hero.titleHtml': 'Summer <span class="serif-italic">in its purest</span> form',
        'hero.lead':
          'Artisanal 100% huesillo aperitif. Golden, luminous, and true to Chilean summer fruit in its cleanest expression.',
        'hero.cta': 'Discover the aperitif',
        'hero.cardKicker': 'Signature Recipe',
        'hero.cardTitle': 'Huesillo Spritz',
        'hero.cardMeta': 'Sparkling Wine · Huesillo · Rosemary',

        'purity.capLeft': 'Original & Natural · 750 ml',
        'purity.capRight': '100% Real Fruit',
        'purity.kicker': 'Huesillo Aperitif — Ovando Cid',
        'purity.titleHtml': 'Pure huesillo. <span class="serif-italic">Nothing else.</span>',
        'purity.p1Html':
          'Born under the summer sun, our aperitif is crafted exclusively from <strong>selected real sun-dried huesillo peaches</strong>, preserving their crisp sweetness, vibrant aroma, and natural luminous golden glow.',
        'purity.p2Html':
          '<strong>No artificial colors, no flavorings.</strong> We strip away every artifice to reveal a light, sophisticated, contemporary aperitif made to open golden hour by the sea or on a sunlit terrace.',
        'purity.quote':
          '“Elegance is not about adding notes, but letting the fruit speak in all its light.”',
        'purity.l1Label': 'Purity',
        'purity.l1Value': '100% Huesillo',
        'purity.l2Label': 'No additives',
        'purity.l2Value': 'No colors, no flavorings',
        'purity.l3Label': 'Character',
        'purity.l3Value': 'Golden & sun-kissed',

        'cocktails.kicker': 'The Aperitif Ritual',
        'cocktails.title': 'Cocktail Menu',
        'cocktails.intro':
          'Four effortless ways to pour summer. Clean proportions and generous ice crafted for sunset.',
        'cocktails.tab1': 'Huesillo Spritz',
        'cocktails.tab2': 'Huesillo Tonic',
        'cocktails.tab3': 'Huesillo Sour',
        'cocktails.tab4': 'On the Rocks',
        'cocktails.ratios': 'Proportions',
        'cocktails.glass': 'Glassware',
        'cocktails.garnish': 'Garnish',
        'cocktails.steps': 'Method',
        'cocktails.prev': 'Previous',
        'cocktails.next': 'Next',

        'origin.kicker': 'Origin · Pupuya Coast, Chile',
        'origin.titleHtml': 'Pacific Breeze, <span class="serif-italic">Ovando Cid Craft</span>',
        'origin.p1Html':
          'Crafted in small batches in Pupuya, where crisp coastal light meets the stillness of Chile’s seaside valleys. At <strong>Ovando Cid</strong>, we work without haste: patient maceration, whole fruit, and artisanal mastery.',
        'origin.p2':
          'Every hand-wrapped bottle celebrates the vibrant color of Chilean summer, bringing to the table the luminous ritual of unhurried sunset gatherings.',
        'origin.coords': '34° 00′ S · 71° 53′ W — Pupuya',
        'origin.house': 'Maison Ovando Cid',

        'ribbon.1': '100% Real Huesillo',
        'ribbon.2': 'No Colors · No Flavorings',
        'ribbon.3': 'Crafted in Pupuya by Ovando Cid',

        'gallery.kicker': 'Summer Scenes',
        'gallery.titleHtml': 'From sunlit afternoons <span class="serif-italic">into dusk</span>',
        'gallery.note':
          'Its bright golden hue comes purely from real fruit, flowing effortlessly with the rhythm of every gathering.',
        'gallery.cap1': 'Sunset over the Pacific',
        'gallery.loc1': 'Pupuya',
        'gallery.cap2': 'Golden hour on the terrace',
        'gallery.loc2': 'Natural light',
        'gallery.cap3': 'Poolside & coastal garden',
        'gallery.loc3': 'True golden hue',
        'gallery.cap4': 'Twilight toast',
        'gallery.loc4': 'Among friends',

        'contact.kicker': 'HORECA & Contact',
        'contact.titleHtml': 'Bring summer <span class="serif-italic">to your bar</span>',
        'contact.lead':
          'We partner with cocktail bars, restaurants, boutique hotels, private celebrations, and aperitif lovers across Chile and abroad. Reach out for HORECA listings, tastings, or direct orders.',
        'contact.emailLabel': 'Direct email',
        'contact.igLabel': 'Instagram',
        'contact.houseLabel': 'Producer House',
        'contact.houseValue': 'Ovando Cid · Pupuya, Navidad, Chile',
        'form.typeLegend': 'Inquiry type',
        'form.typeHoreca': 'Bar / Restaurant',
        'form.typeEvents': 'Events',
        'form.typePrivate': 'Private',
        'form.nameLabel': 'Name *',
        'form.namePlaceholder': 'Your full name',
        'form.emailLabel': 'Email address *',
        'form.emailPlaceholder': 'name@company.com',
        'form.venueLabel': 'Venue, hotel or event',
        'form.venuePlaceholder': 'Optional',
        'form.cityLabel': 'City / Country',
        'form.cityPlaceholder': 'e.g. Santiago, London, Miami',
        'form.messageLabel': 'Message *',
        'form.messagePlaceholder': 'Tell us about your bar, menu, or inquiry...',
        'form.note': 'We respond within 24 business hours.',
        'form.submit': 'Send inquiry',
        'form.error':
          'Please fill in your name, a valid email address, and your message so we can get back to you.',
        'form.success':
          'Thank you, {nombre}. We received your {tipo} inquiry and the Ovando Cid team will reply shortly to {email}.',

        'footer.title': 'Huesillo Aperitif',
        'footer.creditHtml':
          'Artisanally crafted in Pupuya, Chile by <strong>Ovando Cid</strong>. 100% real huesillo, no artificial colors, no flavorings.',
        'footer.explore': 'Explore',
        'footer.originLink': 'Origin · Pupuya',
        'footer.contactLink': 'HORECA & Contact',
        'footer.community': 'Community',
        'footer.copyright': '© 2026 Ovando Cid · Pupuya, Chile. All rights reserved.',
        'footer.warning': 'Drink responsibly · Sale prohibited to minors under 18 (+18)'
      },
      cocktails: [
        {
          id: 'spritz',
          number: '01',
          tag: 'No. 01 — Signature Recipe',
          name: 'Huesillo Spritz',
          description:
            'Effervescent, airy, and radiant gold. Our coastal sunset icon, where crisp Brut sparkling wine lifts the natural perfume of sun-dried huesillo.',
          image: './assets/images/coctel-huesillo-spritz-real.jpg',
          alt: 'Luminous golden Huesillo Spritz in a copa glass with crystal ice, fresh rosemary sprig, and lavender blossom',
          ingredients: [
            { item: 'Huesillo Aperitif', amount: '60 ml' },
            { item: 'Chilled Brut Sparkling Wine', amount: '90 ml' },
            { item: 'Sparkling Water', amount: '30 ml' }
          ],
          glass: 'Large copa or wine glass packed with crystal ice',
          garnish: 'Fresh rosemary sprig and lavender blossom',
          steps: [
            'Fill a generous glass with large crystal-clear ice cubes to chill the crystal.',
            'Pour the Huesillo Aperitif, add well-chilled Brut sparkling wine, and top with a splash of soda.',
            'Gently fold with a bar spoon and garnish with fresh rosemary and a lavender blossom.'
          ]
        },
        {
          id: 'tonic',
          number: '02',
          tag: 'No. 02 — Crisp & Botanical',
          name: 'Huesillo Tonic',
          description:
            'Light, dry, and sparkling. The refined bitterness of dry tonic water highlights the clean fruit and pale golden clarity.',
          image: './assets/images/coctel-huesillo-tonic-real.jpg',
          alt: 'Sparkling pale-golden Huesillo Tonic glass filled with crystal ice held in summer sunlight',
          ingredients: [
            { item: 'Huesillo Aperitif', amount: '60 ml' },
            { item: 'Chilled Dry Tonic Water', amount: '120 ml' },
            { item: 'Grapefruit or Lemon Peel', amount: '1 twist' }
          ],
          glass: 'Large copa balloon glass with solid ice',
          garnish: 'Fresh citrus peel oils or rosemary sprig',
          steps: [
            'Fill a copa balloon glass with large solid ice cubes and swirl gently to chill.',
            'Pour the Huesillo Aperitif and slowly add dry tonic water along the inner rim to preserve fine bubbles.',
            'Express fresh citrus peel oils over the glass and serve immediately.'
          ]
        },
        {
          id: 'sour',
          number: '03',
          tag: 'No. 03 — Velvety & Bright',
          name: 'Huesillo Sour',
          description:
            'A radiant balance of fresh citrus acidity and silky texture. A boutique-bar expression celebrating pure Chilean fruit.',
          image: null,
          alt: 'Huesillo Sour in a coupe glass with silky foam and delicate huesillo slice',
          placeholderCaption: 'Editorial Photography · Vertical 4:5 Ratio',
          placeholderNote: 'Reserved space for the Huesillo Sour coupe editorial shoot.',
          ingredients: [
            { item: 'Huesillo Aperitif', amount: '75 ml' },
            { item: 'Freshly Squeezed Key Lime Juice', amount: '25 ml' },
            { item: 'Light Simple Syrup', amount: '10 ml' },
            { item: 'Aquafaba or Fresh Egg White (optional)', amount: '15 ml' }
          ],
          glass: 'Pre-chilled coupe glass',
          garnish: 'Delicate huesillo slice resting on the rim',
          steps: [
            'Dry-shake all ingredients without ice for 10 seconds to create a fine, velvety foam.',
            'Add abundant clear ice and shake briskly for 12 seconds until deeply chilled.',
            'Double-strain into a chilled coupe glass and garnish with a thin huesillo slice.'
          ]
        },
        {
          id: 'rocas',
          number: '04',
          tag: 'No. 04 — Pure & Mineral',
          name: 'On the Rocks',
          description:
            'The most honest way to taste 100% huesillo. Nothing added: just cold cut crystal and the warm golden light of Pupuya.',
          image: './assets/images/coctel-en-las-rocas.png',
          alt: 'Huesillo Aperitif served neat over a crystal ice sphere in a faceted lowball glass',
          ingredients: [
            { item: 'Huesillo Aperitif', amount: '90 ml' },
            { item: 'Large Crystal Ice Sphere or Block', amount: '1 piece' }
          ],
          glass: 'Faceted Old Fashioned lowball glass',
          garnish: 'Optional: light mist of fresh orange peel oils',
          steps: [
            'Place a single crystal-clear ice sphere or large block in a cut-crystal lowball glass.',
            'Pour Huesillo Aperitif directly over the ice and let it rest for 20 seconds to open its fruit aroma.',
            'For a subtle citrus lift, express fresh orange peel oils over the rim without dropping it in.'
          ]
        }
      ]
    },

    pt: {
      htmlLang: 'pt-BR',
      metaTitle: 'Aperitivo de Huesillo — Pupuya | Ovando Cid',
      metaDesc:
        'Aperitivo de Huesillo elaborado artesanalmente em Pupuya, Chile, pela Ovando Cid. 100% huesillo real, sem corantes, sem aromatizantes. Descubra nossa carta de drinques de verão.',
      ui: {
        'age.brand': 'Aperitivo de Huesillo',
        'age.house': 'Ovando Cid',
        'age.title': 'Bem-vindo ao verão',
        'age.text':
          'Para entrar e descobrir o nosso Aperitivo de Huesillo, confirme que você tem idade legal para consumir bebidas alcoólicas (+18).',
        'age.confirm': 'Sim, tenho mais de 18',
        'age.deny': 'Ainda não',
        'age.denied':
          'Esperamos você quando chegar o momento. Enquanto isso, aproveite o sol de Pupuya com calma.',
        'age.legal': 'Beba com moderação · Pupuya, Chile',

        'header.main': 'Aperitivo de Huesillo',
        'header.sub': 'Ovando Cid · Chile',
        'nav.aperitivo': 'O Aperitivo',
        'nav.cocktails': 'Carta de Drinques',
        'nav.origin': 'Origem',
        'nav.contact': 'Contato',
        'drawer.foot': 'Aperitivo de Huesillo · Ovando Cid · Pupuya',

        'hero.kicker': 'Pupuya, Chile · Ovando Cid',
        'hero.titleHtml': 'O verão <span class="serif-italic">em estado</span> puro',
        'hero.lead':
          'Aperitivo artesanal 100% huesillo. Dourado, luminoso e fiel à fruta chilena em sua expressão mais pura.',
        'hero.cta': 'Descobrir o aperitivo',
        'hero.cardKicker': 'Receita Estrela',
        'hero.cardTitle': 'Huesillo Spritz',
        'hero.cardMeta': 'Espumante · Huesillo · Alecrim',

        'purity.capLeft': 'Original & Natural · 750 ml',
        'purity.capRight': '100% Fruta Real',
        'purity.kicker': 'Aperitivo de Huesillo — Ovando Cid',
        'purity.titleHtml': 'Apenas huesillo. <span class="serif-italic">Nada mais.</span>',
        'purity.p1Html':
          'Nascido sob o sol do verão, nosso aperitivo é elaborado exclusivamente com <strong>huesillo real selecionado</strong> (pêssego seco ao sol), preservando intactos sua doçura fresca, seu aroma vibrante e sua cor dourada luminosa natural.',
        'purity.p2Html':
          '<strong>Sem corantes, sem aromatizantes.</strong> Retiramos qualquer artifício para revelar um aperitivo leve, sofisticado e contemporâneo, feito para abrir o fim de tarde à beira-mar ou no terraço.',
        'purity.quote':
          '«A elegância não está em acrescentar notas, mas em deixar a fruta falar com toda a sua luz.»',
        'purity.l1Label': 'Pureza',
        'purity.l1Value': '100% Huesillo',
        'purity.l2Label': 'Sem aditivos',
        'purity.l2Value': 'Sem corantes, sem aromatizantes',
        'purity.l3Label': 'Caráter',
        'purity.l3Value': 'Dourado e solar',

        'cocktails.kicker': 'O Ritual do Aperitivo',
        'cocktails.title': 'Carta de Drinques',
        'cocktails.intro':
          'Quatro maneiras precisas de servir o verão. Proporções limpas e gelo generoso para acompanhar o pôr do sol.',
        'cocktails.tab1': 'Huesillo Spritz',
        'cocktails.tab2': 'Huesillo Tonic',
        'cocktails.tab3': 'Huesillo Sour',
        'cocktails.tab4': 'On the Rocks',
        'cocktails.ratios': 'Proporções',
        'cocktails.glass': 'Taça / Copo',
        'cocktails.garnish': 'Finalização',
        'cocktails.steps': 'Modo de Preparo',
        'cocktails.prev': 'Anterior',
        'cocktails.next': 'Próximo',

        'origin.kicker': 'Origem · Costa de Pupuya, Chile',
        'origin.titleHtml': 'Brisa do Pacífico, <span class="serif-italic">assinatura Ovando Cid</span>',
        'origin.p1Html':
          'Elaborado em pequenos lotes em Pupuya, onde a luz límpida do litoral encontra a serenidade dos vales costeiros. Na <strong>Ovando Cid</strong> respeitamos o tempo sem pressa: maceração paciente, fruta inteira e ofício artesanal.',
        'origin.p2':
          'Cada garrafa embalada à mão homenageia a cor vibrante do verão chileno, trazendo à mesa o gesto luminoso de brindar sem pressa diante do entardecer.',
        'origin.coords': '34° 00′ S · 71° 53′ O — Pupuya',
        'origin.house': 'Casa Ovando Cid',

        'ribbon.1': '100% Huesillo Real',
        'ribbon.2': 'Sem Corantes · Sem Aromatizantes',
        'ribbon.3': 'Elaborado em Pupuya por Ovando Cid',

        'gallery.kicker': 'Cenas de Verão',
        'gallery.titleHtml': 'Do sol da tarde <span class="serif-italic">ao entardecer</span>',
        'gallery.note':
          'Seu dourado luminoso vem unicamente da fruta e acompanha o ritmo sereno de cada encontro.',
        'gallery.cap1': 'Pôr do sol no Pacífico',
        'gallery.loc1': 'Pupuya',
        'gallery.cap2': 'Hora dourada no terraço',
        'gallery.loc2': 'Luz natural',
        'gallery.cap3': 'Tarde de piscina & jardim',
        'gallery.loc3': 'Dourado real',
        'gallery.cap4': 'Brinde ao cair da noite',
        'gallery.loc4': 'Entre amigos',

        'contact.kicker': 'HORECA & Contato',
        'contact.titleHtml': 'Leve o verão <span class="serif-italic">para o seu bar</span>',
        'contact.lead':
          'Trabalhamos com bares autorais, restaurantes, hotéis boutique, eventos e apreciadores de um grande aperitivo. Escreva para carta HORECA, degustações ou pedidos diretos.',
        'contact.emailLabel': 'E-mail direto',
        'contact.igLabel': 'Instagram',
        'contact.houseLabel': 'Casa Produtora',
        'contact.houseValue': 'Ovando Cid · Pupuya, Navidad, Chile',
        'form.typeLegend': 'Tipo de contato',
        'form.typeHoreca': 'Bar / Restaurante',
        'form.typeEvents': 'Eventos',
        'form.typePrivate': 'Particular',
        'form.nameLabel': 'Nome *',
        'form.namePlaceholder': 'Seu nome completo',
        'form.emailLabel': 'E-mail *',
        'form.emailPlaceholder': 'nome@empresa.com',
        'form.venueLabel': 'Bar, hotel ou evento',
        'form.venuePlaceholder': 'Opcional',
        'form.cityLabel': 'Cidade / País',
        'form.cityPlaceholder': 'Ex. São Paulo, Rio de Janeiro, Santiago',
        'form.messageLabel': 'Mensagem *',
        'form.messagePlaceholder': 'Conte sobre o seu bar, carta ou pedido...',
        'form.note': 'Respondemos em até 24 horas úteis.',
        'form.submit': 'Enviar mensagem',
        'form.error':
          'Por favor, preencha seu nome, um e-mail válido e sua mensagem para que possamos responder.',
        'form.success':
          'Obrigado, {nombre}. Recebemos seu contato de {tipo} e a equipe da Ovando Cid responderá em breve para {email}.',

        'footer.title': 'Aperitivo de Huesillo',
        'footer.creditHtml':
          'Elaborado artesanalmente em Pupuya, Chile, pela casa produtora <strong>Ovando Cid</strong>. 100% huesillo real, sem corantes, sem aromatizantes.',
        'footer.explore': 'Explorar',
        'footer.originLink': 'Origem · Pupuya',
        'footer.contactLink': 'HORECA & Contato',
        'footer.community': 'Comunidade',
        'footer.copyright': '© 2026 Ovando Cid · Pupuya, Chile. Todos os direitos reservados.',
        'footer.warning': 'Beba com moderação · Proibida a venda para menores de 18 anos (+18)'
      },
      cocktails: [
        {
          id: 'spritz',
          number: '01',
          tag: 'Nº 01 — Receita Estrela',
          name: 'Huesillo Spritz',
          description:
            'Borbulhante, leve e dourado radiante. O ícone do fim de tarde na costa, onde o frescor do espumante eleva o perfume natural do huesillo.',
          image: './assets/images/coctel-huesillo-spritz-real.jpg',
          alt: 'Taça balão de Huesillo Spritz dourado luminoso com gelo cristalino, alecrim fresco e flor de lavanda',
          ingredients: [
            { item: 'Aperitivo de Huesillo', amount: '60 ml' },
            { item: 'Espumante Brut bem gelado', amount: '90 ml' },
            { item: 'Água com gás', amount: '30 ml' }
          ],
          glass: 'Taça balão ou de vinho ampla com bastante gelo',
          garnish: 'Ramo de alecrim fresco e flor de lavanda',
          steps: [
            'Encha uma taça ampla com cubos grandes de gelo cristalino para resfriar o cristal.',
            'Sirva o Aperitivo de Huesillo, adicione o espumante Brut bem gelado e finalize com um toque de água com gás.',
            'Misture suavemente com uma colher bailarina e decore com alecrim fresco e flor de lavanda.'
          ]
        },
        {
          id: 'tonic',
          number: '02',
          tag: 'Nº 02 — Fresco & Botânico',
          name: 'Huesillo Tonic',
          description:
            'Leve, seco e refrescante. O amargor elegante da água tônica seca realça a fruta limpa e o dourado límpido do aperitivo.',
          image: './assets/images/coctel-huesillo-tonic-real.jpg',
          alt: 'Taça de Huesillo Tonic dourado claro com borbulhas finas e gelo cristalino sob luz de verão',
          ingredients: [
            { item: 'Aperitivo de Huesillo', amount: '60 ml' },
            { item: 'Água tônica seca bem gelada', amount: '120 ml' },
            { item: 'Casca de grapefruit ou limão', amount: '1 twist' }
          ],
          glass: 'Taça balão grande com gelo compacto',
          garnish: 'Aroma de casca cítrica fresca ou ramo de alecrim',
          steps: [
            'Complete uma taça balão com cubos grandes de gelo sólido e gire delicadamente para gelar.',
            'Sirva o Aperitivo de Huesillo e despeje a tônica devagar pela lateral interna para preservar a carbonatação.',
            'Perfume com os óleos da casca cítrica fresca sobre a taça e sirva imediatamente.'
          ]
        },
        {
          id: 'sour',
          number: '03',
          tag: 'Nº 03 — Aveludado & Cítrico',
          name: 'Huesillo Sour',
          description:
            'Equilíbrio vibrante entre acidez cítrica e textura sedosa. Uma leitura de bar autoral que celebra a fruta pura do Chile.',
          image: null,
          alt: 'Huesillo Sour em taça coupe com espuma sedosa e lâmina fina de huesillo',
          placeholderCaption: 'Fotografia editorial · Proporção vertical 4:5',
          placeholderNote: 'Espaço reservado para o ensaio de Huesillo Sour em taça coupe.',
          ingredients: [
            { item: 'Aperitivo de Huesillo', amount: '75 ml' },
            { item: 'Suco fresco de limão-taiti ou galego', amount: '25 ml' },
            { item: 'Xarope simples leve', amount: '10 ml' },
            { item: 'Aquafaba ou clara fresca (opcional)', amount: '15 ml' }
          ],
          glass: 'Taça coupe previamente gelada',
          garnish: 'Lâmina delicada de huesillo apoiada na borda',
          steps: [
            'Bata todos os ingredientes na coqueteleira sem gelo por 10 segundos (dry shake) para formar espuma sedosa.',
            'Adicione bastante gelo cristalino e agite vigorosamente por 12 segundos até gelar intensamente.',
            'Faça dupla coagem para uma taça coupe gelada e decore com uma lâmina fina de huesillo.'
          ]
        },
        {
          id: 'rocas',
          number: '04',
          tag: 'Nº 04 — Puro & Mineral',
          name: 'On the Rocks',
          description:
            'A forma mais honesta de apreciar 100% huesillo. Sem artifícios: apenas gelo límpido, cristal lapidado e a luz dourada de Pupuya.',
          image: './assets/images/coctel-en-las-rocas.png',
          alt: 'Aperitivo de Huesillo puro em copo baixo de cristal lapidado com esfera de gelo cristalino',
          ingredients: [
            { item: 'Aperitivo de Huesillo', amount: '90 ml' },
            { item: 'Esfera ou bloco grande de gelo', amount: '1 unidade' }
          ],
          glass: 'Copo baixo (Old Fashioned) de cristal lapidado',
          garnish: 'Opcional: leve perfume de casca de laranja fresca',
          steps: [
            'Coloque uma esfera ou bloco grande de gelo cristalino em um copo baixo de cristal.',
            'Sirva o Aperitivo de Huesillo diretamente sobre o gelo e aguarde 20 segundos para abrir o aroma da fruta.',
            'Se desejar um toque cítrico sutil, perfume a borda com casca de laranja fresca sem mergulhá-la.'
          ]
        }
      ]
    },

    ru: {
      htmlLang: 'ru',
      metaTitle: 'Аперитив из Уэсильо — Pupuya | Ovando Cid',
      metaDesc:
        'Ремесленный аперитив из чилийского уэсильо (сушёного персика), созданный в Пупуйе домом Ovando Cid. 100% настоящий уэсильо, без красителей и ароматизаторов.',
      ui: {
        'age.brand': 'Аперитив из уэсильо',
        'age.house': 'Ovando Cid',
        'age.title': 'Добро пожаловать в лето',
        'age.text':
          'Чтобы войти и познакомиться с нашим аперитивом из уэсильо, подтвердите, что вам уже исполнилось 18 лет.',
        'age.confirm': 'Да, мне есть 18 лет',
        'age.deny': 'Пока нет',
        'age.denied':
          'Будем рады видеть вас, когда придёт время. А пока — наслаждайтесь солнцем Пупуйи без спешки.',
        'age.legal': 'Ответственное потребление · Пупуйя, Чили',

        'header.main': 'Аперитив из уэсильо',
        'header.sub': 'Ovando Cid · Чили',
        'nav.aperitivo': 'Аперитив',
        'nav.cocktails': 'Коктейльная карта',
        'nav.origin': 'Происхождение',
        'nav.contact': 'Контакты',
        'drawer.foot': 'Аперитив из уэсильо · Ovando Cid · Пупуйя',

        'hero.kicker': 'Пупуйя, Чили · Ovando Cid',
        'hero.titleHtml': 'Лето <span class="serif-italic">в чистом</span> виде',
        'hero.lead':
          'Ремесленный аперитив из 100% уэсильо. Золотистый, солнечный и верный чистому вкусу чилийских фруктов.',
        'hero.cta': 'Открыть аперитив',
        'hero.cardKicker': 'Фирменный рецепт',
        'hero.cardTitle': 'Huesillo Spritz',
        'hero.cardMeta': 'Игристое · Уэсильо · Розмарин',

        'purity.capLeft': 'Оригинальный и натуральный · 750 мл',
        'purity.capRight': '100% натуральный фрукт',
        'purity.kicker': 'Аперитив из уэсильо — Ovando Cid',
        'purity.titleHtml': 'Только уэсильо. <span class="serif-italic">Ничего лишнего.</span>',
        'purity.p1Html':
          'Рождённый под летним солнцем, наш аперитив создаётся исключительно из <strong>отборного настоящего уэсильо</strong> (вяленого чилийского персика), бережно сохраняя его свежую сладость, яркий аромат и природный сияющий золотистый оттенок.',
        'purity.p2Html':
          '<strong>Без красителей и ароматизаторов.</strong> Мы убрали всё лишнее, чтобы раскрыть лёгкий, изысканный и современный аперитив для закатных встреч у океана или на летней террасе.',
        'purity.quote':
          '«Элегантность — не в добавлении лишних нот, а в том, чтобы позволить фрукту зазвучать во всём своём свете.»',
        'purity.l1Label': 'Чистота',
        'purity.l1Value': '100% уэсильо',
        'purity.l2Label': 'Без добавок',
        'purity.l2Value': 'Без красителей и ароматизаторов',
        'purity.l3Label': 'Характер',
        'purity.l3Value': 'Золотистый и летний',

        'cocktails.kicker': 'Ритуал аперитива',
        'cocktails.title': 'Коктейльная карта',
        'cocktails.intro':
          'Четыре выверенных способа подать лето. Чистые пропорции и кристальный лёд для идеального заката.',
        'cocktails.tab1': 'Huesillo Spritz',
        'cocktails.tab2': 'Huesillo Tonic',
        'cocktails.tab3': 'Huesillo Sour',
        'cocktails.tab4': 'Со льдом',
        'cocktails.ratios': 'Пропорции',
        'cocktails.glass': 'Подача',
        'cocktails.garnish': 'Гарниш',
        'cocktails.steps': 'Приготовление',
        'cocktails.prev': 'Назад',
        'cocktails.next': 'Далее',

        'origin.kicker': 'Происхождение · Побережье Пупуйи, Чили',
        'origin.titleHtml': 'Бриз Тихого океана, <span class="serif-italic">почерк Ovando Cid</span>',
        'origin.p1Html':
          'Создаётся малыми партиями в Пупуйе, где чистый свет побережья встречается с тишиной прибрежных долин. В доме <strong>Ovando Cid</strong> мы не торопим время: бережная мацерация, цельные плоды и ремесленная точность.',
        'origin.p2':
          'Каждая бутылка, обёрнутая вручную, посвящена краскам чилийского лета и светлому искусству неспешных встреч на закате.',
        'origin.coords': '34° 00′ ю. ш. · 71° 53′ з. д. — Пупуйя',
        'origin.house': 'Дом Ovando Cid',

        'ribbon.1': '100% настоящий уэсильо',
        'ribbon.2': 'Без красителей · Без ароматизаторов',
        'ribbon.3': 'Создано в Пупуйе домом Ovando Cid',

        'gallery.kicker': 'Летние мгновения',
        'gallery.titleHtml': 'От полуденного солнца <span class="serif-italic">до сумерек</span>',
        'gallery.note':
          'Его сияющий золотой оттенок рождён самой природой фрукта и сопровождает каждый неспешный вечер.',
        'gallery.cap1': 'Закат над Тихим океаном',
        'gallery.loc1': 'Пупуйя',
        'gallery.cap2': 'Золотой час на террасе',
        'gallery.loc2': 'Живой свет',
        'gallery.cap3': 'У бассейна и в саду',
        'gallery.loc3': 'Настоящий золотой цвет',
        'gallery.cap4': 'Вечерний тост',
        'gallery.loc4': 'В кругу друзей',

        'contact.kicker': 'HORECA и контакты',
        'contact.titleHtml': 'Привнесите лето <span class="serif-italic">в ваш бар</span>',
        'contact.lead':
          'Мы сотрудничаем с авторскими барами, ресторанами, бутик-отелями, частными мероприятиями и ценителями аперитивов. Напишите нам по вопросам HORECA, дегустаций и поставок.',
        'contact.emailLabel': 'Прямая почта',
        'contact.igLabel': 'Instagram',
        'contact.houseLabel': 'Производитель',
        'contact.houseValue': 'Ovando Cid · Пупуйя, Навидад, Чили',
        'form.typeLegend': 'Тип обращения',
        'form.typeHoreca': 'Бар / Ресторан',
        'form.typeEvents': 'Мероприятия',
        'form.typePrivate': 'Частный заказ',
        'form.nameLabel': 'Имя *',
        'form.namePlaceholder': 'Ваше имя и фамилия',
        'form.emailLabel': 'Электронная почта *',
        'form.emailPlaceholder': 'name@company.com',
        'form.venueLabel': 'Заведение, отель или событие',
        'form.venuePlaceholder': 'Необязательно',
        'form.cityLabel': 'Город / Страна',
        'form.cityPlaceholder': 'Например: Сантьяго, Москва, Лимассол',
        'form.messageLabel': 'Сообщение *',
        'form.messagePlaceholder': 'Расскажите о вашем баре, карте или запросе...',
        'form.note': 'Отвечаем в течение 24 рабочих часов.',
        'form.submit': 'Отправить запрос',
        'form.error':
          'Пожалуйста, укажите имя, корректный адрес электронной почты и текст сообщения.',
        'form.success':
          'Спасибо, {nombre}. Мы получили ваш запрос ({tipo}) — команда Ovando Cid скоро ответит на {email}.',

        'footer.title': 'Аперитив из уэсильо',
        'footer.creditHtml':
          'Создано вручную в Пупуйе, Чили, ремесленным домом <strong>Ovando Cid</strong>. 100% настоящий уэсильо, без красителей и ароматизаторов.',
        'footer.explore': 'Навигация',
        'footer.originLink': 'Происхождение · Пупуйя',
        'footer.contactLink': 'HORECA и контакты',
        'footer.community': 'Сообщество',
        'footer.copyright': '© 2026 Ovando Cid · Пупуйя, Чили. Все права защищены.',
        'footer.warning': 'Чрезмерное употребление алкоголя вредит вашему здоровью · Строго 18+'
      },
      cocktails: [
        {
          id: 'spritz',
          number: '01',
          tag: '№ 01 — Фирменный рецепт',
          name: 'Huesillo Spritz',
          description:
            'Игристый, воздушный и сияюще-золотой. Символ заката на побережье, где свежесть сухого игристого раскрывает природный аромат уэсильо.',
          image: './assets/images/coctel-huesillo-spritz-real.jpg',
          alt: 'Сияющий золотистый коктейль Huesillo Spritz в бокале балун со льдом, розмарином и лавандой',
          ingredients: [
            { item: 'Аперитив из уэсильо', amount: '60 мл' },
            { item: 'Охлаждённое игристое Brut', amount: '90 мл' },
            { item: 'Газированная вода', amount: '30 мл' }
          ],
          glass: 'Большой бокал балун или винный бокал с крупным льдом',
          garnish: 'Веточка свежего розмарина и цветок лаванды',
          steps: [
            'Наполните широкий бокал крупными кубиками кристального льда.',
            'Налейте аперитив из уэсильо, добавьте хорошо охлаждённое игристое Brut и завершите всплеском содовой.',
            'Аккуратно перемешайте барной ложкой и украсьте веточкой розмарина и цветком лаванды.'
          ]
        },
        {
          id: 'tonic',
          number: '02',
          tag: '№ 02 — Свежий и ботанический',
          name: 'Huesillo Tonic',
          description:
            'Лёгкий, сухой и искристый. Благородная горчинка сухого тоника подчёркивает чистоту фрукта и прозрачный золотой цвет напитка.',
          image: './assets/images/coctel-huesillo-tonic-real.jpg',
          alt: 'Светло-золотистый коктейль Huesillo Tonic со льдом и тонкими пузырьками в солнечном свете',
          ingredients: [
            { item: 'Аперитив из уэсильо', amount: '60 мл' },
            { item: 'Охлаждённый сухой тоник', amount: '120 мл' },
            { item: 'Цедра грейпфрута или лимона', amount: '1 твист' }
          ],
          glass: 'Большой бокал балун с плотным льдом',
          garnish: 'Эфирные масла свежей цитрусовой цедры или веточка розмарина',
          steps: [
            'Заполните бокал балун крупным льдом и слегка прокрутите, чтобы охладить стенки.',
            'Влейте аперитив из уэсильо и аккуратно добавьте сухой тоник по стенке бокала, сохраняя тонкую газацию.',
            'Сбрызните коктейль маслами свежей цитрусовой цедры и сразу подавайте.'
          ]
        },
        {
          id: 'sour',
          number: '03',
          tag: '№ 03 — Бархатный и цитрусовый',
          name: 'Huesillo Sour',
          description:
            'Яркий баланс свежей цитрусовой кислинки и шелковистой пены. Бутиковая барная подача, раскрывающая чистый характер чилийского фрукта.',
          image: null,
          alt: 'Коктейль Huesillo Sour в бокале купе с нежной пеной и ломтиком уэсильо',
          placeholderCaption: 'Редакционная съёмка · Вертикальный формат 4:5',
          placeholderNote: 'Зарезервированное место для фотографии Huesillo Sour в бокале купе.',
          ingredients: [
            { item: 'Аперитив из уэсильо', amount: '75 мл' },
            { item: 'Свежевыжатый сок лайма', amount: '25 мл' },
            { item: 'Лёгкий сахарный сироп', amount: '10 мл' },
            { item: 'Аквафаба или белок (по желанию)', amount: '15 мл' }
          ],
          glass: 'Заранее охлаждённый бокал купе',
          garnish: 'Тонкий ломтик уэсильо на краю бокала',
          steps: [
            'Энергично взбейте все ингредиенты в шейкере без льда 10 секунд (dry shake) для шелковистой пены.',
            'Добавьте много чистого льда и взбивайте ещё 12 секунд до глубокого охлаждения.',
            'Процедите через двойное сито в холодный бокал купе и украсьте тонким ломтиком уэсильо.'
          ]
        },
        {
          id: 'rocas',
          number: '04',
          tag: '№ 04 — Чистый и минеральный',
          name: 'Со льдом',
          description:
            'Самый честный способ почувствовать 100% уэсильо. Ничего лишнего: только прохлада, гранёный хрусталь и тёплый золотой свет Пупуйи.',
          image: './assets/images/coctel-en-las-rocas.png',
          alt: 'Аперитив из уэсильо в хрустальном бокале рокс с ледяной сферой в золотых лучах солнца',
          ingredients: [
            { item: 'Аперитив из уэсильо', amount: '90 мл' },
            { item: 'Крупная сфера или куб чистого льда', amount: '1 шт.' }
          ],
          glass: 'Хрустальный бокал олд-фэшн (рокс)',
          garnish: 'По желанию: лёгкий аромат цедры свежего апельсина',
          steps: [
            'Поместите одну крупную сферу или куб кристального льда в гранёный бокал рокс.',
            'Налейте аперитив из уэсильо прямо на лёд и дайте постоять 20 секунд, чтобы раскрылся аромат фрукта.',
            'Для лёгкого цитрусового акцента сбрызните край бокала маслами апельсиновой цедры.'
          ]
        }
      ]
    }
  };

  window.OVANDO_I18N = TRANSLATIONS;
})();
