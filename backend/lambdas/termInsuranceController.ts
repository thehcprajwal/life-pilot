import { AppDataSource } from '../ormconfig';
import { TermInsurance } from '../models/entities/TermInsurance';

const termInsuranceRepository = AppDataSource.getRepository(TermInsurance);

export const getTermInsurance = async (id: number) => {
  return await termInsuranceRepository.findOneBy({ id });
};

export const createTermInsurance = async (data: Partial<TermInsurance>) => {
  const policy = termInsuranceRepository.create(data);
  return await termInsuranceRepository.save(policy);
};

export const updateTermInsurance = async (id: number, data: Partial<TermInsurance>) => {
  await termInsuranceRepository.update(id, data);
  return await termInsuranceRepository.findOneBy({ id });
};

export const deleteTermInsurance = async (id: number) => {
  return await termInsuranceRepository.delete(id);
};
