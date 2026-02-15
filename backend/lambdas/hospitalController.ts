import { AppDataSource } from '../ormconfig';
import { Hospital } from '../models/entities/Hospital';

const hospitalRepository = AppDataSource.getRepository(Hospital);

export const getHospital = async (id: number) => {
  return await hospitalRepository.findOneBy({ id });
};

export const createHospital = async (hospitalData: Partial<Hospital>) => {
  const hospital = hospitalRepository.create(hospitalData);
  return await hospitalRepository.save(hospital);
};

export const updateHospital = async (id: number, hospitalData: Partial<Hospital>) => {
  await hospitalRepository.update(id, hospitalData);
  return await hospitalRepository.findOneBy({ id });
};

export const deleteHospital = async (id: number) => {
  return await hospitalRepository.delete(id);
};
