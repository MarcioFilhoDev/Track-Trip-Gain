import { Request, Response } from "express";
import { EditVehiclesService } from "../../services/vehicles/EditVehiclesService";

export class EditVehiclesController {
  async handle(req: Request, res: Response) {
    const { vehicleId } = req.params;
    const { plate, description } = req.body;
    const userId = req.user_id; //  repassed by bearer token

    const editVehicleService = new EditVehiclesService();

    try {
      const editVehicle = await editVehicleService.execute({
        vehicleId: vehicleId as string,
        description: description,
        plate: plate,
        userId: userId,
      });

      res.status(201).json(editVehicle);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Veículo não pode ser alterado.") {
          res.status(409).json({
            message: error.message,
          });
        }
      }
    }
  }
}
