var database = require("../database/config");

function buscarKpis(idUsuario) {
    var instrucaoSql = `
        SELECT COUNT(*) AS destinos,
               COUNT(DISTINCT pais) AS paises,
               IFNULL(SUM(tempoEstadia), 0) AS dias,
               (SELECT ROUND(AVG(c.nota), 1)
                  FROM comentario AS c
                  JOIN destino AS d2 ON d2.idDestino = c.fkDestino
                 WHERE d2.fkCadastro = ?) AS notaMedia,
               (SELECT COUNT(*)
                  FROM comentario AS c
                  JOIN destino AS d3 ON d3.idDestino = c.fkDestino
                 WHERE d3.fkCadastro = ?) AS avaliacoes
          FROM destino
         WHERE fkCadastro = ?;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, "select", [idUsuario, idUsuario, idUsuario]);
}

function buscarDistribuicaoNotas(idUsuario) {
    var instrucaoSql = `
        SELECT ROUND(c.nota) AS estrelas, COUNT(*) AS quantidade
          FROM comentario AS c
          JOIN destino AS d ON d.idDestino = c.fkDestino
         WHERE d.fkCadastro = ?
         GROUP BY ROUND(c.nota);
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, "select", [idUsuario]);
}

function buscarAvaliacoesMesPais(idUsuario) {
    var instrucaoSql = `
        SELECT DATE_FORMAT(c.dtAvaliacao, '%Y-%m') AS mes,
               d.pais,
               ROUND(c.nota) AS estrelas,
               COUNT(*) AS quantidade
          FROM comentario AS c
          JOIN destino AS d ON d.idDestino = c.fkDestino
         WHERE d.fkCadastro = ?
           AND YEAR(c.dtAvaliacao) = YEAR(CURDATE())
         GROUP BY mes, d.pais, estrelas
         ORDER BY mes;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, "select", [idUsuario]);
}

function buscarTopPontos(idUsuario) {
    var instrucaoSql = `
        SELECT c.pontoTuristico, c.nota, d.cidade, d.pais
          FROM comentario AS c
          JOIN destino AS d ON d.idDestino = c.fkDestino
         WHERE d.fkCadastro = ?
         ORDER BY c.nota DESC, c.dtAvaliacao DESC
         LIMIT 3;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, "select", [idUsuario]);
}

function buscarNotaPorPais(idUsuario) {
    var instrucaoSql = `
        SELECT d.pais,
               ROUND(AVG(c.nota), 1) AS media,
               COUNT(DISTINCT d.idDestino) AS qtdDestinos,
               COUNT(*) AS avaliacoes
          FROM comentario AS c
          JOIN destino AS d ON d.idDestino = c.fkDestino
         WHERE d.fkCadastro = ?
         GROUP BY d.pais
         ORDER BY media DESC;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, "select", [idUsuario]);
}

module.exports = {
    buscarKpis,
    buscarDistribuicaoNotas,
    buscarAvaliacoesMesPais,
    buscarTopPontos,
    buscarNotaPorPais
};
