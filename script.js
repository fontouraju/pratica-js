//atividade 1
const idade = 19
if (idade < 18) {
    console.log("menor de idade!")
} else {
    console.log("maior de idade!")
}

//atividade 2
for (let i = 1; i <= 10; i++) {
    console.log(i)
}

//atividade 3
const tecnologia = ["HTML", "CSS", "JavaScript", "Git"]
tecnologia.forEach((tec) => {
    console.log(tec)
})

//atividade 4
const titulo = document.querySelector("#titulo")
const botao = document.querySelector("#botao")

botao.addEventListener("click", function () {
    titulo.textContent = "Este é outro título!"
})

//atividade 5
const caixa = document.querySelector(".caixa")
const botao2 = document.querySelector("#botao2")

botao2.addEventListener("click", function () {
    caixa.classList.toggle("ativa")
})
//atividade 6
const texto = document.querySelector("#texto")
const botao3 = document.querySelector("#botao3")
const resposta = document.querySelector("#resposta")

botao3.addEventListener("click", function () {
    resposta.textContent = texto.value
})

// atividade 7
const numero = document.querySelector("#num")
const botao4 = document.querySelector("#botao4")
const resposta2 = document.querySelector("#resposta2")

botao4.addEventListener("click", function () {

    const idade = Number(numero.value)

    if (idade >= 18) {
        resposta2.textContent = "Acesso liberado"
    } else {
        resposta2.textContent = "Acesso negado"
    }

})

//atividade 8
const lista = document.querySelector("#lista")
const botao5 = document.querySelector("#botao5")

botao5.addEventListener("click", function () {
    const li = document.createElement("li")

    li.textContent = "Novo item"
    lista.appendChild(li)
})

//atividade 9
const texto2 = document.querySelector("#texto2")
const lista2 = document.querySelector("#lista2")
const botao6 = document.querySelector("#botao6")

botao6.addEventListener("click", function () {
    const li = document.createElement("li")

    li.textContent = texto2.value
    lista2.appendChild(li)

    texto2.value = ""

    li.addEventListener("click", function () {
        li.remove()
    })

})

//atividade 10
const formulario = document.querySelector("#formulario")
const texto3 = document.querySelector("#texto3")
const feedback = document.querySelector("#feedback")

formulario.addEventListener("submit", function(event){
    event.preventDefault()

    feedback.textContent = `Olá, ${texto3.value}! Formulário enviado com sucesso!`
})
