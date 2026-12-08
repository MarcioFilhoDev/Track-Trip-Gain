import { Request, Response } from "express";
import { CreateTripService } from "../../services/trips/CreateTripService";

export class CreateTripController {
  async handle(req: Request, res: Response) {
    const {
      vehicleId,
      distance,
      distancePrice,
      weight,
      tripDate,
      discountFuel,
    } = req.body;
    const userId = req.user_id;

    const createTripService = new CreateTripService();

    try {
      const newTrip = await createTripService.execute({
        userId: userId,
        vehicleId,
        distance,
        distancePrice,
        weight,
        tripDate,
        discountFuel,
      });

      return res.status(201).json(newTrip);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Veículo não encontrado.") {
          return res.status(404).json({ message: error.message });
        }

        if (error.message === "O valor calculado excede o limite permitido.") {
          return res.status(400).json({ message: error.message });
        }
      }

      console.error(error);
      return res.status(500).json({
        message: "Erro interno do servidor.",
      });
    }
  }
}
