import { OrderController } from "@/constrollers/orders-controller";
import { Router } from "express";

const ordersRoutes = Router();

const ordersController = new OrderController();

ordersRoutes.get("/session-table/:id", ordersController.index);
ordersRoutes.get("/table_session/:id/total", ordersController.show);
ordersRoutes.post("/", ordersController.create);

export { ordersRoutes };
