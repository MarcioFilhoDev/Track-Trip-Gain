import { prismaClient } from "../../prisma";

interface DeleteTripProps {
  tripId: string;
  userId: string;
}

export class DeleteTripService {
  async execute({ userId, tripId }: DeleteTripProps) {
    try {
      const tripDeleted = await prismaClient.trips.delete({
        where: {
          id: tripId,
          userId: userId,
        },
        select: {
          vehicleId: true,
        },
      });

      await prismaClient.vehicles.update({
        where: {
          id: tripDeleted.vehicleId,
        },
        data: {
          tripsCount: {
            decrement: 1,
          },
        },
      });
    } catch (error) {
      console.error(error);
      throw new Error("Usuário sem permissão.");
    }
  }
}
