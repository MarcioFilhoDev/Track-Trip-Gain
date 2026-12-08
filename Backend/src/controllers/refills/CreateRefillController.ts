import { Request, Response } from "express";
import { CreateRefillService } from "../../services/refills/CreateRefillService";

export class CreateRefillController {
  async handle(req: Request, res: Response) {
    const { fuelUsed, totalLiters, fuelPrice } = req.body;
    const { tripId } = req.params;

    const createRefillService = new CreateRefillService();

    try {
      const createRefill = await createRefillService.execute({
        userId: req.user_id,
        tripId: String(tripId),
        fuelUsed,
        totalLiters,
        fuelPrice,
      });

      return res.status(201).json(createRefill);
    } catch (error) {
      console.error(error);
      if (error instanceof Error) {
        if (error.message === "Viagem não encontrada.") {
          return res.status(404).json({ message: error.message });
        }
      }

      return res.status(500).json({
        message: "Erro interno do servidor.",
      });
    }
  }
}
