const mysql = require('mysql2');

// Dados de conexão lidos de variáveis de ambiente (veja .env.example).
// Nunca escreva a senha do banco diretamente no código.
const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'chatbot'
});

connection.connect(err => {
    if (err) {
        console.error('Erro ao conectar ao MySQL:', err.message);
    } else {
        console.log('✅ Conectado ao banco de dados MySQL');
    }
});

module.exports = connection;
