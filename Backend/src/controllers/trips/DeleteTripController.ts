import { Request, Response } from "express";
import { DeleteTripService } from "../../services/trips/DeleteTripService";

export class DeleteTripController {
  async handle(req: Request, res: Response) {
    const { tripId } = req.params;
    const userId = req.user_id;

    const deleteTripService = new DeleteTripService();

    try {
      await deleteTripService.execute({
        tripId: tripId as string,
        userId: userId,
      });

      res.status(200).json({ message: "Viagem deletada." });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Usuário sem permissão.") {
          return res.status(401).json({ message: error.message });
        }
      }

      return res.status(500).json({ message: "Erro interno do servidor." });
    }
  }
}
