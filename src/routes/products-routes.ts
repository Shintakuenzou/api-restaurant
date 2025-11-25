import { Router } from "express";
import { ProductsController } from "@/constrollers/products-controller";

// Responsavel por definir as rotas relacionadas a produtos
const productsRoutes = Router();
// Responsavel por instanciar o controlador de produtos
const productsController = new ProductsController();

productsRoutes.get("/", productsController.index);

export { productsRoutes };
