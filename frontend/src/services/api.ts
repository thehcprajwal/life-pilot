import axios, { AxiosResponse } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Type definitions
interface BaseEntity {
  id?: number;
  user_id?: number;
}

// User APIs
export const fetchUser = (id: number): Promise<AxiosResponse> => apiClient.get(`/users/${id}`);
export const createUser = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/users', data);
export const updateUser = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/users/${id}`, data);
export const deleteUser = (id: number): Promise<AxiosResponse> => apiClient.delete(`/users/${id}`);
export const fetchAllUsers = (): Promise<AxiosResponse> => apiClient.get('/users');

// Vehicle APIs
export const fetchVehicle = (id: number): Promise<AxiosResponse> => apiClient.get(`/vehicles/${id}`);
export const createVehicle = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/vehicles', data);
export const updateVehicle = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/vehicles/${id}`, data);
export const deleteVehicle = (id: number): Promise<AxiosResponse> => apiClient.delete(`/vehicles/${id}`);
export const fetchAllVehicles = (): Promise<AxiosResponse> => apiClient.get('/vehicles');

// Bill APIs
export const fetchBill = (id: number): Promise<AxiosResponse> => apiClient.get(`/bills/${id}`);
export const createBill = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/bills', data);
export const updateBill = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/bills/${id}`, data);
export const deleteBill = (id: number): Promise<AxiosResponse> => apiClient.delete(`/bills/${id}`);
export const fetchAllBills = (): Promise<AxiosResponse> => apiClient.get('/bills');

// Driver APIs
export const fetchDriver = (id: number): Promise<AxiosResponse> => apiClient.get(`/drivers/${id}`);
export const createDriver = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/drivers', data);
export const updateDriver = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/drivers/${id}`, data);
export const deleteDriver = (id: number): Promise<AxiosResponse> => apiClient.delete(`/drivers/${id}`);
export const fetchAllDrivers = (): Promise<AxiosResponse> => apiClient.get('/drivers');

// Doctor APIs
export const fetchDoctor = (id: number): Promise<AxiosResponse> => apiClient.get(`/doctors/${id}`);
export const createDoctor = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/doctors', data);
export const updateDoctor = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/doctors/${id}`, data);
export const deleteDoctor = (id: number): Promise<AxiosResponse> => apiClient.delete(`/doctors/${id}`);
export const fetchAllDoctors = (): Promise<AxiosResponse> => apiClient.get('/doctors');

// Hospital APIs
export const fetchHospital = (id: number): Promise<AxiosResponse> => apiClient.get(`/hospitals/${id}`);
export const createHospital = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/hospitals', data);
export const updateHospital = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/hospitals/${id}`, data);
export const deleteHospital = (id: number): Promise<AxiosResponse> => apiClient.delete(`/hospitals/${id}`);
export const fetchAllHospitals = (): Promise<AxiosResponse> => apiClient.get('/hospitals');

// Appointment APIs
export const fetchAppointment = (id: number): Promise<AxiosResponse> => apiClient.get(`/appointments/${id}`);
export const createAppointment = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/appointments', data);
export const updateAppointment = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/appointments/${id}`, data);
export const deleteAppointment = (id: number): Promise<AxiosResponse> => apiClient.delete(`/appointments/${id}`);
export const fetchAllAppointments = (): Promise<AxiosResponse> => apiClient.get('/appointments');

// Insurance APIs
export const fetchHealthInsurance = (id: number): Promise<AxiosResponse> => apiClient.get(`/health-insurance/${id}`);
export const createHealthInsurance = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/health-insurance', data);
export const updateHealthInsurance = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/health-insurance/${id}`, data);
export const deleteHealthInsurance = (id: number): Promise<AxiosResponse> => apiClient.delete(`/health-insurance/${id}`);
export const fetchAllHealthInsurance = (): Promise<AxiosResponse> => apiClient.get('/health-insurance');

export const fetchTermInsurance = (id: number): Promise<AxiosResponse> => apiClient.get(`/term-insurance/${id}`);
export const createTermInsurance = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/term-insurance', data);
export const updateTermInsurance = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/term-insurance/${id}`, data);
export const deleteTermInsurance = (id: number): Promise<AxiosResponse> => apiClient.delete(`/term-insurance/${id}`);
export const fetchAllTermInsurance = (): Promise<AxiosResponse> => apiClient.get('/term-insurance');

// Vehicle Insurance APIs
export const fetchVehicleInsurance = (id: number): Promise<AxiosResponse> => apiClient.get(`/vehicle-insurance/${id}`);
export const createVehicleInsurance = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/vehicle-insurance', data);
export const updateVehicleInsurance = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/vehicle-insurance/${id}`, data);
export const deleteVehicleInsurance = (id: number): Promise<AxiosResponse> => apiClient.delete(`/vehicle-insurance/${id}`);
export const fetchAllVehicleInsurance = (): Promise<AxiosResponse> => apiClient.get('/vehicle-insurance');

// Helpline APIs
export const fetchHelpline = (id: number): Promise<AxiosResponse> => apiClient.get(`/helplines/${id}`);
export const createHelpline = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/helplines', data);
export const updateHelpline = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/helplines/${id}`, data);
export const deleteHelpline = (id: number): Promise<AxiosResponse> => apiClient.delete(`/helplines/${id}`);
export const fetchAllHelplines = (): Promise<AxiosResponse> => apiClient.get('/helplines');

// Fuel Expense APIs
export const fetchFuelExpense = (id: number): Promise<AxiosResponse> => apiClient.get(`/fuel-expenses/${id}`);
export const createFuelExpense = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/fuel-expenses', data);
export const updateFuelExpense = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/fuel-expenses/${id}`, data);
export const deleteFuelExpense = (id: number): Promise<AxiosResponse> => apiClient.delete(`/fuel-expenses/${id}`);

// Maintenance Expense APIs
export const fetchMaintenanceExpense = (id: number): Promise<AxiosResponse> => apiClient.get(`/maintenance-expenses/${id}`);
export const createMaintenanceExpense = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/maintenance-expenses', data);
export const updateMaintenanceExpense = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/maintenance-expenses/${id}`, data);
export const deleteMaintenanceExpense = (id: number): Promise<AxiosResponse> => apiClient.delete(`/maintenance-expenses/${id}`);

// Module Preferences APIs
export const fetchModulePreferences = (userId: number): Promise<AxiosResponse> => apiClient.get(`/preferences/modules/${userId}`);
export const updateModulePreferences = (userId: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/preferences/modules/${userId}`, data);

// Notification APIs
export const fetchNotification = (id: number): Promise<AxiosResponse> => apiClient.get(`/notifications/${id}`);
export const createNotification = (data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.post('/notifications', data);
export const updateNotification = (id: number, data: Record<string, unknown>): Promise<AxiosResponse> => apiClient.put(`/notifications/${id}`, data);
export const deleteNotification = (id: number): Promise<AxiosResponse> => apiClient.delete(`/notifications/${id}`);
export const fetchAllNotifications = (): Promise<AxiosResponse> => apiClient.get('/notifications');
