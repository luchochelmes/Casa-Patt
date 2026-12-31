(function () {
  'use strict';

  const WA = '5491155550123';
  function wa(msg) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg); }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mobile = window.innerWidth < 760;
  const introPlaying = !!document.getElementById('cp-intro');

  const heroIsMobile = window.matchMedia('(max-width: 768px) and (orientation: portrait)').matches;
  const HERO_VIDEO = heroIsMobile ? '/videos/hero-mobile.mp4' : '/videos/hero-1080.mp4';
  const HERO_POSTER = heroIsMobile ? '/videos/hero-mobile.jpg' : '/videos/hero-1080.jpg';

  /* ===================== DATA ===================== */
  const FRASE = 'Cada espacio ya tiene una historia. Mi trabajo es escucharla, medirla y convertirla en un lugar donde quieras quedarte.';

  const SPACES = [
    { num: '01', name: 'Cocinas', where: 'Edificio SDR, CABA', img: '/images/proyectos/edificio-sdr/01.jpg', tone: 'arena',
      pins: [
        { x: 82, y: 45, code: 'M-01', mat: 'Columna y cielorraso en hormigón visto', why: 'Es la estructura real del edificio: la columna cilíndrica y el techo quedan tal cual salieron del encofrado, sin placa ni pintura encima.', want: 'Que la cocina no escondiera la arquitectura detrás de un revestimiento genérico.' },
        { x: 32, y: 78, code: 'M-02', mat: 'Bajo mesada corrido en negro mate', why: 'Corre en L pegado a la pared y absorbe heladera, horno y lavarropas en un solo paño, sin zócalos ni cortes a la vista.', want: 'Una cocina de línea continua, sin que se note dónde empieza cada electrodoméstico.' }
      ] },
    { num: '02', name: 'Livings', where: 'Casa Residencial, CABA', img: '/images/proyectos/casa-residencial/03.jpg', tone: 'salvia',
      pins: [ { x: 30, y: 72, code: 'M-03', mat: 'Sofá modular en pana gris', why: 'El chaise longue se extiende hacia el living contiguo y multiplica los lugares para sentarse sin sumar otro mueble.', want: 'Un living que recibiera gente todos los días, no un showroom.' } ] },
    { num: '03', name: 'Dormitorios', where: 'Depto Armani, CABA', img: '/images/proyectos/depto-armani/05.jpg', tone: 'arena',
      pins: [ { x: 24, y: 58, code: 'M-04', mat: 'Cabecera capitoné en terciopelo', why: 'Las canaletas verticales texturizan la pared principal del dormitorio sin necesidad de un cuadro o un papel.', want: 'Un dormitorio con un gesto de diseño, aunque sea para alquiler temporario.' } ] },
    { num: '04', name: 'Comercial', where: 'Oficinas Container, CABA', img: '/images/proyectos/oficinas-container/01.jpg', tone: 'salvia',
      pins: [
        { x: 48, y: 68, code: 'M-06', mat: 'Escritorios enfrentados con pasacables', why: 'Cada puesto tiene su paso de cables integrado en la mesada, para que no quede ni un cable suelto sobre el escritorio.', want: 'Oficinas prolijas desde el primer día de uso.' },
        { x: 80, y: 85, code: 'M-07', mat: 'Piso vinílico símil cemento', why: 'Se instala en seco sobre el piso del contenedor y no exige un contrapiso nuevo ni tiempos de secado.', want: 'Terminar rápido sin resignar estética.' }
      ] }
  ];
  const TONE_BG = { arena: '#E4D9C5', salvia: '#838E6E', profundo: '#2F3828', crema: '#F4EFE4' };
  const TONE_FG = { arena: '#2F3828', salvia: '#F4EFE4', profundo: '#F4EFE4', crema: '#2F3828' };

  const SVC = [
    { t: 'Diseño integral', photo: 'proyecto integral terminado', img: '/images/servicios/diseno-integral.jpg', d: 'Del plano a la última lámpara. Diseñamos y coordinamos la obra completa para que tengas una casa resuelta de punta a punta.' },
    { t: 'Asesoramiento presencial y virtual', photo: 'videollamada de asesoría', img: '/images/servicios/asesoramiento-presencial.jpg', d: 'Una mirada experta para lo que ya tenés: paleta, mobiliario, iluminación y objetos, en persona o por videollamada.' },
    { t: 'Planos y renders 2D y 3D', photo: 'render 3D', img: '/images/servicios/planos-y-renders.png', d: 'Planos técnicos y renders fotorrealistas para que veas el espacio terminado antes de invertir un peso en obra.' },
    { t: 'Dirección de obra', photo: 'obra en construcción', img: '/images/servicios/direccion-de-obra.jpeg', d: 'Coordinamos gremios, proveedores y tiempos para que la obra avance sin que tengas que estar encima todos los días.' }
  ];

  // TODO: confirmar con Patricia el texto y las fotos finales de estas 3 modalidades.
  const SPECIALTIES = [
    { t: 'Asesorías', img: '/images/servicios/asesoramiento-presencial.jpg', d: 'Una sesión puntual para resolver dudas concretas: paleta, mobiliario, distribución o iluminación.' },
    { t: 'Interiorismo', img: '/images/servicios/diseno-de-arte.jpg', d: 'El proyecto completo de un espacio, de la idea al último detalle, con una propuesta que se sostiene en el tiempo.' },
    { t: 'Deco Styling', img: '/images/servicios/diseno-por-ambiente.jpg', d: 'El último diez por ciento que transforma un espacio ya resuelto: objetos, textiles y la puesta en escena final.' }
  ];

  // TODO: Patricia va a confirmar zona exacta, m² y bajada de texto real de cada proyecto — por ahora son estimaciones a partir de las fotos.
  const PROJECTS = [
    { n: '01', slug: 'casa-residencial', t: 'Casa Residencial', type: 'Residencial', zona: 'CABA', m2: 220, note: 'Una casa de dos plantas con mucha luz natural: livings con cerramiento vidriado al jardín y una paleta cálida en madera y cuero.', img: '/images/proyectos/casa-residencial/01.jpg',
      imgs: Array.from({ length: 8 }, (_, i) => `/images/proyectos/casa-residencial/${String(i + 1).padStart(2, '0')}.jpg`),
      encargo: 'Una casa amplia que necesitaba unificar su estética y aprovechar mejor la luz natural en los ambientes comunes.',
      resultado: 'Livings conectados con el jardín a través de grandes paños vidriados, pisos de madera renovados y una paleta cálida y consistente en toda la casa.',
      decisiones: [
        { t: 'Por qué un cerramiento vidriado al jardín', why: 'Conecta visualmente el living con el exterior durante todo el día y hace que un ambiente grande se sienta integrado a un espacio aún mayor.' },
        { t: 'Por qué una paleta en madera y cuero', why: 'Son materiales nobles que envejecen bien y le dan calidez a ambientes de planta libre sin necesidad de muchos colores.' }
      ] },
    { n: '02', slug: 'edificio-sdr', t: 'Edificio SDR', type: 'Arquitectura', zona: 'CABA', m2: 300, note: 'Un edificio boutique de hormigón visto, con una fachada de noche que combina luz cálida y tramas de madera.', img: '/images/proyectos/edificio-sdr/01.jpg',
      imgs: Array.from({ length: 8 }, (_, i) => `/images/proyectos/edificio-sdr/${String(i + 1).padStart(2, '0')}.jpg`),
      encargo: 'Un edificio pequeño donde la estructura de hormigón visto debía ser protagonista, tanto afuera como en cada unidad.',
      resultado: 'Una fachada de carácter propio, con columnas e interiores en hormigón a la vista, cocinas en isla negra y baños en mármol que no le restan protagonismo a la arquitectura.',
      decisiones: [
        { t: 'Por qué dejar el hormigón a la vista', why: 'Es la estructura real del edificio: revestirla hubiera escondido su carácter. Se trabajó el terminado para que quedara prolijo sin perder su textura cruda.' },
        { t: 'Por qué una cocina en negro', why: 'En un interior dominado por el gris del hormigón, el negro mate da contraste sin introducir un color ajeno a la paleta.' }
      ] },
    { n: '03', slug: 'deptos-lumiere', t: 'Deptos Lumiere', type: 'Residencial', zona: 'CABA', m2: 75, note: 'Un departamento en altura con un rooftop con vista a la ciudad como gran protagonista, y baños terminados en mármol.', img: '/images/proyectos/deptos-lumiere/01.jpg',
      imgs: Array.from({ length: 8 }, (_, i) => `/images/proyectos/deptos-lumiere/${String(i + 1).padStart(2, '0')}.jpg`),
      encargo: 'Un departamento a estrenar en un edificio de categoría, donde había que definir terminaciones y aprovechar la vista del rooftop compartido.',
      resultado: 'Interiores en mármol y una cocina en blanco y negro que acompañan, sin competir, la vista panorámica del rooftop del edificio.',
      decisiones: [
        { t: 'Por qué mármol en los baños', why: 'En un departamento a estrenar, es una terminación que no pasa de moda y suma valor real al metro cuadrado.' },
        { t: 'Por qué no sobrecargar el rooftop', why: 'La vista ya es el punto fuerte del espacio: el mobiliario se eligió bajo y discreto para no taparla.' }
      ] },
    { n: '04', slug: 'depto-armani', t: 'Depto Armani', type: 'Residencial · Alquiler temporario', zona: 'CABA', m2: 90, note: 'Un departamento para alquiler temporario con varios dormitorios, gimnasio propio y un balcón con vista al atardecer.', img: '/images/proyectos/depto-armani/01.jpg',
      imgs: Array.from({ length: 8 }, (_, i) => `/images/proyectos/depto-armani/${String(i + 1).padStart(2, '0')}.jpg`),
      encargo: 'Un departamento pensado para alquiler temporario, que debía verse impecable en fotos y funcionar para distintos tipos de huéspedes.',
      resultado: 'Dormitorios prolijos y neutros, un gimnasio propio equipado y un balcón con una vista de atardecer que se volvió la imagen de la propiedad.',
      decisiones: [
        { t: 'Por qué una paleta neutra en los dormitorios', why: 'En un alquiler temporario conviene un estilo atemporal que les guste a huéspedes distintos, no una propuesta muy personal.' },
        { t: 'Por qué destacar el balcón', why: 'La vista al atardecer es un diferencial real de la unidad: se lo dejó despejado, sin muebles que le quitaran protagonismo.' }
      ] },
    { n: '05', slug: 'oficinas-container', t: 'Oficinas Container', type: 'Comercial', zona: 'CABA', m2: 45, note: 'Oficinas armadas sobre contenedores, con carpintería a medida para kitchenette y puestos de trabajo en línea.', img: '/images/proyectos/oficinas-container/01.jpg',
      imgs: Array.from({ length: 8 }, (_, i) => `/images/proyectos/oficinas-container/${String(i + 1).padStart(2, '0')}.jpg`),
      encargo: 'Un espacio de oficinas rápido de montar, sobre contenedores, que no debía sentirse improvisado por dentro.',
      resultado: 'Puestos de trabajo en línea con buena luz natural y una kitchenette con carpintería a medida que aprovecha cada centímetro del módulo.',
      decisiones: [
        { t: 'Por qué carpintería a medida en la kitchenette', why: 'El ancho del contenedor es fijo: muebles a medida son la única forma de aprovechar bien el espacio sin que se sienta angosto.' },
        { t: 'Por qué escritorios en línea', why: 'Maximiza la superficie de trabajo y mantiene libre la circulación central en un módulo angosto.' }
      ] },
    { n: '06', slug: 'sum-industrial', t: 'SUM Industrial', type: 'Amenities', zona: 'CABA', m2: 60, note: 'Un salón de usos múltiples de estética industrial, con techo de policarbonato, mesa larga de madera y mucho verde.', img: '/images/proyectos/sum-industrial/01.jpg',
      imgs: Array.from({ length: 8 }, (_, i) => `/images/proyectos/sum-industrial/${String(i + 1).padStart(2, '0')}.jpg`),
      encargo: 'Un SUM de edificio que debía sentirse luminoso y versátil, para reuniones de consorcio y uso social por igual.',
      resultado: 'Una mesa larga de madera bajo un techo de policarbonato que deja pasar la luz, paredes de hormigón y mucho verde que suaviza la estética industrial.',
      decisiones: [
        { t: 'Por qué un techo de policarbonato', why: 'Deja pasar luz natural todo el día sin necesidad de prender artificial, y es más económico que una claraboya tradicional.' },
        { t: 'Por qué sumar tanto verde', why: 'En un espacio de líneas rectas y materiales fríos, las plantas aportan la calidez que le faltaba a la estética industrial.' }
      ] }
  ];

  // TODO: Patricia va a mandar nombre, descripción y precio de cada pieza — mientras tanto se muestran solo las fotos.
  const ARTEFACTOS = Array.from({ length: 15 }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    return { n, t: `Pieza ${n}`, img: `/images/artefactos/pieza-${n}.jpeg` };
  });

  // TODO: cuando Patricia tenga las fotos/portadas reales de cada reel, reemplazar el fondo de color por esas imágenes.
  const INSTAGRAM = [
    { caption: 'Toda gran idea', tone: 'salvia', url: 'https://www.instagram.com/p/Dgc0gNdtFkm/' },
    { caption: 'Antes y después', tone: 'arena', url: 'https://www.instagram.com/reel/DeuzZb4xloO/' },
    { caption: 'Local comercial', tone: 'profundo', url: 'https://www.instagram.com/reel/DgiaQLGR04r/' },
    { caption: 'Proyecto integral', tone: 'arena', url: 'https://www.instagram.com/reel/DZgHw0hxvWB/' },
    { caption: 'Materiales a la vista', tone: 'salvia', url: 'https://www.instagram.com/p/DcOsuuqRXTE/' },
    { caption: 'Su propia identidad', tone: 'arena', url: 'https://www.instagram.com/p/DcOsJnZRrP6/' }
  ];

  // TODO: confirmar con Patricia zona/m² exactos de estos dos proyectos.
  const BA = [
    { label: 'Habitación adolescente', zona: 'CABA', m2: 16, note: 'Un cuarto en obra, con paredes sin terminar, se convirtió en un dormitorio con cabecera tapizada y acolchado a cuadros.', before: '/images/antes/habitacion-antes.jpg', after: '/images/antes/habitacion-despues.jpg' },
    { label: 'Oficina Container', zona: 'CABA', m2: 45, note: 'Un módulo recién entregado, todavía con los electrodomésticos en caja, pasó a ser una oficina con escritorios y puestos de trabajo listos para usar.', before: '/images/proyectos/oficinas-container/04.jpg', after: '/images/proyectos/oficinas-container/01.jpg' }
  ];

  const STEPS = [
    { stage: 'Croquis', title: 'Escucha y observa', badge: true, text: 'Voy al lugar. Mido, miro la luz a distintas horas y escucho cómo vivís o trabajás.' },
    { stage: 'Plano 2D', title: 'Diseña y proyecta', badge: false, text: 'Planos 2D y renders 3D para que veas el espacio antes de que exista.' },
    { stage: 'Cronograma', title: 'Planifica y coordina', badge: false, text: 'Presupuesto, plazos y proveedores reales: materiales que existen y se consiguen.' },
    { stage: 'Entrega', title: 'Dirige y ejecuta', badge: false, text: 'Dirección de obra hasta el último detalle, y la entrega de tu espacio.' }
  ];

  const FAB_LABEL = { hero: 'Contame tu espacio', servicios: 'Quiero saber más', especialidades: 'Quiero una de estas', espacios: 'Me gusta este estilo', artefactos: 'Me interesa un artefacto', proyectos: 'Quiero algo así', antes: 'Quiero transformar el mío', metodo: '¿Cómo empezamos?', virtual: 'Quiero una asesoría virtual', sobre: 'Hablemos', instagram: 'Seguime en Instagram' };
  const FAB_MSG = { servicios: 'Hola Patricia, vi los servicios de tu web y quiero saber más.', especialidades: 'Hola Patricia, vi tu web y quiero saber más sobre tus asesorías, interiorismo y deco styling.', espacios: 'Hola Patricia, vi los espacios de tu web y me gusta ese estilo para mi casa.', artefactos: 'Hola Patricia, vi los artefactos de tu web y me interesa uno.', proyectos: 'Hola Patricia, vi tus proyectos y quiero algo así para mi espacio.', antes: 'Hola Patricia, vi tus antes y después y quiero transformar mi espacio.', metodo: 'Hola Patricia, quiero saber cómo empezamos un proyecto.', virtual: 'Hola Patricia, vivo lejos y quiero una asesoría virtual.', sobre: 'Hola Patricia, vi tu web y quiero contarte sobre mi espacio.', instagram: 'Hola Patricia, vi tu Instagram y quiero contarte sobre mi espacio.' };

  const NAV = [
    { sec: 'servicios', label: 'Servicios' },
    { sec: 'proyectos', label: 'Proyectos' },
    { sec: 'espacios', label: 'Espacios' },
    { sec: 'sobre', label: 'Sobre mí' },
    { sec: 'artefactos', label: 'Artefactos' },
    { sec: 'cierre', label: 'Contacto' }
  ];

  function navKey(sec) { return sec && sec.indexOf('proyecto-') === 0 ? 'proyectos' : sec; }
  function fabLabelFor(sec) {
    if (sec && sec.indexOf('proyecto-') === 0) return 'Quiero un proyecto así';
    return FAB_LABEL[sec] || 'Hablemos';
  }
  function fabMsgFor(sec) {
    if (sec && sec.indexOf('proyecto-') === 0) {
      const p = PROJECTS[+sec.split('-')[1]];
      if (p) return `Hola Patricia, vi el proyecto ${p.t} y quiero algo así para mi espacio.`;
    }
    return FAB_MSG[sec] || 'Hola Patricia, vi tu web y quiero contarte sobre mi espacio.';
  }

  /* ===================== STATE ===================== */
  let activeTile = null, activePin = null;
  let svcHome = 0;
  let baActive = 0, baPos = 50, baDragging = false, baRaf = null;
  let step = 0;
  let chips = { Casa: false, Depto: true, Local: false, Oficina: false };
  let need = null;
  const NEED_OPTIONS = ['Asesoría', 'Proyecto integral', 'Dirección de obra'];
  let activeSection = 'hero';
  let openProject = null;
  let projectImg = 0;
  let projectScrollTop = 0;
  let openScreen = null;
  let savedScrollY = 0;
  let screenScrollTop = 0;
  let menuOpen = false;
  function openMenu() { menuOpen = true; document.body.style.overflow = 'hidden'; render(); requestAnimationFrame(() => { const c = document.getElementById('cp-menu-close'); if (c) c.focus(); }); }
  function closeMenu() { if (!menuOpen) return; menuOpen = false; document.body.style.overflow = ''; render(); requestAnimationFrame(() => { const o = document.getElementById('cp-menu-open'); if (o) o.focus(); }); }
  function openFullScreen(sec) {
    savedScrollY = window.scrollY;
    screenScrollTop = 0;
    openScreen = sec;
    render();
    if (sec === 'proyectos') history.pushState({ scrollY: savedScrollY }, '', '/proyectos');
  }
  function syncFromLocation(restoreScroll) {
    const path = location.pathname.replace(/\/$/, '') || '/';
    if (path === '/proyectos') {
      openScreen = 'proyectos'; openProject = null;
    } else if (path.indexOf('/proyectos/') === 0) {
      const slug = path.slice('/proyectos/'.length);
      const idx = PROJECTS.findIndex(p => p.slug === slug);
      if (idx >= 0) { openProject = idx; openScreen = 'proyectos'; projectImg = 0; }
      else { openProject = null; openScreen = null; }
    } else {
      openProject = null; openScreen = null;
    }
    render();
    if (typeof restoreScroll === 'number') window.scrollTo({ top: restoreScroll, behavior: 'auto' });
  }

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ===================== BUILD ===================== */
  function pinsHtml(tile, ti) {
    return tile.pins.map((p, pi) => {
      const open = activeTile === ti && activePin === pi;
      return `<button class="cp-pin" data-tile="${ti}" data-pin="${pi}" aria-label="Material: ${esc(p.mat)}" style="position:absolute; left:${p.x}%; top:${p.y}%; width:44px; height:44px; display:flex; align-items:center; justify-content:center; transform:translate(-50%,-50%);">
        <span class="cp-pin-dot" style="width:22px; height:22px; border-radius:50%; background:${open ? '#2F3828' : '#838E6E'}; border:2px solid #F4EFE4; box-shadow:0 2px 8px rgba(0,0,0,.25);"></span>
      </button>`;
    }).join('');
  }
  function fichaHtml(tile, ti) {
    if (activeTile !== ti || activePin === null) return '';
    const p = tile.pins[activePin];
    const inner = `
      <p style="margin:0 0 8px; font-size:12px; font-weight:500; letter-spacing:.14em; text-transform:uppercase; opacity:.5;">Así pensamos cada material</p>
      <h4 style="margin:0 0 10px; font-family:var(--serif); font-weight:400; font-size:22px; line-height:1.1;">${esc(p.mat)}</h4>
      <p style="margin:0; font-size:13px; line-height:1.55;">${esc(p.why)} ${esc(p.want)}</p>
      <div style="margin-top:14px; font-family:var(--serif); font-size:15px; font-weight:400; opacity:.4;">CP</div>
      ${mobile ? '<button data-close-ficha aria-label="Cerrar" style="position:absolute; right:8px; top:8px; width:44px; height:44px; display:flex; align-items:center; justify-content:center; font-size:18px; line-height:1;">×</button>' : ''}`;
    if (mobile) {
      return `<div id="cp-sheet-backdrop" data-close-ficha style="position:fixed; inset:0; z-index:89; background:rgba(47,56,40,.3);"></div><div id="cp-sheet" style="position:fixed; left:0; right:0; bottom:0; z-index:90; background:#F4EFE4; padding:24px 20px calc(24px + env(safe-area-inset-bottom)); border-radius:20px 20px 0 0; box-shadow:0 -8px 30px rgba(0,0,0,.18);">${inner}</div>`;
    }
    const hRight = p.x > 50, vBottom = p.y > 50;
    const pos = `${hRight ? `right:${100 - p.x}%;` : `left:${p.x}%;`} ${vBottom ? `bottom:${100 - p.y}%;` : `top:${p.y}%;`}`;
    const tx = hRight ? '-14px' : '14px', ty = vBottom ? '-14px' : '14px';
    const transform = `translate(${tx}, ${ty})`;
    return `<div class="cp-ficha" style="position:absolute; ${pos} z-index:5; width:220px; background:#F4EFE4; padding:18px; border-radius:12px; box-shadow:0 12px 30px rgba(0,0,0,.22); transform:${transform}; pointer-events:none;">${inner}</div>`;
  }
  function tileHtml(tile, ti, isMobile) {
    const wide = ti === 0 || ti === 3;
    const span = !isMobile && wide ? 'grid-column:1 / -1;' : '';
    const ratio = isMobile ? '4/3' : (wide ? '21/9' : '1/1');
    return `
    <div class="cp-tile" data-tile-box="${ti}" style="position:relative; aspect-ratio:${ratio}; ${span} border-radius:var(--radius); overflow:hidden; background:${TONE_BG[tile.tone]}; border:1px solid rgba(47,56,40,.1);">
      <img src="${tile.img}" alt="${esc(tile.name)}, ${esc(tile.where)}" loading="lazy" decoding="async" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; transition:filter .4s;">
      <span style="position:absolute; left:14px; top:14px; padding:6px 12px; border-radius:999px; background:rgba(244,239,228,.88); font-size:12px; font-weight:500; letter-spacing:.12em; text-transform:uppercase;">${esc(tile.name)} · ${esc(tile.where)}</span>
      ${pinsHtml(tile, ti)}
      <div data-ficha-slot="${ti}">${fichaHtml(tile, ti)}</div>
    </div>`;
  }

  function servicesImgsHtml() {
    return SVC.map((v, i) => `<img src="${v.img}" alt="Foto de ${esc(v.photo)}" loading="lazy" decoding="async" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:${svcHome === i ? 1 : 0}; transform:scale(${svcHome === i ? 1 : 1.06}); transition:opacity .9s var(--ease), transform 1.4s var(--ease);">`).join('');
  }
  function servicesListHtml() {
    return SVC.map((v, i) => `
      <div class="cp-svc-row" style="border-top:1px solid rgba(47,56,40,.16);">
        <h3 style="margin:0;">
          <button class="cp-svc-toggle" data-i="${i}" aria-expanded="${svcHome === i ? 'true' : 'false'}" style="width:100%; display:flex; align-items:center; gap:24px; padding:22px 0; text-align:left;">
            <span style="flex:1; font-family:var(--serif); font-weight:400; font-size:clamp(22px,2.4vw,32px); line-height:1.15;">${esc(v.t)}</span>
            <span aria-hidden="true" class="cp-svc-plus" style="flex-shrink:0; font-size:20px; font-weight:300; line-height:1; transform:rotate(${svcHome === i ? '45deg' : '0deg'}); transition:transform .6s var(--ease);">+</span>
          </button>
        </h3>
        <div class="cp-svc-panel" style="display:grid; grid-template-rows:${svcHome === i ? '1fr' : '0fr'}; transition:grid-template-rows .7s var(--ease);">
          <div style="overflow:hidden;"><p style="margin:0 0 24px; max-width:48ch; font-size:15px; line-height:1.6; color:rgba(47,56,40,.82);">${esc(v.d)}</p></div>
        </div>
      </div>`).join('');
  }

  function featuredHtml() {
    return PROJECTS.map((p, i) => `
      <button data-project-card="${i}" style="width:clamp(250px,26vw,380px); text-align:left; scroll-snap-align:start; flex-shrink:0; cursor:pointer; display:flex; flex-direction:column;">
        <div style="position:relative; width:100%; height:0; padding-top:125%; max-height:56vh; border-radius:var(--radius); overflow:hidden; background:${TONE_BG.arena};">
          <img src="${p.img}" alt="${esc(p.t)}" decoding="async" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover;">
        </div>
        <div style="display:flex; flex-direction:column; gap:6px; margin-top:20px; min-height:clamp(70px,9vw,88px);">
          <div style="display:flex; justify-content:space-between; align-items:baseline; gap:12px;">
            <span style="font-family:var(--serif); font-size:clamp(28px,2.6vw,38px); line-height:1.1;">${esc(p.t)}</span>
            <span style="flex-shrink:0; font-size:12px; letter-spacing:.2em; text-transform:uppercase;">${esc(p.type)}</span>
          </div>
          <p style="margin:0; font-size:12px; font-weight:500; letter-spacing:.2em; text-transform:uppercase;">${esc(p.zona)} · ${p.m2} m²</p>
        </div>
      </button>`).join('') + `
      <button data-view-all-projects style="width:clamp(250px,26vw,380px); text-align:left; scroll-snap-align:start; flex-shrink:0; cursor:pointer; display:flex; flex-direction:column;">
        <div style="position:relative; width:100%; height:0; padding-top:125%; max-height:56vh; border-radius:var(--radius); overflow:hidden; border:1px solid rgba(244,239,228,.4);">
          <span style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-family:var(--serif); font-size:clamp(22px,2.2vw,30px); line-height:1.2; text-align:center; padding:0 24px;">Ver todos <em>mis proyectos</em></span>
        </div>
        <div style="display:flex; flex-direction:column; gap:6px; margin-top:20px; min-height:clamp(70px,9vw,88px);">
          <div style="display:flex; justify-content:flex-end;">
            <span style="font-size:12px; letter-spacing:.2em; text-transform:uppercase;">Ver todos →</span>
          </div>
        </div>
      </button>`;
  }

  function specialtiesHtml() {
    return SPECIALTIES.map((s) => `
      <a href="${wa('Hola Patricia, vi tu web y me interesa ' + s.t + '.')}" target="_blank" rel="noopener" style="display:flex; align-items:center; gap:clamp(20px,3vw,32px); flex-shrink:0;">
        <span style="font-family:var(--serif); font-weight:400; font-size:clamp(36px,6vw,80px); line-height:1; white-space:nowrap;">${esc(s.t)}</span>
        <span aria-hidden="true" style="font-size:clamp(20px,2.4vw,32px); opacity:.4;">✦</span>
      </a>`).join('');
  }

  function instagramHtml() {
    return INSTAGRAM.map((p, i) => `
      <a class="cp-ig-card" data-reveal style="transition-delay:${(i % 4) * .07}s; position:relative; width:clamp(150px,19vw,220px); flex-shrink:0; scroll-snap-align:start; aspect-ratio:3/4.4; border-radius:999px 999px 14px 14px; overflow:hidden; display:block; background:${TONE_BG[p.tone]};" href="${p.url}" target="_blank" rel="noopener" aria-label="Ver reel en Instagram: ${esc(p.caption)}">
        ${p.tone === 'arena' ? `<div style="position:absolute; inset:0; background-image:repeating-linear-gradient(135deg, rgba(47,56,40,.07) 0 2px, transparent 2px 11px);"></div>` : ''}
        <div class="cp-ig-overlay" style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center;">
          <span style="width:52px; height:52px; border-radius:50%; background:rgba(244,239,228,.28); backdrop-filter:blur(3px); -webkit-backdrop-filter:blur(3px); border:1px solid rgba(244,239,228,.5); display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:600; letter-spacing:.1em; color:${TONE_FG[p.tone]};">PLAY</span>
        </div>
        <p style="position:absolute; left:16px; bottom:16px; right:16px; margin:0; font-size:11px; font-weight:600; letter-spacing:.08em; text-transform:uppercase; color:${TONE_FG[p.tone]}; opacity:.85;">Reel · ${esc(p.caption)}</p>
      </a>`).join('');
  }

  function recorridoHtml(p) {
    const fallback = p.imgs && p.imgs.length ? p.imgs.slice(-3) : [];
    const imgs = (p.recorrido && p.recorrido.length ? p.recorrido : fallback);
    const frame = (src, i) => src
      ? `<img src="${src}" alt="${esc(p.t)}, foto ${i + 1} del recorrido" loading="lazy" decoding="async" style="width:100%; height:100%; object-fit:cover;">`
      : `<span style="font-size:12px; font-weight:500; letter-spacing:.12em; text-transform:uppercase; color:rgba(47,56,40,.5); padding:0 20px; text-align:center;">Foto ${i + 1} del recorrido</span>`;
    if (reduce) {
      return `
      <div style="margin-bottom:clamp(56px,8vw,96px);">
        <p style="margin:0 0 18px; font-size:12px; font-weight:500; letter-spacing:.2em; text-transform:uppercase; opacity:.5;">Recorrido</p>
        <div class="cp-no-scrollbar" style="display:flex; gap:12px; overflow-x:auto; scroll-snap-type:x mandatory;">
          ${imgs.map((src, i) => `<div style="flex-shrink:0; width:min(70%,320px); aspect-ratio:3/4; border-radius:var(--radius); overflow:hidden; scroll-snap-align:start; background:var(--arena); display:flex; align-items:center; justify-content:center;">${frame(src, i)}</div>`).join('')}
        </div>
      </div>`;
    }
    return `
    <div id="cp-recorrido-wrap" style="position:relative; height:250vh; margin-bottom:clamp(56px,8vw,96px);">
      <div style="position:sticky; top:84px; max-width:420px; margin:0 auto; aspect-ratio:3/4; border-radius:var(--radius); overflow:hidden; background:var(--arena);">
        <p style="position:absolute; left:16px; top:16px; z-index:1; padding:6px 12px; border-radius:999px; background:rgba(244,239,228,.88); font-size:12px; font-weight:500; letter-spacing:.12em; text-transform:uppercase;">Recorrido</p>
        <div id="cp-recorrido-strip" style="position:absolute; inset:0; width:300%; display:flex;">
          ${imgs.map((src, i) => `<div style="width:${100 / 3}%; height:100%; flex-shrink:0; display:flex; align-items:center; justify-content:center;">${frame(src, i)}</div>`).join('')}
        </div>
      </div>
    </div>`;
  }

  function projectModalHtml() {
    if (openProject === null) return '';
    const p = PROJECTS[openProject];
    const imgs = p.imgs && p.imgs.length ? p.imgs : [p.img];
    const activeImg = imgs[Math.min(projectImg, imgs.length - 1)];
    const META = [
      ['Zona', esc(p.zona)],
      ['Superficie', p.m2 + ' m²'],
      ['Tipo', esc(p.type)],
      ['Estado', 'Terminado']
    ];
    return `
  <div id="cp-project-screen" style="position:fixed; inset:0; z-index:95; background:var(--arena); color:#2F3828; overflow-y:auto;">
    <div style="position:sticky; top:0; z-index:2; display:flex; align-items:center; justify-content:space-between; gap:20px; padding:16px clamp(20px,5vw,72px); background:rgba(228,217,197,.9); backdrop-filter:blur(14px); -webkit-backdrop-filter:blur(14px); border-bottom:1px solid rgba(47,56,40,.12);">
      <button data-close-project style="display:flex; align-items:center; gap:8px; font-size:13px; font-weight:500; letter-spacing:.08em; text-transform:uppercase; cursor:pointer;"><span aria-hidden="true">←</span> Volver</button>
      <span style="font-family:var(--serif); font-size:18px;">Casa <em>Patt</em></span>
    </div>

    <div style="position:relative; width:100%; aspect-ratio:${mobile ? '4/5' : '21/9'}; max-height:78vh;">
      <img id="cp-project-hero-img" src="${activeImg}" alt="${esc(p.t)}" decoding="async" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover; opacity:1; transition:opacity .28s var(--ease);">
      <div style="position:absolute; inset:0; background:linear-gradient(0deg, rgba(47,56,40,.72) 0%, rgba(47,56,40,.1) 45%, rgba(47,56,40,0) 70%);"></div>
      <div style="position:absolute; left:0; right:0; bottom:0; padding:clamp(28px,5vw,64px) clamp(20px,5vw,72px); color:#F4EFE4;">
        <p style="margin:0 0 14px; font-size:12px; font-weight:500; letter-spacing:.2em; text-transform:uppercase; opacity:.85;">Proyecto ${p.n} · ${esc(p.type)}</p>
        <h1 style="margin:0; font-family:var(--serif); font-weight:400; font-size:clamp(40px,7.5vw,108px); line-height:.95; letter-spacing:-.02em;">${esc(p.t)}</h1>
      </div>
    </div>

    ${imgs.length > 1 ? `
    <div style="display:flex; gap:10px; padding:16px clamp(20px,5vw,72px); overflow-x:auto; border-bottom:1px solid rgba(47,56,40,.12);">
      ${imgs.map((src, idx) => `<button data-project-img="${idx}" style="flex-shrink:0; width:96px; aspect-ratio:4/3; border-radius:8px; overflow:hidden; cursor:pointer; opacity:${idx === projectImg ? 1 : .55}; outline:${idx === projectImg ? '2px solid #2F3828' : 'none'}; outline-offset:2px; transition:opacity .3s var(--ease);"><img src="${src}" alt="" decoding="async" style="width:100%; height:100%; object-fit:cover;"></button>`).join('')}
    </div>` : ''}

    <div style="max-width:1040px; margin:0 auto; padding:clamp(48px,7vw,96px) clamp(20px,5vw,72px) clamp(72px,10vw,120px);">
      <div style="display:grid; grid-template-columns:${mobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)'}; gap:24px; padding-bottom:clamp(40px,6vw,64px); margin-bottom:clamp(40px,6vw,64px); border-bottom:1px solid rgba(47,56,40,.14);">
        ${META.map(([k, v]) => `<div><p style="margin:0 0 8px; font-size:12px; font-weight:500; letter-spacing:.14em; text-transform:uppercase; opacity:.5;">${k}</p><p style="margin:0; font-family:var(--serif); font-size:20px;">${v}</p></div>`).join('')}
      </div>

      <div style="display:grid; grid-template-columns:${mobile ? '1fr' : '200px 1fr'}; gap:clamp(16px,3vw,40px); margin-bottom:clamp(48px,7vw,80px);">
        <p style="margin:0; font-size:12px; font-weight:500; letter-spacing:.2em; text-transform:uppercase; opacity:.5;">01 — El encargo</p>
        <p style="margin:0; max-width:62ch; font-size:clamp(19px,2vw,24px); font-family:var(--serif); line-height:1.5;">${esc(p.encargo || p.note)}</p>
      </div>

      ${p.decisiones && p.decisiones.length ? `
      <div style="display:grid; grid-template-columns:${mobile ? '1fr' : '200px 1fr'}; gap:clamp(16px,3vw,40px); margin-bottom:clamp(48px,7vw,80px);">
        <p style="margin:0; font-size:12px; font-weight:500; letter-spacing:.2em; text-transform:uppercase; opacity:.5;">02 — La propuesta</p>
        <div style="display:flex; flex-direction:column; gap:28px;">
          ${p.decisiones.map(d => `
          <div>
            <h3 style="margin:0 0 8px; font-family:var(--serif); font-weight:400; font-size:clamp(20px,2.2vw,26px);">${esc(d.t)}</h3>
            <p style="margin:0; max-width:60ch; font-size:16px; line-height:1.65; opacity:.85;">${esc(d.why)}</p>
          </div>`).join('')}
        </div>
      </div>` : ''}

      ${p.resultado ? `
      <div style="display:grid; grid-template-columns:${mobile ? '1fr' : '200px 1fr'}; gap:clamp(16px,3vw,40px); margin-bottom:clamp(56px,8vw,96px);">
        <p style="margin:0; font-size:12px; font-weight:500; letter-spacing:.2em; text-transform:uppercase; opacity:.5;">03 — Resultado</p>
        <p style="margin:0; max-width:62ch; font-size:clamp(19px,2vw,24px); font-family:var(--serif); line-height:1.5;">${esc(p.resultado)}</p>
      </div>` : ''}

      ${recorridoHtml(p)}

      <a href="${wa('Hola Patricia, vi el proyecto ' + p.t + ' y quiero algo así para mi espacio.')}" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:10px; padding:16px 30px; border-radius:999px; background:#2F3828; color:#F4EFE4; font-size:14px; font-weight:500;">Quiero un proyecto así <span aria-hidden="true">→</span></a>
    </div>
  </div>`;
  }

  function proyectosScreenHtml() {
    if (openScreen !== 'proyectos') return '';
    return `
  <div id="cp-screen-proyectos" style="position:fixed; inset:0; z-index:92; background:#626D50; color:#F4EFE4; overflow-y:auto;">
    <div style="position:sticky; top:0; z-index:1; display:flex; align-items:center; gap:20px; padding:16px clamp(20px,5vw,72px); background:#626D50; border-bottom:1px solid rgba(244,239,228,.2);">
      <button data-close-screen aria-label="Cerrar" style="display:flex; align-items:center; gap:8px; font-size:13px; font-weight:500; letter-spacing:.08em; text-transform:uppercase; cursor:pointer;"><span aria-hidden="true">←</span> Volver</button>
      <span style="font-family:var(--serif); font-size:18px;">Casa <em>Patt</em></span>
    </div>
    <div style="padding:clamp(40px,6vw,72px) clamp(20px,5vw,72px) clamp(72px,10vw,120px);">
      <h2 style="margin:0 0 48px; font-family:var(--serif); font-weight:400; font-size:var(--h1); line-height:.95; letter-spacing:-.02em;">Todos los <em>proyectos</em></h2>
      <div style="display:flex; flex-direction:column; gap:clamp(24px,3vw,40px);">
        ${(() => {
          const rowHeight = 'clamp(280px,34vw,460px)';
          const rows = [];
          for (let i = 0; i < PROJECTS.length; i += 2) rows.push(PROJECTS.slice(i, i + 2));
          return rows.map((row, ri) => {
            const wide = ri % 2 === 0 ? 0 : 1;
            return `
        <div style="display:flex; flex-direction:${mobile ? 'column' : 'row'}; gap:clamp(24px,3vw,40px);">
          ${row.map((p, ci) => {
            const i = ri * 2 + ci;
            const grow = row.length === 1 ? 1 : (ci === wide ? 1.6 : 1);
            return `
          <button class="cp-proj-card" data-project-card="${i}" style="display:block; text-align:left; cursor:pointer; flex:${grow} 1 0; min-width:0;">
            <div style="position:relative; width:100%; height:${mobile ? 'clamp(260px,70vw,420px)' : rowHeight}; border-radius:var(--radius); overflow:hidden; background:${TONE_BG.arena};">
              <img src="${p.img}" alt="${esc(p.t)}" loading="lazy" decoding="async" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover;">
              <div class="cp-proj-overlay" style="position:absolute; inset:0; background:linear-gradient(0deg, rgba(47,56,40,.85) 0%, rgba(47,56,40,.15) 55%, rgba(47,56,40,0) 80%); display:flex; align-items:flex-end; padding:clamp(18px,2.4vw,28px);">
                <div class="cp-proj-text">
                  <p style="margin:0 0 6px; font-size:12px; font-weight:500; letter-spacing:.2em; text-transform:uppercase; color:#F4EFE4; opacity:.85;">${esc(p.zona)} · ${p.m2} m² · ${esc(p.type)}</p>
                  <span style="font-family:var(--serif); font-size:clamp(24px,2.4vw,34px); line-height:1.05; color:#F4EFE4;">${esc(p.t)}</span>
                </div>
              </div>
            </div>
          </button>`;
          }).join('')}
        </div>`;
          }).join('');
        })()}
      </div>
    </div>
  </div>`;
  }

  function serviciosScreenHtml() {
    if (openScreen !== 'servicios') return '';
    return `
  <div id="cp-screen-servicios" style="position:fixed; inset:0; z-index:92; background:var(--arena); color:#2F3828; overflow-y:auto;">
    <div style="position:sticky; top:0; z-index:1; display:flex; align-items:center; gap:20px; padding:16px clamp(20px,5vw,72px); background:var(--arena); border-bottom:1px solid rgba(47,56,40,.12);">
      <button data-close-screen aria-label="Cerrar" style="display:flex; align-items:center; gap:8px; font-size:13px; font-weight:500; letter-spacing:.08em; text-transform:uppercase; cursor:pointer;"><span aria-hidden="true">←</span> Volver</button>
      <span style="font-family:var(--serif); font-size:18px;">Casa <em>Patt</em></span>
    </div>
    <div style="padding:clamp(40px,6vw,72px) clamp(20px,5vw,72px) clamp(72px,10vw,120px);">
      <h2 style="margin:0 0 56px; font-family:var(--serif); font-weight:400; font-size:var(--h1); line-height:.95; letter-spacing:-.02em;">Lo que <em>hacemos</em></h2>
      <div style="display:flex; flex-direction:column; gap:clamp(56px,7vw,96px);">
        ${SVC.map((s, i) => `
        <div style="display:grid; grid-template-columns:${mobile ? '1fr' : 'minmax(280px,420px) 1fr'}; gap:clamp(28px,4vw,56px); align-items:center; ${i % 2 === 1 && !mobile ? 'direction:rtl;' : ''}">
          <div style="${i % 2 === 1 && !mobile ? 'direction:ltr;' : ''} position:relative; width:100%; aspect-ratio:4/3; border-radius:var(--radius); overflow:hidden;">
            <img src="${s.img}" alt="${esc(s.photo)}" loading="lazy" decoding="async" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover;">
          </div>
          <div style="${i % 2 === 1 && !mobile ? 'direction:ltr;' : ''}">
            <h3 style="margin:0 0 16px; font-family:var(--serif); font-weight:400; font-size:clamp(26px,3vw,40px); line-height:1.1;">${esc(s.t)}</h3>
            <p style="margin:0 0 24px; max-width:48ch; font-size:16px; line-height:1.65; opacity:.85;">${esc(s.d)}</p>
            <a href="${wa('Hola Patricia, vi el servicio de ' + s.t + ' y quiero saber más.')}" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:10px; padding:14px 26px; border-radius:999px; background:#2F3828; color:#F4EFE4; font-size:14px; font-weight:500;">Quiero saber más <span aria-hidden="true">→</span></a>
          </div>
        </div>`).join('')}
      </div>
    </div>
  </div>`;
  }

  function artefactosHtml() {
    return ARTEFACTOS.map((a) => `
      <div style="display:flex; flex-direction:column;">
        <div style="position:relative; aspect-ratio:4/5; border-radius:var(--radius); overflow:hidden; background:var(--crema);">
          <img src="${a.img}" alt="${esc(a.t)}" loading="lazy" style="width:100%; height:100%; object-fit:cover;">
        </div>
        <a href="${wa('Hola Patricia, vi la ' + a.t + ' en tu web y me gustaría coordinar la compra.')}" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:6px; width:fit-content; margin-top:12px; padding:8px 14px; border-radius:999px; border:1px solid rgba(47,56,40,.3); font-size:12px; font-weight:500;">Me interesa <span aria-hidden="true">→</span></a>
      </div>`).join('');
  }

  function stepsPanelHtml() {
    return STEPS.map((s, i) => `
      <div style="position:absolute; inset:0; opacity:${step === i ? 1 : 0}; transition:opacity .6s var(--ease); pointer-events:none;">
        ${s.badge ? '<span style="display:inline-block; margin-bottom:16px; padding:6px 14px; border-radius:999px; border:1px solid rgba(244,239,228,.4); font-size:12px; letter-spacing:.14em; text-transform:uppercase;">Trabajo en el lugar</span><br>' : ''}
        <h3 style="margin:0 0 14px; font-family:var(--serif); font-weight:400; font-size:clamp(28px,3vw,40px); line-height:1.1;">${esc(s.title)}</h3>
        <p style="margin:0; max-width:40ch; font-size:16px; line-height:1.6; opacity:.9;">${esc(s.text)}</p>
      </div>`).join('');
  }
  function stepsBarHtml() {
    return STEPS.map((s, i) => `
      <button data-step="${i}" style="flex:1; text-align:left; padding-top:12px; border-top:2px solid ${i <= step ? '#F4EFE4' : 'rgba(244,239,228,.3)'}; transition:border-color .5s;">
        <span style="display:block; font-size:12px; letter-spacing:.14em; text-transform:uppercase; opacity:${i === step ? 1 : .55};">0${i + 1}</span>
      </button>`).join('');
  }
  function stepsArtHtml() {
    return STEPS.map((s, i) => `
      <div style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center; opacity:${step === i ? 1 : 0}; transition:opacity .6s var(--ease);">
        ${stepArt(i)}
      </div>`).join('');
  }
  function stepArt(i) {
    if (i === 0) return `<svg viewBox="0 0 300 220" width="78%" style="overflow:visible;">
      <path d="M12 22 L288 18 L286 198 L10 202 Z" fill="none" stroke="#F4EFE4" stroke-width="1.6" stroke-linejoin="round" opacity=".9"/>
      <path d="M150 20 C 164 6, 186 6, 198 20" fill="none" stroke="#F4EFE4" stroke-width="1.3" opacity=".7"/>
      <path d="M118 58 C 150 46, 182 50, 206 92" fill="none" stroke="#F4EFE4" stroke-width="1.3" opacity=".7" marker-end="url(#arrow0)"/>
      <circle cx="218" cy="110" r="26" fill="none" stroke="#F4EFE4" stroke-width="1.4" opacity=".85"/>
      <rect x="40" y="140" width="92" height="38" rx="3" fill="none" stroke="#F4EFE4" stroke-width="1.4" opacity=".85" transform="rotate(-1.5 86 159)"/>
      <text x="100" y="52" fill="#F4EFE4" font-family="Newsreader" font-style="italic" font-size="16">¿abrir acá?</text>
      <text x="38" y="136" fill="#F4EFE4" font-family="Newsreader" font-style="italic" font-size="16">luz de tarde</text>
      <defs><marker id="arrow0" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#F4EFE4" opacity=".7"/></marker></defs>
    </svg>`;
    if (i === 1) return `<svg viewBox="0 0 300 220" width="78%" style="overflow:visible;">
      <rect x="30" y="34" width="210" height="150" fill="none" stroke="#F4EFE4" stroke-width="1.6"/>
      <path d="M210 184 A 30 30 0 0 0 240 154" fill="none" stroke="#F4EFE4" stroke-width="1" opacity=".55"/>
      <line x1="210" y1="184" x2="210" y2="154" stroke="#F4EFE4" stroke-width="1" opacity=".55"/>
      <line x1="210" y1="154" x2="240" y2="154" stroke="#F4EFE4" stroke-width="1" opacity=".3"/>
      <circle cx="172" cy="100" r="18" fill="none" stroke="#F4EFE4" stroke-width="1.3" opacity=".8"/>
      <rect x="48" y="128" width="54" height="24" fill="none" stroke="#F4EFE4" stroke-width="1.3" opacity=".8"/>
      <text x="42" y="58" fill="#F4EFE4" font-family="Schibsted Grotesk" font-size="12" letter-spacing="1">LIVING · 22,6 M²</text>
      <line x1="30" y1="14" x2="240" y2="14" stroke="#F4EFE4" stroke-width="1" opacity=".7"/>
      <line x1="30" y1="10" x2="30" y2="18" stroke="#F4EFE4" stroke-width="1" opacity=".7"/>
      <line x1="240" y1="10" x2="240" y2="18" stroke="#F4EFE4" stroke-width="1" opacity=".7"/>
      <text x="118" y="10" fill="#F4EFE4" font-family="Schibsted Grotesk" font-size="11">5,80 M</text>
      <line x1="262" y1="34" x2="262" y2="184" stroke="#F4EFE4" stroke-width="1" opacity=".7"/>
      <line x1="258" y1="34" x2="266" y2="34" stroke="#F4EFE4" stroke-width="1" opacity=".7"/>
      <line x1="258" y1="184" x2="266" y2="184" stroke="#F4EFE4" stroke-width="1" opacity=".7"/>
      <text x="272" y="112" fill="#F4EFE4" font-family="Schibsted Grotesk" font-size="11" transform="rotate(90 272 112)">3,90 M</text>
    </svg>`;
    if (i === 2) { const rows = ['RELEVAMIENTO','DEMOLICIÓN','INSTALACIONES','CARPINTERÍA','PINTURA','EQUIPAMIENTO']; const bars = [[0,2],[1,3],[2,5],[3,7],[6,8],[7,8]]; const weeks = ['S1','S2','S3','S4','S5','S6','S7','S8'];
      return `<svg viewBox="0 0 320 260" width="84%" style="overflow:visible;">
        ${weeks.map((w,wi)=>`<text x="${150+wi*20+10}" y="8" fill="#F4EFE4" font-family="Schibsted Grotesk" font-size="9" letter-spacing=".5" text-anchor="middle" opacity=".6">${w}</text>`).join('')}
        <line x1="0" y1="18" x2="310" y2="18" stroke="#F4EFE4" stroke-width="1" opacity=".3"/>
        ${rows.map((r,ri)=>`<text x="0" y="${46+ri*32}" fill="#F4EFE4" font-family="Schibsted Grotesk" font-size="10" font-weight="500" letter-spacing=".5">${r}</text><rect x="150" y="${36+ri*32}" width="${(bars[ri][1]-bars[ri][0])*20}" height="14" rx="3" fill="${ri%2?'#838E6E':'#F4EFE4'}" opacity="${ri%2?1:.85}" transform="translate(${bars[ri][0]*20},0)"/><line x1="0" y1="${56+ri*32}" x2="310" y2="${56+ri*32}" stroke="#F4EFE4" stroke-width="1" opacity=".12"/>`).join('')}
      </svg>`; }
    return `<img src="/images/proyectos/casa-residencial/03.jpg" alt="Ambiente terminado" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover;">`;
  }

  function chipsMsg() {
    const map = { Casa: 'una casa', Depto: 'un depto', Local: 'un local', Oficina: 'una oficina' };
    const selected = Object.keys(chips).filter(k => chips[k]).map(k => map[k]);
    let msg;
    if (!selected.length) msg = 'Hola Patricia, vi tu web y me gustaría contarte sobre mi espacio.';
    else {
      let lista;
      if (selected.length === 1) lista = selected[0];
      else lista = selected.slice(0, -1).join(', ') + ' y ' + selected[selected.length - 1];
      msg = `Hola Patricia, vi tu web. Tengo ${lista} y me gustaría contarte sobre mi espacio.`;
    }
    const needMap = { 'Asesoría': 'una asesoría', 'Proyecto integral': 'un proyecto integral', 'Dirección de obra': 'dirección de obra' };
    if (need) msg += ` Me interesa ${needMap[need]}.`;
    return msg;
  }

  function mobileMenuHtml() {
    if (!mobile) return '';
    return `
  <div id="cp-mobile-menu" style="position:fixed; inset:0; z-index:98; background:#2F3828; display:flex; flex-direction:column; justify-content:space-between; padding:16px clamp(20px,5vw,32px) calc(32px + env(safe-area-inset-bottom)); transform:translateX(${menuOpen ? '0' : '100%'}); transition:transform .5s var(--ease-sharp); visibility:${menuOpen ? 'visible' : 'hidden'};" aria-hidden="${menuOpen ? 'false' : 'true'}">
    <div style="display:flex; align-items:center; justify-content:space-between;">
      <span style="font-family:var(--serif); font-size:20px; color:#F4EFE4;">Casa <em>Patt</em></span>
      <button id="cp-menu-close" aria-label="Cerrar menú" style="width:44px; height:44px; display:flex; align-items:center; justify-content:center; color:#F4EFE4; font-size:24px;">✕</button>
    </div>
    <nav style="display:flex; flex-direction:column; gap:18px;">
      ${NAV.map(n => `<button class="cp-navlink-m" data-nav="${n.sec}" style="text-align:left; font-family:var(--serif); font-weight:400; font-size:clamp(32px,9vw,48px); color:#F4EFE4; line-height:1.1;">${esc(n.label)}</button>`).join('')}
    </nav>
    <div style="display:flex; flex-direction:column; gap:14px;">
      <a href="${wa('Hola Patricia, vi tu web y quiero contarte sobre mi espacio.')}" target="_blank" rel="noopener" style="color:#F4EFE4; font-size:15px; font-weight:500;">WhatsApp</a>
      <a href="https://instagram.com/casapatt.interiorismo" target="_blank" rel="noopener" style="color:#F4EFE4; font-size:15px; font-weight:500;">@casapatt.interiorismo</a>
    </div>
  </div>`;
  }

  function page() {
    const isHero = activeSection === 'hero';
    return `
<header id="cp-header" style="position:fixed; top:0; left:0; right:0; z-index:85; display:flex; align-items:center; justify-content:space-between; gap:20px; padding:16px clamp(20px,5vw,72px); background:${isHero ? 'transparent' : 'rgba(244,239,228,.82)'}; backdrop-filter:${isHero ? 'none' : 'blur(14px)'}; -webkit-backdrop-filter:${isHero ? 'none' : 'blur(14px)'}; border-bottom:1px solid ${isHero ? 'transparent' : 'rgba(47,56,40,.1)'}; transition:background .4s var(--ease), border-color .4s var(--ease);">
  <button id="cp-logo" aria-label="Casa Patt, volver arriba" style="font-family:var(--serif); font-size:20px; letter-spacing:-.01em; color:${isHero ? '#F4EFE4' : '#2F3828'}; flex-shrink:0; text-shadow:${isHero ? '0 1px 10px rgba(0,0,0,.4)' : 'none'}; transition:color .4s var(--ease);">Casa <em>Patt</em></button>
  ${mobile ? `<button id="cp-menu-open" aria-label="Abrir menú" aria-expanded="${menuOpen ? 'true' : 'false'}" aria-controls="cp-mobile-menu" style="width:44px; height:44px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:5px;">
    <span class="cp-burger-line" style="display:block; width:22px; height:2px; background:${isHero ? '#F4EFE4' : '#2F3828'}; transition:background .4s var(--ease);"></span>
    <span class="cp-burger-line" style="display:block; width:22px; height:2px; background:${isHero ? '#F4EFE4' : '#2F3828'}; transition:background .4s var(--ease);"></span>
  </button>` : `<nav style="display:flex; align-items:center; gap:clamp(16px,2.4vw,32px); overflow-x:auto;">
    ${NAV.map(n => `<button class="cp-navlink" data-nav="${n.sec}" style="flex-shrink:0; font-size:13px; font-weight:${navKey(activeSection) === n.sec ? '600' : '500'}; letter-spacing:.02em; color:${isHero ? 'rgba(244,239,228,.9)' : (navKey(activeSection) === n.sec ? '#2F3828' : 'rgba(47,56,40,.75)')}; text-shadow:${isHero ? '0 1px 8px rgba(0,0,0,.4)' : 'none'}; transition:color .4s var(--ease);">${esc(n.label)}</button>`).join('')}
  </nav>`}
</header>
${mobileMenuHtml()}
<div id="cp-transition" aria-hidden="true" style="position:fixed; inset:0; z-index:999; background:#838E6E; display:flex; align-items:center; justify-content:center; transform:scaleY(0); transform-origin:bottom; pointer-events:none; transition:transform .55s var(--ease-sharp);">
  <span style="font-family:var(--serif); font-weight:400; font-size:clamp(32px,6vw,64px); color:#F4EFE4; letter-spacing:-.01em;">Casa <em style="font-style:italic;">Patt</em></span>
</div>
<main style="position:relative;">

  <!-- FAB -->
  <a href="${wa(fabMsgFor(activeSection))}" target="_blank" rel="noopener" class="cp-fab" id="cp-fab" style="position:fixed; right:20px; bottom:20px; z-index:80; display:flex; align-items:center; gap:10px; padding:14px 22px; border-radius:999px; background:#2F3828; color:#F4EFE4; font-size:14px; font-weight:500; box-shadow:0 8px 24px rgba(0,0,0,.25); opacity:${(activeSection === 'hero' || activeSection === 'cierre') ? 0 : 1}; transform:${(activeSection === 'hero' || activeSection === 'cierre') ? 'translateY(20px)' : 'translateY(0)'}; pointer-events:${(activeSection === 'hero' || activeSection === 'cierre') ? 'none' : 'auto'};">
    <span style="width:8px; height:8px; border-radius:50%; background:#838E6E;"></span>
    <span id="cp-fab-label">${esc(fabLabelFor(activeSection))}</span>
  </a>

  <!-- 01 HERO -->
  <section data-sec="hero" style="position:relative; min-height:100svh; display:flex; flex-direction:column; justify-content:space-between; padding:clamp(86px,11vw,110px) clamp(20px,5vw,72px) clamp(40px,6vw,64px); overflow:hidden;">
    <div style="position:relative; z-index:2; display:flex; flex-wrap:wrap; justify-content:space-between; gap:8px 20px; font-size:12px; font-weight:500; letter-spacing:.14em; text-transform:uppercase; color:#F4EFE4; text-shadow:0 1px 14px rgba(0,0,0,.5);">
      <span style="white-space:nowrap;">Interiorismo · Art design</span>
      <span style="white-space:nowrap;">Buenos Aires — Todo el país</span>
    </div>
    <div id="cp-hero-vid" style="position:absolute; left:50%; top:50%; width:min(86vw,760px); aspect-ratio:0.5526; transform:translate(-50%,-50%); border-radius:8px; overflow:hidden; transition:width 1.1s var(--ease-sharp), height 1.1s var(--ease-sharp), border-radius 1.1s var(--ease-sharp); z-index:1;">
      <video autoplay muted loop playsinline preload="auto" poster="${HERO_POSTER}" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover;"><source src="${HERO_VIDEO}" type="video/mp4"></video>
      <div style="position:absolute; inset:0; background:rgba(47,56,40,.38);"></div>
    </div>
    <div style="position:relative; z-index:2; display:flex; flex-direction:column; gap:28px;">
      <div id="cp-hero-txt" style="opacity:0; transform:translateY(24px); transition:opacity 1s var(--ease) .2s, transform 1s var(--ease) .2s; display:flex; flex-direction:column; gap:36px; color:#F4EFE4; text-shadow:0 2px 20px rgba(0,0,0,.3);">
        <h1 style="margin:0; font-family:var(--serif); font-weight:300; font-size:clamp(34px,6vw,76px); line-height:1.08;">Diseñamos espacios con identidad, <em style="font-style:italic;">a medida de quienes lo habitan.</em></h1>
        <a href="${wa('Hola Patricia, vi tu web y quiero contarte sobre mi espacio.')}" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:10px; width:fit-content; padding:14px 26px; border-radius:999px; background:#F4EFE4; color:#2F3828; font-size:14px; font-weight:500;"><span style="width:8px; height:8px; border-radius:50%; background:#838E6E;"></span>Contame tu espacio</a>
      </div>
    </div>
  </section>

  <!-- SERVICIOS -->
  <section data-sec="servicios" style="padding:var(--section-pad) clamp(20px,5vw,72px);">
    <div style="margin-bottom:clamp(40px,5vw,64px);">
      <h2 style="margin:0; font-family:var(--serif); font-weight:400; font-size:var(--h1); line-height:.95; letter-spacing:-.02em;">Lo que <em>hacemos</em></h2>
    </div>
    <div style="display:grid; grid-template-columns:${mobile ? '1fr' : 'minmax(0,1fr) minmax(280px,380px)'}; gap:clamp(40px,6vw,96px); align-items:start;">
      ${mobile ? `<div id="cp-svc-imgs" style="position:relative; width:100%; aspect-ratio:4/5; max-height:50vh; border-radius:var(--radius); overflow:hidden; order:-1; margin-bottom:8px;">${servicesImgsHtml()}</div>` : ''}
      <div>
        ${servicesListHtml()}
      </div>
      ${mobile ? '' : `<div id="cp-svc-imgs" style="position:sticky; top:clamp(96px,12vh,160px); width:100%; aspect-ratio:3/4; max-height:480px; border-radius:var(--radius); overflow:hidden;">${servicesImgsHtml()}</div>`}
    </div>
  </section>

  <!-- ESPECIALIDADES -->
  <section data-sec="especialidades" style="background:var(--arena); padding:var(--section-pad) 0;">
    <div style="overflow:hidden;">
      <div class="cp-marquee-track" style="display:flex; width:max-content; gap:clamp(20px,3vw,32px); padding:0 clamp(20px,5vw,72px);">
        ${specialtiesHtml()}${specialtiesHtml()}
      </div>
    </div>
  </section>

  <!-- PROYECTOS -->
  <section data-sec="proyectos" style="position:relative; color:#F4EFE4; background:#626D50;">
    <div style="padding:var(--section-pad) 0;">
      <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:16px; padding:0 clamp(20px,5vw,72px); margin-bottom:clamp(32px,5vh,56px);">
        <div>
          <h2 style="font-family:var(--serif); font-weight:400; font-size:var(--h1); line-height:.95; letter-spacing:-.02em; margin:0;">Proyectos <em>destacados</em></h2>
        </div>
        ${mobile ? '' : `<div style="display:flex; align-items:center; gap:16px;">
          <span style="font-size:12px; font-weight:500; letter-spacing:.2em; text-transform:uppercase;">Deslizá para recorrer</span>
          <div style="display:flex; gap:8px;">
            <button id="cp-proj-prev" aria-label="Proyecto anterior" style="width:44px; height:44px; border-radius:50%; border:1px solid rgba(244,239,228,.4); display:flex; align-items:center; justify-content:center; font-size:16px;">←</button>
            <button id="cp-proj-next" aria-label="Proyecto siguiente" style="width:44px; height:44px; border-radius:50%; border:1px solid rgba(244,239,228,.4); display:flex; align-items:center; justify-content:center; font-size:16px;">→</button>
          </div>
        </div>`}
      </div>
      <div id="cp-proj-carousel" class="cp-no-scrollbar" style="overflow-x:auto; scroll-snap-type:x mandatory; -webkit-overflow-scrolling:touch; scroll-padding-left:clamp(20px,5vw,72px);">
        <div style="display:flex; width:max-content; gap:clamp(24px,4vw,64px); padding:0 clamp(20px,5vw,72px);">
          ${featuredHtml()}
        </div>
      </div>
    </div>
  </section>

  <!-- ANTES Y DESPUÉS -->
  <section data-sec="antes" style="background:var(--arena); padding:var(--section-pad) clamp(20px,5vw,72px);">
    <div data-reveal style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:20px; margin-bottom:36px;">
      <div>
        <h2 style="margin:0; font-family:var(--serif); font-weight:400; font-size:var(--h2); line-height:1.05;">Antes <em>y después</em></h2>
      </div>
      <div style="display:flex; gap:10px;">
        ${BA.map((c, i) => `<button data-ba-tab="${i}" style="padding:10px 20px; border-radius:999px; font-size:13px; font-weight:500; background:${baActive === i ? '#2F3828' : 'transparent'}; color:${baActive === i ? '#F4EFE4' : '#2F3828'}; border:1px solid ${baActive === i ? '#2F3828' : 'rgba(47,56,40,.35)'};">${esc(c.label)}</button>`).join('')}
      </div>
    </div>
    <div id="cp-ba-slider" role="slider" aria-label="Comparar antes y después" aria-valuenow="${Math.round(baPos)}" aria-valuemin="0" aria-valuemax="100" tabindex="0" style="position:relative; width:100%; aspect-ratio:16/10; max-height:640px; border-radius:var(--radius); overflow:hidden; touch-action:none; cursor:ew-resize;">
      <img src="${BA[baActive].after}" alt="Después: ${esc(BA[baActive].label)}" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover;">
      <div style="position:absolute; inset:0; clip-path:inset(0 ${100 - baPos}% 0 0);"><img src="${BA[baActive].before}" alt="Antes: ${esc(BA[baActive].label)}" style="position:absolute; inset:0; width:100%; height:100%; object-fit:cover;"></div>
      <span style="position:absolute; left:16px; top:16px; padding:6px 12px; border-radius:999px; background:rgba(47,56,40,.6); color:#F4EFE4; font-size:12px; letter-spacing:.14em; text-transform:uppercase;">Antes</span>
      <span style="position:absolute; right:16px; top:16px; padding:6px 12px; border-radius:999px; background:rgba(47,56,40,.6); color:#F4EFE4; font-size:12px; letter-spacing:.14em; text-transform:uppercase;">Después</span>
      <div style="position:absolute; top:0; bottom:0; left:${baPos}%; width:2px; background:#F4EFE4; transform:translateX(-1px);"></div>
      <div style="position:absolute; top:50%; left:${baPos}%; width:48px; height:48px; border-radius:50%; background:#2F3828; color:#F4EFE4; display:flex; align-items:center; justify-content:center; font-size:14px; transform:translate(-50%,-50%);">◂ ▸</div>
    </div>
    <div style="margin-top:28px;">
      <h3 style="margin:0 0 8px; font-family:var(--serif); font-weight:400; font-size:28px;">${esc(BA[baActive].label)}</h3>
      <p style="margin:0 0 10px; font-size:12px; font-weight:500; letter-spacing:.1em; text-transform:uppercase; opacity:.7;">${esc(BA[baActive].zona)} · ${BA[baActive].m2} m²</p>
      <p style="margin:0; max-width:60ch;">${esc(BA[baActive].note)}</p>
    </div>
  </section>

  <!-- ESPACIOS -->
  <section data-sec="espacios" style="padding:var(--section-pad) clamp(20px,5vw,72px);">
    <div data-reveal style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:20px; margin-bottom:40px;">
      <div>
        <h2 style="margin:0; font-family:var(--serif); font-weight:400; font-size:var(--h2); line-height:1.05;">Diseños <em>funcionales.</em></h2>
      </div>
      <p style="margin:0; max-width:34ch; font-size:14px; opacity:.75;">${mobile ? 'Tocá los puntos sobre cada foto.' : 'Pasá el cursor por cada espacio y elegí un punto.'} Las fichas son textos de ejemplo, provisorios.</p>
    </div>
    <div id="cp-tiles" style="display:grid; grid-template-columns:${mobile ? '1fr' : 'repeat(2,1fr)'}; gap:28px;">
      ${SPACES.map((t, i) => tileHtml(t, i, mobile)).join('')}
    </div>
  </section>

  <!-- METODO -->
  <section data-sec="metodo" id="cp-metodo" style="position:relative; height:270vh; background:#2F3828; color:#F4EFE4;">
    <div style="position:sticky; top:0; height:100vh; display:flex; flex-direction:column; justify-content:center; padding:0 clamp(20px,5vw,72px);">
      <div style="display:flex; align-items:center; gap:18px; padding-bottom:18px; margin-bottom:clamp(32px,5vw,56px); border-bottom:1px solid rgba(244,239,228,.2);">
        <span style="flex:1; height:1px; background:rgba(244,239,228,.25);"></span>
        <span style="font-size:12px; font-weight:500; letter-spacing:.2em; text-transform:uppercase;">Método</span>
      </div>
      <div style="display:grid; grid-template-columns:${mobile ? '1fr' : '1fr 1fr'}; gap:clamp(40px,6vw,80px); align-items:center;">
        <div>
          <h2 style="margin:0 0 16px; font-family:var(--serif); font-weight:400; font-size:var(--h2); line-height:1.08;">Trabajo <em>en el lugar.</em></h2>
          <p style="margin:0 0 40px; max-width:40ch; font-size:15px; opacity:.85;">Escucho e interpreto lo que necesita cada proyecto, y busco materiales, proveedores y opciones reales.</p>
          <div id="cp-steps-bar" style="display:flex; gap:12px; margin-bottom:36px;">${stepsBarHtml()}</div>
          <div style="position:relative; height:140px;">${stepsPanelHtml()}</div>
        </div>
        <div style="position:relative; aspect-ratio:${mobile ? '4/3' : '1/1'}; border:1px solid rgba(244,239,228,.25); border-radius:var(--radius); overflow:hidden;">
          <div id="cp-steps-art" style="position:absolute; inset:0;">${stepsArtHtml()}</div>
          <div style="position:absolute; left:20px; bottom:20px; font-size:12px; letter-spacing:.1em; text-transform:uppercase; opacity:.75;" id="cp-steps-stage">${esc(STEPS[step].stage)} · <span id="cp-steps-count">0${step + 1}/04</span></div>
        </div>
      </div>
    </div>
  </section>

  <!-- ASESORÍA VIRTUAL -->
  <!-- TODO: confirmar con Patricia el texto exacto de estos 3 pasos antes de publicar -->
  <section data-sec="virtual" style="padding:var(--section-pad) clamp(20px,5vw,72px); background:var(--arena);">
    <div data-reveal style="max-width:760px; margin-bottom:clamp(32px,4vw,44px);">
      <h2 style="margin:0 0 20px; font-family:var(--serif); font-weight:400; font-size:var(--h2); line-height:1.1;">¿Estás lejos? <em>Igual lo hacemos.</em></h2>
      <p style="margin:0; max-width:56ch;">Trabajo con clientes de todo el país por videollamada, sin necesidad de que estés en Buenos Aires.</p>
    </div>
    <div style="display:grid; grid-template-columns:${mobile ? '1fr' : 'repeat(3,1fr)'}; gap:clamp(20px,3vw,32px); margin-bottom:40px;">
      <div class="cp-virtual-card" style="background:#F4EFE4; border-radius:var(--radius); padding:clamp(24px,3vw,32px);"><span class="cp-virtual-num" style="display:flex; align-items:center; justify-content:center; width:40px; height:40px; border-radius:50%; background:rgba(47,56,40,.08); font-family:var(--serif); font-size:18px; margin-bottom:16px;">1</span><p style="margin:0; font-size:15px; line-height:1.55;">Me mandás fotos y medidas de tu espacio.</p></div>
      <div class="cp-virtual-card" style="background:#F4EFE4; border-radius:var(--radius); padding:clamp(24px,3vw,32px);"><span class="cp-virtual-num" style="display:flex; align-items:center; justify-content:center; width:40px; height:40px; border-radius:50%; background:rgba(47,56,40,.08); font-family:var(--serif); font-size:18px; margin-bottom:16px;">2</span><p style="margin:0; font-size:15px; line-height:1.55;">Hacemos una videollamada para que me cuentes qué necesitás.</p></div>
      <div class="cp-virtual-card" style="background:#F4EFE4; border-radius:var(--radius); padding:clamp(24px,3vw,32px);"><span class="cp-virtual-num" style="display:flex; align-items:center; justify-content:center; width:40px; height:40px; border-radius:50%; background:rgba(47,56,40,.08); font-family:var(--serif); font-size:18px; margin-bottom:16px;">3</span><p style="margin:0; font-size:15px; line-height:1.55;">Te mando la propuesta, con todo resuelto.</p></div>
    </div>
    <a href="${wa('Hola Patricia, vivo lejos y quiero una asesoría virtual.')}" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:10px; padding:14px 26px; border-radius:999px; background:#2F3828; color:#F4EFE4; font-size:14px; font-weight:500;">Quiero una asesoría virtual <span aria-hidden="true">→</span></a>
  </section>

  <!-- SOBRE MI -->
  <section data-sec="sobre" style="padding:var(--section-pad) clamp(20px,5vw,72px);">
    <div style="display:grid; grid-template-columns:${mobile ? '1fr' : 'minmax(0,320px) 1fr'}; gap:clamp(32px,5vw,64px); align-items:start;">
      <div data-reveal style="${mobile ? 'order:-1;' : ''} position:relative; aspect-ratio:4/5; border-radius:var(--radius); overflow:hidden; background:var(--arena); display:flex; align-items:center; justify-content:center;">
        <span style="font-size:12px; font-weight:500; letter-spacing:.14em; text-transform:uppercase; color:rgba(47,56,40,.5);">Foto de Patricia</span>
      </div>
      <div data-reveal style="transition-delay:.12s;">
        <h2 style="margin:0 0 24px; font-family:var(--serif); font-weight:400; font-size:var(--h2); line-height:1.1;">Soy Patricia. Me gusta empezar <em>con la cinta métrica en la mano.</em></h2>
        <p style="margin:0 0 18px; max-width:56ch;">Hace quince años que diseño casas, departamentos y locales. Antes de dibujar, voy al lugar: miro cómo entra la luz, cómo se mueve la gente, qué se puede conservar.</p>
        <p style="margin:0 0 28px; max-width:56ch;">Después busco materiales y proveedores que existan de verdad, con precios y plazos reales, y acompaño la obra hasta el último detalle.</p>
        <p style="margin:0; font-size:12px; font-weight:500; letter-spacing:.1em; text-transform:uppercase; opacity:.7;">Presencial en AMBA · Virtual en todo el país</p>
      </div>
    </div>
  </section>

  <!-- ARTEFACTOS -->
  <section data-sec="artefactos" style="background:var(--arena); padding:var(--section-pad) clamp(20px,5vw,72px);">
    <div data-reveal style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:20px; margin-bottom:40px;">
      <div>
        <h2 style="margin:0; font-family:var(--serif); font-weight:400; font-size:var(--h2); line-height:1.05;">Objetos para <em>decorar tu casa.</em></h2>
      </div>
      <p style="margin:0; max-width:36ch; font-size:14px; opacity:.75;">Piezas seleccionadas por Patricia, de venta directa. Consultá disponibilidad por WhatsApp.</p>
    </div>
    <div style="display:grid; grid-template-columns:${mobile ? 'repeat(2,1fr)' : 'repeat(4,1fr)'}; gap:clamp(16px,2vw,24px);">
      ${artefactosHtml()}
    </div>
  </section>

  <!-- INSTAGRAM -->
  <section data-sec="instagram" style="padding:var(--section-pad) 0;">
    <div data-reveal style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-end; gap:20px; padding:0 clamp(20px,5vw,72px); margin-bottom:32px;">
      <div>
        <h2 style="margin:0; font-family:var(--serif); font-weight:400; font-size:var(--h2); line-height:1.05;">En <em>Instagram.</em></h2>
      </div>
      <a href="https://instagram.com/casapatt.interiorismo" target="_blank" rel="noopener" style="font-size:14px; font-weight:500;">@casapatt.interiorismo →</a>
    </div>
    <div class="cp-no-scrollbar" style="overflow-x:auto; scroll-snap-type:x mandatory; -webkit-overflow-scrolling:touch; scroll-padding-left:clamp(20px,5vw,72px);">
      <div style="display:flex; width:max-content; gap:clamp(12px,1.6vw,18px); padding:0 clamp(20px,5vw,72px);">
        ${instagramHtml()}
      </div>
    </div>
  </section>

  <!-- CIERRE -->
  <section data-sec="cierre" style="padding:var(--section-pad) clamp(20px,5vw,72px);">
    <div style="display:grid; grid-template-columns:${mobile ? '1fr' : '1fr 1fr'}; gap:clamp(40px,6vw,88px); align-items:start;">
      <div data-reveal>
        <h2 style="margin:0 0 20px; font-family:var(--serif); font-weight:300; font-size:var(--h1); line-height:1;">Contame <em>tu espacio.</em></h2>
        <p style="margin:0 0 32px; max-width:42ch;">Elegí qué querés transformar y te armo el mensaje. Lo enviás por WhatsApp y te respondo yo, Patricia.</p>
        <p style="margin:0 0 14px; font-size:12px; font-weight:500; letter-spacing:.14em; text-transform:uppercase;">Tengo</p>
        <div id="cp-chips" style="display:flex; flex-wrap:wrap; gap:10px; margin-bottom:28px;">
          ${Object.keys(chips).map(k => `<button class="cp-chip" data-chip="${k}" aria-pressed="${chips[k]}" style="padding:10px 18px; border-radius:999px; border:1px solid ${chips[k] ? '#2F3828' : 'rgba(47,56,40,.3)'}; background:${chips[k] ? '#2F3828' : 'transparent'}; color:${chips[k] ? '#F4EFE4' : '#2F3828'}; font-size:14px;">${k}</button>`).join('')}
        </div>
        <p style="margin:0 0 14px; font-size:12px; font-weight:500; letter-spacing:.14em; text-transform:uppercase;">Necesito</p>
        <div id="cp-need" style="display:flex; flex-wrap:wrap; gap:10px;">
          ${NEED_OPTIONS.map(n => `<button class="cp-chip" data-need="${esc(n)}" aria-pressed="${need === n}" style="padding:10px 18px; border-radius:999px; border:1px solid ${need === n ? '#2F3828' : 'rgba(47,56,40,.3)'}; background:${need === n ? '#2F3828' : 'transparent'}; color:${need === n ? '#F4EFE4' : '#2F3828'}; font-size:14px;">${esc(n)}</button>`).join('')}
        </div>
      </div>
      <div data-reveal style="transition-delay:.12s; background:#2F3828; color:#F4EFE4; border-radius:var(--radius); padding:24px;">
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:18px; padding-bottom:16px; border-bottom:1px solid rgba(244,239,228,.15);">
          <span style="width:36px; height:36px; border-radius:50%; background:#838E6E; display:flex; align-items:center; justify-content:center; font-family:var(--serif); font-size:16px;">P</span>
          <div><p style="margin:0; font-size:14px; font-weight:500;">Patricia · Casa Patt</p><p style="margin:0; font-size:12px; opacity:.6;">Responde en el día</p></div>
        </div>
        <p style="margin:0 0 6px; font-size:12px; letter-spacing:.1em; text-transform:uppercase; opacity:.55;">Tu mensaje · vista previa</p>
        <div style="background:rgba(244,239,228,.08); border-radius:12px; padding:14px 16px; margin-bottom:8px;">
          <p id="cp-msg-preview" style="margin:0; font-size:14px; line-height:1.5;">${esc(chipsMsg())}</p>
        </div>
        <p style="margin:0 0 20px; font-size:12px; opacity:.5;">ahora ✓✓</p>
        <a id="cp-wa-send" href="${wa(chipsMsg())}" target="_blank" rel="noopener" style="display:flex; align-items:center; justify-content:center; gap:10px; width:100%; padding:14px; border-radius:999px; background:#F4EFE4; color:#2F3828; font-size:14px; font-weight:500;">Enviar por WhatsApp <span aria-hidden="true">→</span></a>
      </div>
    </div>
  </section>

  <!-- 09 FOOTER -->
  <footer style="background:#2F3828; color:#F4EFE4; padding:clamp(72px,10vw,120px) clamp(20px,5vw,72px) 40px;">
    <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr)); gap:32px; margin-bottom:clamp(60px,8vw,100px);">
      <div><p style="margin:0 0 14px; font-size:12px; letter-spacing:.14em; text-transform:uppercase; opacity:.6;">Proyectos</p><p style="margin:0;">Residencial · Comercial</p></div>
      <div><p style="margin:0 0 14px; font-size:12px; letter-spacing:.14em; text-transform:uppercase; opacity:.6;">Zona</p><p style="margin:0;">Buenos Aires, con proyectos en todo el país.<br>Asesoramiento presencial y virtual.</p></div>
      <div><p style="margin:0 0 14px; font-size:12px; letter-spacing:.14em; text-transform:uppercase; opacity:.6;">Instagram</p><p style="margin:0;"><a href="https://instagram.com/casapatt.interiorismo" target="_blank" rel="noopener" style="color:#F4EFE4;">@casapatt.interiorismo</a></p></div>
      <div><p style="margin:0 0 14px; font-size:12px; letter-spacing:.14em; text-transform:uppercase; opacity:.6;">Contacto</p><p style="margin:0 0 6px;"><a href="${wa('Hola Patricia, vi tu web y quiero contarte sobre mi espacio.')}" target="_blank" rel="noopener" style="color:#F4EFE4;">+54 9 11 5555-0123</a></p><p style="margin:0;"><a href="mailto:hola@casapatt.com.ar" style="color:#F4EFE4;">hola@casapatt.com.ar</a></p></div>
      <div><a href="${wa('Hola Patricia, vi tu web y quiero contarte sobre mi espacio.')}" target="_blank" rel="noopener" style="display:inline-flex; align-items:center; gap:10px; padding:14px 26px; border-radius:999px; background:#F4EFE4; color:#2F3828; font-size:14px; font-weight:500;"><span style="width:8px; height:8px; border-radius:50%; background:#838E6E;"></span>Contame tu espacio</a></div>
    </div>
    <h2 style="margin:0 0 32px; font-family:var(--serif); font-weight:300; font-size:clamp(48px,10vw,160px); line-height:.9;">CASA PATT</h2>
    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:12px; padding-top:20px; border-top:1px solid rgba(244,239,228,.15); font-size:12px; opacity:.6;">
      <span>© 2026 Casa Patt Interiorismo</span>
      <span>Fotos: proyectos propios de Casa Patt</span>
    </div>
  </footer>
</main>
${serviciosScreenHtml()}
${proyectosScreenHtml()}
${projectModalHtml()}`;
  }

  /* ===== full-screen page transition ("Casa Patt" curtain) ===== */
  let transitioning = false;
  function pageTransition(action) {
    if (reduce || transitioning) { action(); return; }
    const overlay = document.getElementById('cp-transition');
    if (!overlay) { action(); return; }
    transitioning = true;
    overlay.style.pointerEvents = 'auto';
    overlay.style.transformOrigin = 'bottom';
    overlay.style.transform = 'scaleY(1)';
    const onCoverEnd = (e) => {
      if (e.propertyName !== 'transform') return;
      overlay.removeEventListener('transitionend', onCoverEnd);
      action();
      setTimeout(() => {
        overlay.style.transformOrigin = 'top';
        overlay.style.transform = 'scaleY(0)';
        const onLeaveEnd = (e2) => {
          if (e2.propertyName !== 'transform') return;
          overlay.removeEventListener('transitionend', onLeaveEnd);
          overlay.style.pointerEvents = 'none';
          transitioning = false;
        };
        overlay.addEventListener('transitionend', onLeaveEnd);
      }, 300);
    };
    overlay.addEventListener('transitionend', onCoverEnd);
  }

  /* ===================== RENDER / WIRE ===================== */
  const root = document.getElementById('app');
  function render() {
    root.innerHTML = page();
    wire();
    requestAnimationFrame(() => {
      const vid = document.getElementById('cp-hero-vid');
      if (vid) { vid.style.width = '100%'; vid.style.height = '100vh'; vid.style.borderRadius = '0'; vid.style.left = '0'; vid.style.top = '0'; vid.style.transform = 'none'; }
      if (!introPlaying) {
        const fireTxt = () => { const t = document.getElementById('cp-hero-txt'); if (t) { t.style.opacity = '1'; t.style.transform = 'none'; } };
        if (reduce) fireTxt(); else setTimeout(fireTxt, 900);
      }
    });
  }

  function runIntro() {
    const intro = document.getElementById('cp-intro');
    if (!intro) return;
    document.body.style.overflow = 'hidden';
    let finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      window.removeEventListener('click', skipNow, true);
      window.removeEventListener('touchstart', skipNow, true);
      window.removeEventListener('wheel', skipNow, true);
      window.removeEventListener('keydown', skipNow, true);
      document.body.style.overflow = '';
      if (intro.parentNode) intro.parentNode.removeChild(intro);
      const t = document.getElementById('cp-hero-txt');
      if (t) { t.style.opacity = '1'; t.style.transform = 'none'; }
    }
    function skipNow(e) {
      if (e && e.type === 'keydown' && e.key !== 'Escape') return;
      finish();
    }
    window.addEventListener('click', skipNow, true);
    window.addEventListener('touchstart', skipNow, true);
    window.addEventListener('wheel', skipNow, true);
    window.addEventListener('keydown', skipNow, true);

    requestAnimationFrame(() => intro.classList.add('cp-intro-draw'));
    setTimeout(() => { if (!finished) intro.classList.add('cp-intro-light'); }, 2000);

    const video = document.querySelector('#cp-hero-vid video');
    const videoReady = new Promise((res) => {
      if (!video || video.readyState >= 3) return res();
      video.addEventListener('canplay', res, { once: true });
    });
    const fontsReady = (document.fonts && document.fonts.ready) ? document.fonts.ready : Promise.resolve();
    const gate = Promise.race([
      Promise.all([videoReady, fontsReady]),
      new Promise((res) => setTimeout(res, 4000))
    ]);
    const minSequence = new Promise((res) => setTimeout(res, 2500));
    let gateResolved = false;
    gate.then(() => { gateResolved = true; });
    setTimeout(() => { if (!gateResolved && !finished) intro.classList.add('cp-intro-waiting'); }, 2500);
    Promise.all([gate, minSequence]).then(() => {
      if (finished) return;
      intro.classList.remove('cp-intro-waiting');
      requestAnimationFrame(() => intro.classList.add('cp-intro-grow'));
      setTimeout(finish, 1100);
    });
  }

  function updateFicha() {
    root.querySelectorAll('.cp-pin').forEach(btn => {
      const ti = +btn.getAttribute('data-tile'), pi = +btn.getAttribute('data-pin');
      const open = activeTile === ti && activePin === pi;
      const dot = btn.querySelector('.cp-pin-dot');
      if (dot) dot.style.background = open ? '#2F3828' : '#838E6E';
    });
    root.querySelectorAll('[data-ficha-slot]').forEach(slot => {
      const ti = +slot.getAttribute('data-ficha-slot');
      slot.innerHTML = fichaHtml(SPACES[ti], ti);
    });
    wireFicha();
  }
  function wireFicha() {
    root.querySelectorAll('[data-close-ficha]').forEach(btn => btn.addEventListener('click', () => { activeTile = null; activePin = null; updateFicha(); }));
    if (mobile && activeTile !== null) {
      const openTileBox = root.querySelector(`[data-tile-box="${activeTile}"]`);
      if (openTileBox) {
        const tileIo = new IntersectionObserver((entries) => {
          entries.forEach(entry => { if (!entry.isIntersecting) { activeTile = null; activePin = null; updateFicha(); tileIo.disconnect(); } });
        }, { threshold: 0 });
        tileIo.observe(openTileBox);
      }
    }
  }

  function wire() {
    root.querySelectorAll('[data-tile-box]').forEach(box => {
      const ti = +box.getAttribute('data-tile-box');
      if (!mobile) {
        box.addEventListener('mouseenter', () => { box.querySelector('img').style.filter = 'brightness(.85)'; });
        box.addEventListener('mouseleave', () => {
          box.querySelector('img').style.filter = 'none';
          if (activeTile === ti) { activeTile = null; activePin = null; updateFicha(); }
        });
      }
    });
    root.querySelectorAll('.cp-pin').forEach(btn => {
      const ti = +btn.getAttribute('data-tile'), pi = +btn.getAttribute('data-pin');
      if (!mobile) {
        btn.addEventListener('mouseenter', () => {
          if (activeTile === ti && activePin === pi) return;
          activeTile = ti; activePin = pi; updateFicha();
        });
        btn.addEventListener('mouseleave', () => {
          if (activeTile === ti && activePin === pi) { activeTile = null; activePin = null; updateFicha(); }
        });
      } else {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (activeTile === ti && activePin === pi) { activeTile = null; activePin = null; } else { activeTile = ti; activePin = pi; }
          updateFicha();
        });
      }
    });
    wireFicha();

    root.querySelectorAll('.cp-svc-toggle').forEach(btn => btn.addEventListener('click', () => {
      svcHome = +btn.getAttribute('data-i');
      render();
    }));

    root.querySelectorAll('[data-ba-tab]').forEach(btn => btn.addEventListener('click', () => { baActive = +btn.getAttribute('data-ba-tab'); baPos = 50; render(); setupBaAutoplay(); }));
    setupBaDrag();
    setupBaAutoplay();

    root.querySelectorAll('[data-step]').forEach(btn => btn.addEventListener('click', () => { step = +btn.getAttribute('data-step'); updateSteps(); }));

    root.querySelectorAll('[data-chip]').forEach(btn => btn.addEventListener('click', () => {
      chips[btn.getAttribute('data-chip')] = !chips[btn.getAttribute('data-chip')];
      updateContactoUI();
    }));
    root.querySelectorAll('[data-need]').forEach(btn => btn.addEventListener('click', () => {
      const v = btn.getAttribute('data-need');
      need = need === v ? null : v;
      updateContactoUI();
    }));

    const logo = document.getElementById('cp-logo');
    if (logo) logo.addEventListener('click', () => {
      openScreen = null; openProject = null;
      pageTransition(() => window.scrollTo({ top: 0, behavior: 'auto' }));
      if (location.pathname !== '/') history.pushState({ scrollY: 0 }, '', '/');
    });

    function goToNav(sec) {
      if (sec === 'servicios' || sec === 'proyectos') { openFullScreen(sec); return; }
      openScreen = null;
      const target = root.querySelector(`[data-sec="${sec}"]`);
      if (!target) return;
      pageTransition(() => target.scrollIntoView({ behavior: 'auto', block: 'start' }));
    }
    root.querySelectorAll('.cp-navlink').forEach(btn => btn.addEventListener('click', () => goToNav(btn.getAttribute('data-nav'))));
    root.querySelectorAll('.cp-navlink-m').forEach(btn => btn.addEventListener('click', () => {
      closeMenu();
      setTimeout(() => goToNav(btn.getAttribute('data-nav')), 10);
    }));

    const menuOpenBtn = document.getElementById('cp-menu-open');
    const menuCloseBtn = document.getElementById('cp-menu-close');
    if (menuOpenBtn) menuOpenBtn.addEventListener('click', openMenu);
    if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenu);

    root.querySelectorAll('[data-project-card]').forEach(card => card.addEventListener('click', () => {
      if (openScreen !== 'proyectos') savedScrollY = window.scrollY;
      openProject = +card.getAttribute('data-project-card');
      projectImg = 0;
      projectScrollTop = 0;
      render();
      history.pushState({ scrollY: savedScrollY }, '', '/proyectos/' + PROJECTS[openProject].slug);
    }));
    root.querySelectorAll('[data-project-img]').forEach(btn => btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = +btn.getAttribute('data-project-img');
      if (idx === projectImg) return;
      const p = PROJECTS[openProject];
      const imgs = p.imgs && p.imgs.length ? p.imgs : [p.img];
      const nextSrc = imgs[Math.min(idx, imgs.length - 1)];
      const hero = document.getElementById('cp-project-hero-img');
      root.querySelectorAll('[data-project-img]').forEach(b => {
        const on = +b.getAttribute('data-project-img') === idx;
        b.style.opacity = on ? '1' : '.55';
        b.style.outline = on ? '2px solid #2F3828' : 'none';
      });
      projectImg = idx;
      if (!hero || reduce) { if (hero) hero.src = nextSrc; return; }
      hero.style.opacity = '0';
      setTimeout(() => {
        hero.src = nextSrc;
        hero.style.opacity = '1';
      }, 220);
    }));
    root.querySelectorAll('[data-close-project]').forEach(el => el.addEventListener('click', () => {
      openProject = null; projectScrollTop = 0;
      render();
      if (openScreen === 'proyectos') history.pushState({ scrollY: screenScrollTop }, '', '/proyectos');
      else { history.pushState({ scrollY: savedScrollY }, '', '/'); window.scrollTo({ top: savedScrollY, behavior: 'auto' }); }
    }));

    root.querySelectorAll('[data-view-all-projects]').forEach(btn => btn.addEventListener('click', () => openFullScreen('proyectos')));
    root.querySelectorAll('[data-close-screen]').forEach(btn => btn.addEventListener('click', () => {
      openScreen = null;
      render();
      window.scrollTo({ top: savedScrollY, behavior: 'auto' });
      history.pushState({ scrollY: savedScrollY }, '', '/');
    }));

    const projectScreenEl = document.getElementById('cp-project-screen');
    if (projectScreenEl) {
      projectScreenEl.scrollTop = projectScrollTop;
      projectScreenEl.addEventListener('scroll', () => { projectScrollTop = projectScreenEl.scrollTop; });
      setupRecorrido(projectScreenEl);
    }

    const screenEl = document.getElementById('cp-screen-servicios') || document.getElementById('cp-screen-proyectos');
    if (screenEl) {
      screenEl.scrollTop = screenScrollTop;
      screenEl.addEventListener('scroll', () => { screenScrollTop = screenEl.scrollTop; });
    }

    const carousel = document.getElementById('cp-proj-carousel');
    const prevBtn = document.getElementById('cp-proj-prev');
    const nextBtn = document.getElementById('cp-proj-next');
    if (carousel && prevBtn && nextBtn) {
      const updateArrows = () => {
        const max = carousel.scrollWidth - carousel.clientWidth - 1;
        const atStart = carousel.scrollLeft <= 0, atEnd = carousel.scrollLeft >= max;
        prevBtn.disabled = atStart; nextBtn.disabled = atEnd;
        prevBtn.style.opacity = atStart ? '.3' : '1'; nextBtn.style.opacity = atEnd ? '.3' : '1';
        prevBtn.style.cursor = atStart ? 'default' : 'pointer'; nextBtn.style.cursor = atEnd ? 'default' : 'pointer';
      };
      const cardStep = () => { const card = carousel.querySelector('[data-project-card],[data-view-all-projects]'); return card ? card.getBoundingClientRect().width + 24 : 300; };
      prevBtn.addEventListener('click', () => carousel.scrollBy({ left: -cardStep(), behavior: reduce ? 'auto' : 'smooth' }));
      nextBtn.addEventListener('click', () => carousel.scrollBy({ left: cardStep(), behavior: reduce ? 'auto' : 'smooth' }));
      carousel.addEventListener('scroll', updateArrows, { passive: true });
      updateArrows();
    }

    setupReveal();
  }

  /* ===== recorrido: scroll-driven horizontal pan (skipped under prefers-reduced-motion) ===== */
  function setupRecorrido(scrollEl) {
    if (reduce) return;
    const wrap = document.getElementById('cp-recorrido-wrap');
    const strip = document.getElementById('cp-recorrido-strip');
    if (!wrap || !strip) return;
    const update = () => {
      const r = wrap.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const progress = total > 0 ? Math.max(0, Math.min(1, -r.top / total)) : 0;
      strip.style.transform = `translateX(-${progress * (2 / 3) * 100}%)`;
    };
    scrollEl.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ===== before/after drag + autoplay ===== */
  function setupBaDrag() {
    const el = document.getElementById('cp-ba-slider');
    if (!el) return;
    const setFromClientX = (clientX) => {
      const r = el.getBoundingClientRect();
      baPos = Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100));
      el.style.setProperty('--x', baPos + '%');
      const clip = el.children[1]; if (clip) clip.style.clipPath = `inset(0 ${100 - baPos}% 0 0)`;
      const line = el.children[4]; if (line) line.style.left = baPos + '%';
      const handle = el.children[5]; if (handle) handle.style.left = baPos + '%';
    };
    el.addEventListener('pointerdown', (e) => { baDragging = true; if (baRaf) cancelAnimationFrame(baRaf); el.setPointerCapture(e.pointerId); setFromClientX(e.clientX); });
    el.addEventListener('pointermove', (e) => { if (baDragging) setFromClientX(e.clientX); });
    el.addEventListener('pointerup', () => { baDragging = false; });
    el.addEventListener('pointercancel', () => { baDragging = false; });
    el.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { baPos = Math.max(0, baPos - 5); render(); } if (e.key === 'ArrowRight') { baPos = Math.min(100, baPos + 5); render(); } });
  }
  function setupBaAutoplay() {
    if (reduce) return;
    const el = document.getElementById('cp-ba-slider');
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { sweep(); io.disconnect(); }
      });
    }, { threshold: .5 });
    io.observe(el);
    function sweep() {
      const seq = [50, 80, 24, 50], dur = 3200, start = performance.now();
      function tick(now) {
        if (baDragging) return;
        const t = Math.min(1, (now - start) / dur);
        const seg = Math.min(2, Math.floor(t * 3));
        const segT = Math.min(1, (t * 3) - seg);
        const ease = segT < .5 ? 2 * segT * segT : 1 - Math.pow(-2 * segT + 2, 2) / 2;
        baPos = seq[seg] + (seq[seg + 1] - seq[seg]) * ease;
        const clip = el.children[1]; if (clip) clip.style.clipPath = `inset(0 ${100 - baPos}% 0 0)`;
        const line = el.children[4]; if (line) line.style.left = baPos + '%';
        const handle = el.children[5]; if (handle) handle.style.left = baPos + '%';
        if (t < 1) baRaf = requestAnimationFrame(tick); else render();
      }
      baRaf = requestAnimationFrame(tick);
    }
  }

  function updateSteps() {
    document.querySelectorAll('[data-step]').forEach((btn, i) => { btn.style.borderTopColor = i <= step ? '#F4EFE4' : 'rgba(244,239,228,.3)'; btn.querySelector('span').style.opacity = i === step ? 1 : .55; });
    const panels = document.querySelectorAll('#cp-steps-bar').length ? document.querySelectorAll('section[data-sec="metodo"] > div > div > div:nth-child(2) > div > div') : [];
    render();
  }

  function setupReveal() {
    const els = root.querySelectorAll('[data-reveal]');
    if (reduce) { els.forEach(el => el.setAttribute('data-reveal', 'on')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.setAttribute('data-reveal', 'on'); io.unobserve(entry.target); } });
    }, { threshold: .15 });
    els.forEach(el => io.observe(el));
  }
  /* ===== scroll-driven: frase reveal + metodo progress + active section + fab ===== */
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      // frase word reveal
      const frase = document.getElementById('cp-frase');
      if (frase) {
        const r = frase.getBoundingClientRect();
        const total = r.height + window.innerHeight * .6;
        const progressed = Math.max(0, Math.min(1, (window.innerHeight * .8 - r.top) / total));
        const words = frase.querySelectorAll('[data-fw]');
        const n = words.length;
        words.forEach((w, i) => { w.style.opacity = i / n < progressed ? '1' : '.16'; });
      }
      // metodo pinned progress
      const metodo = document.getElementById('cp-metodo');
      if (metodo) {
        const r = metodo.getBoundingClientRect();
        const mp = Math.max(0, Math.min(.999, -r.top / (r.height - window.innerHeight)));
        const ns = Math.min(3, Math.floor(mp * 4));
        if (ns !== step && r.top < window.innerHeight && r.bottom > 0) { step = ns; updateStepsLite(); }
      }
      // active section + fab
      const sections = document.querySelectorAll('[data-sec]');
      let current = activeSection;
      sections.forEach(s => { const r = s.getBoundingClientRect(); if (r.top < window.innerHeight * .5 && r.bottom > window.innerHeight * .5) current = s.getAttribute('data-sec'); });
      if (current !== activeSection) {
        activeSection = current;
        const fab = document.getElementById('cp-fab'), label = document.getElementById('cp-fab-label');
        if (fab && label) {
          const hide = activeSection === 'hero' || activeSection === 'cierre';
          fab.style.opacity = hide ? '0' : '1';
          fab.style.transform = hide ? 'translateY(20px)' : 'translateY(0)';
          fab.style.pointerEvents = hide ? 'none' : 'auto';
          label.style.opacity = '0';
          setTimeout(() => { label.textContent = fabLabelFor(activeSection); label.style.opacity = '1'; fab.setAttribute('href', wa(fabMsgFor(activeSection))); }, 180);
        }
        const key = navKey(activeSection);
        const isHero = activeSection === 'hero';
        const header = document.getElementById('cp-header');
        if (header) {
          header.style.background = isHero ? 'transparent' : 'rgba(244,239,228,.82)';
          header.style.backdropFilter = isHero ? 'none' : 'blur(14px)';
          header.style.webkitBackdropFilter = isHero ? 'none' : 'blur(14px)';
          header.style.borderBottomColor = isHero ? 'transparent' : 'rgba(47,56,40,.1)';
        }
        const headerLogo = document.getElementById('cp-logo');
        if (headerLogo) { headerLogo.style.color = isHero ? '#F4EFE4' : '#2F3828'; headerLogo.style.textShadow = isHero ? '0 1px 10px rgba(0,0,0,.4)' : 'none'; }
        document.querySelectorAll('.cp-burger-line').forEach(l => { l.style.background = isHero ? '#F4EFE4' : '#2F3828'; });
        document.querySelectorAll('.cp-navlink').forEach(btn => {
          const match = btn.getAttribute('data-nav') === key;
          btn.style.color = isHero ? 'rgba(244,239,228,.9)' : (match ? '#2F3828' : 'rgba(47,56,40,.75)');
          btn.style.fontWeight = match ? '600' : '500';
          btn.style.textShadow = isHero ? '0 1px 8px rgba(0,0,0,.4)' : 'none';
        });
      }
    });
  }
  function updateContactoUI() {
    root.querySelectorAll('[data-chip]').forEach(btn => {
      const on = !!chips[btn.getAttribute('data-chip')];
      btn.setAttribute('aria-pressed', on);
      btn.style.borderColor = on ? '#2F3828' : 'rgba(47,56,40,.3)';
      btn.style.background = on ? '#2F3828' : 'transparent';
      btn.style.color = on ? '#F4EFE4' : '#2F3828';
    });
    root.querySelectorAll('[data-need]').forEach(btn => {
      const on = need === btn.getAttribute('data-need');
      btn.setAttribute('aria-pressed', on);
      btn.style.borderColor = on ? '#2F3828' : 'rgba(47,56,40,.3)';
      btn.style.background = on ? '#2F3828' : 'transparent';
      btn.style.color = on ? '#F4EFE4' : '#2F3828';
    });
    const preview = document.getElementById('cp-msg-preview');
    if (preview) preview.textContent = chipsMsg();
    const send = document.getElementById('cp-wa-send');
    if (send) send.setAttribute('href', wa(chipsMsg()));
  }

  function updateStepsLite() {
    document.querySelectorAll('[data-step]').forEach((btn, i) => { btn.style.borderTopColor = i <= step ? '#F4EFE4' : 'rgba(244,239,228,.3)'; const s = btn.querySelector('span'); if (s) s.style.opacity = i === step ? 1 : .55; });
    const stage = document.getElementById('cp-steps-stage'), count = document.getElementById('cp-steps-count');
    if (stage) stage.innerHTML = esc(STEPS[step].stage) + ' · <span id="cp-steps-count">0' + (step + 1) + '/04</span>';
    document.querySelectorAll('section[data-sec="metodo"] #cp-steps-art > div').forEach((d, i) => { d.style.opacity = step === i ? '1' : '0'; });
    const panelWrap = document.querySelector('section[data-sec="metodo"] div[style*="height:140px"]');
    if (panelWrap) panelWrap.innerHTML = stepsPanelHtml();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const nowMobile = window.innerWidth < 760;
      if (nowMobile !== mobile) { mobile = nowMobile; render(); }
    }, 200);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (menuOpen) { closeMenu(); }
    else if (activeTile !== null) { activeTile = null; activePin = null; updateFicha(); }
    else if (openProject !== null) {
      openProject = null; render();
      if (openScreen === 'proyectos') history.pushState({ scrollY: screenScrollTop }, '', '/proyectos');
      else { history.pushState({ scrollY: savedScrollY }, '', '/'); window.scrollTo({ top: savedScrollY, behavior: 'auto' }); }
    }
    else if (openScreen !== null) {
      openScreen = null; render();
      window.scrollTo({ top: savedScrollY, behavior: 'auto' });
      history.pushState({ scrollY: savedScrollY }, '', '/');
    }
  });

  window.addEventListener('popstate', (e) => {
    const sY = e.state && typeof e.state.scrollY === 'number' ? e.state.scrollY : 0;
    syncFromLocation(sY);
  });

  syncFromLocation();
  if (introPlaying) runIntro();
})();
