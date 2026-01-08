import knexConfig from "knex";

import config from "../../knexfile";

// arquivo que vai fazer a conexão com o banco de dados utilizando as configurações do knexfile.ts
export const knex = knexConfig(config);
