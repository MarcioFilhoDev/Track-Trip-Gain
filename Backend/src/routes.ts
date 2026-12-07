import { Router, Request, Response } from "express";
import { CreateUserController } from "./controllers/users/CreateUserController";
import { ValidateSchema } from "./middlewares/validateSchema";
import { CreateUserSchema } from "./schemas/userSchema";

export const router = Router();

//  create new user
router.post(
  "/users",
  ValidateSchema(CreateUserSchema),
  new CreateUserController().handle,
);
