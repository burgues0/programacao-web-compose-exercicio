const knex = require('knex');

// Faz a conexão com o banco de dados
const db = knex({
  client: 'pg', // Define o PostgreSQL como driver
  // Objeto de configuração da rede e autenticação
  connection: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  }
});
module.exports = db;

// Inicializa as tabelas no Postgres
async function initDb() {
  if (!await db.schema.hasTable('alunos')) {
    await db.schema.createTable('alunos', t => {
      t.increments('id').primary();
      t.string('nome').notNullable();
      t.string('email').unique().notNullable();
    });
  }
  if (!await db.schema.hasTable('cursos')) {
    await db.schema.createTable('cursos', t => {
      t.increments('id').primary();
      t.string('nome').notNullable();
      t.integer('cargaHoraria').notNullable();
    });
  }
  if (!await db.schema.hasTable('matriculas')) {
    await db.schema.createTable('matriculas', t => {
      t.increments('id').primary();
      t.integer('aluno_id').references('id').inTable('alunos').onDelete('CASCADE');
      t.integer('curso_id').references('id').inTable('cursos').onDelete('CASCADE');
    });
  }
  console.log("Banco PostgreSQL pronto no Docker!");
}
initDb();
module.exports = db;
