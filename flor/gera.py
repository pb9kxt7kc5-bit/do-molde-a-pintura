"""Gera flor/index.html. Rodar: python3 gera.py"""
CK={'b':'https://pay.cakto.com.br/38f3ozf','c':'https://pay.cakto.com.br/5f2hi8b'}
IT=[('girassol','Girassol'),('peonia','Peônia'),('papoula','Papoula'),('lavanda','Lavanda'),('orquidea','Orquídea'),('hibisco','Hibisco'),('monstera','Costela-de-adão'),('eucalipto','Eucalipto'),('bordo','Folha de bordo'),('p_lirio','Lírio de perfil'),('c_buque1','Buquê do campo'),('c_vaso','Tulipas no vaso')]
LV=[('livro-1-flores','34 flores','Margarida, rosa, girassol, peônia, orquídea e mais.'),('livro-2-folhas','31 folhas e ramos','Eucalipto, samambaia, oliveira, costela-de-adão.'),('livro-3-flores-em-perspectiva','12 flores de lado','A mesma flor virada, inclinada e em taça.'),('livro-4-folhas-em-perspectiva','20 folhas com volume','Folhas curvas, dobradas e torcidas.'),('livro-5-buques-e-guirlandas','8 buquês e guirlandas','Para juntar tudo e colocar na moldura.')]
BO=[('folhas-de-treino','30 folhas de treino','Para a mão tremer menos. 5 minutos por dia.'),('plano-de-30-dias','Plano de 30 dias','Você não precisa pensar no que desenhar. Já está escolhido.'),('cores-sem-erro','Cores sem erro','10 combinações prontas. Dá para usar o lápis de cor que você já tem.'),('10-jeitos-de-usar','10 jeitos de usar','Quadro, cartão, etiqueta, bordado. Nada fica na gaveta.')]
FAQ=[('Eu nunca desenhei. Vou conseguir?','Cada desenho começa com um círculo ou uma linha. Depois é só acrescentar um pouquinho em cada passo. Se quiser, você imprime a folha clara e passa o lápis por cima até pegar o jeito.'),('Como eu recebo?','Depois do pagamento chega um link no seu e-mail. Você abre e já está dentro do aplicativo, com todos os desenhos para ver e baixar.'),('Preciso instalar alguma coisa?','Não. Abre direto no navegador do celular, tablet ou computador.'),('Preciso ter impressora?','Não. Dá para acompanhar o passo a passo pela tela e desenhar em qualquer papel. Se quiser as folhas para cobrir, imprima em casa ou na papelaria. Tudo é tamanho A4.'),('Que material eu uso?','Lápis, borracha e papel sulfite. Para colorir, o lápis de cor que você já tem em casa.'),('Como funciona o “Já fiz”?','Em cada desenho tem um botão. Você toca quando termina e ele fica marcado, com a data. Assim você vê quais já fez e quais faltam. A marcação fica salva no aparelho que você usa.'),('É mensalidade?','Não. Você paga uma vez só.'),('E se eu não gostar?','Você tem 7 dias. Pede pela Cakto e recebe o dinheiro de volta.')]
b=lambda t='Quero começar hoje':f'<a class="bt" href="#planos">{t}</a>'
H=f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Flor em 6 Passos: aprenda a desenhar flores e folhas</title>
<meta name="description" content="105 desenhos de flores e folhas em 6 passos. Veja no aplicativo, imprima em casa e marque os que você já fez.">
<meta property="og:title" content="Desenhe flores lindas em 6 passos">
<meta property="og:description" content="105 desenhos para ver no aplicativo, imprimir em casa e marcar o que já fez.">
<meta property="og:image" content="https://flor-em-6-passos.vercel.app/img/kit.webp">
<meta name="theme-color" content="#f7e3d3">
<link rel="icon" href="/icone-192.png">
<link rel="preload" href="/f/LoraB.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/img/hero.webp" as="image" fetchpriority="high">
<!-- UTMIFY: colar aqui o script de UTMs e o pixel -->
<link rel="stylesheet" href="/estilo.css">
</head>
<body>
<p class="faixa">Acesso na hora · Imprime em casa · Paga uma vez só</p>
<header class="hero"><div class="cx">
  <div class="tit"><h1 id="titulo">Desenhe flores lindas em 6 passos</h1><p class="sub">Mesmo que você ache que não leva jeito. É só lápis e papel.</p></div>
  <img class="foto" src="/img/hero.webp" width="1080" height="1180" alt="Ana Carolina com os livros de flores e folhas e o aplicativo no celular">
  <div class="acao">{b('Quero desenhar minha primeira flor')}<p class="mini">A partir de R$10 · 7 dias de garantia</p></div>
</div></header>

<section class="demo"><div class="cx duas">
  <div class="quadro" id="quadro" aria-label="Uma dália sendo desenhada em 6 passos"><svg viewBox="150 30 700 700" aria-hidden="true"></svg><ol id="nums"><li>1</li><li>2</li><li>3</li><li>4</li><li>5</li><li>6</li></ol></div>
  <div><h2>Toda flor começa com um círculo</h2><p class="g" id="legenda" aria-live="off">Passo 1. Um círculo bem leve e a linha do cabo.</p><p>No primeiro passo não parece nada. No terceiro você já vê a flor. No sexto alguém pergunta: “foi você que desenhou?”</p>{b()}</div>
</div></section>

<section class="clara"><div class="cx"><h2>Olha o que você vai desenhar</h2><div class="gal">{''.join(f'<figure><img src="/t/{k}.webp" width="360" height="360" loading="lazy" alt=""><figcaption>{n}</figcaption></figure>' for k,n in IT)}</div><p class="cen g">São 105 desenhos. Todos com o mesmo passo a passo.</p></div></section>

<section><div class="cx"><h2>Cada desenho vem com 3 folhas</h2><div class="folhas">
  <figure><img src="/img/pag1.webp" width="774" height="1094" loading="lazy" alt="Folha com os 6 passos da margarida"><figcaption><b>1. Veja</b>Os 6 passos. Em laranja está o que você risca agora.</figcaption></figure>
  <figure><img src="/img/pag2.webp" width="774" height="1094" loading="lazy" alt="Folha com a margarida em linhas claras"><figcaption><b>2. Cubra</b>Passe o lápis por cima das linhas claras.</figcaption></figure>
  <figure><img src="/img/pag3.webp" width="774" height="1094" loading="lazy" alt="Folha só com as linhas guia"><figcaption><b>3. Faça sozinha</b>Só as linhas guia. O resto sai da sua mão.</figcaption></figure>
</div></div></section>

<section class="verde"><div class="cx"><h2>Tudo dentro de um aplicativo</h2><p class="g cen">Nada de perder PDF no celular.</p><div class="fones">
  <figure><img src="/img/app2.webp" width="585" height="1200" loading="lazy" alt="Tela com o passo a passo da dália"><figcaption>Veja o desenho nascer, passo por passo</figcaption></figure>
  <figure><img src="/img/app1.webp" width="585" height="1200" loading="lazy" alt="Tela com os desenhos já feitos marcados"><figcaption>Marque os que já fez e veja os que faltam</figcaption></figure>
  <figure><img src="/img/app3.webp" width="585" height="1200" loading="lazy" alt="Tela do plano de 30 dias"><figcaption>Siga 30 dias, uma flor por dia</figcaption></figure>
</div><div class="cen">{b()}</div></div></section>

<section><div class="cx"><h2>O que vem dentro</h2><div class="livros">{''.join(f'<article><img src="/img/capa-{k}.webp" width="420" height="594" loading="lazy" alt=""><div><h3>{t}</h3><p>{d}</p></div></article>' for k,t,d in LV)}</div>
<h2 class="mt">E mais 4 bônus no Completo</h2><div class="livros b4">{''.join(f'<article><img src="/img/capa-{k}.webp" width="420" height="594" loading="lazy" alt=""><div><h3>{t}</h3><p>{d}</p></div></article>' for k,t,d in BO)}</div></div></section>

<section class="clara"><div class="cx duas"><div><h2>20 minutos longe do celular</h2><p class="g">Um lápis, uma folha e ninguém te chamando.</p><p>Imprime um desenho, faz um café e senta na mesa. Quando você olhar o relógio, passou meia hora e tem uma flor no papel.</p><p>Depois escolhe onde ela vai ficar: na parede da sala, no cartão de aniversário da sua mãe ou no pote de tempero da cozinha.</p></div><img class="arte" src="/t/c_buque1.webp" width="360" height="360" loading="lazy" alt="Buquê do campo desenhado e colorido"></div></section>

<section><div class="cx duas sn"><div class="sim"><h2>É para você se</h2><ul><li>Sempre quis desenhar e nunca começou</li><li>Trava quando vê a folha em branco</li><li>Quer um passatempo calmo para fazer em casa</li><li>Pinta, borda ou faz artesanato e quer criar seus próprios desenhos</li></ul></div><div class="nao"><h2>Não é para você se</h2><ul><li>Quer aprender retrato ou desenho de pessoas</li><li>Prefere aula ao vivo com professor</li><li>Quer um livro impresso entregue em casa</li></ul></div></div></section>

<section class="planos" id="planos"><div class="cx"><h2>Escolha o seu</h2><div class="pl">
  <article class="p1"><p class="sel">Leva tudo</p><h3>Completo</h3><img src="/img/kit.webp" width="1080" height="900" loading="lazy" alt="Todos os livros e o aplicativo"><p class="pr"><small>R$</small>16</p><p class="mini">Pagamento único. Pix ou cartão.</p><ul><li><b>105 desenhos</b> em 6 passos</li><li>Aplicativo com “Já fiz”</li><li>Livros 1 a 5 para imprimir</li><li>30 folhas de treino</li><li>Plano de 30 dias</li><li>Cores sem erro</li><li>10 jeitos de usar</li></ul><a class="bt ck" href="{CK['c']}">QUERO COMPRAR AGORA</a><p class="mini">São 371 páginas prontas para imprimir.</p></article>
  <article><h3>Básico</h3><img src="/img/basico.webp" width="1080" height="900" loading="lazy" alt="Livros de flores e de folhas e o aplicativo"><p class="pr"><small>R$</small>10</p><p class="mini">Pagamento único. Pix ou cartão.</p><ul><li><b>65 desenhos</b> em 6 passos</li><li>Aplicativo com “Já fiz”</li><li>Livro 1: Flores</li><li>Livro 2: Folhas</li><li class="x">Sem perspectiva e buquês</li><li class="x">Sem bônus</li></ul><a class="bt ck claro" href="{CK['b']}">QUERO COMPRAR AGORA</a></article>
</div><div class="gar"><strong>7 dias</strong><p>Abra, imprima e desenhe. Se não gostar, peça em até 7 dias e o mesmo dinheiro que saiu da sua conta volta para ela.</p></div></div></section>

<section class="clara"><div class="cx faq"><h2>Perguntas de quem já está quase começando</h2>{''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q,a in FAQ)}</div></section>

<section class="fim"><div class="cx cen"><img src="/t/c_guirlanda1.webp" width="360" height="360" loading="lazy" alt=""><h2>A sua primeira flor pode sair hoje</h2><p class="g">Pega um lápis. O resto a gente faz junto, em 6 passos.</p>{b('Quero desenhar minha primeira flor')}</div></section>
<footer><div class="cx cen"><p>Flor em 6 Passos · Ana Carolina</p><p>Produto digital. Nada é enviado pelos Correios. Dúvidas sobre a compra: responda o e-mail que você recebeu da Cakto.</p></div></footer>
<div class="fixa" id="fixa" hidden><span><b>105 desenhos</b><br>a partir de R$10</span><a class="bt" href="#planos">Quero começar</a></div>
<script src="/pagina.js"></script>
</body>
</html>
'''
open('index.html','w').write(H)
