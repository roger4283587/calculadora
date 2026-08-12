let teclaZero = document.getElementById("zero");
let teclaUm = document.getElementById("um");
let teclaDois = document.getElementById("dois");
let teclaTres = document.getElementById("tres");
let teclaQuatro = document.getElementById("quatro");
let teclaCinco = document.getElementById("cinco");
let teclaSeis = document.getElementById("seis");
let teclaSete = document.getElementById("sete");
let teclaOito = document.getElementById("oito");
let teclaNove = document.getElementById("nove");
let teclaPonto = document.getElementById("ponto");
let teclaSoma = document.getElementById("soma");
let teclaSub = document.getElementById("sub");
let teclaMult = document.getElementById("mult");
let teclaDiv = document.getElementById("divisao");
let teclaIgual = document.getElementById("igual");
let teclaRemover = document.getElementById("remover")
let tela = document.getElementById("campo");

teclaRemover.addEventListener("click", function ()  {
    campo.value = campo.value.slice(0, -1);
    
});

teclaZero.addEventListener("click", function() {
    campo.value += 0;
});

teclaUm.addEventListener("click", function(){
    campo.value += 1;
});

teclaDois.addEventListener("click", function(){
    campo.value += 2;
});

teclaTres.addEventListener("click", function(){
    campo.value += 3;
});

teclaQuatro.addEventListener("click", function(){
    campo.value += 4;
});

teclaCinco.addEventListener("click", function(){
    campo.value += 5;
});

teclaSeis.addEventListener("click", function(){
    campo.value += 6;
});

teclaSete.addEventListener("click", function(){
    campo.value += 7;
});

teclaOito.addEventListener("click", function(){
    campo.value += 8;
});

teclaNove.addEventListener("click", function(){
    campo.value += 9;
});

teclaPonto.addEventListener("click", function(){
    campo.value += ".";
});

let operacao = "";
let valores = [];

teclaSoma.addEventListener("click", function(){
    let numero = parseFloat(campo.value) || 0;
    valores.push(numero);
    campo.value = '';
    operacao = "soma";

});

teclaSub.addEventListener("click", function(){
    let numero = parseFloat(campo.value) || 0;
    valores.push(numero);
    campo.value = '';
    operacao = "sub";

});

teclaMult.addEventListener("click", function(){
    let numero = parseFloat(campo.value) || 0;
    valores.push(numero);
    campo.value = '';
    operacao = "mult";

});

teclaDiv.addEventListener("click", function(){
    let numero = parseFloat(campo.value) || 0;
    valores.push(numero);
    campo.value = '';
    operacao = "div";

});

teclaIgual.addEventListener("click", function(){

    if (operacao === "") {
        alert("Error");
        return;
    }
    
    let ultimoNumero = parseFloat(campo.value) || 0;
    valores.push(ultimoNumero);
    
    let resultado = 0;
    
    switch (operacao) {
        case "soma":
            for (let i = 0; i < valores.length; i++) {
                resultado += valores[i];
            }
            break;
        case "sub":
            resultado = valores[0];
            for (let i = 1; i < valores.length; i++) {
                resultado -= valores[i];
            }
            break;
        case "mult":
            resultado = 1;
            for (let i = 0; i < valores.length; i++) {
                resultado *= valores[i];
            }
            break;
        case "div":
            resultado = valores[0];
            for (let i = 1; i < valores.length; i++) {
                if (valores[i] === 0) {
                    alert("Error");
                    return;
                }
                resultado /= valores[i];
            }
            break;
        default:
            alert("Error");
            return;
    }
    
    campo.value = resultado;
    
    valores = [];
    operacao = "";
});