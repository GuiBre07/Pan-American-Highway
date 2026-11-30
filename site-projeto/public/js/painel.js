

var CORES_NOTAS = { 5: '#D8125B', 4: '#F0588E', 3: '#F9A8C6', 2: '#8A8C9C', 1: '#5A5C6B' };

var idUsuario = sessionStorage.ID_USUARIO;

// Busca uma rota da API para o usuário logado. 204 (sem conteúdo) vira lista vazia.
function buscar(rota) {
    return fetch(rota + idUsuario, { cache: 'no-store' }).then(function (resposta) {
        if (resposta.status == 204) {
            return [];
        }
        if (!resposta.ok) {
            throw new Error('Erro ' + resposta.status + ' em ' + rota);
        }
        return resposta.json();
    });
}

function somar(lista) {
    var total = 0;
    for (var i = 0; i < lista.length; i++) {
        total += lista[i];
    }
    return total;
}

function mediaNotas(avaliacoes) {
    if (avaliacoes.length == 0) {
        return null;
    }
    return somar(avaliacoes.map(function (a) { return a.nota; })) / avaliacoes.length;
}

function mesesDoAno() {
    var nomes = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    var ano = new Date().getFullYear();
    return nomes.map(function (nome) {
        return { rotulo: nome, ano: ano };
    });
}

function seguro(valor) {
    var div = document.createElement('div');
    div.textContent = valor;
    return div.innerHTML;
}

function decimal(numero) {
    return Number(numero).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

function estrelas(nota) {
    var arredondada = Math.round(nota);
    var html = '';
    for (var i = 1; i <= 5; i++) {
        html += '<span class="' + (i <= arredondada ? 'on' : '') + '">★</span>';
    }
    return '<span class="estrelas" role="img" aria-label="' + arredondada + ' de 5 estrelas">' + html + '</span>';
}

// Visual comum a todos os gráficos, configurado uma vez só.
Chart.defaults.font.family = "'IBM Plex Mono', monospace";
Chart.defaults.font.size = 11;
Chart.defaults.color = '#6E6F7C';
Chart.defaults.maintainAspectRatio = false;
Chart.defaults.plugins.legend.display = false;
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(31, 32, 40, 0.96)';
Chart.defaults.plugins.tooltip.borderColor = 'rgba(255, 255, 255, 0.1)';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.padding = 12;
Chart.defaults.plugins.tooltip.displayColors = false;
Chart.defaults.plugins.tooltip.titleColor = '#6E6F7C';
Chart.defaults.plugins.tooltip.titleFont = { weight: 'normal' };
Chart.defaults.plugins.tooltip.bodyFont = { family: "'Barlow', sans-serif", size: 13 };

var EIXO_X = { grid: { display: false }, border: { display: false } };
var EIXO_Y = {
    beginAtZero: true,
    border: { display: false },
    grid: { color: 'rgba(110, 111, 124, 0.15)' },
    ticks: { precision: 0 }
};

function textoAvaliacoes(quantidade) {
    return quantidade == 1 ? '1 avaliação' : quantidade + ' avaliações';
}

// DASHBOARD GERAL: gráfico de linhas com a quantidade de avaliações em cada mês.
// valores = 12 números, um por mês (jan até dez).
function desenharGraficoLinhaMes(canvasId, valores) {
    var meses = mesesDoAno();

    new Chart(document.getElementById(canvasId), {
        type: 'line',
        data: {
            labels: meses.map(function (m) { return m.rotulo.toUpperCase(); }),
            datasets: [{
                data: valores,
                borderColor: '#D8125B',
                backgroundColor: 'rgba(216, 18, 91, 0.12)',
                borderWidth: 3,
                // 'monotone' suaviza a linha sem ela passar acima/abaixo dos valores reais.
                cubicInterpolationMode: 'monotone',
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointBackgroundColor: '#D8125B'
            }]
        },
        options: {
            interaction: { mode: 'index', intersect: false },
            plugins: {
                tooltip: {
                    callbacks: {
                        title: function (itens) {
                            var m = meses[itens[0].dataIndex];
                            return m.rotulo + ' ' + m.ano;
                        },
                        label: function (item) { return textoAvaliacoes(item.raw); }
                    }
                }
            },
            scales: {
                x: Object.assign({}, EIXO_X, {
                    // O mês atual fica em fúcsia.
                    ticks: { color: function (c) { return c.index === new Date().getMonth() ? '#D8125B' : '#6E6F7C'; } }
                }),
                y: EIXO_Y
            }
        }
    });
}

// DASHBOARD POR PAÍS: gráfico de barras com a quantidade de avaliações por estrela.
// valores = 5 números: quantas avaliações de 1★, 2★, 3★, 4★ e 5★.
var graficoEstrelas = null;

function desenharGraficoEstrelas(canvasId, valores) {
    // Ao trocar de país o gráfico já existe: só troca os valores para animar.
    if (graficoEstrelas) {
        graficoEstrelas.data.datasets[0].data = valores;
        graficoEstrelas.update();
        return;
    }

    graficoEstrelas = new Chart(document.getElementById(canvasId), {
        type: 'bar',
        data: {
            labels: ['1★', '2★', '3★', '4★', '5★'],
            datasets: [{
                data: valores,
                // Cada barra com a cor da sua nota (cinza para 1★ até fúcsia para 5★).
                backgroundColor: [CORES_NOTAS[1], CORES_NOTAS[2], CORES_NOTAS[3], CORES_NOTAS[4], CORES_NOTAS[5]],
                borderRadius: 4,
                maxBarThickness: 56
            }]
        },
        options: {
            plugins: {
                tooltip: {
                    callbacks: {
                        title: function (itens) {
                            return itens[0].label.replace('★', ' estrela' + (itens[0].dataIndex == 0 ? '' : 's'));
                        },
                        label: function (item) { return textoAvaliacoes(item.raw); }
                    }
                }
            },
            scales: {
                x: Object.assign({}, EIXO_X, { ticks: { font: { size: 13 } } }),
                y: EIXO_Y
            }
        }
    });
}

function barrasNota(id, itens) {
    var html = '';
    itens.forEach(function (item, i) {
        html += '<div class="col-nota' + (i == 0 ? ' lider' : '') + '">'
            + '<span class="col-valor">' + decimal(item.media) + '</span>'
            + '<span class="col-trilho"><span class="col-barra" data-altura="' + (item.media / 5) * 100 + '"></span></span>'
            + '<span class="col-rotulo" title="' + seguro(item.nome) + '">' + seguro(item.nome) + '</span>'
            + '</div>';
    });
    document.getElementById(id).innerHTML = html;
}

// Dois frames: o primeiro desenha as barras com altura 0, o segundo aplica a altura e a transição do CSS anima.
function animarBarras() {
    requestAnimationFrame(function () {
        requestAnimationFrame(function () {
            document.querySelectorAll('[data-altura]').forEach(function (b) {
                b.style.height = b.dataset.altura + '%';
            });
        });
    });
}

function textoPeriodo() {
    var m = mesesDoAno();
    return m[0].rotulo + ' ' + m[0].ano + ' – ' + m[11].rotulo + ' ' + m[11].ano;
}
