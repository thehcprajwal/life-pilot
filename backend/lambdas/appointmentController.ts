import { AppDataSource } from '../ormconfig';
import { MedicalAppointment } from '../models/entities/MedicalAppointment';

const appointmentRepository = AppDataSource.getRepository(MedicalAppointment);

export const getAppointment = async (id: number) => {
  return await appointmentRepository.findOneBy({ id });
};

export const createAppointment = async (appointmentData: Partial<MedicalAppointment>) => {
  const appointment = appointmentRepository.create(appointmentData);
  return await appointmentRepository.save(appointment);
};

export const updateAppointment = async (id: number, appointmentData: Partial<MedicalAppointment>) => {
  await appointmentRepository.update(id, appointmentData);
  return await appointmentRepository.findOneBy({ id });
};

export const deleteAppointment = async (id: number) => {
  return await appointmentRepository.delete(id);
};
