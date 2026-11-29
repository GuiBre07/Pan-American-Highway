var database = require("../database/config");

function buscarUsuario(idUsuario) {
    var instrucaoSql = `
        SELECT idCadastro FROM cadastro WHERE idCadastro = ?;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, "select", [idUsuario]);
}

function cadastrar(pais, sigla, cidade, tempoEstadia, idUsuario) {
    var instrucaoSql = `
        INSERT INTO destino (pais, sigla, cidade, tempoEstadia, fkCadastro) VALUES (?, ?, ?, ?, ?);
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, "insert", [pais, sigla, cidade, tempoEstadia, idUsuario]);
}

function listar(idUsuario) {
    var instrucaoSql = `
        SELECT idDestino, pais, sigla, cidade, tempoEstadia FROM destino WHERE fkCadastro = ? ORDER BY pais, cidade;
    `;
    console.log("Executando a instrução SQL: \n" + instrucaoSql);
    return database.executar(instrucaoSql, "select", [idUsuario]);
}

module.exports = {
    buscarUsuario,
    cadastrar,
    listar
};
