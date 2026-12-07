import { Request, Response } from "express";
import { CreateVehiclesService } from "../../services/vehicles/CreateVehiclesService";

export class CreateVehiclesController {
  async handle(req: Request, res: Response) {
    const { description, plate } = req.body;
    const userId = req.user_id;

    const createVehicleService = new CreateVehiclesService();

    try {
      const newVehicle = await createVehicleService.execute({
        description: description,
        plate: plate,
        userId: userId,
      });

      return res.status(201).json(newVehicle);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Essa placa já está registrada.") {
          return res.status(409).json({
            message: error.message,
          });
        }
      }

      return res.status(500).json({
        message: "Erro interno do servidor.",
      });
    }
  }
}
