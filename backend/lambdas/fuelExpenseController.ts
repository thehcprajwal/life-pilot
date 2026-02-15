import { AppDataSource } from '../ormconfig';
import { FuelExpense } from '../models/entities/FuelExpense';

export async function getFuelExpense(id: number): Promise<FuelExpense | null> {
  return AppDataSource.getRepository(FuelExpense).findOneBy({ id });
}

export async function getFuelExpensesByVehicle(vehicleId: number): Promise<FuelExpense[]> {
  return AppDataSource.getRepository(FuelExpense).find({
    where: { vehicle_id: vehicleId },
    order: { expense_date: 'DESC' }
  });
}

export async function createFuelExpense(data: Partial<FuelExpense>): Promise<FuelExpense> {
  const fuelExpense = AppDataSource.getRepository(FuelExpense).create(data);
  return AppDataSource.getRepository(FuelExpense).save(fuelExpense);
}

export async function updateFuelExpense(id: number, data: Partial<FuelExpense>): Promise<FuelExpense | null> {
  await AppDataSource.getRepository(FuelExpense).update(id, data);
  return getFuelExpense(id);
}

export async function deleteFuelExpense(id: number) {
  return AppDataSource.getRepository(FuelExpense).delete(id);
}
