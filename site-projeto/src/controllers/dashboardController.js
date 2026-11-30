var dashboardModel = require("../models/dashboardModel");

function idValido(idUsuario) {
    return Number.isInteger(idUsuario) && idUsuario > 0;
}

function buscarKpis(req, res) {
    var idUsuario = Number(req.params.idUsuario);

    if (!idValido(idUsuario)) {
        res.status(400).send("Usuário inválido!");
        return;
    }

    console.log(`Recuperando os KPIs da dashboard do usuário ${idUsuario}`);

    dashboardModel.buscarKpis(idUsuario).then(function (resultado) {
        res.status(200).json(resultado[0]);
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar os KPIs.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarAvaliacoesMesPais(req, res) {
    var idUsuario = Number(req.params.idUsuario);

    if (!idValido(idUsuario)) {
        res.status(400).send("Usuário inválido!");
        return;
    }

    console.log(`Recuperando as avaliações por mês e país do usuário ${idUsuario}`);

    dashboardModel.buscarAvaliacoesMesPais(idUsuario).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!");
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as avaliações por mês e país.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarTopPontos(req, res) {
    var idUsuario = Number(req.params.idUsuario);

    if (!idValido(idUsuario)) {
        res.status(400).send("Usuário inválido!");
        return;
    }

    console.log(`Recuperando os pontos turísticos mais bem avaliados do usuário ${idUsuario}`);

    dashboardModel.buscarTopPontos(idUsuario).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!");
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar os pontos turísticos.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarPontosOrdenados(req, res) {
    var idUsuario = Number(req.params.idUsuario);

    if (!idValido(idUsuario)) {
        res.status(400).send("Usuário inválido!");
        return;
    }

    console.log(`Recuperando as avaliações ordenadas por nota do usuário ${idUsuario}`);

    dashboardModel.buscarPontosOrdenados(idUsuario).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!");
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar as avaliações ordenadas.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

function buscarNotaPorPais(req, res) {
    var idUsuario = Number(req.params.idUsuario);

    if (!idValido(idUsuario)) {
        res.status(400).send("Usuário inválido!");
        return;
    }

    console.log(`Recuperando a nota média por país do usuário ${idUsuario}`);

    dashboardModel.buscarNotaPorPais(idUsuario).then(function (resultado) {
        if (resultado.length > 0) {
            res.status(200).json(resultado);
        } else {
            res.status(204).send("Nenhum resultado encontrado!");
        }
    }).catch(function (erro) {
        console.log(erro);
        console.log("Houve um erro ao buscar a nota por país.", erro.sqlMessage);
        res.status(500).json(erro.sqlMessage);
    });
}

module.exports = {
    buscarKpis,
    buscarAvaliacoesMesPais,
    buscarTopPontos,
    buscarPontosOrdenados,
    buscarNotaPorPais
};
