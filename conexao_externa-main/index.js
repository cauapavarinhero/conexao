import express from 'express'
// Importando as funções lógicas do banco de dados (vamos criá-las no passo abaixo)
import { buscarClientes, buscarCliente, incluirCliente, atualizarCliente, deletarCliente, buscarStatus } from './DAO/clienteDAO'
import { editarCliente } from './DAO/cliente/editar_integralmente_cliente.js'
import { viewClienteLimite, viewClienteEndereco, viewClientePedido, viewpedidoProduto } from './DAO/firma/view.js'

const app = express()

// Middleware obrigatório para o Express conseguir ler o corpo (body) das requisições em formato JSON
app.use(express.json())

// Rota Base
app.get('/', (req, res) => {
    res.json({ mensagem: 'API de Estacionamento Rodando perfeitamente!' })
})

// 1. CONSULTAR TODOS (GET)
app.get('/cliente', async (req, res) => {
    try {
        const clientes = await buscarClientes()
        res.json(clientes)
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar clientes', detalhes: erro.message })
    }
})

// 2. CONSULTAR POR ID (GET)
app.get('/cliente/:id', async (req, res) => {
    try {
        const { id } = req.params
        const cliente = await buscarCliente(id)
        if (!cliente) {
            return res.status(404).json({ erro: 'Cliente não encontrado' })
        }
        res.json(cliente)
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao buscar cliente', detalhes: erro.message })
    }
})

// 3. INCLUSÃO / CADASTRO (POST)
app.post('/cliente', async (req, res) => {
    try {
        const { nome, telefone, email } = req.body // Dados vindo do cliente (Postman/Insomnia)
        
        if (!nome) {
            return res.status(400).json({ erro: 'O campo nome é obrigatório.' })
        }

        const resultado = await incluirCliente({ nome, telefone, email })
        res.status(201).json({ mensagem: 'Cliente cadastrado com sucesso!', id: resultado.insertId })
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao inserir cliente', detalhes: erro.message })
    }
})

// 4. edicao (PUT)
app.put('/cliente/:id', async (req, res) => {
    try {
        const { id } = req.params
        const { nome, telefone, email } = req.body

        const resultado = await editarCliente(id, { nome, telefone, email, id_endereco, id_status, limite   })
        
        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado para atualização.' })
        }

        res.json({ mensagem: 'Cliente atualizado com sucesso!' })
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao atualizar cliente', detalhes: erro.message })
    }
})

//5. atualizacao 
app.put('/cliente/:id', async (req, res) =>{
    try{
        const {id} = res.params
        const {nome, email, telefone, id_endereco, id_status } = req.body

        const resultado = await atualizarCliente(id, {nome, email, telefone, id_endereco, id_status })

        if (resultado.affectedRows === 0){
            return res.status(404).json({erro: 'Cliente não encontrado para atualização.'})
        }
        res.json({mensagem: 'Cliente atualizado'})
    }catch (erro){
       res.status(500).json({erro: 'Erro ao atualizar cliente', detalhes: erro.message })
    }
}
    
)

// 6. DELEÇÃO (DELETE)
app.delete('/cliente/:id', async (req, res) => {
    try {
        const { id } = req.params
        const resultado = await deletarCliente(id)

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'Cliente não encontrado para exclusão.' })
        }

        res.json({ mensagem: `Cliente com ID ${id} deletado com sucesso!` })
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao deletar cliente', detalhes: erro.message })
    }
})

// 7. select tbStatus
app.get('/cliente/:id', async (req, res) => {
    try {
        const {id} = req.params
        const resultado = await buscarStatus(id)

        if (resultado.affectedRows === 0) {
            return res.status(404).json({erro: 'status incerto'})
        }

        res.json({mensagem: `Status encontrado `})
    } catch (erro) {
        res.status(500).json({ erro: 'erro ao buscar status', detalhes: erro.mensagem })
    }   
})

//8. views

app.get('/firma/:id', async (req, res) =>{
    try {
        const{id} = req.params
        const resultado = await viewClienteLimite(id)

        if (resultado.affectedRows === 0){
            return res.status(404).json({erro: 'erro na view'})
        }

        res.json({mensagem: `view correta` })
    }catch (erro){
        res.status(500).json({erro: 'erro ao buscar a view', detalhes:erro.mensagem})
    }    
})

app.get('/firma/:id', async (req, res) =>{
    try {
        const{id} = req.params
        const resultado = await viewClienteEndereco(id)

        if (resultado.affectedRows === 0){
            return res.status(404).json({erro: 'erro na view'})
        }

        res.json({mensagem: `view correta` })
    }catch (erro){
        res.status(500).json({erro: 'erro ao buscar a view', detalhes:erro.mensagem})
    }    
})

app.get('/firma/:id', async (req, res) =>{
    try {
        const{id} = req.params
        const resultado = await viewClientePedido(id)

        if (resultado.affectedRows === 0){
            return res.status(404).json({erro: 'erro na view'})
        }

        res.json({mensagem: `view correta` })
    }catch (erro){
        res.status(500).json({erro: 'erro ao buscar a view', detalhes:erro.mensagem})
    }    
})

app.get('/firma/:id', async (req, res) =>{
    try {
        const{id} = req.params
        const resultado = await viewpedidoProduto(id)

        if (resultado.affectedRows === 0){
            return res.status(404).json({erro: 'erro na view'})
        }

        res.json({mensagem: `view correta` })
    }catch (erro){
        res.status(500).json({erro: 'erro ao buscar a view', detalhes:erro.mensagem})
    }    
})

// Inicialização do Servidor
app.listen(3000, () => {
  console.log('🚀 Server is running on http://localhost:3000')
})
