import mysql from "mysql2/promise"



async function conexaoF() {
    const pool = mysql.createPool({
        host:'127.0.0.1' , 
        port:'3306' ,
        user:'root' , 
        password:'1234' , 
        database:'firma'
    })
    return pool
} // <-- Fechando a função conexao

async function closeConexaoF(pool) {
    if (pool) {
        console.log("Fechando a conexão com o banco de dados")
        await pool.end()
    } else {
        console.log("Conexão já fechada")
    }
}

async function testarConexaoF() {
  try {
    const pool = await conexao();
    const conn = await pool.getConnection();
    await conn.ping();
    console.log("✅ Conexão com o MySQL bem-sucedida!");
    conn.release();
  } catch (erro) {
    console.error("❌ Falha ao conectar com o MySQL:", erro.message);
  }
}

export { conexaoF, closeConexaoF, testarConexaoF }