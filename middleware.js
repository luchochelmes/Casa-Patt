export const config = { matcher: '/proyectos/:slug' };

const SITE = 'https://casa-patt.vercel.app';

const META = {
  'casa-residencial': {
    title: 'Casa Residencial · Casa Patt',
    description: 'Casa de dos plantas en CABA con livings vidriados al jardín y una paleta cálida en madera y cuero.',
    image: SITE + '/images/proyectos/casa-residencial/01.jpg'
  },
  'edificio-sdr': {
    title: 'Edificio SDR · Casa Patt',
    description: 'Edificio boutique de hormigón visto, con fachada nocturna en madera y luz cálida.',
    image: SITE + '/images/proyectos/edificio-sdr/01.jpg'
  },
  'deptos-lumiere': {
    title: 'Deptos Lumiere · Casa Patt',
    description: 'Departamento en altura con rooftop panorámico y baños terminados en mármol.',
    image: SITE + '/images/proyectos/deptos-lumiere/01.jpg'
  },
  'depto-armani': {
    title: 'Depto Armani · Casa Patt',
    description: 'Departamento para alquiler temporario con gimnasio propio y balcón con vista al atardecer.',
    image: SITE + '/images/proyectos/depto-armani/01.jpg'
  },
  'oficinas-container': {
    title: 'Oficinas Container · Casa Patt',
    description: 'Oficinas sobre contenedores con carpintería a medida y puestos de trabajo en línea.',
    image: SITE + '/images/proyectos/oficinas-container/01.jpg'
  },
  'sum-industrial': {
    title: 'SUM Industrial · Casa Patt',
    description: 'Salón de usos múltiples de estética industrial, con techo de policarbonato y mesa larga de madera.',
    image: SITE + '/images/proyectos/sum-industrial/01.jpg'
  }
};

function escAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export default async function middleware(request) {
  const url = new URL(request.url);
  const slug = url.pathname.split('/').filter(Boolean).pop();
  const meta = META[slug];

  const res = await fetch(new URL('/index.html', url.origin));
  let html = await res.text();

  if (meta) {
    const title = escAttr(meta.title);
    const description = escAttr(meta.description);
    const image = escAttr(meta.image);
    const pageUrl = escAttr(url.origin + '/proyectos/' + slug);
    html = html
      .replace(/<title>.*?<\/title>/s, `<title>${title}</title>`)
      .replace(/<meta name="description" content=".*?">/s, `<meta name="description" content="${description}">`)
      .replace(/<meta property="og:title" content=".*?">/s, `<meta property="og:title" content="${title}">`)
      .replace(/<meta property="og:description" content=".*?">/s, `<meta property="og:description" content="${description}">`)
      .replace(/<meta property="og:image" content=".*?">/s, `<meta property="og:image" content="${image}">`)
      .replace(/<meta property="og:url" content=".*?">/s, `<meta property="og:url" content="${pageUrl}">`);
  }

  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8' } });
}
