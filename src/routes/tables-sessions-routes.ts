import { TableSessionController } from "@/constrollers/tables-sessions-controller";
import { Router } from "express";

const tablesSessionsRoutes = Router();
const tablesSessionsController = new TableSessionController();

tablesSessionsRoutes.get("/", tablesSessionsController.index);
tablesSessionsRoutes.post("/", tablesSessionsController.create);
tablesSessionsRoutes.put("/:id", tablesSessionsController.update);

export { tablesSessionsRoutes };
