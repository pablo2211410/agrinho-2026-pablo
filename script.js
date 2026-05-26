let sustentabilidade = 50;
let economia = 50;
let populacao = 50;
let agua = 50;

function iniciarSimulacao(){

    alert(
    "🌆 Bem-vindo ao AgroCity 2070!\n\nSua missão é equilibrar agro, cidade e meio ambiente."
    );

}

function boaEscolha(
    explicacao,
    sust,
    eco,
    pop,
    aguaValor
){

    sustentabilidade += sust;
    economia += eco;
    populacao += pop;
    agua += aguaValor;

    atualizarCidade();

    document.getElementById(
    "explicacao"
    ).innerHTML =
    "✅ " + explicacao;

}

function escolhaRuim(
    explicacao,
    sust,
    eco,
    pop,
    aguaValor
){

    sustentabilidade += sust;
    economia += eco;
    populacao += pop;
    agua += aguaValor;

    atualizarCidade();

    document.getElementById(
    "explicacao"
    ).innerHTML =
    "❌ " + explicacao;

}

function limitarValores(){

    sustentabilidade =
    Math.max(0,
    Math.min(100,
    sustentabilidade));

    economia =
    Math.max(0,
    Math.min(100,
    economia));

    populacao =
    Math.max(0,
    Math.min(100,
    populacao));

    agua =
    Math.max(0,
    Math.min(100,
    agua));

}

function atualizarCidade(){

    limitarValores();

    document.getElementById(
    "sustBar"
    ).style.width =
    sustentabilidade + "%";

    document.getElementById(
    "ecoBar"
    ).style.width =
    economia + "%";

    document.getElementById(
    "popBar"
    ).style.width =
    populacao + "%";

    document.getElementById(
    "aguaBar"
    ).style.width =
    agua + "%";
}

function resultadoFinal(){

    let media =
    (
    sustentabilidade +
    economia +
    populacao +
    agua
    ) / 4;

    const resultado =
    document.getElementById(
    "resultadoTexto"
    );

    if(media >= 85){

        resultado.innerHTML =
        "🏆 PARABÉNS! AgroCity virou referência sustentável no Paraná. Você equilibrou agricultura, cidade e natureza!";

    }

    else if(media >= 65){

        resultado.innerHTML =
        "🌱 AgroCity evoluiu bastante e está no caminho para um futuro sustentável.";

    }

    else if(media >= 45){

        resultado.innerHTML =
        "⚠️ Sua cidade ainda enfrenta problemas ambientais. É preciso melhorar as decisões.";

    }

    else{

        resultado.innerHTML =
        "❌ Colapso ambiental! Sua cidade perdeu o equilíbrio entre produção e meio ambiente.";

    }

}

atualizarCidade();