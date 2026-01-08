import type { Knex } from "knex";

export async function up(knex: Knex): Promise<void> {
  await knex.schema.createTable("tables_sessions", (tables) => {
    tables.increments("id").primary();
    tables.integer("table_id").notNullable().references("id").inTable("tables");
    tables.timestamp("opened_at").defaultTo(knex.fn.now());
    tables.timestamp("closed_at");
  });
}

export async function down(knex: Knex): Promise<void> {
  await knex.schema.dropTable("tables_sessions");
}
