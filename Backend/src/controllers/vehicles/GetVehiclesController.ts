import { Request, Response } from "express";
import { GetVehiclesService } from "../../services/vehicles/GetVehiclesService";

export class GetVehiclesController {
  async handle(req: Request, res: Response) {
    const userId = req.user_id;

    const getVehiclesService = new GetVehiclesService();

    try {
      const vehicles = await getVehiclesService.execute(userId);

      res.status(200).json(vehicles);
    } catch (error) {
      if (error instanceof Error) {
        if (
          error.message === "Não foi possível listar os veículos do usuário."
        ) {
          res.status(400).json({ message: error.message });
        }

        res.status(400).json({ message: "Erro interno do servidor." });
      }
    }
  }
}
