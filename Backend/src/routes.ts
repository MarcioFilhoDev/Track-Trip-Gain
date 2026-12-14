import { Router, Request, Response } from "express";
import { CreateUserController } from "./controllers/users/CreateUserController";
import { ValidateSchema } from "./middlewares/validateSchema";
import {
  CreateUserSchema,
  LoginUserSchema,
  ResetPasswordSchema,
} from "./schemas/userSchema";
import { LoginUserController } from "./controllers/users/LoginUserController";
import { CreateVehiclesController } from "./controllers/vehicles/CreateVehiclesController";
import { isAuthenticated } from "./middlewares/isAuthenticated";
import {
  CreateVehiclesSchema,
  EditVehiclesSchema,
} from "./schemas/vehiclesSchema";
import { EditVehiclesController } from "./controllers/vehicles/EditVehiclesController";
import { DeleteVehiclesController } from "./controllers/vehicles/DeleteVehiclesController";
import { CreateTripSchema, EditTripSchema } from "./schemas/tripsSchema";
import { CreateTripController } from "./controllers/trips/CreateTripController";
import { CreateRefillSchema } from "./schemas/refillsSchema";
import { CreateRefillController } from "./controllers/refills/CreateRefillController";
import { DeleteRefillController } from "./controllers/refills/DeleteRefillController";
import { ResetPasswordController } from "./controllers/users/ResetPasswordController";
import { EditTripController } from "./controllers/trips/EditTripController";
import { GetTripController } from "./controllers/trips/GetTripController";
import { DeleteTripController } from "./controllers/trips/DeleteTripController";
import { GetVehiclesController } from "./controllers/vehicles/GetVehiclesController";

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

router.put(
  "/me/resetpassword",
  isAuthenticated,
  ValidateSchema(ResetPasswordSchema),
  new ResetPasswordController().handle,
);

//  create vehicles
router.post(
  "/vehicles",
  isAuthenticated,
  ValidateSchema(CreateVehiclesSchema),
  new CreateVehiclesController().handle,
);

//  visualize vehicles
router.get("/vehicles", isAuthenticated, new GetVehiclesController().handle);

//  edit vehicles
router.put(
  "/vehicles/:vehicleId",
  isAuthenticated,
  ValidateSchema(EditVehiclesSchema),
  new EditVehiclesController().handle,
);

//  delete vehicles
router.delete(
  "/vehicles/:vehicleId",
  isAuthenticated,
  new DeleteVehiclesController().handle,
);

//  create trip
router.post(
  "/trips",
  isAuthenticated,
  ValidateSchema(CreateTripSchema),
  new CreateTripController().handle,
);

//  update trip
router.put(
  "/trips/:tripId",
  isAuthenticated,
  ValidateSchema(EditTripSchema),
  new EditTripController().handle,
);

//  show list of trips
router.get("/trips", isAuthenticated, new GetTripController().handle);

//  delete one trip
router.delete(
  "/trips/:tripId",
  isAuthenticated,
  new DeleteTripController().handle,
);

//  create refill for a trip
router.post(
  "/trips/:tripId/refills",
  isAuthenticated,
  ValidateSchema(CreateRefillSchema),
  new CreateRefillController().handle,
);

//  remove refills for a specific journey
router.delete(
  "/trips/:tripId/refills/:refillId",
  isAuthenticated,
  new DeleteRefillController().handle,
);
