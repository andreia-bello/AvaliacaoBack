const API = 'http://localhost:3000/api/v1'

async function criar() {
    const id = Number(document.getElementById('id').value)
    const descricao = document.getElementById('descricao').value
    const data = document.getElementById('data').value

    // Realizar a requisição para o back
    const response = await fetch(`${API}/tarefa`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, descricao, data })
    })

    const resposta = await response.json()
    document.getElementById('resultado').innerText = resposta.message

    buscartodos()
}

async function buscartodos() {
    // O back devolve direto o array de tarefas
    const response = await fetch(`${API}/tarefas`)
    const tarefas = await response.json()

    const lista = document.getElementById('listaTarefas')
    lista.innerHTML = ""

    tarefas.forEach(tarefa => {
        const li = document.createElement("li")
        if (tarefa.concluido) li.classList.add("concluida")

        const texto = document.createElement("span")
        texto.innerText = `ID: ${tarefa.id} | ${tarefa.descricao} | ${tarefa.data}`

        const botao = document.createElement("button")
        botao.innerText = tarefa.concluido ? "Desfazer" : "Concluir"
        botao.onclick = () => concluir(tarefa.id)

        li.appendChild(texto)
        li.appendChild(botao)
        lista.appendChild(li)
    })
}

async function alterar() {
    const id = Number(document.getElementById('id').value)
    const descricao = document.getElementById('descricao').value
    const data = document.getElementById('data').value

    // O back sobrescreve os 3 campos, então "concluido" precisa ir junto.
    // Busca a tarefa atual para manter o valor que ela já tem.
    const atual = await fetch(`${API}/tarefa/${id}`)
    const tarefa = await atual.json()

    const response = await fetch(`${API}/tarefa/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ descricao, data, concluido: tarefa.concluido })
    })

    const resposta = await response.json()
    document.getElementById('resultado').innerText = resposta.message || resposta.mensagem

    buscartodos()
}

async function concluir(id) {
    await fetch(`${API}/tarefa/${id}/concluido`, { method: "PUT" })

    buscartodos()
}

async function deletar() {
    const id = Number(document.getElementById('id').value)

    const response = await fetch(`${API}/tarefa/${id}`, { method: "DELETE" })

    const resposta = await response.json()
    document.getElementById('resultado').innerText = resposta.message || resposta.mensagem

    buscartodos()
}

// Carrega a lista ao abrir a página
buscartodos()
