import { Request, Response } from "express";
import { EditTripService } from "../../services/trips/EditTripService";

export class EditTripController {
  async handle(req: Request, res: Response) {
    const { tripId } = req.params;
    const {
      newVehicleId,
      newDistance,
      newDistancePrice,
      newWeight,
      newTripDate,
      newDiscountFuel,
    } = req.body;
    const userId = req.user_id;

    const editTripService = new EditTripService();

    try {
      const tripUpdated = await editTripService.execute({
        tripId: tripId as string,
        userId: userId,
        newDiscountFuel: newDiscountFuel,
        newDistance: newDistance,
        newDistancePrice: newDistancePrice,
        newTripDate: newTripDate,
        newVehicleId: newVehicleId,
        newWeight: newWeight,
      });

      res.status(200).json({ message: "Viagem atualizada.", tripUpdated });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Viagem não encontrada ou não autorizada.") {
          return res.status(401).json({ message: error.message });
        }
      }

      return res.status(500).json({ message: "Erro interno do servidor." });
    }
  }
}
