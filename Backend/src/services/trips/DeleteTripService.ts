import { prismaClient } from "../../prisma";

interface DeleteTripProps {
  tripId: string;
  userId: string;
}

export class DeleteTripService {
  async execute({ userId, tripId }: DeleteTripProps) {
    try {
      await prismaClient.trips.delete({
        where: {
          id: tripId,
          userId: userId,
        },
      });
    } catch (error) {
      console.error(error);
      throw new Error("Usuário sem permissão.");
    }
  }
}
