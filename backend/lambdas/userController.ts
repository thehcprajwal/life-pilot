import { AppDataSource } from '../ormconfig';
import { User } from '../models/entities/User';

const userRepository = AppDataSource.getRepository(User);

export const getUser = async (id: number) => {
  return await userRepository.findOneBy({ id });
};

export const createUser = async (userData: Partial<User>) => {
  const user = userRepository.create(userData);
  return await userRepository.save(user);
};

export const updateUser = async (id: number, userData: Partial<User>) => {
  await userRepository.update(id, userData);
  return await userRepository.findOneBy({ id });
};

export const deleteUser = async (id: number) => {
  return await userRepository.delete(id);
};
