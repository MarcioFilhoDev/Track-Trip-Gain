import { Prisma } from "../../generated/prisma/client";
import { prismaClient } from "../../prisma";

interface EditTripProps {
  userId: string;
  tripId: string;
  newVehicleId?: string;
  newDistance?: number;
  newDistancePrice?: number;
  newWeight?: number;
  newTripDate?: string;
  newDiscountFuel?: boolean;
}

interface RefillProps {
  id: string;
  vehicleId: string;
  tripId: string | null;
  fuelUsed: "DIESEL" | "GASOLINE" | "ETHANOL";
  totalLiters: number;
  fuelPrice: number;
  finalPrice: number;
  created_at: Date;
}

export class EditTripService {
  async execute({
    userId,
    tripId,
    newDiscountFuel,
    newDistance,
    newDistancePrice,
    newTripDate,
    newVehicleId,
    newWeight,
  }: EditTripProps) {
    const tripOwner = await prismaClient.trips.findFirst({
      where: {
        userId: userId,
        id: tripId,
      },
      select: {
        discountFuel: true,
        distance: true,
        distancePrice: true,
        tripDate: true,
        vehicleId: true,
        weight: true,
        refills: {
          select: {
            finalPrice: true,
          },
        },
        finalPrice: true,
        grossPrice: true,
      },
    });

    if (!tripOwner) {
      throw new Error("Viagem não encontrada ou não autorizada.");
    }

    const totalRefillDiscount = calculateFinalPrice(tripOwner.refills);

    const newDistanceCalc = newDistance ?? tripOwner.distance;
    const newDistancePriceCalc = newDistancePrice ?? tripOwner.distancePrice;
    const newWeightCalc = newWeight ?? tripOwner.weight;

    const newGrossPrice =
      newDistanceCalc * newDistancePriceCalc * newWeightCalc;

    try {
      const tripUpdated = await prismaClient.trips.update({
        where: {
          id: tripId,
        },
        data: {
          finalPrice: new Prisma.Decimal(newGrossPrice)
            .minus(totalRefillDiscount)
            .toNumber(),
          grossPrice: newGrossPrice,
          discountFuel: newDiscountFuel
            ? newDiscountFuel
            : tripOwner.discountFuel,
          distance: newDistance ? newDistance : tripOwner.distance,
          distancePrice: newDistancePrice
            ? newDistancePrice
            : tripOwner.distancePrice,
          tripDate: newTripDate ? new Date(newTripDate) : tripOwner.tripDate,
          vehicleId: newVehicleId ? newVehicleId : tripOwner.vehicleId,
          weight: newWeight ? newWeight : tripOwner.weight,
        },
        select: {
          discountFuel: true,
          distance: true,
          distancePrice: true,
          finalPrice: true,
          grossPrice: true,
          refills: {
            select: {
              id: true,
              finalPrice: true,
              fuelPrice: true,
              fuelUsed: true,
              totalLiters: true,
            },
          },
          tripDate: true,
          vehicle: {
            select: {
              id: true,
              plate: true,
            },
          },
          weight: true,
        },
      });

      return tripUpdated;
    } catch (error) {
      console.error(error);
      throw new Error("Viagem não encontrada ou não autorizada.");
    }
  }
}

function calculateFinalPrice(
  refills: { finalPrice: Prisma.Decimal }[],
): Prisma.Decimal {
  return refills.reduce(
    (total, refill) => total.plus(refill.finalPrice),
    new Prisma.Decimal(0),
  );
}
