import { z } from "zod";

export const CreateTripSchema = z.object({
  body: z.object({
    vehicleId: z.string().nonempty("O id do veículo é obrigatório."),
    distance: z.number().min(1, "A distância da viagem é obrigatória."),
    distancePrice: z.number().min(1, "O valor por Km é obrigatório."),
    weight: z.number().min(1, "Peso da carga é obrigatório."),
    tripDate: z.string(),
    discountFuel: z.boolean().optional(),
  }),
});

export const EditTripSchema = z.object({
  body: z.object({
    newVehicleId: z
      .string()
      .nonempty("O id do veículo é obrigatório.")
      .optional(),
    newDistance: z
      .number()
      .min(1, "A distância da viagem é obrigatória.")
      .optional(),
    newDistancePrice: z
      .number()
      .min(1, "O valor por Km é obrigatório.")
      .optional(),
    newWeight: z.number().min(1, "Peso da carga é obrigatório.").optional(),
    newTripDate: z.string().optional(),
    newDiscountFuel: z.boolean().optional(),
  }),
});
