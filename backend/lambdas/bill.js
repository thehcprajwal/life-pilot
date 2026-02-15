import 'reflect-metadata';
import * as billController from './billController';

export const handler = async (event) => {
  const { httpMethod, pathParameters, body } = event;
  const billId = pathParameters ? Number(pathParameters.id) : null;
  const data = body ? JSON.parse(body) : null;

  try {
    if (httpMethod === 'GET' && billId) {
      const bill = await billController.getBill(billId);
      if (!bill) {
        return { statusCode: 404, body: JSON.stringify({ message: 'Bill not found' }) };
      }
      return { statusCode: 200, body: JSON.stringify(bill) };
    } else if (httpMethod === 'POST') {
      const newBill = await billController.createBill(data);
      return { statusCode: 201, body: JSON.stringify(newBill) };
    } else if (httpMethod === 'PUT' && billId) {
      const updatedBill = await billController.updateBill(billId, data);
      if (!updatedBill) {
        return { statusCode: 404, body: JSON.stringify({ message: 'Bill not found' }) };
      }
      return { statusCode: 200, body: JSON.stringify(updatedBill) };
    } else if (httpMethod === 'DELETE' && billId) {
      const deleteResult = await billController.deleteBill(billId);
      if (deleteResult.affected === 0) {
        return { statusCode: 404, body: JSON.stringify({ message: 'Bill not found' }) };
      }
      return { statusCode: 204, body: '' };
    } else {
      return { statusCode: 400, body: JSON.stringify({ message: 'Unsupported method or missing id' }) };
    }
  } catch (error) {
    console.error('Error handling bill request:', error);
    return { statusCode: 500, body: JSON.stringify({ message: 'Internal server error' }) };
  }
};
