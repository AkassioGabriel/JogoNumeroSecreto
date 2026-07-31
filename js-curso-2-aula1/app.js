let listaNumeroEscolhido = [];
let numeroMaximo = 10;
let numeroSecreto = gerarNumero();
let tentativas = 1;
mensagemInicial();

function exibirTextoTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female',{rate:1.2});
}
function mensagemInicial (){
    exibirTextoTela('h1','feijao com farinha?');
exibirTextoTela(`p`,`Escolha um numero de 1 a ${numeroMaximo}`);
}

function verificarChute(){
    let chute = document.querySelector('input').value;
    console.log(chute == numeroSecreto);
    if (chute == numeroSecreto){
        exibirTextoTela('h1', 'ACERTOU BIGAS');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = (`marcha acertou com ${tentativas} ${palavraTentativa}`);
        exibirTextoTela('p', mensagemTentativas);
        document.getElementById("reiniciar").removeAttribute('disabled');
    }else {
        if(chute > numeroSecreto) {
        exibirTextoTela('h1','é menor');
    }else {
        exibirTextoTela('h1','é mais');    
    }
    tentativas++;
    limparCampo();
}
}

function gerarNumero(){
    let numeroEscolhido = parseInt(Math.random()*numeroMaximo + 1);
    let quantidadeElementosLista = listaNumeroEscolhido.length;
    if (quantidadeElementosLista == numeroMaximo){
        listaNumeroEscolhido = [];
    }


    if(listaNumeroEscolhido.includes(numeroEscolhido)){
    return gerarNumero();
    
}else{
    listaNumeroEscolhido.push(numeroEscolhido);
    console.log(listaNumeroEscolhido);
    return numeroEscolhido;
}
}
function limparCampo (){
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo(reiniciar){
    numeroSecreto = gerarNumero();
    limparCampo();
    tentativas = 1;
   mensagemInicial ();
   document.getElementById('reiniciar').setAttribute('disable',true);
}
  
