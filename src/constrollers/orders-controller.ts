import { knex } from "@/database/knex";
import { AppError } from "@/utils/app-error";
import { Request, Response, NextFunction } from "express";
import z from "zod";

class OrderController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const id = z
        .string()
        .transform((value) => Number(value))
        .refine((value) => !isNaN(value), { message: "Invalid table session ID" })
        .parse(request.params.id);

      const order = await knex<OrderRepository>("orders")
        .select(
          "orders.id",
          "orders.table_session_id",
          "orders.product_id",
          "products.name",
          "orders.price",
          "orders.quantity",
          knex.raw("(orders.price * orders.quantity) AS total_price"),
          "orders.created_at",
          "orders.updated_at"
        )
        .join("products", "products.id", "orders.product_id")
        .where("table_session_id", id)
        .orderBy("orders.created_at", "desc");

      return response.json({ message: "List of orders", orders: order });
    } catch (error) {
      next(error);
    }
  }

  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        table_session_id: z.number(),
        product_id: z.number(),
        quantity: z.number(),
      });

      const { product_id, quantity, table_session_id } = bodySchema.parse(request.body);

      const session = await knex<TablesSessionsRepository>("tables_sessions").select("*").where("id", table_session_id).first();

      if (!session) {
        throw new AppError("Table session not found", 404);
      }

      if (session?.closed_at) {
        throw new AppError("Cannot add order to a closed table session", 400);
      }

      const product = await knex<ProductRepository>("products").select("*").where("id", product_id).first();

      if (!product) {
        throw new AppError("Product not found", 404);
      }

      await knex<OrderRepository>("orders").insert({
        table_session_id,
        product_id,
        quantity,
        price: product.price,
      });

      return response.status(201).json({ message: "Order created successfully" });
    } catch (error) {
      next(error);
    }
  }

  async show(request: Request, response: Response, next: NextFunction) {
    try {
      const table_session_id = request.params.id;

      const order = await knex("orders")
        .select(
          knex.raw("COALESCE(SUM(orders.price * orders.quantity), 0) AS total_price"),
          knex.raw("COALESCE(SUM(orders.quantity), 0) AS total_items")
        )
        .where("table_session_id", table_session_id)
        .first();

      return response.json({ message: "Show order", table_session_id, order });
    } catch (error) {
      next(error);
    }
  }
}

export { OrderController };
