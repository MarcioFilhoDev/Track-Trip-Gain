import "dotenv/config";
import cors from "cors";
import express, { Request, Response, NextFunction } from "express";

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT as string;

app.listen(PORT, () => {
  console.log("Server running!");
});
