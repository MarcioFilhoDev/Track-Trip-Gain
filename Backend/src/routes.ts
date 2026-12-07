import { Router, Request, Response } from "express";
import { CreateUserController } from "./controllers/users/CreateUserController";
import { ValidateSchema } from "./middlewares/validateSchema";
import { CreateUserSchema } from "./schemas/userSchema";
import { LoginUserController } from "./controllers/users/LoginUserController";

export const router = Router();

//  create new user
router.post(
  "/users",
  ValidateSchema(CreateUserSchema),
  new CreateUserController().handle,
);

//  login user
router.post("/users/login", new LoginUserController().handle);
