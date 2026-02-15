import { AppDataSource } from '../ormconfig';
import { Vehicle } from '../models/entities/Vehicle';

const vehicleRepository = AppDataSource.getRepository(Vehicle);

export const getVehicle = async (id: number) => {
  return await vehicleRepository.findOneBy({ id });
};

export const createVehicle = async (vehicleData: Partial<Vehicle>) => {
  const vehicle = vehicleRepository.create(vehicleData);
  return await vehicleRepository.save(vehicle);
};

export const updateVehicle = async (id: number, vehicleData: Partial<Vehicle>) => {
  await vehicleRepository.update(id, vehicleData);
  return await vehicleRepository.findOneBy({ id });
};

export const deleteVehicle = async (id: number) => {
  return await vehicleRepository.delete(id);
};
