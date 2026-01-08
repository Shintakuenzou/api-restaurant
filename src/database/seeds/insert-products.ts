import { Knex } from "knex";

/**
 *
 * Esse arquivo é responsável por popular a tabela de produtos com dados de teste iniciais para facilitar o desenvolvimento e os testes da aplicação.
 */

export async function seed(knex: Knex): Promise<void> {
  // Deletes ALL existing entries
  await knex("products").del();

  // Inserts seed entries
  await knex("products").insert([
    { name: "Isca de tilapia", price: 60 },
    { name: "File de tilapia", price: 80 },
    { name: "Salmão grelhado", price: 120 },
    { name: "Suco de laranja 550ml", price: 15.5 },
    { name: "Água mineral 500ml", price: 5 },
    { name: "Bolinho de mandioca", price: 75 },
    { name: "Camarão ao alho e óleo", price: 150 },
    { name: "Salada tropical", price: 40 },
    { name: "Refrigerante lata", price: 7 },
    { name: "Cerveja long neck", price: 12 },
  ]);
}
