(function(){
var D=window.D, PLANO=window.PLANO||'completo', COMPLETO=PLANO==='completo';
var UPGRADE='https://pay.cakto.com.br/ap2y3rn';
var K='unha_app_v1';
var S=JSON.parse(localStorage.getItem(K)||'{}');
S.passos=S.passos||{};S.feitas=S.feitas||{};S.kit=S.kit||{};
function salva(){localStorage.setItem(K,JSON.stringify(S))}
var $=function(s){return document.querySelector(s)};
var tela=$('#tela');
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function img(n){return '/img/'+n+'.webp'}
function aviso(t){var a=$('#aviso');a.textContent=t;a.classList.add('on');clearTimeout(aviso.t);aviso.t=setTimeout(function(){a.classList.remove('on')},1800)}
var A=D.aulas, TOTAL=A.length;
function feitas(){return A.filter(function(a){return S.feitas[a.n]}).length}
function pct(){return Math.round(feitas()/TOTAL*100)}
function proxima(){for(var i=0;i<A.length;i++)if(!S.feitas[A[i].n])return A[i];return null}
function modDe(n){for(var i=0;i<D.mods.length;i++)if(D.mods[i].a.indexOf(n)>-1)return D.mods[i];return D.mods[0]}
function rotulo(a){return a.n===0?'Comece aqui':'Aula '+a.n}
var ICON={
 deco:'<svg viewBox="0 0 24 24"><path d="M12 3c-3 0-5 3-5 7v7a5 5 0 0 0 10 0v-7c0-4-2-7-5-7z"/><path d="M9 13h6"/></svg>',
 sos:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5v.5"/></svg>',
 calc:'<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M12 11h2M16 11v6M8 15h2M12 15h2M8 18h6"/></svg>',
 kit:'<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/><path d="M9 13l2 2 4-4"/></svg>',
 cert:'<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5"/><path d="M9 13l-2 8 5-3 5 3-2-8"/></svg>'};
function anel(){var p=pct(),r=19,c=2*Math.PI*r;return '<div class="anel" aria-label="'+p+'% concluído"><svg width="46" height="46"><circle cx="23" cy="23" r="'+r+'" stroke="#F1D3DE" stroke-width="5" fill="none"/><circle cx="23" cy="23" r="'+r+'" stroke="#C2185B" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+(c*(1-p/100))+'"/></svg><b>'+p+'%</b></div>'}
function card(a){var m=modDe(a.n);return '<a class="card" href="#/aula/'+a.n+'"><img src="'+img(a.thumb)+'" alt="" loading="lazy">'+(S.feitas[a.n]?'<span class="ok">Concluída</span>':'<span class="cad">'+a.min+' min</span>')+'<div class="cb"><small>'+rotulo(a)+'</small><h4>'+esc(a.titulo)+'</h4></div></a>'}
var BON=[
 {id:'decoracoes',t:'30 Decorações Fáceis',d:'Passo a passo de cada uma',ic:'deco'},
 {id:'deu-errado',t:'Deu errado, e agora?',d:'16 problemas resolvidos',ic:'sos'},
 {id:'calculadora',t:'Calculadora da Economia',d:'Quanto você deixa de gastar',ic:'calc'},
 {id:'kit',t:'Lista de Compras do Kit',d:'3 kits com preço médio',ic:'kit'}];
function bonus(){return '<div class="bgrid">'+BON.map(function(b){return '<a class="bon'+(COMPLETO?'':' trava')+'" href="#/'+b.id+'"><span class="ic">'+ICON[b.ic]+'</span><div><h4>'+b.t+'</h4><p>'+b.d+'</p></div></a>'}).join('')+'</div>'}

function inicio(){
 var p=proxima(), f=feitas();
 var h='<div class="topo"><div class="marca">Unha de Salão em Casa<small>com Juliana · Método 3 Camadas Finas</small></div>'+anel()+'</div>';
 h+='<div class="ola"><h1>'+(f===0?'Bem-vinda! Vamos começar?':(p?'Bora para a próxima?':'Você terminou o curso!'))+'</h1><p>'+f+' de '+TOTAL+' aulas concluídas</p></div>';
 if(p){h+='<a class="cont" href="#/aula/'+p.n+'"><img src="'+img(p.thumb)+'" alt=""><div class="cx"><small>'+(p.n===0?'Comece por aqui':'Continue de onde parou · '+rotulo(p))+'</small><h2>'+esc(p.titulo)+'</h2><span class="play"><i></i>'+(f===0?'Começar':'Continuar')+'</span><div class="barra"><span style="width:'+pct()+'%"></span></div></div></a>'}
 else{h+='<a class="cont" href="#/certificado"><img src="'+img('hero')+'" alt=""><div class="cx"><small>Parabéns</small><h2>Seu certificado está liberado</h2><span class="play"><i></i>Ver certificado</span></div></a>'}
 D.mods.forEach(function(m){h+='<div class="sec"><div class="sech"><h3>'+m.n+': '+m.t+'</h3><small>'+m.a.filter(function(n){return S.feitas[n]}).length+'/'+m.a.length+'</small></div><div class="fila">'+m.a.map(function(n){return card(A[n])}).join('')+'</div></div>'});
 h+='<div class="sec pad"><a class="btn" href="#/videos">▶ Ver as '+NV+' vídeo-aulas</a></div>';
 h+='<div class="sec"><div class="sech"><h3>Bônus</h3><small>'+(COMPLETO?'liberados':'no plano Completo')+'</small></div>'+bonus()+'</div>';
 h+='<div class="sec pad" style="margin-bottom:20px"><a class="btn sec2" href="#/duvidas">Tem uma dúvida? Veja as respostas</a></div>';
 return h}

function aulas(){
 var h='<div class="tit"><h1>Aulas</h1><p>Faça em ordem. Cada aula tem passo a passo, erros comuns e dúvidas.</p></div>';
 D.mods.forEach(function(m){h+='<div class="mod"><h3>'+m.n+'</h3><h2>'+m.t+'</h2>'+m.a.map(function(n){var a=A[n];return '<a class="li" href="#/aula/'+n+'"><img src="'+img(a.thumb)+'" alt="" loading="lazy"><div><b>'+esc(a.titulo)+'</b><small>'+rotulo(a)+' · '+a.min+' min · '+a.passos.length+' passos</small></div><span class="st'+(S.feitas[n]?' on':'')+'"></span></a>'}).join('')+'</div>'});
 h+='<div class="pad" style="margin:18px 0 24px"><a class="btn sec2" href="#/certificado">'+ICON.cert.replace('<svg','<svg width="20" height="20" stroke="#8E1243" fill="none" stroke-width="1.8"')+' Certificado ('+feitas()+'/'+TOTAL+')</a></div>';
 return h}

var ABA='passos';
function aula(n){
 var a=A[n]; if(!a)return inicio(); var m=modDe(n); S.passos[n]=S.passos[n]||[];
 var feitos=S.passos[n].length;
 var h='<div class="capa"><a class="voltar" href="#/" aria-label="Voltar"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></a><img src="'+img(a.thumb)+'" alt=""></div>';
 h+='<div class="ah"><span class="tag">'+m.n+' · '+rotulo(a)+'</span><h1>'+esc(a.titulo)+'</h1><div class="meta"><span>⏱ '+a.min+' min</span><span>'+a.passos.length+' passos</span><span>'+feitos+'/'+a.passos.length+' feitos</span></div></div>';
 h+='<p class="intro">'+esc(a.intro)+'</p>';
 var tabs=[['passos','Passos'],['erros','Erros'],['duvidas','Dúvidas']]; if(a.videos.length)tabs.push(['videos','Vídeos']);
 h+='<div class="abas2" role="tablist">'+tabs.map(function(t){return '<button role="tab" data-aba="'+t[0]+'" aria-selected="'+(ABA===t[0])+'">'+t[1]+'</button>'}).join('')+'</div><div class="painel">';
 if(ABA==='passos'){
  if(a.materiais.length)h+='<div class="box"><h3>Separe antes de começar</h3><ul class="mat">'+a.materiais.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>';
  h+=a.passos.map(function(p,i){var f=S.passos[n].indexOf(i)>-1;var im=(n===3&&i<6)?'<img src="'+img('p'+(i+1))+'" alt="" loading="lazy">':'';return '<button class="passo'+(f?' feito':'')+'" data-passo="'+i+'" aria-pressed="'+f+'"><span class="num"><span>'+(i+1)+'</span></span><div><p>'+esc(p)+'</p>'+im+'</div></button>'}).join('');
  h+='<div class="dica"><b>Dica da Juliana</b>'+esc(a.dica)+'</div>';
 }else if(ABA==='erros'){
  h+=a.erros.map(function(e){return '<div class="erro"><i>!</i><span>'+esc(e)+'</span></div>'}).join('');
  h+='<a class="btn sec2" href="#/deu-errado" style="margin-top:6px">Deu errado? Veja como resolver</a>';
 }else if(ABA==='duvidas'){
  h+=a.faq.map(function(q){return '<details><summary>'+esc(q[0])+'</summary><div>'+esc(q[1])+'</div></details>'}).join('');
  h+='<a class="btn sec2" href="#/duvidas" style="margin-top:6px">Ver todas as dúvidas</a>';
 }else{
  h+='<p class="nota">Vídeos de apoio no YouTube, de outras criadoras, para você ver a técnica em movimento.</p>'+a.videos.map(function(v){return '<a class="vid" href="https://www.youtube.com/watch?v='+v[2]+'" target="_blank" rel="noopener"><span class="yt"><i></i></span><div><b>'+esc(v[0])+'</b><small>'+esc(v[1])+'</small></div></a>'}).join('');
 }
 h+='</div><div class="fim">'+(S.feitas[n]?'<a class="btn verde" href="'+(A[n+1]?'#/aula/'+(n+1):'#/certificado')+'">✓ Concluída · '+(A[n+1]?'Próxima aula':'Ver certificado')+'</a>':'<button class="btn" data-concluir="'+n+'">Concluir aula</button>')+'</div>';
 return h}

var NV=(D.videoaulas||[]).reduce(function(t,c){return t+c.v.length},0);
function videos(){
 var h='<div class="tit"><h1>Vídeo-aulas</h1><p>'+NV+' vídeos passo a passo, separados por técnica. Toque para assistir aqui mesmo.</p></div><p class="nota pad">Vídeos selecionados do YouTube, de outras criadoras, com os créditos de cada uma.</p>';
 D.videoaulas.forEach(function(c){h+='<div class="sec"><div class="sech"><h3>'+esc(c.t)+'</h3><small>'+c.v.length+' vídeos</small></div><div class="vgrid">'+c.v.map(function(v){return '<div class="va"><button class="vth" data-yt="'+v[2]+'" aria-label="Assistir '+esc(v[0])+'"><img src="https://i.ytimg.com/vi/'+v[2]+'/hqdefault.jpg" alt="" loading="lazy" onerror="this.style.opacity=0"><span class="yt"><i></i></span></button><b>'+esc(v[0])+'</b><small>'+esc(v[1])+' · <a href="https://www.youtube.com/watch?v='+v[2]+'" target="_blank" rel="noopener">abrir no YouTube</a></small></div>'}).join('')+'</div></div>'});
 return h+'<div style="height:24px"></div>'}

function duvidas(){
 var h='<div class="tit"><h1>Dúvidas</h1><p>Respostas rápidas para o que mais perguntam.</p></div><div class="busca"><input id="q" placeholder="Buscar: cabine, descolou, molde..." aria-label="Buscar dúvida"></div><div class="pad" id="lista">';
 A.forEach(function(a){h+=a.faq.map(function(q){return '<details data-t="'+esc((q[0]+' '+q[1]).toLowerCase())+'"><summary>'+esc(q[0])+'</summary><div>'+esc(q[1])+'<br><a href="#/aula/'+a.n+'" style="color:#C2185B;font-weight:700">Ver '+rotulo(a)+' →</a></div></details>'}).join('')});
 if(COMPLETO)D.prob.forEach(function(p){h+='<details data-t="'+esc((p.t+' '+p.causa+' '+p.sol).toLowerCase())+'"><summary>'+esc(p.t)+'</summary><div><b>Por quê:</b> '+esc(p.causa)+'<br><b>Como resolver:</b> '+esc(p.sol)+'</div></details>'});
 return h+'</div><div style="height:20px"></div>'}

function trava(t){return '<div class="tit"><a href="#/" style="color:#C2185B;font-weight:700">← Início</a></div><div class="trava2"><span class="ic" style="display:inline-grid;width:54px;height:54px;border-radius:16px;background:#FCE4EC;place-items:center">'+ICON.kit.replace('<svg','<svg width="28" height="28" stroke="#C2185B" fill="none" stroke-width="1.8"')+'</span><h2>'+t+' faz parte do plano Completo</h2><p>Com o Completo você libera os 4 bônus: 30 decorações, Deu errado e agora?, calculadora da economia e lista do kit.</p><a class="btn" href="'+UPGRADE+'" target="_blank" rel="noopener">Liberar o plano Completo</a></div>'}

function decoracoes(){
 if(!COMPLETO)return trava('30 Decorações Fáceis');
 return '<div class="tit"><a href="#/" style="color:#C2185B;font-weight:700">← Início</a><h1 style="margin-top:8px">30 Decorações Fáceis</h1><p>Toque numa decoração para ver como fazer.</p></div><div class="dgrid">'+D.decor.map(function(d,i){return '<button class="dec" data-dec="'+i+'"><span class="sw">'+(d.img?'<img src="'+img(d.img)+'" alt="" loading="lazy">':unha(d.cor))+'</span><b>'+esc(d.nome)+'</b></button>'}).join('')+'</div><div style="height:20px"></div>'}
function unha(c){return '<svg viewBox="0 0 60 80"><path d="M10 40C10 16 18 4 30 4s20 12 20 36v24a20 14 0 0 1-40 0z" fill="'+c+'" stroke="#C2185B" stroke-opacity=".25" stroke-width="1.5"/><path d="M18 18c2-6 6-9 10-9" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7" fill="none"/></svg>'}

function deuErrado(){
 if(!COMPLETO)return trava('Deu errado, e agora?');
 return '<div class="tit"><a href="#/" style="color:#C2185B;font-weight:700">← Início</a><h1 style="margin-top:8px">Deu errado, e agora?</h1><p>Encontre o que aconteceu, entenda o porquê e conserte.</p></div><div class="busca"><input id="q" placeholder="Ex.: descolou, bolha, ardeu" aria-label="Buscar problema"></div><div class="pad" id="lista">'+D.prob.map(function(p){return '<details data-t="'+esc((p.t+' '+p.causa+' '+p.sol).toLowerCase())+'"><summary>'+esc(p.t)+'</summary><div><b>Por quê:</b> '+esc(p.causa)+'<br><b>Como resolver:</b> '+esc(p.sol)+'</div></details>'}).join('')+'</div><div style="height:20px"></div>'}

function calculadora(){
 if(!COMPLETO)return trava('A Calculadora da Economia');
 var c=S.calc||{v:150,s:3,k:150};
 return '<div class="tit"><a href="#/" style="color:#C2185B;font-weight:700">← Início</a><h1 style="margin-top:8px">Calculadora da Economia</h1><p>Coloque os seus números.</p></div><div class="pad calc"><label for="cv">Quanto você paga na manutenção (R$)</label><input id="cv" type="number" inputmode="numeric" value="'+c.v+'"><label for="cs">De quanto em quanto tempo</label><select id="cs">'+[2,3,4,5].map(function(s){return '<option value="'+s+'"'+(+c.s===s?' selected':'')+'>A cada '+s+' semanas</option>'}).join('')+'</select><label for="ck">Quanto custou (ou vai custar) o seu kit (R$)</label><input id="ck" type="number" inputmode="numeric" value="'+c.k+'"><div class="res" id="res"></div></div><div style="height:20px"></div>'}
function calcula(){var v=+$('#cv').value||0,s=+$('#cs').value||3,k=+$('#ck').value||0;S.calc={v:v,s:s,k:k};salva();var ano=Math.round(52/s*v),eco=Math.max(0,ano-k),meses=v>0?Math.max(1,Math.ceil(k/v*s/4.3)):0;
 $('#res').innerHTML='<p>No salão você gasta por ano</p><b>R$ '+ano.toLocaleString('pt-BR')+'</b><p>Fazendo em casa, no 1º ano você economiza <strong>R$ '+eco.toLocaleString('pt-BR')+'</strong>.<br>O kit se paga em '+meses+' '+(meses===1?'mês':'meses')+'.</p>'}

var KIT=1;
function kit(){
 if(!COMPLETO)return trava('A Lista de Compras do Kit');
 var k=D.kits[KIT];
 return '<div class="tit"><a href="#/" style="color:#C2185B;font-weight:700">← Início</a><h1 style="margin-top:8px">Lista de Compras do Kit</h1><p>Marque o que você já tem. O kit do curso é o Alongamento.</p></div><div class="kits" role="tablist">'+D.kits.map(function(x,i){return '<button role="tab" data-kit="'+i+'" aria-selected="'+(i===KIT)+'">'+esc(x.nome)+'</button>'}).join('')+'</div><div class="pad" style="margin-top:14px"><div class="box"><h3>'+esc(k.nome)+' · '+esc(k.preco)+'</h3><p style="color:#7A6470;font-size:.9rem">'+esc(k.desc)+'</p></div>'+k.itens.map(function(it,i){var id=KIT+'-'+i,on=S.kit[id];return '<button class="chk'+(on?' on':'')+'" data-item="'+id+'" aria-pressed="'+!!on+'"><span class="q"></span><span>'+esc(it[0])+'</span><small>'+esc(it[1])+'</small></button>'}).join('')+'<p class="nota">Preços médios de lojas online em dez/2026. Podem variar.</p></div><div style="height:20px"></div>'}

function certificado(){
 var f=feitas();
 if(f<TOTAL)return '<div class="tit"><a href="#/" style="color:#C2185B;font-weight:700">← Início</a><h1 style="margin-top:8px">Certificado</h1><p>Conclua as '+TOTAL+' aulas para liberar. Faltam '+(TOTAL-f)+'.</p></div><div class="pad"><div class="res" style="background:#fff;color:#2B1A22;box-shadow:0 8px 24px rgba(142,18,67,.10)"><b style="color:#8E1243">'+pct()+'%</b><p>do curso concluído</p></div><a class="btn" style="margin-top:16px" href="#/aula/'+(proxima()||A[0]).n+'">Ir para a próxima aula</a></div>';
 return '<div class="tit"><a href="#/" style="color:#C2185B;font-weight:700">← Início</a></div><div class="cert"><p style="text-transform:uppercase;letter-spacing:.12em;font-size:.75rem">Certificado de conclusão</p><h2>Unha de Salão em Casa</h2><div class="nome" id="cn" contenteditable="true" spellcheck="false">'+esc(S.nome||'Toque e digite seu nome')+'</div><p>concluiu o curso completo do Método 3 Camadas Finas: kit, preparação, esmaltação em gel, alongamento no molde F1, manutenção e remoção em casa.</p><p style="margin-top:16px;font-weight:700;color:#8E1243">Juliana · '+new Date().toLocaleDateString('pt-BR')+'</p></div><div class="pad"><button class="btn" onclick="window.print()">Salvar ou imprimir</button></div><div style="height:20px"></div>'}

function rota(){
 var h=location.hash.replace(/^#\/?/,'').split('/'), r=h[0]||'', html;
 if(r!=='aula')ABA='passos';
 if(r==='aula')html=aula(+h[1]);
 else if(r==='aulas')html=aulas();
 else if(r==='duvidas')html=duvidas();
 else if(r==='videos')html=videos();
 else if(r==='decoracoes')html=decoracoes();
 else if(r==='deu-errado')html=deuErrado();
 else if(r==='calculadora')html=calculadora();
 else if(r==='kit')html=kit();
 else if(r==='certificado')html=certificado();
 else html=inicio();
 tela.innerHTML=html;
 document.querySelectorAll('#abas a').forEach(function(a){var t=a.getAttribute('href').slice(2);a.classList.toggle('on',t===r||(t===''&&r==='')||(t==='aulas'&&r==='aula')||(t==='bonus'&&['decoracoes','deu-errado','calculadora','kit'].indexOf(r)>-1))});
 if(r==='calculadora'&&COMPLETO)calcula();
 S.ult=location.hash;salva();
}
function render(keep){var y=window.scrollY;rota();if(keep)window.scrollTo(0,y);else window.scrollTo(0,0)}
window.addEventListener('hashchange',function(){if(location.hash==='#/bonus'){location.hash='#/';setTimeout(function(){var b=document.querySelector('.bgrid');b&&b.scrollIntoView({behavior:'smooth',block:'center'})},50);return}render()});
document.addEventListener('click',function(e){
 var y=e.target.closest('[data-yt]');if(y){y.outerHTML='<div class="vfr"><iframe src="https://www.youtube-nocookie.com/embed/'+y.dataset.yt+'?autoplay=1&playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Vídeo"></iframe></div>';return}
 var t=e.target.closest('[data-aba],[data-passo],[data-concluir],[data-dec],[data-kit],[data-item],.modal');
 if(!t)return;
 var n=+location.hash.split('/')[2];
 if(t.dataset.aba){ABA=t.dataset.aba;render(true);}
 else if(t.dataset.passo!==undefined){var i=+t.dataset.passo,L=S.passos[n],k=L.indexOf(i);if(k>-1)L.splice(k,1);else L.push(i);salva();
   if(L.length===A[n].passos.length&&!S.feitas[n]){S.feitas[n]=1;salva();aviso('Aula concluída! 🎉')}render(true);}
 else if(t.dataset.concluir!==undefined){S.feitas[n]=1;S.passos[n]=A[n].passos.map(function(_,i){return i});salva();aviso(n+1<TOTAL?'Aula concluída! 🎉':'Curso concluído! 🎉');render(true);}
 else if(t.dataset.dec!==undefined){var d=D.decor[+t.dataset.dec];var m=document.createElement('div');m.className='modal';m.innerHTML='<div class="mc" role="dialog" aria-label="'+esc(d.nome)+'"><h2>'+esc(d.nome)+'</h2><p>'+esc(d.como)+'</p><p class="nota" style="margin-top:12px">Faça sempre com camadas finas e sele a borda no top (aula 3).</p><button class="btn" style="margin-top:12px">Fechar</button></div>';document.body.appendChild(m);}
 else if(t.classList.contains('modal')){if(e.target===t||e.target.classList.contains('btn'))t.remove();}
 else if(t.dataset.kit){KIT=+t.dataset.kit;render(true);}
 else if(t.dataset.item){S.kit[t.dataset.item]=!S.kit[t.dataset.item];salva();render(true);}
});
document.addEventListener('input',function(e){
 if(e.target.id==='q'){var q=e.target.value.toLowerCase().trim();document.querySelectorAll('#lista details').forEach(function(d){d.style.display=!q||d.dataset.t.indexOf(q)>-1?'':'none'})}
 if(['cv','cs','ck'].indexOf(e.target.id)>-1)calcula();
 if(e.target.id==='cn'){S.nome=e.target.textContent.trim();salva()}
});
document.addEventListener('focusin',function(e){if(e.target.id==='cn'&&e.target.textContent==='Toque e digite seu nome')e.target.textContent=''});
$('#abas').hidden=false;
if(!location.hash&&S.ult&&S.ult!=='#/')location.hash=S.ult;else render();
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(function(){});
})();
