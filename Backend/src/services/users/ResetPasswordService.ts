import { prismaClient } from "../../prisma";

import { hash, compare } from "bcryptjs";

interface ResetProps {
  newPassword: string;
  userId: string;
}

export class ResetPasswordService {
  async execute({ newPassword, userId }: ResetProps) {
    const newPasswordHash = await hash(newPassword, 10);

    const oldPassword = await prismaClient.users.findFirst({
      where: {
        id: userId,
      },
      select: {
        password: true,
      },
    });

    if (newPassword === oldPassword?.password) {
      throw new Error("A senha não pode ser a mesma que a antiga.");
    }

    try {
      await prismaClient.users.update({
        where: {
          id: userId,
        },
        data: {
          password: newPasswordHash,
        },
      });
    } catch (error) {
      console.error(error);
      throw new Error("Erro ao alterar senha.");
    }
  }
}
