import { AppDataSource } from '../ormconfig';
import { Bill } from '../models/entities/Bill';

const billRepository = AppDataSource.getRepository(Bill);

export const getBill = async (id: number) => {
  return await billRepository.findOneBy({ id });
};

export const createBill = async (billData: Partial<Bill>) => {
  const bill = billRepository.create(billData);
  return await billRepository.save(bill);
};

export const updateBill = async (id: number, billData: Partial<Bill>) => {
  await billRepository.update(id, billData);
  return await billRepository.findOneBy({ id });
};

export const deleteBill = async (id: number) => {
  return await billRepository.delete(id);
};
