import { AppDataSource } from '../ormconfig';
import { HealthInsurance } from '../models/entities/HealthInsurance';

const healthInsuranceRepository = AppDataSource.getRepository(HealthInsurance);

export const getHealthInsurance = async (id: number) => {
  return await healthInsuranceRepository.findOneBy({ id });
};

export const createHealthInsurance = async (data: Partial<HealthInsurance>) => {
  const policy = healthInsuranceRepository.create(data);
  return await healthInsuranceRepository.save(policy);
};

export const updateHealthInsurance = async (id: number, data: Partial<HealthInsurance>) => {
  await healthInsuranceRepository.update(id, data);
  return await healthInsuranceRepository.findOneBy({ id });
};

export const deleteHealthInsurance = async (id: number) => {
  return await healthInsuranceRepository.delete(id);
};
