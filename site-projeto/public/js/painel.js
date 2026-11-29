

var CORES_CATEGORIAS = ['#D8125B', '#F0588E', '#F9A8C6', '#8E1543', '#8A8C9C', '#D5D6DE'];
var CORES_NOTAS = { 5: '#D8125B', 4: '#F0588E', 3: '#F9A8C6', 2: '#8A8C9C', 1: '#5A5C6B' };

function somar(lista) {
    var total = 0;
    for (var i = 0; i < lista.length; i++) total += lista[i];
    return total;
}

function mediaNotas(avaliacoes) {
    if (avaliacoes.length == 0) return null;
    return somar(avaliacoes.map(function (a) { return a.nota; })) / avaliacoes.length;
}

function mesesDoAno() {
    var nomes = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
    var ano = new Date().getFullYear();
    var meses = [];
    for (var i = 0; i < 12; i++) {
        meses.push({
            rotulo: nomes[i],
            ano: ano,

            chave: ano + '-' + String(i + 1).padStart(2, '0')
        });
    }
    return meses;
}

var SIGLAS_PAISES = {
    'argentina': 'AR', 'bolivia': 'BO', 'brasil': 'BR', 'canada': 'CA', 'chile': 'CL',
    'colombia': 'CO', 'costa rica': 'CR', 'cuba': 'CU', 'equador': 'EC', 'el salvador': 'SV',
    'estados unidos': 'US', 'eua': 'US', 'guatemala': 'GT', 'honduras': 'HN', 'jamaica': 'JM',
    'mexico': 'MX', 'nicaragua': 'NI', 'panama': 'PA', 'paraguai': 'PY', 'peru': 'PE',
    'republica dominicana': 'DO', 'uruguai': 'UY', 'venezuela': 'VE'
};

function siglaPais(pais) {
    var chave = String(pais).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
    return SIGLAS_PAISES[chave] || chave.replace(/[^a-z]/g, '').slice(0, 2).toUpperCase();
}

function topPontos(avaliacoes, quantidade) {
    return avaliacoes.slice().sort(function (a, b) {
        return b.nota - a.nota || b.mes - a.mes;
    }).slice(0, quantidade);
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

var PIXEL_COLUNAS = 3;
var PIXEL_LINHAS = 8;
var DESLOCAMENTO = 0.27;
var graficoMes = null;

function montarPontos(series, unidade) {
    var meses = mesesDoAno();
    var capacidade = PIXEL_COLUNAS * PIXEL_LINHAS;
    var cheios = [];
    var cores = [];
    var fundo = [];
    var resumo = [];

    for (var m = 0; m < 12; m++) {

        var pilha = [];
        var partes = [];
        series.forEach(function (s) {
            var v = s.valores[m];
            for (var k = 0; k < v; k++) pilha.push(s.cor);
            if (v > 0) partes.push(s.nome + ': ' + v);
        });

        resumo.push({
            titulo: meses[m].rotulo + ' ' + meses[m].ano,
            total: pilha.length + ' ' + unidade,
            partes: partes
        });

        for (var k = 0; k < capacidade; k++) {
            var coluna = k % PIXEL_COLUNAS;
            var linha = Math.floor(k / PIXEL_COLUNAS);
            var ponto = { x: m + (coluna - 1) * DESLOCAMENTO, y: linha, mes: m };

            fundo.push(ponto);
            if (k < pilha.length) {
                cheios.push(ponto);
                cores.push(pilha[k]);
            }
        }
    }

    return { cheios: cheios, cores: cores, fundo: fundo, resumo: resumo };
}

function raioDoQuadrado(contexto) {
    var area = contexto.chart.chartArea;
    if (!area) return 4;
    var largura = (area.width / 12) * DESLOCAMENTO;
    var altura = area.height / PIXEL_LINHAS;
    return Math.max(2, Math.min(largura, altura) * 0.5);
}

function desenharGraficoMes(canvasId, series, unidade) {
    var dados = montarPontos(series, unidade);

    if (graficoMes) {
        graficoMes.data.datasets[0].data = dados.cheios;
        graficoMes.data.datasets[0].pointBackgroundColor = dados.cores;
        graficoMes.data.datasets[0].pointHoverBackgroundColor = dados.cores;
        graficoMes.$resumo = dados.resumo;
        graficoMes.update();
        return;
    }

    var meses = mesesDoAno();
    var corMudo = '#9C9DAB';
    var fonteMono = { family: "'IBM Plex Mono', monospace", size: 11 };

    graficoMes = new Chart(document.getElementById(canvasId), {
        type: 'scatter',
        data: {
            datasets: [
                {
                    label: 'Preenchidos',
                    data: dados.cheios,
                    pointStyle: 'rectRounded',
                    pointRadius: raioDoQuadrado,
                    pointHoverRadius: raioDoQuadrado,
                    pointBorderWidth: 0,
                    pointHoverBorderWidth: 0,
                    pointBackgroundColor: dados.cores,
                    pointHoverBackgroundColor: dados.cores
                },
                {
                    label: 'Fundo',
                    data: dados.fundo,
                    pointStyle: 'rectRounded',
                    pointRadius: raioDoQuadrado,
                    pointHoverRadius: raioDoQuadrado,
                    pointBorderWidth: 0,
                    pointHoverBorderWidth: 0,
                    pointBackgroundColor: 'rgba(255, 255, 255, 0.045)',
                    pointHoverBackgroundColor: 'rgba(255, 255, 255, 0.10)'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            animation: { duration: 500 },
            interaction: { mode: 'nearest', axis: 'x', intersect: false },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: 'rgba(31, 32, 40, 0.96)',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    padding: 12,
                    displayColors: false,
                    titleFont: fonteMono,
                    titleColor: corMudo,
                    bodyFont: { family: "'Barlow', sans-serif", size: 13 },

                    filter: function (item, indice) {
                        return indice === 0;
                    },
                    callbacks: {
                        title: function (itens) {
                            return graficoMes.$resumo[itens[0].raw.mes].titulo;
                        },
                        label: function (item) {
                            var r = graficoMes.$resumo[item.raw.mes];
                            return [r.total].concat(r.partes);
                        }
                    }
                }
            },
            scales: {
                x: {
                    type: 'linear',
                    min: -0.6,
                    max: 11.6,
                    grid: { display: false },
                    border: { display: false },

                    afterBuildTicks: function (eixo) {
                        eixo.ticks = meses.map(function (mes, i) { return { value: i }; });
                    },
                    ticks: {
                        font: fonteMono,
                        color: function (c) { return c.tick.value === new Date().getMonth() ? '#FFFFFF' : corMudo; },
                        callback: function (valor) { return meses[valor].rotulo.toUpperCase(); }
                    }
                },
                y: {
                    min: -0.5,
                    max: PIXEL_LINHAS - 0.5,
                    grid: { display: false },
                    border: { display: false },

                    afterBuildTicks: function (eixo) {
                        eixo.ticks = [-0.5, PIXEL_LINHAS / 2 - 0.5, PIXEL_LINHAS - 0.5].map(function (v) {
                            return { value: v };
                        });
                    },
                    ticks: {
                        font: fonteMono,
                        color: corMudo,
                        callback: function (valor) { return (valor + 0.5) * PIXEL_COLUNAS; }
                    }
                }
            }
        }
    });

    graficoMes.$resumo = dados.resumo;
}

function legenda(id, series) {
    document.getElementById(id).innerHTML = series.map(function (s) {
        return '<span><i style="background:' + s.cor + '"></i>' + seguro(s.nome) + '</span>';
    }).join('');
}

function barrasNota(id, itens) {
    var html = '';
    itens.forEach(function (item, i) {
        html += '<div class="col-nota' + (i == 0 ? ' lider' : '') + '">'
            + '<span class="col-valor">' + decimal(item.media) + '</span>'
            + '<span class="col-trilho"><span class="col-barra" data-altura="' + (item.media / 5) * 100 + '"></span></span>'
            + '<span class="col-rotulo" title="' + seguro(item.nome) + '">' + seguro(item.curto) + '</span>'
            + '</div>';
    });
    document.getElementById(id).innerHTML = html;
}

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
