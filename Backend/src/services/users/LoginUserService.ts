import { prismaClient } from "../../prisma";

import { compare } from "bcryptjs";
import { sign } from "jsonwebtoken";

interface LoginProps {
  email: string;
  password: string;
}

export class LoginUserService {
  async execute({ email, password }: LoginProps) {
    //  Verifying if a user exists in the database
    const findUser = await prismaClient.users.findFirst({
      where: {
        email: email,
      },
    });

    if (!findUser) {
      throw new Error("E-mail não cadastrado.");
    }

    const passwordMatch = await compare(password, findUser.password);

    if (!passwordMatch) {
      throw new Error("E-mail/senha não coincidem.");
    }

    const token = sign(
      {
        name: findUser.name,
        email: findUser.email,
      },
      process.env.JWT_SECRET as string,
      {
        subject: findUser.id,
        expiresIn: "18000d",
      },
    );

    return {
      id: findUser.id,
      name: findUser.name,
      email: findUser.email,
      token: token,
    };
  }
}
