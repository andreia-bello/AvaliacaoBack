import express from 'express'
import cors from 'cors'               // <- novo

import db from "./repository/index.js"

const app = express()
app.use(cors())                       // <- novo
app.use(express.json())


// POST - Cadastrar tarefa
app.post("/api/v1/tarefa", (req, res) => {

    // Recebe os dados enviados no corpo da requisição.
    const {id, descricao, data} = req.body

    if (!id || !descricao || !data) {
        res.send({ message: "Informações incompletas."})
        return 
    }

    // Adiciona a tarefa
    db.push({id, descricao, data, concluido: false})

    res.send({ message: "Tarefa criada com sucesso!" })

})

// GET - Listar todas as tarefas
app.get("/api/v1/tarefas", (req, res) => {
    res.send(db)
})

// ta outra hora explico, pas
app.get("/api/v1/teste/:concluido", (req, res) => {

    const indice = req.params.concluido

    if(indice === "false") {
        const f = db.find(item => item.concluido === false)
        res.send(f)
    } else {
        const t = db.find(item => item.concluido === true)
        res.send(t)
    }

})

// GET - Buscar tarefa por ID
app.get("/api/v1/tarefa/:id", (req, res) => {

    // Recebe o ID enviado pela URL.
    const id = Number(req.params.id)

    // Procura a tarefa no array.
    const tarefa = db.find(item => item.id === id)

    // Verifica se a tarefa existe.
    if (!tarefa) {
        res.status(404).send({ message: "Tarefa não encontrada." })
        return 
    }

    // Retorna a tarefa encontrada.
    res.send(tarefa)

})

// PUT - Atualizar tarefa
app.put("/api/v1/tarefa/:id", (req, res) => {

    // Recebe o ID da URL.
    const id = Number(req.params.id)

    // Recebe as novas informações.
    const { descricao, data, concluido } = req.body

    // Procura a tarefa
    const tarefa = db.find(item => item.id === id)

    // Verifica se existe.
    if (!tarefa) {
        res.status(404).send({mensagem: "Tarefa não encontrada."})
        return 
    }

    // Atualiza 
    tarefa.descricao = descricao
    tarefa.data = data
    tarefa.concluido = concluido

    res.send({message: "Tarefa atualizada com sucesso!"})
})

// PUT - Atualizar status da tarefa
app.put("/api/v1/tarefa/:id/concluido", (req, res) => {

    // Recebe o ID da URL.
    const id = Number(req.params.id)

    // Procura a tarefa
    const tarefa = db.find(item => item.id === id)

    // Verifica se existe.
    if (!tarefa) {
        res.status(404).send({mensagem: "Tarefa não encontrada."})
        return 
    }

    tarefa.concluido = !tarefa.concluido

    res.send({message: "Tarefa atualizada com sucesso!"})
})

// DELETE 
app.delete("/api/v1/tarefa/:id", (req, res) => {

    const id = Number(req.params.id)

    // Procura a posição no array.
    const index = db.findIndex(item => item.id === id)

    // Verifica se existe.
    if (index === -1) {
        res.status(404).send({mensagem: "Tarefa não encontrada."})
        return 
    }

    // Remove do array.
    db.splice(index, 1)

    // Retorna a confirmação.
    res.send({message: "Tarefa excluída com sucesso!"})

})

app.listen(3000, () => {
    console.log("Rodando na porta 3000");
})