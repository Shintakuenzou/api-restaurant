// Aqui definimos uma classe personalizada de erro para padronizar a forma como os erros são tratados na aplicação.

class AppError {
  message: string;
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    this.message = message;
    this.statusCode = statusCode;
  }
}

export { AppError };
