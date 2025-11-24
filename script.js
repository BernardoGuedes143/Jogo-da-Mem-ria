    import mudarVerso from "./scripts/mudarVerso.js";
    import selecioneAleatorio from "./scripts/selecioneAleatorio.js";
    import verificarResposta from "./scripts/verificarResposta.js";
    const botao = document.getElementById("botao")
    botao.addEventListener("click",function(event){
        event.preventDefault()
    let timer = document.getElementById("timer")
    let tempoRestante = 10
    let intervalo = setInterval(()=>{
        timer.textContent = tempoRestante
        tempoRestante--
        if(tempoRestante<0){
            clearInterval(intervalo);
            mudarVerso();
            selecioneAleatorio();
            verificarResposta(aleatorio);
        }
    }, 1000)

    
})

const leao = document.getElementById("leao");
leao.addEventListener("click",function(event){
    leao.style.border = "10px solid blue"
})

const hamster = document.getElementById("hamster");
hamster.addEventListener("click",function(event){
    hamster.style.border = "10px solid blue"
})

const cachorro = document.getElementById("cachorro");
cachorro.addEventListener("click",function(event){
    cachorro.style.border = "10px solid blue"
})

const gato = document.getElementById("gato");
gato.addEventListener("click",function(event){
    gato.style.border = "10px solid blue"
})

const calopsita = document.getElementById("calopsita");
calopsita.addEventListener("click",function(event){
    calopsita.style.border = "10px solid blue"
})

const mico = document.getElementById("mico");
mico.addEventListener("click",function(event){
    mico.style.border = "10px solid blue"
})

const papagaio = document.getElementById("papagaio");
papagaio.addEventListener("click",function(event){
    papagaio.style.border = "10px solid blue"
})

const peixe = document.getElementById("peixe");
peixe.addEventListener("click",function(event){
    peixe.style.border = "10px solid blue"
})

const peixe2 = document.getElementById("peixe2");
peixe2.addEventListener("click",function(event){
    peixe2.style.border = "10px solid blue"
})

const papagaio2 = document.getElementById("papagaio2");
papagaio2.addEventListener("click",function(event){
    papagaio2.style.border = "10px solid blue"
})

const hamster2 = document.getElementById("hamster2");
hamster2.addEventListener("click",function(event){
    hamster2.style.border = "10px solid blue"
})

const leao2 = document.getElementById("leao2");
leao2.addEventListener("click",function(event){
    leao2.style.border = "10px solid blue"
})

const cachorro2 = document.getElementById("cachorro2");
cachorro2.addEventListener("click",function(event){
    cachorro2.style.border = "10px solid blue"
})

const gato2 = document.getElementById("gato2");
gato2.addEventListener("click",function(event){
    gato2.style.border = "10px solid blue"
})

const mico2 = document.getElementById("mico2");
mico2.addEventListener("click",function(event){
    mico2.style.border = "10px solid blue"
})

const calopsita2 = document.getElementById("calopsita2");
calopsita2.addEventListener("click",function(event){
    calopsita2.style.border = "10px solid blue"
})

let alternativas = ["leao","hamster","cachorro","gato","calopsita","mico","papagaio","peixe"]

const aleatorio = alternativas[Math.floor(Math.random() * alternativas.length)];


document.getElementById("botaoembaralhar").addEventListener("click",function(event){
    const container1 = document.getElementById("container1")
    const fotos = Array.from(container1.children)
    for (let i = fotos.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fotos[i], fotos[j]] = [fotos[j], fotos[i]];
    }

    fotos.forEach(elemento => {
        container1.appendChild(elemento)
    })

    const container2 = document.getElementById("container2")
    const fotos2 = Array.from(container2.children)
    for (let i = fotos2.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [fotos2[i], fotos2[j]] = [fotos2[j], fotos2[i]];
    }

    fotos2.forEach(elemento => {
        container2.appendChild(elemento)
    })
})





