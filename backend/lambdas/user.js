import 'reflect-metadata';
import { AppDataSource } from '../ormconfig';
import * as userController from './userController';

export const handler = async (event) => {
  const { httpMethod, pathParameters, body } = event;
  const userId = pathParameters ? Number(pathParameters.id) : null;
  const data = body ? JSON.parse(body) : null;

  try {
    if (httpMethod === 'GET' && userId) {
      const user = await userController.getUser(userId);
      if (!user) {
        return { statusCode: 404, body: JSON.stringify({ message: 'User not found' }) };
      }
      return { statusCode: 200, body: JSON.stringify(user) };
    } else if (httpMethod === 'POST') {
      const newUser = await userController.createUser(data);
      return { statusCode: 201, body: JSON.stringify(newUser) };
    } else if (httpMethod === 'PUT' && userId) {
      const updatedUser = await userController.updateUser(userId, data);
      if (!updatedUser) {
        return { statusCode: 404, body: JSON.stringify({ message: 'User not found' }) };
      }
      return { statusCode: 200, body: JSON.stringify(updatedUser) };
    } else if (httpMethod === 'DELETE' && userId) {
      const deleteResult = await userController.deleteUser(userId);
      if (deleteResult.affected === 0) {
        return { statusCode: 404, body: JSON.stringify({ message: 'User not found' }) };
      }
      return { statusCode: 204, body: '' };
    } else {
      return { statusCode: 400, body: JSON.stringify({ message: 'Unsupported method or missing id' }) };
    }
  } catch (error) {
    console.error('Error handling user request:', error);
    return { statusCode: 500, body: JSON.stringify({ message: 'Internal server error' }) };
  }
};
