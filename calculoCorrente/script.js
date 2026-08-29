const botao = document.getElementById("calcularCorrente");
const resultado = document.getElementById("resultado");

const fornecimentos = [
    { tipo: "2", correnteNominal: 50, condutor: "2x10 mm²" },
    { tipo: "2", correnteNominal: 63, condutor: "2x16 mm²" },

    { tipo: "3", correnteNominal: 40, condutor: "3x10 mm²" },
    { tipo: "3", correnteNominal: 50, condutor: "3x10 mm²" },
    { tipo: "3", correnteNominal: 63, condutor: "3x16 mm²" },
    { tipo: "3", correnteNominal: 80, condutor: "3x35 mm²" },
    { tipo: "3", correnteNominal: 100, condutor: "3x35 mm²" },
    { tipo: "3", correnteNominal: 125, condutor: "3x35 mm²" },
    { tipo: "3", correnteNominal: 150, condutor: "3x50 mm²" },
    { tipo: "3", correnteNominal: 175, condutor: "3x70 mm²" },
    { tipo: "3", correnteNominal: 200, condutor: "3x95 mm²" }
]

function calcularCorrenteBi(potenciaMicros, qtdeMicros) {
    let potenciaTotalMicros = potenciaMicros * qtdeMicros;
    let correnteNecessaria = (potenciaTotalMicros / 220);
    return correnteNecessaria;
}

function calcularCorrenteTri(potenciaMicros, qtdeMicros) {
    let microsFaseMaisUsada = Math.ceil((qtdeMicros * 2) / 3);
    let correnteNecessaria = ((microsFaseMaisUsada * potenciaMicros) / 220);
    return correnteNecessaria;
}

function validarQuantidadeMicros(qtdeMicros) {
    if (qtdeMicros === "") {
        alert("Informe a quantidade de micros.");
        return false;
    }

    if (Number(qtdeMicros) < 1) {
        alert("Informe uma quantidade válida de micros.");
        return false;
    }

    if (!Number.isInteger(Number(qtdeMicros))) {
        alert("Informe uma quantidade válida de micros.");
        return false;
    }

    return true;
}

function validarPotenciaMicros(potenciaMicros) {
    if (potenciaMicros == "") {
        alert("Selecione a potência dos microinversores");
        return false;
    }

    return true;
}

function validarFornecimento(tipoFornecimento) {
    if (tipoFornecimento == "") {
        alert("Selecione um tipo de fornecimento.");
        return false;
    }

    return true;
}

function validarCalculo(qtdeMicros, potenciaMicros, tipoFornecimento) {
    if (!validarQuantidadeMicros(qtdeMicros)) {
        return false;
    }

    if (!validarPotenciaMicros(potenciaMicros)) {
        return false;
    }

    if (!validarFornecimento(tipoFornecimento)) {
        return false;
    }

    return true;
}

botao.addEventListener("click", function () {
    let qtdeMicros = Number(document.getElementById("quantidadeMicros").value);
    let potenciaMicros = Number(document.getElementById("potenciaMicros").value);
    let tipoFornecimento = Number(document.getElementById("tipoFornecimento").value);
    let correnteNecessaria;

    if (!validarCalculo(qtdeMicros, potenciaMicros, tipoFornecimento)) {
        return;
    }

    if (tipoFornecimento == 1) {
        resultado.innerHTML = `
        <h2>Resultado</h2>
        <p>Não é possivel instalar micros em sistemas <strong>monofásicos</strong>!</p>
        `;
    }

    if (tipoFornecimento == 2) {
        correnteNecessaria = calcularCorrenteBi(potenciaMicros, qtdeMicros);
        let fornecimento = fornecimentos.find(item => item.tipo == 2 && correnteNecessaria <= item.correnteNominal);
        if (!fornecimento) {
            correnteNecessaria = calcularCorrenteTri(potenciaMicros, qtdeMicros);
            fornecimento = fornecimentos.find(item => item.tipo == 3 && correnteNecessaria <= item.correnteNominal);
            if (!fornecimento) {
                resultado.innerHTML = `
                <h2>Resultado</h2>
                <p>A corrente calculada excede os fornecimentos de até 200 A.</p>
                `
                return;
            }
        }
        resultado.innerHTML = `
        <h2>Resultado</h2>
        <p>Corrente máxima por fase: <strong>${correnteNecessaria.toFixed(2)} A</strong></p>
        <p>Corrente nominal do disjuntor necessário: <strong>${fornecimento.correnteNominal} A</strong></p>
        <p>Condutores: <strong>${fornecimento.condutor}</strong></p>
        `
    }

    if (tipoFornecimento == 3) {
        correnteNecessaria = calcularCorrenteTri(potenciaMicros, qtdeMicros);
        let fornecimento = fornecimentos.find(item => item.tipo == 3 && correnteNecessaria <= item.correnteNominal);
        if (!fornecimento) {
            resultado.innerHTML = `
            <h2>Resultado</h2>
            <p>A corrente calculada excede os fornecimentos de até 200 A.</p>
            `
            return;
        }
        resultado.innerHTML = `
        <h2>Resultado</h2>
        <p>Corrente máxima por fase: <strong>${correnteNecessaria.toFixed(2)} A</strong></p>
        <p>Corrente nominal do disjuntor necessário: <strong>${fornecimento.correnteNominal} A</strong></p>
        <p>Condutores: <strong>${fornecimento.condutor}</strong></p>
        `
    }
});


