const lista = document.getElementById('lista')
const botao = document.getElementById('botao')
const input = document.getElementById('campoTexto')

function criarTarefa(texto, concluido = false) {
    const li = document.createElement("li")

    const span = document.createElement("span")
    span.textContent = texto

    if (concluido) {
        span.style.textDecoration = "line-through"
    }

    li.appendChild(span)

    const btnConcluir = document.createElement("button")
    btnConcluir.textContent = "Concluir"

    btnConcluir.addEventListener("click", function(event){
        event.stopPropagation()

        span.style.textDecoration =
            span.style.textDecoration === "line-through"
            ? "none"
            : "line-through"

        salvar()
    })

    const btnRemover = document.createElement("button")
    btnRemover.textContent = "Apagar"

    btnRemover.addEventListener("click", function(event){
        event.stopPropagation()
        li.remove()
        salvar()
    })

    li.appendChild(btnConcluir)
    li.appendChild(btnRemover)

    lista.appendChild(li)
}

botao.addEventListener("click", function(){
    const texto = input.value

    if (texto.trim() !== "") {
        criarTarefa(texto)
        salvar()
        input.value = ""
    }
})

function salvar() {
    const itens = []
    const lis = document.querySelectorAll("#lista li")

    lis.forEach(li => {
        const span = li.querySelector("span")

        itens.push({
            texto: span.textContent,
            concluido: span.style.textDecoration === "line-through"
        })
    })

    localStorage.setItem("tarefas", JSON.stringify(itens))
}

document.addEventListener("DOMContentLoaded", function(){
    const dados = localStorage.getItem("tarefas")

    if (dados) {
        const listaSalva = JSON.parse(dados)

        listaSalva.forEach(item => {
            criarTarefa(item.texto, item.concluido)
        })
    }
})