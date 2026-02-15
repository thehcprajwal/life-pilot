import { AppDataSource } from '../ormconfig';
import { Helpline } from '../models/entities/Helpline';

const helplineRepository = AppDataSource.getRepository(Helpline);

export const getHelpline = async (id: number) => {
  return await helplineRepository.findOneBy({ id });
};

export const createHelpline = async (data: Partial<Helpline>) => {
  const helpline = helplineRepository.create(data);
  return await helplineRepository.save(helpline);
};

export const updateHelpline = async (id: number, data: Partial<Helpline>) => {
  await helplineRepository.update(id, data);
  return await helplineRepository.findOneBy({ id });
};

export const deleteHelpline = async (id: number) => {
  return await helplineRepository.delete(id);
};
