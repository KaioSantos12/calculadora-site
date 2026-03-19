function atualizarTela(callback){
    let tela = document.getElementById("tela");
    callback(tela);
}

// adiciona valor
function add(valor){
    atualizarTela(function(tela){
        tela.value += valor;
    });
}

// limpa tudo
function limpar(){
    atualizarTela(function(tela){
        tela.value = "";
    });
}

// apaga último caractere
function apagar(){
    atualizarTela(function(tela){
        tela.value = tela.value.slice(0, -1);
    });
}

// calcula expressão
function calcular(){
    atualizarTela(function(tela){
        try{
            tela.value = eval(tela.value);
        } catch {
            tela.value = "Erro";
        }
    });
}