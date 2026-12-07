const idade = 19
if (idade < 18){
    console.log ("menor de idade!")
}else{
    console.log("maior de idade!")
}

for (let i=1; i < 10; i++){
    console.log(i)
}

const tecnologia=["HTML", "CSS", "JavaScript","Git"]
tecnologia.forEach((tec) => {
    console.log(tec)
})

const titulo = document.querySelector("#titulo")
const botao = document.querySelector("#botao")

botao.addEventListener("click", function(){
    titulo.textContent = "Este é outro título!"
})