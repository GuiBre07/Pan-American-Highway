// Configuração padrão dos gráficos (vale para todos os gráficos das dashboards)
Chart.defaults.font.family = "'IBM Plex Mono', monospace";
Chart.defaults.color = '#6E6F7C';
Chart.defaults.borderColor = 'rgba(110, 111, 124, 0.15)';
Chart.defaults.maintainAspectRatio = false;
Chart.defaults.plugins.legend.display = false;

// Busca uma rota da API passando o id do usuário no final
// (status 204 = nenhum resultado, então devolvemos uma lista vazia)
function buscar(rota) {
    return fetch(rota + sessionStorage.ID_USUARIO, { cache: 'no-store' })
        .then(function (resposta) {
            if (resposta.status == 204) {
                return [];
            }
            return resposta.json();
        });
}

// Evita que um texto digitado pelo usuário (ex.: <script>) quebre a página
function seguro(texto) {
    let div = document.createElement('div');
    div.textContent = texto;
    return div.innerHTML;
}

// 4.5 -> "4,5"
function decimal(numero) {
    return Number(numero).toFixed(1).replace('.', ',');
}

// 4 -> ★★★★☆ (as estrelas com a classe "on" ficam acesas)
function estrelas(nota) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.round(nota)) {
            html += '<span class="on">★</span>';
        } else {
            html += '<span>★</span>';
        }
    }
    return `<span class="estrelas">${html}</span>`;
}
