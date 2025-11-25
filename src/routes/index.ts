import { Router } from "express";
import { productsRoutes } from "./products-routes";

// Responsavel por agregar todas as rotas da aplicação
const routes = Router();

routes.use("/products", productsRoutes);

export { routes };
