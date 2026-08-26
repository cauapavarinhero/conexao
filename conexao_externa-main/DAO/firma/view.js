import {conexaoF} from '../conexao_firma.js'

async function viewClienteLimite(){
  console.log('DAO de Firma')
    const sql = `SELECT * FROM vw_Cliente_Limite;`
    
    const conn = await conexaoF()
    try {
        // Executar a consulta
        const [rows, fields] = await conn.query(sql);
        await conn.end()
        return rows
      } catch (err) {
        return err.message
      }
}

async function viewClienteEndereco(){
  console.log('DAO de Firma')
    const sql = `SELECT * FROM vw_Cliente_Endereco;`
    
    const conn = await conexaoF()
    try {
        // Executar a consulta
        const [rows, fields] = await conn.query(sql);
        await conn.end()
        return rows
      } catch (err) {
        return err.message
      }
}

async function viewClientePedido(){
  console.log('DAO de Firma')
    const sql = `SELECT * FROM vw_Pedidos_Clientes;`
    
    const conn = await conexaoF()
    try {
        // Executar a consulta
        const [rows, fields] = await conn.query(sql);
        await conn.end()
        return rows
      } catch (err) {
        return err.message
      }
}

async function viewpedidoProduto(){
  console.log('DAO de Firma')
    const sql = `SELECT * FROM vw_Pedidos_Produtos;`
    
    const conn = await conexaoF()
    try {
        // Executar a consulta
        const [rows, fields] = await conn.query(sql);
        await conn.end()
        return rows
      } catch (err) {
        return err.message
      }
}


export{viewClienteLimite, viewClienteEndereco, viewClientePedido, viewpedidoProduto}