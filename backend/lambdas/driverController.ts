import { AppDataSource } from '../ormconfig';
import { Driver } from '../models/entities/Driver';

const driverRepository = AppDataSource.getRepository(Driver);

export const getDriver = async (id: number) => {
  return await driverRepository.findOneBy({ id });
};

export const createDriver = async (driverData: Partial<Driver>) => {
  const driver = driverRepository.create(driverData);
  return await driverRepository.save(driver);
};

export const updateDriver = async (id: number, driverData: Partial<Driver>) => {
  await driverRepository.update(id, driverData);
  return await driverRepository.findOneBy({ id });
};

export const deleteDriver = async (id: number) => {
  return await driverRepository.delete(id);
};
