import "dotenv/config";
import cors from "cors";
import express, { Request, Response, NextFunction } from "express";
import { router } from "./routes";

const app = express();

app.use(express.json());
app.use(cors());
app.use(router);

const PORT = process.env.PORT as string;

app.listen(PORT, () => {
  console.log("Server running!");
});
