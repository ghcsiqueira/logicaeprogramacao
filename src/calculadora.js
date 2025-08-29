function somarDoisNumeros (valor1, valor2) {
    const resultado = valor1 + valor2;
    return resultado;
}


function calcularMediaDoisNumeros (valor1, valor2) {
    const resultadoSomarDoisValores = somarDoisNumeros(valor1, valor2);

    const resultadoDaMediaSomarDoisValores = resultadoDaMediaSomarDoisValores / 2;

    return resultadoSomarDoisValores;
}

module.exports = {
    somarDoisNumeros
}