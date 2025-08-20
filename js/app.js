// Escolher o tipo de cadeira e quantidade
function escolhendoOsIngressos() {
    let tipoCadeira = document.getElementById('tipo-ingresso').value;
    let quantidadeCadeiras = parseInt(document.getElementById('qtd').value);

    if(quantidadeCadeiras < 0 || isNaN(quantidadeCadeiras)) {
        alert('Quantidade inválida de ingressos');
        return;
    }
    
    if(tipoCadeira == 'pista') {
        comprarPista(quantidadeCadeiras);
    } else if(tipoCadeira == 'superior') {
        comprarSuperior(quantidadeCadeiras);
    } else {
        comprarInferior(quantidadeCadeiras);
    }
}

function comprarPista(quantidadeCadeiras) {
    let qtdPista = parseInt(document.getElementById('qtd-pista').textContent);
    if (quantidadeCadeiras > qtdPista)
        alert('Quantidade indisponível de ingressos Pista');
    else {
        qtdPista = qtdPista - quantidadeCadeiras;
        document.getElementById('qtd-pista').textContent = qtdPista;
        alert('Compra realizada com sucesso!');
    }
}

function comprarSuperior(quantidadeCadeiras) {
    let qtdSuperior = parseInt(document.getElementById('qtd-superior').textContent);
    if (quantidadeCadeiras > qtdSuperior)
        alert('Quantidade indisponível de ingressos Pista');
    else {
        qtdSuperior = qtdSuperior - quantidadeCadeiras;
        document.getElementById('qtd-superior').textContent = qtdSuperior;
        alert('Compra realizada com sucesso!');
    }
}

function comprarInferior(quantidadeCadeiras) {
    let qtdInferior = parseInt(document.getElementById('qtd-inferior').textContent);
    if (quantidadeCadeiras > qtdInferior)
        alert('Quantidade indisponível de ingressos Pista');
    else {
        qtdInferior = qtdInferior - quantidadeCadeiras;
        document.getElementById('qtd-inferior').textContent = qtdInferior;
        alert('Compra realizada com sucesso!');
    }
}