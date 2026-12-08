import { prismaClient } from "../../prisma";

interface VehicleProps {
  userId: string;
  plate: string;
}

export class DeleteVehiclesService {
  async execute({ plate, userId }: VehicleProps) {
    try {
      const vehicleDeleted = await prismaClient.vehicles.delete({
        where: {
          userId: userId,
          plate: plate,
        },
      });

      return vehicleDeleted;
    } catch (error) {
      console.error(error);
      throw new Error("Erro ao deletar veículo.");
    }
  }
}
