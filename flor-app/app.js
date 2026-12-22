const CHECKOUT_COMPLETO = 'https://pay.cakto.com.br/COMPLETO';
const GRUPOS = { flores: 'Flores', folhas: 'Folhas', flores3d: 'Flores em perspectiva', folhas3d: 'Folhas em perspectiva', composicoes: 'Buquês e guirlandas' };
const NIVEL = ['', 'Fácil', 'Médio', 'Com calma'];
const BASICO = ['flores', 'folhas'];
const LIVROS = [
  ['livro-1-flores', 'Livro 1: Flores', '34 flores. 104 páginas.', 'peonia', 1],
  ['livro-2-folhas', 'Livro 2: Folhas', '31 folhas e ramos. 95 páginas.', 'monstera', 1],
  ['livro-3-flores-em-perspectiva', 'Livro 3: Flores em perspectiva', '12 flores viradas e de lado. 38 páginas.', 'p_hibisco'],
  ['livro-4-folhas-em-perspectiva', 'Livro 4: Folhas em perspectiva', '20 folhas curvas e dobradas. 62 páginas.', 'q8'],
  ['livro-5-buques-e-guirlandas', 'Livro 5: Buquês e guirlandas', '8 composições. 26 páginas.', 'c_guirlanda1'],
  ['folhas-de-treino', 'Folhas de treino', '30 folhas para soltar a mão.', 'ovalada'],
  ['cores-sem-erro', 'Cores sem erro', '10 combinações prontas para pintar.', 'c_buque1'],
  ['10-jeitos-de-usar', '10 jeitos de usar seus desenhos', 'Quadros, cartões, etiquetas e mais.', 'c_vaso'],
  ['plano-de-30-dias', 'Plano de 30 dias', 'Uma página para colar na geladeira.', 'c_buque3'],
];
const tela = document.getElementById('tela'), abas = document.getElementById('abas'), aviso = document.getElementById('aviso');
let dados, porChave, filtro = 'todos', grupo = 'todos', timer, vez = 0;

const guarda = {
  ler(nome, padrao) { try { return JSON.parse(localStorage.getItem(nome)) ?? padrao; } catch { return padrao; } },
  gravar(nome, valor) { try { localStorage.setItem(nome, JSON.stringify(valor)); return true; } catch { return false; } },
};
let feitos = guarda.ler('f6-feitos', {});
let plano = guarda.ler('f6-plano', null);

const liberado = i => plano === 'completo' || BASICO.includes(i.g);
const meus = () => dados.itens.filter(liberado);
const total = () => meus().filter(i => feitos[i.k]).length;
function avisar(texto) { aviso.textContent = texto; aviso.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => aviso.classList.remove('on'), 2600); }
function marcar(k, sim) {
  if (sim) feitos[k] = new Date().toISOString().slice(0, 10); else delete feitos[k];
  if (!guarda.gravar('f6-feitos', feitos)) avisar('Seu navegador não deixou salvar. Saia do modo anônimo.');
}
const dataBR = d => d.split('-').reverse().join('/');

function cartao(i) {
  const ok = feitos[i.k], livre = liberado(i);
  return `<a class="item ${ok ? 'feito' : ''} ${livre ? '' : 'preso'}" href="#/${livre ? 'desenho/' + i.k : 'completo'}">
    ${ok ? '<span class="marca">✓ Já fiz</span>' : livre ? '' : '<span class="marca cad">Completo</span>'}
    <img src="/t/${i.k}.webp" alt="" loading="lazy" width="360" height="360"><strong>${i.n}</strong><small>${ok ? 'Feito em ' + dataBR(ok) : NIVEL[i.v]}</small></a>`;
}
function desenhos() {
  const n = total(), t = meus().length;
  const prox = dados.p30.map(k => porChave[k]).find(i => liberado(i) && !feitos[i.k]) || meus().find(i => !feitos[i.k]);
  const passa = i => (filtro === 'todos' || (filtro === 'feitos') === !!feitos[i.k]) && (filtro === 'todos' || liberado(i)) && (grupo === 'todos' || i.g === grupo);
  const lista = dados.itens.filter(passa);
  const bot = (tipo, v, r, on) => `<button data-${tipo}="${v}" aria-pressed="${on}">${r}</button>`;
  tela.innerHTML = `<header class="topo"><h1>${n ? `Você já fez ${n} de ${t}` : 'Escolha seu primeiro desenho'}</h1>
    <p>${n === t ? 'Você desenhou tudo. Que orgulho!' : n ? 'Cada desenho marcado fica guardado aqui.' : 'Comece por um fácil. Depois toque em “Já fiz”.'}</p><div class="barra"><i style="width:${n / t * 100}%"></i></div></header>
    ${prox ? `<a class="proximo" href="#/desenho/${prox.k}"><img src="/t/${prox.k}.webp" alt=""><div><b>${n ? 'Próximo desenho' : 'Comece por aqui'}</b><span>${prox.n}</span></div></a>` : ''}
    <div class="filtros" role="group" aria-label="Mostrar">${bot('filtro', 'todos', 'Todos', filtro === 'todos')}${bot('filtro', 'falta', `Falta fazer (${t - n})`, filtro === 'falta')}${bot('filtro', 'feitos', `Já fiz (${n})`, filtro === 'feitos')}</div>
    <div class="filtros" role="group" aria-label="Tipo">${bot('grupo', 'todos', 'Tudo', grupo === 'todos')}${Object.entries(GRUPOS).map(([k, r]) => bot('grupo', k, r, grupo === k)).join('')}</div>
    ${Object.entries(GRUPOS).map(([g, r]) => { const l = lista.filter(i => i.g === g); if (!l.length) return '';
      return `<div class="grupo"><h2>${r}</h2>${filtro === 'todos' ? `<span>${l.filter(i => feitos[i.k]).length} de ${l.length} feitos</span>` : ''}</div><div class="grade">${l.map(cartao).join('')}</div>`; }).join('')
      || `<p class="vazio-msg">${filtro === 'feitos' ? 'Você ainda não marcou nenhum aqui. Termine um desenho e toque em “Já fiz”.' : 'Não falta nenhum aqui. Você fez todos!'}</p>`}`;
  tela.querySelectorAll('[data-filtro],[data-grupo]').forEach(b => b.onclick = () => {
    if (b.dataset.filtro) filtro = b.dataset.filtro; else grupo = b.dataset.grupo;
    const y = scrollY, x = [...tela.querySelectorAll('.filtros')].map(f => f.scrollLeft); desenhos(); scrollTo(0, y); tela.querySelectorAll('.filtros').forEach((f, n) => f.scrollLeft = x[n]);
  });
}

async function desenho(k) {
  const i = porChave[k], minha = ++vez;
  if (!i || !liberado(i)) { location.hash = '#/desenhos'; return; }
  const ordem = meus(), seg = ordem[(ordem.indexOf(i) + 1) % ordem.length];
  tela.innerHTML = `<a class="volta" href="#/desenhos">← Todos os desenhos</a><h1>${i.n}</h1><p style="color:var(--suave);margin:4px 0 14px">${GRUPOS[i.g]} · ${NIVEL[i.v]}</p>
  <div class="ficha"><div><div class="quadro" id="quadro"><img src="/t/${k}.webp" alt="${i.n}" style="width:100%;display:block;aspect-ratio:1"></div>
    <div class="passos" role="group" aria-label="Passos">${[1, 2, 3, 4, 5, 6].map(p => `<button data-p="${p}" aria-label="Passo ${p}">${p}</button>`).join('')}</div></div>
  <div><p class="fala" id="fala" aria-live="polite">Carregando o desenho…</p>
    <div class="anda"><button id="antes">← Voltar</button><button id="depois" class="bt verde">Próximo →</button></div>
    <div class="acoes"><a class="bt forte" href="/pdf/${k}.pdf" download="${i.n}.pdf">Baixar para imprimir</a>
    <button id="feito" class="bt vazio" aria-pressed="${!!feitos[k]}"></button></div>
    <div class="dica"><b>Dica:</b> ${i.t}</div>
    <h3 style="margin-top:20px">Cores deste desenho</h3><div class="amostras">${i.cores.map(c => `<i style="background:${c}"></i>`).join('')}</div>
    <a class="proximo" style="margin-top:22px" href="#/desenho/${seg.k}"><img src="/t/${seg.k}.webp" alt=""><div><b>Depois faça</b><span>${seg.n}</span></div></a></div></div>`;
  const fb = tela.querySelector('#feito'), rot = () => { const d = feitos[k]; fb.setAttribute('aria-pressed', !!d); fb.textContent = d ? `✓ Já fiz (${dataBR(d)})` : 'Marcar que já fiz'; };
  rot();
  fb.onclick = () => { marcar(k, !feitos[k]); rot(); avisar(feitos[k] ? `Marcado! Você já fez ${total()} de ${meus().length}.` : 'Desmarcado.'); };
  let J;
  try { const r = await fetch(`/d/${k}.json`); if (!r.ok) throw 0; J = await r.json(); }
  catch { if (minha === vez) tela.querySelector('#fala').textContent = 'O passo a passo não carregou. Confira a internet e abra de novo. O PDF para imprimir continua funcionando.'; return; }
  if (minha !== vez) return;
  const q = tela.querySelector('#quadro');
  q.innerHTML = `<svg viewBox="0 0 1000 1000" role="img" aria-label="${i.n}"><g class="cor">${J.f.map(([c, d]) => `<path fill="${c}" fill-opacity=".75" fill-rule="evenodd" d="${d}"/>`).join('')}</g>
    ${J.s.map((s, n) => `<g class="tr ${J.gd.includes(n + 1) ? 'guia' : ''}">${s.map(([w, d]) => `<path stroke-width="${Math.max(w, 1)}" d="${d}"/>`).join('')}</g>`).join('')}</svg>`;
  const gs = [...q.querySelectorAll('.tr')], cor = q.querySelector('.cor'); let p = 1, animacoes = [];
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function ir(n) {
    animacoes.forEach(a => a.cancel()); animacoes = []; p = n;
    gs.forEach((g, j) => { const m = j + 1, guia = J.gd.includes(m); g.style.display = m > p || (guia && p >= 5) ? 'none' : ''; g.classList.toggle('novo', m === p && p < 6); });
    cor.classList.toggle('on', p === 6);
    tela.querySelector('#fala').innerHTML = `<b>Passo ${p}.</b> ${i.p[p - 1]}`;
    tela.querySelectorAll('[data-p]').forEach(b => +b.dataset.p === p ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    tela.querySelector('#antes').disabled = p === 1; tela.querySelector('#antes').style.opacity = p === 1 ? .45 : 1;
    tela.querySelector('#depois').textContent = p === 6 ? '↻ Ver de novo' : 'Próximo →';
    if (calmo) return;
    const novos = [...gs[p - 1].children], N = novos.length, dur = Math.min(2600, 500 + N * 90);
    novos.forEach((el, n) => {
      const ini = n / N * dur * .8, op = { delay: ini, duration: Math.max(260, dur / N * 1.6), fill: 'backwards', easing: 'ease-in-out' };
      if (N > 260 || J.gd.includes(p)) { animacoes.push(el.animate([{ opacity: 0 }, { opacity: 1 }], op)); return; }
      const L = Math.ceil(el.getTotalLength()) || 1; animacoes.push(el.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], op));
    });
  }
  tela.querySelectorAll('[data-p]').forEach(b => b.onclick = () => ir(+b.dataset.p));
  tela.querySelector('#antes').onclick = () => p > 1 && ir(p - 1);
  tela.querySelector('#depois').onclick = () => ir(p === 6 ? 1 : p + 1);
  ir(1);
}

function telaPlano() {
  if (plano !== 'completo') return completo();
  const l = dados.p30.map(k => porChave[k]), n = l.filter(i => feitos[i.k]).length;
  tela.innerHTML = `<header class="topo"><h1>30 dias, uma flor por dia</h1><p>${n} de 30 dias feitos. Do mais fácil até o seu primeiro buquê.</p><div class="barra"><i style="width:${n / .3}%"></i></div></header>
  <div class="grade">${l.map((i, d) => cartao(i).replace('<strong>', `<small style="color:var(--terra);font-weight:700">Dia ${d + 1}</small><strong>`)).join('')}</div>`;
}
function ideias() {
  if (plano !== 'completo') return completo();
  tela.innerHTML = `<header class="topo"><h1>Cores e ideias</h1><p>10 combinações prontas e 10 jeitos de usar seus desenhos.</p></header><h2>Cores sem erro</h2>
  <div class="lista">${dados.cores.map(([t, k, s]) => `<a class="linha" style="text-decoration:none;color:inherit" href="#/desenho/${k}"><img src="/t/${k}.webp" alt=""><div><h3>${t}</h3><p>${s}</p><div class="amostras">${porChave[k].cores.slice(0, 5).map(c => `<i style="background:${c}"></i>`).join('')}</div></div></a>`).join('')}</div>
  <h2 style="margin-top:32px">10 jeitos de usar</h2><div class="lista">${dados.jeitos.map(([t, s, k]) => `<a class="linha" style="text-decoration:none;color:inherit" href="#/desenho/${k}"><img src="/t/${k}.webp" alt=""><div><h3>${t}</h3><p>${s}</p></div></a>`).join('')}</div>`;
}
function baixar() {
  const c = plano === 'completo';
  tela.innerHTML = `<header class="topo"><h1>Baixar e imprimir</h1><p>Livros inteiros em PDF, tamanho A4. Quer só um desenho? Abra ele e toque em “Baixar para imprimir”.</p></header>
  <div class="lista">${LIVROS.map(([a, t, s, k, b]) => `<div class="linha"><img src="/t/${k}.webp" alt=""><div><h3>${t}</h3><p>${s}</p>${c || b ? `<a class="bt forte" href="/livros/${a}.pdf" download>Baixar PDF</a>` : '<a class="bt" href="#/completo">Só no Completo</a>'}</div></div>`).join('')}</div>
  <div class="oferta"><h2>Vai trocar de celular?</h2><p>O que você marcou fica salvo neste aparelho. Copie o link abaixo e abra no outro para levar tudo.</p><button id="levar" class="bt verde">Copiar meu link</button></div>`;
  tela.querySelector('#levar').onclick = async () => {
    const url = `${location.origin}/${plano === 'completo' ? 'completo-r7k2' : 'basico-m4t9'}#/trazer/${Object.keys(feitos).join('.')}`;
    try { await navigator.clipboard.writeText(url); avisar('Link copiado. Mande para você mesma no WhatsApp.'); } catch { prompt('Copie este link:', url); }
  };
}
function completo() {
  tela.innerHTML = `<header class="topo"><h1>Isto faz parte do Completo</h1><p>Mais 40 desenhos e todos os extras.</p></header><img src="/t/c_guirlanda1.webp" alt="Guirlanda de eucalipto" style="width:260px;display:block;margin:auto">
  <div class="oferta"><h2>O que você ganha</h2><ul style="padding-left:20px"><li>12 flores em perspectiva</li><li>20 folhas em perspectiva</li><li>8 buquês e guirlandas</li><li>30 folhas de treino</li><li>Plano de 30 dias</li><li>Cores sem erro</li><li>10 jeitos de usar seus desenhos</li></ul><a class="bt forte" href="${CHECKOUT_COMPLETO}">Quero o Completo por R$16</a></div><a class="volta" href="#/desenhos">← Voltar aos meus desenhos</a>`;
}
function entrada() {
  tela.innerHTML = `<div class="entrada"><img src="/t/peonia.webp" alt=""><h1>Flor em 6 Passos</h1><p>Para entrar, abra o link que chegou no seu e-mail depois da compra. Você só precisa fazer isso uma vez neste aparelho.</p></div>`;
}
function rota() {
  vez++; aviso.classList.remove('on');
  const caminho = location.pathname;
  if (caminho.startsWith('/completo-r7k2')) plano = 'completo'; else if (caminho.startsWith('/basico-m4t9') && plano !== 'completo') plano = 'basico';
  if (plano) guarda.gravar('f6-plano', plano);
  abas.hidden = !plano;
  if (!plano) return entrada();
  const [, r = 'desenhos', a] = location.hash.split('/');
  if (r === 'trazer') { const ks = (a || '').split('.').filter(k => porChave[k] && !feitos[k]); ks.forEach(k => marcar(k, true)); history.replaceState(null, '', '#/desenhos'); rota(); avisar(ks.length === 1 ? '1 desenho recuperado.' : `${ks.length} desenhos recuperados.`); return; }
  ({ desenhos, plano: telaPlano, ideias, baixar, completo, desenho: () => desenho(a) }[r] || desenhos)();
  abas.querySelectorAll('a').forEach(l => l.hash === '#/' + (r === 'desenho' ? 'desenhos' : r) ? l.setAttribute('aria-current', 'page') : l.removeAttribute('aria-current'));
  scrollTo(0, 0);
}
fetch('/dados.json').then(r => r.json()).then(d => { dados = d; porChave = Object.fromEntries(d.itens.map(i => [i.k, i])); addEventListener('hashchange', rota); rota(); })
  .catch(() => { tela.innerHTML = '<p class="vazio-msg">Não consegui abrir agora. Confira a internet e recarregue a página.</p>'; });
