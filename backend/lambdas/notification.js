import 'reflect-metadata';
import * as notificationController from './notificationController';

export const handler = async (event) => {
  const { httpMethod, pathParameters, body } = event;
  const notificationId = pathParameters ? Number(pathParameters.id) : null;
  const data = body ? JSON.parse(body) : null;

  try {
    if (httpMethod === 'GET' && notificationId) {
      const notification = await notificationController.getNotification(notificationId);
      if (!notification) {
        return { statusCode: 404, body: JSON.stringify({ message: 'Notification not found' }) };
      }
      return { statusCode: 200, body: JSON.stringify(notification) };
    } else if (httpMethod === 'POST') {
      const newNotification = await notificationController.createNotification(data);
      return { statusCode: 201, body: JSON.stringify(newNotification) };
    } else if (httpMethod === 'PUT' && notificationId) {
      const updatedNotification = await notificationController.updateNotification(notificationId, data);
      if (!updatedNotification) {
        return { statusCode: 404, body: JSON.stringify({ message: 'Notification not found' }) };
      }
      return { statusCode: 200, body: JSON.stringify(updatedNotification) };
    } else if (httpMethod === 'DELETE' && notificationId) {
      const deleteResult = await notificationController.deleteNotification(notificationId);
      if (deleteResult.affected === 0) {
        return { statusCode: 404, body: JSON.stringify({ message: 'Notification not found' }) };
      }
      return { statusCode: 204, body: '' };
    } else {
      return { statusCode: 400, body: JSON.stringify({ message: 'Unsupported method or missing id' }) };
    }
  } catch (error) {
    console.error('Error handling notification request:', error);
    return { statusCode: 500, body: JSON.stringify({ message: 'Internal server error' }) };
  }
};
