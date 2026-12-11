import { prismaClient } from "../../prisma";

interface GetTripsProps {
  userId: string;
  vehicleId?: string;
  startDate?: string;
  endDate?: string;
}

export class GetTripsService {
  async execute({ userId, endDate, startDate, vehicleId }: GetTripsProps) {
    try {
      const tripsList = await prismaClient.trips.findMany({
        where: {
          vehicle: {
            userId: userId,
          },

          ...(vehicleId && {
            vehicleId: vehicleId,
          }),

          ...((startDate || endDate) && {
            tripDate: {
              ...(startDate && {
                gte: new Date(`${startDate}T00:00:00.000Z`),
              }),

              ...(endDate && {
                lte: new Date(`${endDate}T23:59:59.999Z`),
              }),
            },
          }),
        },
        orderBy: {
          tripDate: "desc",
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
