const prompt = require("prompt-sync")();

let vitorias;
let derrotas;
let saldo;

pedirInfo();
saldo = calcularSaldo(vitorias, derrotas);
exibirRankeadas(saldo);

function pedirInfo() {
    vitorias = parseInt(prompt("Digite o número de vitórias: "));
    derrotas = parseInt(prompt("Digite o número de derrotas: "));
}

function calcularSaldo(vitorias, derrotas) {
    return vitorias - derrotas;
}

function exibirRankeadas(saldo)
{
    if (saldo < 10)
        exibirMensagem("Ferro");
    else if (saldo >= 11 && saldo <= 20)
        exibirMensagem("Bronze");
    else if (saldo >= 21 && saldo <= 50)
        exibirMensagem("Prata");
    else if (saldo >= 51 && saldo <= 80)
        exibirMensagem("Ouro");
    else if (saldo >= 81 && saldo <= 90)
        exibirMensagem("Diamante");
    else if (saldo >= 91 && saldo <= 100)
        exibirMensagem("Lendário");
    else if (saldo >= 101)
        exibirMensagem("Imortal");
}

function exibirMensagem(classificacao){
    console.log(`O Herói tem saldo de ${saldo} e está no nível ${classificacao}`);
}
