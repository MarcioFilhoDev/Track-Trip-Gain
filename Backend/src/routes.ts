import { Router, Request, Response } from "express";
import { CreateUserController } from "./controllers/users/CreateUserController";
import { ValidateSchema } from "./middlewares/validateSchema";
import { CreateUserSchema, LoginUserSchema } from "./schemas/userSchema";
import { LoginUserController } from "./controllers/users/LoginUserController";
import { CreateVehiclesController } from "./controllers/vehicles/CreateVehiclesController";
import { isAuthenticated } from "./middlewares/isAuthenticated";
import { CreateVehiclesSchema } from "./schemas/vehiclesSchema";

export const router = Router();

//  create new user
router.post(
  "/users",
  ValidateSchema(CreateUserSchema),
  new CreateUserController().handle,
);

//  login user
router.post(
  "/users/login",
  ValidateSchema(LoginUserSchema),
  new LoginUserController().handle,
);

//  create vehicles
router.post(
  "/vehicles",
  isAuthenticated,
  ValidateSchema(CreateVehiclesSchema),
  new CreateVehiclesController().handle,
);
