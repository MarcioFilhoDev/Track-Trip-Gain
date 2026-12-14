import { prismaClient } from "../../prisma";

interface VehicleProps {
  userId: string;
  vehicleId: string;
}

export class DeleteVehiclesService {
  async execute({ vehicleId, userId }: VehicleProps) {
    try {
      const vehicleDeleted = await prismaClient.vehicles.delete({
        where: {
          id: vehicleId,
          userId: userId,
        },
      });

      return vehicleDeleted;
    } catch (error) {
      console.error(error);
      throw new Error("Erro ao deletar veículo.");
    }
  }
}
