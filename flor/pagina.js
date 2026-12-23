// título conforme o anúncio: ?h=jeito | circulo | calma | quadro
const TITULOS = {
  jeito: 'Você leva jeito, sim. Só nunca te mostraram os 6 passos.',
  circulo: 'Se você faz um círculo, você faz essa flor.',
  calma: 'Troca 10 minutos de celular por uma flor.',
  quadro: 'Ninguém vai acreditar que foi você que desenhou.',
};
const q = new URLSearchParams(location.search);
if (TITULOS[q.get('h')]) document.getElementById('titulo').textContent = TITULOS[q.get('h')];

// celular que segura o autoplay: toca no primeiro toque
const topo = document.getElementById('topo');
const tocar = () => topo.play().catch(() => {});
tocar();
addEventListener('touchstart', tocar, { once: true, passive: true });

// leva os parâmetros do anúncio até o checkout
document.querySelectorAll('a.ck').forEach(a => {
  const u = new URL(a.href);
  q.forEach((v, k) => { if (k !== 'h') u.searchParams.set(k, v); });
  a.href = u;
});

const fixa = document.getElementById('fixa'), vis = { hero: true, planos: false };
const obs = new IntersectionObserver(es => {
  es.forEach(e => vis[e.target.id === 'planos' ? 'planos' : 'hero'] = e.isIntersecting);
  fixa.hidden = vis.hero || vis.planos;
});
obs.observe(document.querySelector('.hero')); obs.observe(document.getElementById('planos'));

const LEG = ['Um círculo bem leve e a linha do cabo.', 'Uma linha para cada pétala.', 'As pétalas da frente.', 'As pétalas de trás. Olha ela aparecendo.', 'O cabo e as folhas.', 'Risquinhos finos onde é mais escuro. Pronto!'];
const quadro = document.getElementById('quadro');
fetch('/d/dalia.json').then(r => r.json()).then(J => {
  const svg = quadro.querySelector('svg');
  svg.innerHTML = `<g class="cor">${J.f.map(([c, d]) => `<path fill="${c}" fill-opacity=".75" fill-rule="evenodd" d="${d}"/>`).join('')}</g>` +
    J.s.map((s, n) => `<g class="tr ${J.gd.includes(n + 1) ? 'guia' : ''}">${s.map(([w, d]) => `<path stroke-width="${Math.max(w, 1)}" d="${d}"/>`).join('')}</g>`).join('');
  const gs = [...svg.querySelectorAll('.tr')], nums = [...document.querySelectorAll('#nums li')], calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let timer;
  function ir(p) {
    gs.forEach((g, i) => { const m = i + 1; g.style.display = m > p || (J.gd.includes(m) && p > 4) ? 'none' : ''; g.classList.toggle('novo', m === p && p < 6); });
    svg.querySelector('.cor').classList.toggle('on', p === 6);
    nums.forEach((n, i) => n.classList.toggle('on', i < p));
    document.getElementById('legenda').textContent = `Passo ${p}. ${LEG[p - 1]}`;
    if (calmo) return;
    const els = [...gs[p - 1].children];
    els.forEach((e, i) => e.animate([{ opacity: 0 }, { opacity: 1 }], { delay: i / els.length * 1500, duration: 350, fill: 'backwards' }));
    timer = setTimeout(() => ir(p % 6 + 1), p === 6 ? 4500 : 2400);
  }
  if (calmo) return ir(6);
  new IntersectionObserver(es => { clearTimeout(timer); if (es[0].isIntersecting) ir(1); }).observe(quadro);
}).catch(() => { quadro.innerHTML = '<img src="/img/pag1.webp" alt="Os 6 passos de uma flor">'; });
