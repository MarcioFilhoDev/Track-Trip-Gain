import { prismaClient } from "../../prisma";

interface RefillProps {
  refillId: string;
  tripId: string;
  userId: string;
}

export class DeleteRefillService {
  async execute({ refillId, tripId, userId }: RefillProps) {
    return await prismaClient.$transaction(async (transaction) => {
      const findRefill = await transaction.refills.findFirst({
        where: {
          id: refillId,
          tripId: tripId,
          trip: {
            userId: userId,
          },
        },
        select: {
          id: true,
          finalPrice: true,
        },
      });

      if (!findRefill) {
        throw new Error("Abastecimento não encontrado.");
      }

      await transaction.refills.delete({
        where: {
          id: findRefill.id,
        },
      });

      const remainingRefillsTrip = await transaction.refills.findMany({
        where: {
          tripId: tripId,
        },
      });

      await transaction.trips.update({
        where: {
          id: tripId,
        },
        data: {
          finalPrice: {
            increment: Number(findRefill.finalPrice),
          },
          ...(Number(remainingRefillsTrip) === 0 && {
            discountFuel: false,
          }),
        },
      });

      return {
        message: "Abastecimento removido com sucesso.",
      };
    });
  }
}
