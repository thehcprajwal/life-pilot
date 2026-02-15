import { AppDataSource } from '../ormconfig';
import { VehicleInsurance } from '../models/entities/VehicleInsurance';

export async function getVehicleInsurance(id: number): Promise<VehicleInsurance | null> {
  return AppDataSource.getRepository(VehicleInsurance).findOneBy({ id });
}

export async function getVehicleInsuranceByVehicle(vehicleId: number): Promise<VehicleInsurance[]> {
  return AppDataSource.getRepository(VehicleInsurance).find({
    where: { vehicle_id: vehicleId },
    order: { renewal_date: 'ASC' }
  });
}

export async function createVehicleInsurance(data: Partial<VehicleInsurance>): Promise<VehicleInsurance> {
  const vehicleInsurance = AppDataSource.getRepository(VehicleInsurance).create(data);
  return AppDataSource.getRepository(VehicleInsurance).save(vehicleInsurance);
}

export async function updateVehicleInsurance(id: number, data: Partial<VehicleInsurance>): Promise<VehicleInsurance | null> {
  await AppDataSource.getRepository(VehicleInsurance).update(id, data);
  return getVehicleInsurance(id);
}

export async function deleteVehicleInsurance(id: number) {
  return AppDataSource.getRepository(VehicleInsurance).delete(id);
}
