import 'reflect-metadata';
import * as vehicleController from './vehicleController';

export const handler = async (event) => {
  const { httpMethod, pathParameters, body } = event;
  const vehicleId = pathParameters ? Number(pathParameters.id) : null;
  const data = body ? JSON.parse(body) : null;

  try {
    if (httpMethod === 'GET' && vehicleId) {
      const vehicle = await vehicleController.getVehicle(vehicleId);
      if (!vehicle) {
        return { statusCode: 404, body: JSON.stringify({ message: 'Vehicle not found' }) };
      }
      return { statusCode: 200, body: JSON.stringify(vehicle) };
    } else if (httpMethod === 'POST') {
      const newVehicle = await vehicleController.createVehicle(data);
      return { statusCode: 201, body: JSON.stringify(newVehicle) };
    } else if (httpMethod === 'PUT' && vehicleId) {
      const updatedVehicle = await vehicleController.updateVehicle(vehicleId, data);
      if (!updatedVehicle) {
        return { statusCode: 404, body: JSON.stringify({ message: 'Vehicle not found' }) };
      }
      return { statusCode: 200, body: JSON.stringify(updatedVehicle) };
    } else if (httpMethod === 'DELETE' && vehicleId) {
      const deleteResult = await vehicleController.deleteVehicle(vehicleId);
      if (deleteResult.affected === 0) {
        return { statusCode: 404, body: JSON.stringify({ message: 'Vehicle not found' }) };
      }
      return { statusCode: 204, body: '' };
    } else {
      return { statusCode: 400, body: JSON.stringify({ message: 'Unsupported method or missing id' }) };
    }
  } catch (error) {
    console.error('Error handling vehicle request:', error);
    return { statusCode: 500, body: JSON.stringify({ message: 'Internal server error' }) };
  }
};
