import { Request, Response } from "express";
import { DeleteVehiclesService } from "../../services/vehicles/DeleteVehiclesService";

export class DeleteVehiclesController {
  async handle(req: Request, res: Response) {
    const { vehicleId } = req.params;
    const userId = req.user_id;

    const vehicleDeteleService = new DeleteVehiclesService();

    try {
      await vehicleDeteleService.execute({
        userId: userId,
        vehicleId: vehicleId as string,
      });

      res.status(201).json({ message: "Veículo deletado." });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Erro ao deletar veículo.") {
          res.status(409).json({
            message: error.message,
          });
        }
      }
    }
  }
}
