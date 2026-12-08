import { z } from "zod";

export const CreateRefillSchema = z.object({
  params: z.object({
    tripId: z.string().nonempty("O id da viagem é obrigatório."),
  }),
  body: z.object({
    fuelUsed: z.enum(["DIESEL", "GASOLINE", "ETHANOL"]).optional(),
    totalLiters: z
      .number()
      .positive("A quantidade de litros deve ser maior que zero.")
      .max(99_999_999.99, "A quantidade de litros excede o limite permitido.")
      .multipleOf(0.01, "A quantidade de litros deve ter no máximo 2 casas decimais."),
    fuelPrice: z
      .int()
      .min(1, "O preço por litro deve ser maior que zero.")
      .max(2_147_483_647, "O preço por litro excede o limite permitido."),
  }),
});
