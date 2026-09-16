import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from './vehicle.entity';
import { CreateVehicleDto } from './dto/vehicles.dto';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectRepository(Vehicle)
    private readonly vehiclesRepository: Repository<Vehicle>,
  ) {}

  findAll(): Promise<Vehicle[]> {
    return this.vehiclesRepository.find();
  }
  async create(vehicleData: CreateVehicleDto): Promise<Vehicle> {
    const newVehicle = this.vehiclesRepository.create({
      ...vehicleData,
      pricePerDay: vehicleData.pricePerDay.toFixed(2),
      description: vehicleData.description ?? null,
      imageUrl: vehicleData.imageUrl ?? null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    return this.vehiclesRepository.save(newVehicle);
  }
}
