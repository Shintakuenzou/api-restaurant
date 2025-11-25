import express from "express";
import { routes } from "./routes";
import { errorHandling } from "./middleware/error-handling";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(routes);

app.use(errorHandling);

app.listen(PORT, () => {
  console.log("Server is running on http://localhost:3000");
});
