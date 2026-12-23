"""Gera flor/index.html. Rodar dentro de flor/: python3 gera.py"""
CK = {'b': 'https://pay.cakto.com.br/38f3ozf', 'c': 'https://pay.cakto.com.br/5f2hi8b'}
CAD = [('flores', 'Caderno 1', '34 flores', 'Margarida, rosa, girassol, peônia, orquídea.'),
       ('folhas', 'Caderno 2', '31 folhas e ramos', 'Eucalipto, samambaia, costela-de-adão.'),
       ('lado', 'Caderno 3', '12 flores de lado', 'A mesma flor virada, inclinada e em taça.'),
       ('volume', 'Caderno 4', '20 folhas com volume', 'Curvas, dobradas e torcidas.'),
       ('buques', 'Caderno 5', '8 buquês e guirlandas', 'Prontos para ir para a moldura.')]
BON = [('treino', '30 folhas de treino', 'Para a mão parar de tremer.'), ('dias', '30 dias, 30 flores', 'Já está escolhido o que desenhar.'),
       ('cores', 'Cores sem erro', '10 combinações prontas.'), ('usar', '10 jeitos de usar', 'Quadro, cartão, etiqueta, bordado.')]
GAL = [('girassol', 'Girassol'), ('peonia', 'Peônia'), ('papoula', 'Papoula'), ('lavanda', 'Lavanda'), ('orquidea', 'Orquídea'), ('hibisco', 'Hibisco'),
       ('monstera', 'Costela-de-adão'), ('eucalipto', 'Eucalipto'), ('bordo', 'Folha de bordo'), ('p_lirio', 'Lírio de lado'), ('c_buque1', 'Buquê do campo'), ('c_vaso', 'Tulipas no vaso')]
FAQ = [('Eu nunca desenhei. Vou conseguir?', 'Todo desenho começa com um círculo ou uma linha. Se travar, imprima a folha clara e passe o lápis por cima.'),
       ('Os cadernos chegam em casa?', 'Não. Os cadernos são digitais e ficam dentro do app. Você abre no celular e imprime as folhas que quiser.'),
       ('Como eu recebo?', 'Assim que o pagamento é aprovado, chega no seu e-mail o link do app com os cadernos dentro.'),
       ('Preciso instalar alguma coisa?', 'Não. O app abre no navegador do celular, do tablet ou do computador.'),
       ('Preciso ter impressora?', 'Não. Dá para seguir os passos pela tela e desenhar em qualquer papel. Se quiser imprimir, tudo é tamanho A4.'),
       ('Que material eu uso?', 'Lápis, borracha e papel. Para pintar, o lápis de cor que você já tem.'),
       ('É mensalidade?', 'Não. Você paga uma vez só.'),
       ('E se eu não gostar?', 'Você tem 7 dias para pedir o dinheiro de volta.')]


def bt(t='Quero meus cadernos', c=''):
    return f'<a class="bt {c}" href="#planos">{t}</a>'


def img(src, w, h, alt='', c='', lazy=True):
    return f'<img src="{src}"{f" class={chr(34)}{c}{chr(34)}" if c else ""} width="{w}" height="{h}"{" loading=" + chr(34) + "lazy" + chr(34) if lazy else ""} alt="{alt}">'


kit = ''.join(f'<li>{img(f"/img/cad-{k}.webp", 460, 611)}<div><span class="mao">{c}</span><h3>{t}</h3><p>{d}</p></div></li>' for k, c, t, d in CAD)
bonus = ''.join(f'<li>{img(f"/img/cad-{k}.webp", 460, 611)}<h3>{t}</h3><p>{d}</p></li>' for k, t, d in BON)
FOT = [('jardim', 'Flores do jardim'), ('ramos', 'Folhas e ramos'), ('buque', 'Primeiro buquê'), ('girassol', 'Buquê de girassóis'), ('guirlanda', 'Guirlanda'), ('tulipas', 'Tulipas no vaso')]
gal = ''.join(f'<figure class="ft">{img(f"/img/foto-{k}.webp", 600, 800)}<figcaption>{n}</figcaption></figure>' for k, n in FOT) + ''.join(f'<figure>{img(f"/t/{k}.webp", 360, 360)}<figcaption>{n}</figcaption></figure>' for k, n in GAL)
faq = ''.join(f'<details><summary>{q}</summary><p>{r}</p></details>' for q, r in FAQ)

H = f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Cadernos Flor em 6 Passos: aprenda a desenhar flores</title>
<meta name="description" content="Cadernos digitais com 105 flores e folhas em 6 passos. Você abre no app, imprime e desenha.">
<meta property="og:title" content="Você não é ruim de desenho. Te ensinaram errado.">
<meta property="og:description" content="105 flores e folhas em 6 passos, em cadernos que ficam no seu celular.">
<meta property="og:image" content="https://flor-em-6-passos.vercel.app/img/og.jpg">
<meta name="theme-color" content="#fbe3e3">
<link rel="icon" href="/icone-192.png">
<link rel="preload" href="/f/Sansita.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/img/topo.jpg" as="image" fetchpriority="high">
<!-- UTMIFY: colar aqui o script de UTMs e o pixel -->
<link rel="stylesheet" href="/estilo.css">
</head>
<body>
<header class="hero"><div class="cx">
  <div class="tit"><h1 id="titulo">Você não é ruim de desenho. <em>Te ensinaram errado.</em></h1><p class="sub">Aqui cada flor sai em 6 passos.</p></div>
  <div class="vid"><video id="topo" src="/img/topo.mp4" poster="/img/topo.jpg" width="640" height="800" muted autoplay loop playsinline preload="auto" aria-label="Mão desenhando uma flor, do lápis até a caneta"></video></div>
  <div class="acao">{bt()}<p class="mini"><b>A partir de R$10</b> · 7 dias de garantia</p></div>
</div></header>

<a class="tira" href="#bonus"><b>4 cadernos bônus inclusos no Completo</b><span>Treino · 30 dias · Cores · Jeitos de usar</span></a>

<section class="noite"><div class="cx"><h2>Da folha em branco para isso aqui</h2>
<div class="tres">{img('/img/foto-camelias.webp', 720, 960, 'Caderno com camélias pintadas')}{img('/img/foto-oliveira.webp', 720, 960, 'Caderno com ramos de oliveira')}{img('/img/foto-lirios.webp', 720, 960, 'Caderno com lírios a lápis')}{img('/img/foto-juliana-pintando.webp', 720, 960, 'Juliana pintando peônias no caderno')}</div>
<p class="cen g">105 flores, folhas e buquês. Todos em 6 passos.</p></div></section>

<section class="demo"><div class="cx duas">
  <div class="quadro" id="quadro" aria-label="Uma dália sendo desenhada em 6 passos"><svg viewBox="150 30 700 700" aria-hidden="true"></svg><ol id="nums"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li><li>6</li></ol></div>
  <div><h2>Se você faz um círculo, você faz essa flor</h2><p class="g" id="legenda" aria-live="off">Passo 1. Um círculo bem leve e a linha do cabo.</p>{bt('Quero fazer a minha')}</div>
</div></section>

<!-- RELATOS: entram aqui os prints de quem comprou -->

<section class="kit"><div class="cx"><h2>Seu kit de cadernos</h2><div class="kitg">
  <ul class="lista">{kit}</ul>
  <aside>{img('/img/foto-kit.webp', 1266, 950, 'Os 9 cadernos em cima da mesa')}<p class="mao">Kit completo, 9 cadernos</p><p class="pr"><small>R$</small>16</p><p class="mini">Pagamento único. Pix ou cartão.</p><a class="bt ck" href="{CK['c']}">QUERO COMPRAR AGORA</a><p class="mini">Prefere começar menor? <a href="#planos">Veja o Básico por R$10</a></p></aside>
</div></div></section>

<section class="app"><div class="cx"><h2>Os cadernos ficam num app só seu</h2><p class="g cen">Pagou, o acesso chega no seu <span class="nb">e-mail</span>.</p><div class="fones">
  <figure>{img('/img/app2.webp', 585, 1200, 'Tela com o passo a passo da dália')}<figcaption>Veja a flor nascer, passo por passo</figcaption></figure>
  <figure>{img('/img/app1.webp', 585, 1200, 'Tela com os desenhos já feitos marcados')}<figcaption>Marque o que já fez e o que falta</figcaption></figure>
  <figure>{img('/img/pag1.webp', 774, 1094, 'Folha A4 com os 6 passos da margarida', 'folha')}<figcaption>Imprima a folha e desenhe em casa</figcaption></figure>
</div></div></section>

<section class="bonus" id="bonus"><div class="cx"><h2>No Completo vão mais 4 cadernos</h2><ul class="bon">{bonus}</ul><div class="cen">{bt('Quero os 9 cadernos')}</div></div></section>

<section class="mostra"><div class="cx"><h2>Escolha a sua primeira flor</h2></div><div class="gal" tabindex="0" aria-label="Desenhos que vêm nos cadernos">{gal}</div></section>

<section class="planos" id="planos"><div class="cx"><h2>Qual você quer?</h2><div class="pl">
  <article class="p1"><p class="sel">Leva tudo</p><h3>Completo</h3>{img('/img/kit.webp', 1200, 1000, 'Os 9 cadernos e o app')}<p class="pr"><small>R$</small>16</p><p class="mini">Pagamento único. Pix ou cartão.</p><ul><li><b>105 desenhos</b> em 6 passos</li><li>Os 5 cadernos de desenho</li><li>Os 4 cadernos bônus</li><li>Acesso no app</li><li>Tudo pronto para imprimir</li></ul><a class="bt ck" href="{CK['c']}">QUERO COMPRAR AGORA</a></article>
  <article><h3>Básico</h3>{img('/img/basico.webp', 1200, 1000, 'Os cadernos de flores e de folhas e o app')}<p class="pr"><small>R$</small>10</p><p class="mini">Pagamento único. Pix ou cartão.</p><ul><li><b>65 desenhos</b> em 6 passos</li><li>Caderno 1: Flores</li><li>Caderno 2: Folhas e ramos</li><li>Acesso no app</li><li class="x">Sem os cadernos 3, 4 e 5</li><li class="x">Sem bônus</li></ul><a class="bt ck claro" href="{CK['b']}">QUERO COMPRAR AGORA</a></article>
</div><div class="gar"><strong>7 dias</strong><p>Abra, imprima e desenhe. Não gostou, é só pedir em até 7 dias e o dinheiro volta para a sua conta.</p></div></div></section>

<section class="quem"><div class="cx duas">{img('/img/juliana.webp', 900, 983, 'Juliana com os cadernos e o app no celular', 'retrato')}<div><h2>Oi, eu sou a Juliana</h2><p class="g">Fiz esses cadernos para quem sempre achou flor desenhada linda e trava na hora de riscar.</p><p>Nada de copiar a flor pronta. Eu te mostro o primeiro risco, depois o segundo, até o sexto.</p></div></div></section>

<section class="paraquem"><div class="cx"><h2>É para você?</h2><div class="sn"><div class="sim"><h3>Sim, se você</h3><ul><li>Sempre quis desenhar e nunca começou</li><li>Já tentou e saiu torto</li><li>Quer largar o celular um pouco no fim do dia</li></ul></div><div class="nao"><h3>Não, se você</h3><ul><li>Quer aprender a desenhar pessoas</li><li>Já desenha em nível avançado</li><li>Quer um caderno de papel entregue em casa</li></ul></div></div></div></section>

<section class="duvidas"><div class="cx faq"><h2>Dúvidas</h2>{faq}</div></section>

<section class="fim"><div class="cx cen"><h2>Sua primeira flor sai hoje</h2><p class="g">Pega um lápis. O resto está nos cadernos.</p>{bt()}</div></section>
<footer><div class="cx cen"><p>Cadernos Flor em 6 Passos</p><p>Produto digital. Nada é enviado pelos Correios. Dúvidas sobre a compra: responda o e-mail que você recebeu da Cakto.</p><p class="cred">Vídeo do topo: “Drawing a flower time lapse”, de Abuncha Art, licença <a href="https://creativecommons.org/licenses/by/3.0/">CC BY</a>, com cortes e ajuste de cor. <a href="https://www.youtube.com/watch?v=3VKBSYm_5J8">Original</a></p></div></footer>
<div class="fixa" id="fixa" hidden><span><b>9 cadernos no app</b><br>a partir de R$10</span><a class="bt" href="#planos">Quero os meus</a></div>
<script src="/pagina.js"></script>
</body>
</html>
'''
open('index.html', 'w').write(H)
