import { prismaClient } from "../../prisma";

import { hash } from "bcryptjs";

interface UserProps {
  name: string;
  email: string;
  password: string;
}

export class CreateUserService {
  async execute({ email, name, password }: UserProps) {
    //  Verifying if a user exists in the database
    const findUser = await prismaClient.users.findFirst({
      where: {
        email: email,
      },
    });

    if (findUser) {
      throw new Error("E-mail já cadastrado.");
    }

    try {
      const passwordHash = await hash(password, 10);

      const newUser = await prismaClient.users.create({
        data: {
          email: email,
          name: name,
          password: passwordHash,
        },
        select: {
          id: true,
          name: true,
          email: true,
          created_at: true,
        },
      });

      return newUser;
    } catch (error) {
      console.error(error);
      throw new Error("Internal server error.");
    }
  }
}
