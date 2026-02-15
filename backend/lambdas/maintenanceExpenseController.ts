import { AppDataSource } from '../ormconfig';
import { MaintenanceExpense } from '../models/entities/MaintenanceExpense';

export async function getMaintenanceExpense(id: number): Promise<MaintenanceExpense | null> {
  return AppDataSource.getRepository(MaintenanceExpense).findOneBy({ id });
}

export async function getMaintenanceExpensesByVehicle(vehicleId: number): Promise<MaintenanceExpense[]> {
  return AppDataSource.getRepository(MaintenanceExpense).find({
    where: { vehicle_id: vehicleId },
    order: { expense_date: 'DESC' }
  });
}

export async function createMaintenanceExpense(data: Partial<MaintenanceExpense>): Promise<MaintenanceExpense> {
  const maintenanceExpense = AppDataSource.getRepository(MaintenanceExpense).create(data);
  return AppDataSource.getRepository(MaintenanceExpense).save(maintenanceExpense);
}

export async function updateMaintenanceExpense(id: number, data: Partial<MaintenanceExpense>): Promise<MaintenanceExpense | null> {
  await AppDataSource.getRepository(MaintenanceExpense).update(id, data);
  return getMaintenanceExpense(id);
}

export async function deleteMaintenanceExpense(id: number) {
  return AppDataSource.getRepository(MaintenanceExpense).delete(id);
}
