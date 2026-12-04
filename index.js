let nameHeroi = "Dhovakin"
let experiencia = 5300

switch(true){

    case experiencia <= 1000:
    nivel = "Ferro"
    console.log("O herói de nome " + nameHeroi + " está no nível " + nivel);
    break;

    case experiencia >= 1001 && experiencia <= 2000:
    nivel = "Bronze"
    console.log("O herói de nome " + nameHeroi + " está no nível " + nivel);
    break;

    case experiencia >= 2001 && experiencia <= 5000:
    nivel = "Prata"
    console.log("O herói de nome " + nameHeroi + " está no nível " + nivel);
    break;

    case experiencia >= 5001 && experiencia <= 7000:
    nivel = "Ouro"
    console.log("O herói de nome " + nameHeroi + " está no nível " + nivel);
    break;

    case experiencia >= 7001 && experiencia <= 8000:
    nivel = "Platina"
    console.log("O herói de nome " + nameHeroi + " está no nível " + nivel);
    break;

    case experiencia >= 8001 && experiencia <= 9000:
    nivel = "Ascendente"
    console.log("O herói de nome " + nameHeroi + " está no nível " + nivel);
    break;

    case experiencia >= 9001 && experiencia <= 10000:
    nivel = "Imortal"
    console.log("O herói de nome " + nameHeroi + " está no nível " + nivel);
    break;

    case experiencia >= 10001:
    nivel = "Radiante"
    console.log("O herói de nome " + nameHeroi + " está no nível " + nivel);
    break;
}
