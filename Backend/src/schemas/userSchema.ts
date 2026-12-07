import { z } from "zod";

export const CreateUserSchema = z.object({
  body: z.object({
    name: z.string("Está faltando o seu nome."),
    email: z.email("Está faltando o e-mail."),
    password: z.string("Está faltando a senha."),
  }),
});

export const LoginUserSchema = z.object({
  body: z.object({
    email: z.email("Está faltando o e-mail."),
    password: z.string("Está faltando a senha."),
  }),
});
