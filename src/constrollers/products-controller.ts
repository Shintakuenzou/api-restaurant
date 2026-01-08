import { knex } from "@/database/knex";
import { AppError } from "@/utils/app-error";
import { NextFunction, Request, Response } from "express";
import z from "zod";

class ProductsController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const { name } = request.query;

      const products = await knex<ProductRepository>("products")
        .select("*")
        .whereLike("name", `%${name ?? ""}%`)
        .orderBy("name");

      return response.json(products);
    } catch (error) {
      // aqui chamamos o proximo processo da fila de execução passando o erro já que estamos lidando com os erros de processo assincrono.
      // Por isso usamos o next para o express tratar o erro.
      // aqui ela está repassando o erro para o middleware de tratamento de erros
      next(error);
    }
  }

  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        name: z.string().trim().min(6),
        price: z.number().gt(0), // gt -> maior que zero
      });

      const { name, price } = bodySchema.parse(request.body);

      await knex<ProductRepository>("products").insert({ name, price });

      return response.status(201).json({ message: "Product created successfully" });
    } catch (error) {
      next(error);
    }
  }

  async update(request: Request, response: Response, next: NextFunction) {
    try {
      const id = z
        .string()
        .transform((value) => Number(value)) // trabsforma o valor para número
        .refine((value) => !isNaN(value), { message: "id must be a number" }) // valida se é um número -> refine ela valida
        .parse(request.params.id); // parse -> pega o valor que está vindo no parametro da requisição e valida se está de acordo com o schema do zod

      const bodySchema = z.object({
        name: z.string().trim().min(6),
        price: z.number().gt(0),
      });

      const { name, price } = bodySchema.parse(request.body);

      const product = await knex<ProductRepository>("products").where({ id }).first();

      if (!product) {
        new AppError("Product not found", 404);
      }

      await knex<ProductRepository>("products").update({ name, price, updated_at: knex.fn.now() }).where({ id });

      return response.json({ message: "Product updated successfully" });
    } catch (error) {
      next(error);
    }
  }

  async delete(request: Request, response: Response, next: NextFunction) {
    try {
      const id = z
        .string()
        .transform((value) => Number(value)) // trabsforma o valor para número
        .refine((value) => !isNaN(value), { message: "id must be a number" }) // valida se é um número -> refine ela valida
        .parse(request.params.id); // parse -> pega o valor que está vindo no parametro da requisição e valida se está de acordo com o schema do zod

      const product = await knex<ProductRepository>("products").where({ id }).first();

      if (!product) {
        throw new AppError("Product not found", 404);
      }

      await knex<ProductRepository>("products").delete().where({ id });

      return response.json({ message: "Product deleted successfully" });
    } catch (error) {
      next(error);
    }
  }
}

export { ProductsController };
