import { z } from "zod";

export const CreateTripSchema = z.object({
  body: z.object({
    vehicleId: z.string().nonempty("O id do veículo é obrigatório."),
    distance: z.int().min(1, "A distância da viagem é obrigatória."),
    distancePrice: z.int().min(1, "O valor por Km é obrigatório."),
    weight: z.int().min(1, "Peso da carga é obrigatório."),
    tripDate: z.string(),
    discountFuel: z.boolean().optional(),
  }),
});
