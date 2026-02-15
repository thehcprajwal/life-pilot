import { AppDataSource } from '../ormconfig';
import { Doctor } from '../models/entities/Doctor';

const doctorRepository = AppDataSource.getRepository(Doctor);

export const getDoctor = async (id: number) => {
  return await doctorRepository.findOneBy({ id });
};

export const createDoctor = async (doctorData: Partial<Doctor>) => {
  const doctor = doctorRepository.create(doctorData);
  return await doctorRepository.save(doctor);
};

export const updateDoctor = async (id: number, doctorData: Partial<Doctor>) => {
  await doctorRepository.update(id, doctorData);
  return await doctorRepository.findOneBy({ id });
};

export const deleteDoctor = async (id: number) => {
  return await doctorRepository.delete(id);
};
