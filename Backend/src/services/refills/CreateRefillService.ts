import { prismaClient } from "../../prisma";

type FuelUsed = "DIESEL" | "GASOLINE" | "ETHANOL";

interface CreateRefillProps {
  userId: string;
  tripId: string;
  fuelUsed: FuelUsed;
  totalLiters: number;
  fuelPrice: number;
}

export class CreateRefillService {
  async execute({
    userId,
    tripId,
    fuelUsed,
    totalLiters,
    fuelPrice,
  }: CreateRefillProps) {
    const refillPriceInCents = totalLiters * (fuelPrice / 100);

    return prismaClient.$transaction(async (transaction) => {
      const trip = await transaction.trips.findFirst({
        where: {
          id: tripId,
          userId: userId,
        },
        select: {
          id: true,
          vehicleId: true,
          grossPrice: true,
          finalPrice: true,
          discountFuel: true,
        },
      });

        if (!trip) {
          throw new Error("Viagem não encontrada.");
        }

      try {
        await transaction.trips.update({
          where: {
            id: tripId,
            userId: userId,
          },
          data: {
            discountFuel: true,
          },
        });
      } catch (error) {
        console.error(error);
        throw new Error("Não foi possível atualizar campo 'discountFuel'.");
      }

      const refill = await transaction.refills.create({
        data: {
          vehicleId: trip.vehicleId,
          tripId: trip.id,
          fuelUsed: fuelUsed ?? "DIESEL",
          totalLiters: totalLiters.toFixed(2),
          fuelPrice,
          finalPrice: Number(refillPriceInCents),
        },
        select: {
          id: true,
        },
      });

      await transaction.trips.update({
        where: {
          id: trip.id,
        },
        data: {
          finalPrice: {
            decrement: Number(refillPriceInCents),
          },
        },
        select: {
          id: true,
          vehicleId: true,
          grossPrice: true,
          finalPrice: true,
          discountFuel: true,
        },
      });

      return refill;
    });
  }
}
