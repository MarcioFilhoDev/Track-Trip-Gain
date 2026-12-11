import id from "zod/v4/locales/id.cjs";
import { prismaClient } from "../../prisma";

interface VehicleProps {
  vehicleId: string;
  description?: string;
  plate?: string;
  userId: string;
}

export class EditVehiclesService {
  async execute({ description, plate, userId, vehicleId }: VehicleProps) {
    try {
      const vehicleForUpdate = await prismaClient.vehicles.update({
        where: {
          id: vehicleId,
          userId: userId,
        },
        data: {
          ...(description !== undefined && { description }),
          ...(plate !== undefined && { plate }),
        },
        select: {
          id: true,
          description: true,
          plate: true,
        },
      });

      return vehicleForUpdate;
    } catch (error) {
      console.error(error);
      throw new Error("Veículo não pode ser alterado.");
    }
  }
}
