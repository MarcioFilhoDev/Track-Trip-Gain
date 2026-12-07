import { Request, Response } from "express";
import { CreateUserService } from "../../services/users/CreateUserService";

export class CreateUserController {
  async handle(req: Request, res: Response) {
    const { name, email, password } = req.body;

    const createUserService = new CreateUserService();

    try {
      const newUser = await createUserService.execute({
        email: email,
        name: name,
        password: password,
      });

      return res.status(201).json(newUser);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "E-mail já cadastrado.") {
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
