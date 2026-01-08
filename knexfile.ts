export default {
  client: "sqlite3",
  connection: {
    filename: "./src/database/database.db",
  },
  useNullAsDefault: true,
  // habilitando suporte a chaves estrangeiras no SQLite Garanta a consistência dos dados e o respeito às relações entre tabelas, evitando a inserção de dados inconsistentes.
  pool: {
    afterCreate: (conn: any, done: any) => {
      // PRAGMA foreign_keys = ON é uma instrução específica do SQLite que ativa o suporte a chaves estrangeiras para a conexão atual.
      // Assim ele não permite que seja adicionado dentro de um pedido um produto que não exista na tabela de produtos.
      conn.run("PRAGMA foreign_keys = ON", done);
      done();
    },
  },

  migrations: {
    extensions: "ts", // Define a extensão dos arquivos de migração como TypeScript.
    directory: "./src/database/migrations", // Diretório onde os arquivos de migração serão armazenados.
  },
  seeds: {
    extensions: "ts",
    directory: "./src/database/seeds",
  },
};
