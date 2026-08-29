const botao = document.getElementById("calcularCorrente");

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

    if (!validarCalculo(qtdeMicros, potenciaMicros, tipoFornecimento)) {
        // alert("Verifique itens preenchidos.");
        return;
    }

    // qtdeMicros = Number(qtdeMicros);
    // potenciaMicros = Number(potenciaMicros);
    // tipoFornecimento = Number(tipoFornecimento);

    if (tipoFornecimento == 1) {
        alert("Não é possivel instalar micros em sistema monofásico!");
    }

    if (tipoFornecimento == 2) {
        let correnteNecessaria = calcularCorrenteBi(potenciaMicros, qtdeMicros);
        alert("Disjuntor deve suportar " + correnteNecessaria + " A");
    }

    if (tipoFornecimento == 3) {
        let correnteNecessaria = calcularCorrenteTri(potenciaMicros, qtdeMicros);
        alert("Disjuntor deve suportar " + correnteNecessaria + " A");
    }
});


