import { prismaClient } from "../../prisma";

interface VehiclesProps {
  userId: string;
  description: string;
  plate: string;
}

export class CreateVehiclesService {
  async execute({ description, plate, userId }: VehiclesProps) {
    const findPlate = await prismaClient.vehicles.findFirst({
      where: {
        plate: plate,
      },
    });

    if (findPlate) {
      throw new Error("Essa placa já está registrada.");
    }

    try {
      const newVehichle = await prismaClient.vehicles.create({
        data: {
          userId: userId,
          description: description,
          plate: plate,
        },
        select: {
          id: true,
          plate: true,
          created_at: true,
        },
      });

      return newVehichle;
    } catch (error) {
      console.log(error);
      throw new Error("Internal server error.");
    }
  }
}
