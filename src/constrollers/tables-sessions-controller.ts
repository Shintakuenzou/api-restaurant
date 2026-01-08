import { knex } from "@/database/knex";
import { AppError } from "@/utils/app-error";
import { Request, Response, NextFunction } from "express";
import z from "zod";

class TableSessionController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      const sessions = await knex<TablesSessionsRepository>("tables_sessions").select("*").orderBy("closed_at");
      return response.json(sessions);
    } catch (error) {
      next(error);
    }
  }

  async create(request: Request, response: Response, next: NextFunction) {
    try {
      const bodySchema = z.object({
        table_id: z.number(),
      });

      const { table_id } = bodySchema.parse(request.body);

      const session = await knex<TablesSessionsRepository>("tables_sessions").select("*").where({ table_id }).orderBy("opened_at", "desc").first();

      if (session && !session.closed_at) {
        throw new AppError("this table is already opened");
      }

      await knex<TablesSessionsRepository>("tables_sessions").insert({
        table_id,
        opened_at: knex.fn.now(),
      });

      return response.status(201).json({ message: "List all tables sessions" });
    } catch (error) {
      next(error);
    }
  }

  async update(request: Request, response: Response, next: NextFunction) {
    try {
      const id = z
        .string()
        .transform((value) => Number(value))
        .refine((value) => !isNaN(value), { message: "id must be a number" })
        .parse(request.params.id);

      const table_session = await knex<TablesSessionsRepository>("tables_sessions").select("*").where({ id }).first();

      if (!table_session) {
        throw new AppError("Table session not found", 404);
      }

      if (table_session.closed_at) {
        throw new AppError("Table session is already closed");
      }

      await knex<TablesSessionsRepository>("tables_sessions")
        .update({
          closed_at: knex.fn.now(),
        })
        .where({ id });

      return response.status(200).json({ message: "Table session closed successfully" });
    } catch (error) {
      next(error);
    }
  }
}

export { TableSessionController };
