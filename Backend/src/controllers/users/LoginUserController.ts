import { Request, Response } from "express";
import { LoginUserService } from "../../services/users/LoginUserService";

export class LoginUserController {
  async handle(req: Request, res: Response) {
    const { email, password } = req.body;

    const createUserService = new LoginUserService();

    try {
      const userSigned = await createUserService.execute({
        email: email,
        password: password,
      });

      return res.status(201).json(userSigned);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "E-mail já cadastrado.") {
          return res.status(409).json({
            message: error.message,
          });
        }
        if (error.message === "E-mail/senha não coincidem.") {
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
