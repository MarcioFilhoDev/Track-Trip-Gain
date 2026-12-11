import { Request, Response } from "express";
import { GetTripsService } from "../../services/trips/GetTripsService";

export class GetTripController {
  async handle(req: Request, res: Response) {
    const { vehicleId, startDate, endDate } = req.query;
    const userId = req.user_id;

    const getTripService = new GetTripsService();

    try {
      const trips = await getTripService.execute({
        userId: userId,
        endDate: endDate as string,
        startDate: startDate as string,
        vehicleId: vehicleId as string,
      });

      res.status(200).json(trips);
    } catch (error) {
      if (error instanceof Error) {
        if (
          error.message === "Não foi possível listar as viagens do usuário."
        ) {
          res.status(400).json({ message: error.message });
        }

        res.status(400).json({ message: "Erro interno do servidor." });
      }
    }
  }
}
