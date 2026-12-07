import { Router, Request, Response } from "express";
import { CreateUserController } from "./controllers/users/CreateUserController";

export const router = Router();

//  create new user
router.post("/users", new CreateUserController().handle);
