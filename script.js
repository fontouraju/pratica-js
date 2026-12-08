//atividade 1
const idade = 19
if (idade < 18){
    console.log ("menor de idade!")
}else{
    console.log("maior de idade!")
}

//atividade 2
for (let i=1; i < 10; i++){
    console.log(i)
}

//atividade 3
const tecnologia=["HTML", "CSS", "JavaScript","Git"]
tecnologia.forEach((tec) => {
    console.log(tec)
})

//atividade 4
const titulo = document.querySelector("#titulo")
const botao = document.querySelector("#botao")

botao.addEventListener("click", function(){
    titulo.textContent = "Este é outro título!"
})

//atividade 5
const caixa = document.querySelector(".caixa")
const botao2 = document.querySelector("#botao2")

    botao2.addEventListener("click", function(){
        caixa.classList.toggle("ativa")
    })

    