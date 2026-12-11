import { prismaClient } from "../../prisma";

interface CreateTripProps {
  userId: string;
  vehicleId: string;
  distance: number;
  distancePrice: number;
  weight: number;
  tripDate: string;
  discountFuel: boolean;
}

export class CreateTripService {
  async execute({
    userId,
    vehicleId,
    distance,
    distancePrice,
    weight,
    tripDate,
    discountFuel,
  }: CreateTripProps) {
    const grossPrice = distance * distancePrice * weight;

    if (grossPrice > 2_147_483_647) {
      throw new Error("O valor calculado excede o limite permitido.");
    }

    const findVehicle = await prismaClient.vehicles.findFirst({
      where: {
        id: vehicleId,
        userId: userId,
      },
      select: {
        id: true,
      },
    });

    if (!findVehicle) {
      throw new Error("Veículo não encontrado.");
    }

    try {
      const newTrip = await prismaClient.trips.create({
        data: {
          userId,
          vehicleId: findVehicle.id,
          distance,
          distancePrice,
          weight,
          grossPrice,
          finalPrice: grossPrice,
          tripDate: new Date(tripDate),
          discountFuel,
        },
        select: {
          id: true,
          vehicleId: true,
          distance: true,
          distancePrice: true,
          weight: true,
          grossPrice: true,
          finalPrice: true,
          tripDate: true,
          discountFuel: true,
        },
      });

      await prismaClient.vehicles.update({
        where: {
          id: vehicleId,
        },
        data: {
          tripsCount: {
            increment: 1,
          },
        },
      });

      return newTrip;
    } catch (error) {
      console.error(error);
      throw new Error("Erro ao criar viagem.");
    }
  }
}
