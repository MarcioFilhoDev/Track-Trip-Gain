import { prismaClient } from "../../prisma";

export class GetTripsService {
  async execute(userId: string) {
    try {
      const tripsList = await prismaClient.trips.findMany({
        where: {
          userId: userId,
        },
        select: {
          id: true,
          tripDate: true,
          finalPrice: true,
          grossPrice: true,
          refills: {
            select: {
              id: true,
              fuelPrice: true,
              fuelUsed: true,
              totalLiters: true,
              finalPrice: true,
            },
          },
          weight: true,
          vehicle: {
            select: {
              id: true,
              plate: true,
              description: true,
            },
          },
        },
      });

      return tripsList;
    } catch (error) {
      console.error(error);
      throw new Error("Não foi possível listar as viagens do usuário.");
    }
  }
}
