import { prismaClient } from "../../prisma";

export class GetVehiclesService {
  async execute(userId: string) {
    try {
      const vehiclesList = await prismaClient.vehicles.findMany({
        where: {
          user: {
            id: userId,
          },
        },
        select: {
          id: true,
          plate: true,
          description: true,
          created_at: true,
        },
      });

      return vehiclesList;
    } catch (error) {
      console.error(error);
      throw new Error("Não foi possível listar as viagens do usuário.");
    }
  }
}
