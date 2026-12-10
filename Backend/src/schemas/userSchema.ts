import { z } from "zod";

export const CreateUserSchema = z.object({
  body: z.object({
    name: z
      .string("Está faltando o seu nome.")
      .min(3, "Nome deve conter mais de 3 caracteres.")
      .max(50, "Nome deve ter até 50 caracteres."),
    email: z
      .email("Está faltando o e-mail.")
      .max(50, "E-mail deve ter até 50 caracteres."),
    password: z
      .string("Está faltando a senha.")
      .min(6, "Senha deve conter mais de 5 caracteres.")
      .max(20, "Senha deve ter no máximo 20 caracteres."),
  }),
});

export const LoginUserSchema = z.object({
  body: z.object({
    email: z.email("Está faltando o e-mail."),
    password: z
      .string("Está faltando a senha.")
      .min(6, "A senha tem mais de 5 caracteres.")
      .max(20, "Senha tem no máximo 20 caracteres."),
  }),
});

export const ResetPasswordSchema = z.object({
  body: z.object({
    newPassword: z
      .string("")
      .min(6, "Senha deve conter mais de 5 caracteres.")
      .max(20, "Senha deve ter no máximo 20 caracteres."),
  }),
});
