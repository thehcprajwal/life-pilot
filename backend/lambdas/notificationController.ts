import { AppDataSource } from '../ormconfig';
import { Notification } from '../models/entities/Notification';

const notificationRepository = AppDataSource.getRepository(Notification);

export const getNotification = async (id: number) => {
  return await notificationRepository.findOneBy({ id });
};

export const createNotification = async (notificationData: Partial<Notification>) => {
  const notification = notificationRepository.create(notificationData);
  return await notificationRepository.save(notification);
};

export const updateNotification = async (id: number, notificationData: Partial<Notification>) => {
  await notificationRepository.update(id, notificationData);
  return await notificationRepository.findOneBy({ id });
};

export const deleteNotification = async (id: number) => {
  return await notificationRepository.delete(id);
};
