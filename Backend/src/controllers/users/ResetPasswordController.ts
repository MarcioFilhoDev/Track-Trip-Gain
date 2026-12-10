import { Request, Response } from "express";
import { ResetPasswordService } from "../../services/users/ResetPasswordService";

export class ResetPasswordController {
  async handle(req: Request, res: Response) {
    const { newPassword } = req.body;
    const userId = req.user_id;

    const resetPasswordService = new ResetPasswordService();

    try {
      await resetPasswordService.execute({
        newPassword: newPassword,
        userId: userId,
      });

      res.status(201).json({ message: "Senha alterada com sucesso." });
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Erro ao alterar senha.") {
          res.status(409).json(error.message);
        } else if (
          error.message === "A senha não pode ser a mesma que a antiga."
        ) {
          res.status(409).json(error.message);
        } else {
          res.status(409).json({ message: "Erro interno do servidor." });
        }
      }
    }
  }
}
