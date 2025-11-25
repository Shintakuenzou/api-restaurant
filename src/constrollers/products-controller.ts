import { AppError } from "@/utils/app-error";
import { NextFunction, Request, Response } from "express";

class ProductsController {
  async index(request: Request, response: Response, next: NextFunction) {
    try {
      return response.json({ message: "OK" });
    } catch (error) {
      // Aqui estamos passando o erro para o próximo middleware de tratamento de erros do Express pois o erro pode vim de um processo assíncrono e não ser capturado pelo bloco try/catch normal.
      next(error);
    }
  }
}

export { ProductsController };
