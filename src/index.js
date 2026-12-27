// Serves the game only under /<KEY>/, so the address can't be guessed. No login: anyone with the link can play.
// KEY is a Worker secret. Without it, everything is a 404. The page and photos are packed into the Worker.
import page from '../public/index.html';
import child_a from '../public/img/child-a.jpg';
import child_b from '../public/img/child-b.jpg';
import child_c from '../public/img/child-c.jpg';
import child_d from '../public/img/child-d.jpg';
import closed from '../public/img/closed.jpg';
import empty0 from '../public/img/empty0.jpg';
import empty1 from '../public/img/empty1.jpg';
import empty10 from '../public/img/empty10.jpg';
import empty11 from '../public/img/empty11.jpg';
import empty12 from '../public/img/empty12.jpg';
import empty13 from '../public/img/empty13.jpg';
import empty14 from '../public/img/empty14.jpg';
import empty15 from '../public/img/empty15.jpg';
import empty16 from '../public/img/empty16.jpg';
import empty17 from '../public/img/empty17.jpg';
import empty2 from '../public/img/empty2.jpg';
import empty3 from '../public/img/empty3.jpg';
import empty4 from '../public/img/empty4.jpg';
import empty5 from '../public/img/empty5.jpg';
import empty6 from '../public/img/empty6.jpg';
import empty7 from '../public/img/empty7.jpg';
import empty9 from '../public/img/empty9.jpg';

const FILES = {
  '/': [page, 'text/html; charset=utf-8'],
  '/img/child-a.jpg': [child_a, 'image/jpeg'],
  '/img/child-b.jpg': [child_b, 'image/jpeg'],
  '/img/child-c.jpg': [child_c, 'image/jpeg'],
  '/img/child-d.jpg': [child_d, 'image/jpeg'],
  '/img/closed.jpg': [closed, 'image/jpeg'],
  '/img/empty0.jpg': [empty0, 'image/jpeg'],
  '/img/empty1.jpg': [empty1, 'image/jpeg'],
  '/img/empty10.jpg': [empty10, 'image/jpeg'],
  '/img/empty11.jpg': [empty11, 'image/jpeg'],
  '/img/empty12.jpg': [empty12, 'image/jpeg'],
  '/img/empty13.jpg': [empty13, 'image/jpeg'],
  '/img/empty14.jpg': [empty14, 'image/jpeg'],
  '/img/empty15.jpg': [empty15, 'image/jpeg'],
  '/img/empty16.jpg': [empty16, 'image/jpeg'],
  '/img/empty17.jpg': [empty17, 'image/jpeg'],
  '/img/empty2.jpg': [empty2, 'image/jpeg'],
  '/img/empty3.jpg': [empty3, 'image/jpeg'],
  '/img/empty4.jpg': [empty4, 'image/jpeg'],
  '/img/empty5.jpg': [empty5, 'image/jpeg'],
  '/img/empty6.jpg': [empty6, 'image/jpeg'],
  '/img/empty7.jpg': [empty7, 'image/jpeg'],
  '/img/empty9.jpg': [empty9, 'image/jpeg'],
};

const headers = {
  'X-Robots-Tag': 'noindex, nofollow, noimageindex',
  'Referrer-Policy': 'no-referrer',
  'X-Content-Type-Options': 'nosniff'
};
const notFound = () => new Response('Not found', { status: 404, headers });

export default {
  fetch(request, env) {
    if (!env.KEY) return notFound();
    const { pathname, origin } = new URL(request.url), base = '/' + env.KEY;
    if (pathname === base) return Response.redirect(origin + base + '/', 302);
    const file = pathname.startsWith(base + '/') && FILES[pathname.slice(base.length)];
    if (!file) return notFound();
    const cache = file[1] === 'image/jpeg' ? 'private, max-age=86400' : 'no-cache';
    return new Response(file[0], { headers: { ...headers, 'Content-Type': file[1], 'Cache-Control': cache } });
  }
};
