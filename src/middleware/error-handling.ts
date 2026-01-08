import { AppError } from "@/utils/app-error";
import { Request, Response, type NextFunction } from "express";
import { ZodError } from "zod";

// Aqui estamos definindo um middleware de tratamento de erros para a aplicação Express.
export function errorHandling(error: any, request: Request, response: Response, _: NextFunction) {
  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      status: "error",
      message: error.message,
    });
  }

  if (error instanceof ZodError) {
    return response.status(400).json({
      message: "Validation error",
      issues: error.format(), // Fornece detalhes sobre os erros de validação e formata eles usando a funcionalidade do Zod.
    });
  }

  return response.status(500).json({
    status: "error",
    message: "Internal server error",
  });
}
