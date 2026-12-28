export const config = { matcher: '/proyectos/:slug' };

const SITE = 'https://casa-patt.vercel.app';

const META = {
  'casa-lucia': {
    title: 'Casa Lucía · Casa Patt',
    description: 'Casa chorizo de 1930 en Palermo, reformada por Casa Patt: circulación abierta al patio y pisos de pinotea recuperados.',
    image: SITE + '/images/proyectos/casa-lucia.jpg'
  },
  'depto-colegiales': {
    title: 'Depto Colegiales · Casa Patt',
    description: 'Departamento de 68 m² en Colegiales: cocina y living integrados con una isla que también es escritorio.',
    image: SITE + '/images/proyectos/depto-colegiales.webp'
  },
  'ph-villa-crespo': {
    title: 'PH Villa Crespo · Casa Patt',
    description: 'PH en Villa Crespo resuelto sin obra en cuatro semanas: paleta unificada y tres alturas de iluminación.',
    image: SITE + '/images/proyectos/ph-villa-crespo.jpg'
  },
  'local-comercial': {
    title: 'Local Comercial · Casa Patt',
    description: 'Local comercial en CABA abierto a la calle, con estanterías de paraíso macizo y estructura en metal pintado.',
    image: SITE + '/images/proyectos/local-comercial.jpg'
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
