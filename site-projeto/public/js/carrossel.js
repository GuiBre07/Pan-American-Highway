

const paradas = [
  {
    local: 'Argentina · 2025',
    titulo: 'Bariloche e a primeira neve',
    resumo: 'A primeira vez fora do Brasil, e a primeira vez abaixo de zero.',
    imagem: 'assets/imgs/montanha.JPEG',
    ancora: '#bariloche'
  },
  {
    local: 'Canadá · 2026',
    titulo: 'Intercâmbio em Vancouver',
    resumo: 'Dois meses morando sozinho e vivendo a cidade como morador.',
    imagem: 'assets/imgs/publicLib.JPEG',
    ancora: '#vancouver'
  },
  {
    local: 'Estados Unidos · 2026',
    titulo: 'Reencontro em Boston',
    resumo: 'Doze anos depois, a família de novo, e um jogo dos Celtics.',
    imagem: 'assets/imgs/prudentialCenter.JPEG',
    ancora: '#boston'
  },
  {
    local: 'Estados Unidos · 2026',
    titulo: 'Nova York, um sonho de cinema',
    resumo: 'A Times Square que eu só conhecia pelos filmes.',
    imagem: 'assets/imgs/timesSquare.JPEG',
    ancora: '#nova-york'
  }
];

const TEMPO_ANIMACAO = 900;

const areaCards = document.querySelector('.sb-car-cards');
const areaTexto = document.querySelector('.sb-car-texto');
const numero    = document.querySelector('.sb-car-numero');
const barra     = document.querySelector('.sb-car-barra');
const botaoAnt  = document.querySelector('.sb-car-ant');
const botaoProx = document.querySelector('.sb-car-prox');

let htmlCards = '';
for (let i = 0; i < paradas.length; i++) {
  htmlCards += `
    <div class="sb-car-card" style="background-image: url('${paradas[i].imagem}')">
      <div class="sb-car-mini" aria-hidden="true">
        <span>${paradas[i].local}</span>
        <strong>${paradas[i].titulo}</strong>
      </div>
    </div>`;
}
areaCards.innerHTML = htmlCards;

const cards = document.querySelectorAll('.sb-car-card');

let ordem = [];
for (let i = 0; i < paradas.length; i++) {
  ordem.push(i);
}

let animando = false;

function posicionar() {
  for (let posicao = 0; posicao < ordem.length; posicao++) {
    const card = cards[ordem[posicao]];
    card.style.setProperty('--pos', posicao);
    card.classList.toggle('ativo', posicao === 0);
  }
  mostrarTexto(ordem[0]);
}

let timerTexto;
function mostrarTexto(indice) {
  const p = paradas[indice];

  areaTexto.classList.remove('visivel');
  clearTimeout(timerTexto);

  timerTexto = setTimeout(() => {
    areaTexto.innerHTML = `
      <span class="sb-sobrelinha"><span>${p.local}</span></span>
      <h2>${p.titulo}</h2>
      <p>${p.resumo}</p>
      <a href="${p.ancora}" class="sb-link-seta">Ler o capítulo <span aria-hidden="true">↓</span></a>`;

    numero.textContent = String(indice + 1).padStart(2, '0');
    areaTexto.classList.add('visivel');
  }, 450);
}

function avancar() {
  reiniciarBarra();
  if (animando) {
    return;
  }
  animando = true;

  const antigo = cards[ordem[0]];
  ordem.push(ordem.shift());

  antigo.classList.add('saindo');
  posicionar();

  setTimeout(() => {
    antigo.classList.add('sem-transicao', 'chegando');
    antigo.classList.remove('saindo');
    antigo.offsetWidth;
    antigo.classList.remove('sem-transicao', 'chegando');
    animando = false;
  }, TEMPO_ANIMACAO);
}

function voltar() {
  reiniciarBarra();
  if (animando) {
    return;
  }
  animando = true;

  ordem.unshift(ordem.pop());
  posicionar();

  setTimeout(() => { animando = false; }, TEMPO_ANIMACAO);
}

function reiniciarBarra() {
  barra.classList.remove('rodando');
  barra.offsetWidth;
  barra.classList.add('rodando');
}

barra.addEventListener('animationend', avancar);
botaoProx.addEventListener('click', avancar);
botaoAnt.addEventListener('click', voltar);

posicionar();
reiniciarBarra();
