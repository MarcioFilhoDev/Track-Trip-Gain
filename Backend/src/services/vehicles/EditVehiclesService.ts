import { prismaClient } from "../../prisma";

interface VehicleProps {
  description: string;
  plate: string;
  userId: string;
}

export class EditVehiclesService {
  async execute({ description, plate, userId }: VehicleProps) {
    try {
      const updatedVehicle = await prismaClient.vehicles.update({
        where: {
          plate: plate,
          userId: userId,
        },
        data: {
          description: description,
        },
        select: {
          id: true,
          description: true,
          plate: true,
        },
      });

      return updatedVehicle;
    } catch (error) {
      console.error(error);
      throw new Error("Veículo não pode ser alterado.");
    }
  }
}
