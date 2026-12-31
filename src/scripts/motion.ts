// Motion for zjzh.me. The page is complete without this file.
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => [...el.querySelectorAll<T>(s)];

/* menu on small screens */
const nav = document.querySelector<HTMLElement>('.top nav')!;
const menu = document.querySelector<HTMLButtonElement>('.menu')!;
{
  const set = (open: boolean) => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); };
  menu.addEventListener('click', () => set(!nav.classList.contains('open')));
  nav.addEventListener('click', e => { if ((e.target as Element).closest('a')) set(false); });
  addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); menu.focus(); }
  });
}

/* the section marker slides along the nav */
const spied = $$<HTMLAnchorElement>('a[href^="#"]', nav).flatMap(a => {
  const section = document.querySelector(a.hash);
  return section ? [[a, section] as const] : [];
});
if (spied.length) {
  const mark = nav.appendChild(Object.assign(document.createElement('span'), { className: 'mark' }));
  nav.classList.add('tracked');
  let current: HTMLAnchorElement | undefined;
  const spy = () => {
    const atEnd = innerHeight + scrollY >= root.scrollHeight - 4;
    const hit = atEnd ? spied.at(-1) : spied.findLast(([, s]) => s.getBoundingClientRect().top < innerHeight * .4);
    const a = hit?.[0];
    if (a === current) return;
    current?.removeAttribute('aria-current');
    current = a;
    place();
  };
  const place = () => {
    mark.style.opacity = current ? '1' : '0';
    if (!current) return;
    current.setAttribute('aria-current', 'true');
    mark.style.transform = `translateX(${current.offsetLeft}px) scaleX(${current.offsetWidth / 100}) skewX(-14deg)`;
  };
  addEventListener('scroll', spy, { passive: true });
  addEventListener('resize', place);
  document.fonts?.ready.then(place);
  spy();
}

/* reveal on scroll: only what is still below the fold is hidden first,
   and anything scrolled past, however fast, counts as seen */
if (!calm.matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '99999px 0px -8% 0px' });
  $$('[data-rv]').forEach(el => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('rv');
    if (el.dataset.rv) el.classList.add(`rv-${el.dataset.rv}`);
    io.observe(el);
  });
}

/* stage: layers follow the pointer (8px at most) and slide apart along the tilt on scroll */
const stage = document.querySelector<HTMLElement>('.stage');
if (stage) {
  const layers = $$<SVGGElement>('[data-depth]', stage);
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let tx = 0, ty = 0, x = 0, y = 0, s = 0, raf = 0, visible = true;
  const frame = () => {
    raf = 0;
    const ts = Math.min(1, scrollY / stage.offsetHeight);
    x += (tx - x) * .07; y += (ty - y) * .07; s += (ts - s) * .18;
    for (const el of layers) {
      const d = Number(el.dataset.depth), slide = +(el.dataset.slide || 0);
      el.style.transform = `translate(${(x * d + s * slide).toFixed(2)}px,${(y * d).toFixed(2)}px)`;
    }
    if (Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(ts - s) > .002) kick();
  };
  const kick = () => { if (!raf && visible && !calm.matches) raf = requestAnimationFrame(frame); };
  addEventListener('pointermove', e => {
    if (!fine.matches) return;
    tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; kick();
  }, { passive: true });
  addEventListener('scroll', kick, { passive: true });
  calm.addEventListener('change', () => layers.forEach(el => { el.style.transform = ''; }));
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting; stage.classList.toggle('paused', !visible); kick();
  }).observe(stage);
}
