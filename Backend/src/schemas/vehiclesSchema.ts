import { z } from "zod";

export const CreateVehiclesSchema = z.object({
  body: z.object({
    description: z
      .string("A descrição do veículo é necessária.")
      .min(3, "Deve possuir mais de 2 caracteres.")
      .max(20, "Limite de 20 caracteres."),
    plate: z
      .string("Informe a placa do veículo.")
      .min(7, "A placa deve possuir 7 caracteres")
      .max(7, "A placa deve possuir 7 caracteres")
      .transform((plate) => plate.toUpperCase()),
  }),
});

export const EditVehiclesSchema = z.object({
  body: z.object({
    description: z
      .string("A descrição do veículo é necessária.")
      .min(3, "Deve possuir mais de 2 caracteres.")
      .max(20, "Limite de 20 caracteres."),
    plate: z
      .string("Informe a placa do veículo.")
      .min(7, "A placa deve possuir 7 caracteres")
      .max(7, "A placa deve possuir 7 caracteres")
      .transform((plate) => plate.toUpperCase()),
  }),
});
