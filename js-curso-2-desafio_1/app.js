let titulo = document.querySelector('h1');
titulo.innerHTML = ('boas vindas');
let texto = document.getElementById('resultado');
texto.innerHTML = 'salve';
console.log(document.querySelector('#resultado'));


//desafio 1 
function imcCalc() {
    let peso = Number(prompt('Qual seu peso?'));
    let altura = Number(prompt('Qual sua altura').replace(',', '.'));

   let imc = peso / (altura * altura);
    if (imc >= 30) {
    alert(`${imc.toFixed(2)} ta obeso pai dale monjaro`);
} else if (imc >= 25) {
    alert(`${imc.toFixed(2)} ta gordin chefe`);
} else if (imc >= 19) {
    alert(`${imc.toFixed(2)} é us guri`);
} else {
    alert(`${imc.toFixed(2)} de lado some`);
}
return imc;
}
//desafio 2
function fatorial (){
    let resultado =1;
    let numero = Number(prompt('fala um p calcula o fator'));
for (numero = numero; numero > 1; numero--){
    resultado *= numero
    
}
alert(`fator é ${resultado} mochefe`);
console.log (resultado);
return resultado;

}
//desafio 3
function dolar (){
    let real = Number(prompt ('quantos dolar é p converte'));
    let conversao = real * 5.12; 
    console.log (conversao);
alert(`${real} dolar é ${conversao} reais`);
return conversao;
}


function perimetro() {
    let tipo = prompt('Digite R para retangular ou C para circular').toLowerCase();

    if (tipo === 'r') {
        let altura = Number(prompt('Digite a altura:'));
        let largura = Number(prompt('Digite a largura:'));

        let area = altura * largura;
        let perimetro = 2 * (altura + largura);

        alert(`Área: ${area}\nPerímetro: ${perimetro}`);
    } else if (tipo === 'c') {
        let raio = Number(prompt('Digite o raio:'));
        let pi = 3.14;

        let area = pi * raio ** 2;
        let perimetro = 2 * pi * raio;

        alert(`Área: ${area.toFixed(2)}\nPerímetro: ${perimetro.toFixed(2)}`);
    } else {
        alert('Opção inválida!');
    }
}

function tabuada() {
    let numero = Number(prompt("Digite um número:"));
    let resultado = document.getElementById('resultado');

    let texto = '';

    for (let i = 1; i <= 10; i++) {
        texto += `${numero} x ${i} = ${numero * i}<br>`;
    }

    resultado.innerHTML = texto;
}



