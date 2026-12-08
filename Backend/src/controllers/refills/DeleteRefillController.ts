import { Request, Response } from "express";
import { DeleteRefillService } from "../../services/refills/DeleteRefillService";
import de from "zod/v4/locales/de.cjs";

export class DeleteRefillController {
  async handle(req: Request, res: Response) {
    const { refillId, tripId } = req.params;
    const userId = req.user_id;

    const deleteRefillService = new DeleteRefillService();

    try {
      await deleteRefillService.execute({
        refillId: refillId as string,
        tripId: tripId as string,
        userId: userId,
      });

      res.status(201).json({ message: "Abastecimento deletado com sucesso." });
    } catch (error) {
      console.error(error);
      if (error instanceof Error) {
        if (error.message === "Erro ao atualizar valor final da viagem.") {
          res.status(409).json({ message: error.message });
        } else if (error.message === "Erro ao deletar abastecimento.") {
          res.status(409).json({ message: error.message });
        } else if (error.message === "Erro ao desvincular abastecimento.") {
          res.status(409).json({ message: error.message });
        } else {
          res.status(409).json({ message: "Abastecimento não encontrado." });
        }
      }
    }
  }
}
