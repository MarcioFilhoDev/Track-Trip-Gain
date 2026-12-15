import { tr } from "zod/v4/locales/index.js";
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
          distance: true,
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

      const finalPriceCalc = tripsList.reduce(
        (acc, currentValue) => acc + currentValue.finalPrice,
        0,
      );

      const data = {
        ...tripsList,
        tripsCount: tripsList.length,
        totalKm: tripsList.reduce((acc, value) => acc + value.distance, 0),
        totalFuelPriceLost:
          tripsList.reduce(
            (acc, trip) =>
              acc +
              trip.refills.reduce(
                (acc1, refill) =>
                  acc1 + Math.round(Number(refill.finalPrice) * 100),
                0,
              ),
            0,
          ) / 100,
        finalPriceCalc,
      };

      return data;
    } catch (error) {
      console.error(error);
      throw new Error("Não foi possível listar as viagens do usuário.");
    }
  }
}
