import 'reflect-metadata';
import express from 'express';
import cors from 'cors';
import { AppDataSource } from '../ormconfig';
import * as userController from '../lambdas/userController';
import * as vehicleController from '../lambdas/vehicleController';
import * as billController from '../lambdas/billController';
import * as driverController from '../lambdas/driverController';
import * as doctorController from '../lambdas/doctorController';
import * as hospitalController from '../lambdas/hospitalController';
import * as appointmentController from '../lambdas/appointmentController';
import * as healthInsuranceController from '../lambdas/healthInsuranceController';
import * as termInsuranceController from '../lambdas/termInsuranceController';
import * as helplineController from '../lambdas/helplineController';
import * as fuelExpenseController from '../lambdas/fuelExpenseController';
import * as maintenanceExpenseController from '../lambdas/maintenanceExpenseController';
import * as vehicleInsuranceController from '../lambdas/vehicleInsuranceController';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database function
export const initDB = async () => {
  if (!AppDataSource.isInitialized) {
    try {
      await AppDataSource.initialize();
      console.log('✅ Database connected successfully');
    } catch (error) {
      console.log('❌ Database connection error:', error);
      throw error;
    }
  }
};

// Export app for Vercel
export default app;

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Backend is running' });
});

// User Routes
app.get('/users/:id', async (req, res) => {
  try {
    const user = await userController.getUser(Number(req.params.id));
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching user: ' + error.message });
  }
});

app.post('/users', async (req, res) => {
  try {
    const user = await userController.createUser(req.body);
    res.status(201).json(user);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating user: ' + error.message });
  }
});

app.put('/users/:id', async (req, res) => {
  try {
    const user = await userController.updateUser(Number(req.params.id), req.body);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating user: ' + error.message });
  }
});

app.delete('/users/:id', async (req, res) => {
  try {
    const result = await userController.deleteUser(Number(req.params.id));
    if ((result as any).affected === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting user: ' + error.message });
  }
});

// Vehicle Routes
app.get('/vehicles', async (req, res) => {
  try {
    const vehicles = await AppDataSource.getRepository('Vehicle').find();
    res.json(vehicles);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching vehicles: ' + error.message });
  }
});

app.get('/vehicles/:id', async (req, res) => {
  try {
    const vehicle = await vehicleController.getVehicle(Number(req.params.id));
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.json(vehicle);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching vehicle: ' + error.message });
  }
});

app.post('/vehicles', async (req, res) => {
  try {
    const vehicle = await vehicleController.createVehicle(req.body);
    res.status(201).json(vehicle);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating vehicle: ' + error.message });
  }
});

app.put('/vehicles/:id', async (req, res) => {
  try {
    const vehicle = await vehicleController.updateVehicle(Number(req.params.id), req.body);
    if (!vehicle) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.json(vehicle);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating vehicle: ' + error.message });
  }
});

app.delete('/vehicles/:id', async (req, res) => {
  try {
    const result = await vehicleController.deleteVehicle(Number(req.params.id));
    if ((result as any).affected === 0) {
      return res.status(404).json({ message: 'Vehicle not found' });
    }
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting vehicle: ' + error.message });
  }
});

// Bill Routes
app.get('/bills', async (req, res) => {
  try {
    const bills = await AppDataSource.getRepository('Bill').find();
    res.json(bills);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching bills: ' + error.message });
  }
});

app.get('/bills/:id', async (req, res) => {
  try {
    const bill = await billController.getBill(Number(req.params.id));
    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' });
    }
    res.json(bill);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching bill: ' + error.message });
  }
});

app.post('/bills', async (req, res) => {
  try {
    const bill = await billController.createBill(req.body);
    res.status(201).json(bill);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating bill: ' + error.message });
  }
});

app.put('/bills/:id', async (req, res) => {
  try {
    const bill = await billController.updateBill(Number(req.params.id), req.body);
    if (!bill) {
      return res.status(404).json({ message: 'Bill not found' });
    }
    res.json(bill);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating bill: ' + error.message });
  }
});

app.delete('/bills/:id', async (req, res) => {
  try {
    const result = await billController.deleteBill(Number(req.params.id));
    if ((result as any).affected === 0) {
      return res.status(404).json({ message: 'Bill not found' });
    }
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting bill: ' + error.message });
  }
});

// Driver Routes
app.get('/drivers', async (req, res) => {
  try {
    const drivers = await AppDataSource.getRepository('Driver').find();
    res.json(drivers);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching drivers: ' + error.message });
  }
});

app.get('/drivers/:id', async (req, res) => {
  try {
    const driver = await driverController.getDriver(Number(req.params.id));
    if (!driver) {
      return res.status(404).json({ message: 'Driver not found' });
    }
    res.json(driver);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching driver: ' + error.message });
  }
});

app.post('/drivers', async (req, res) => {
  try {
    const driver = await driverController.createDriver(req.body);
    res.status(201).json(driver);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating driver: ' + error.message });
  }
});

app.put('/drivers/:id', async (req, res) => {
  try {
    const driver = await driverController.updateDriver(Number(req.params.id), req.body);
    if (!driver) {
      return res.status(404).json({ message: 'Driver not found' });
    }
    res.json(driver);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating driver: ' + error.message });
  }
});

app.delete('/drivers/:id', async (req, res) => {
  try {
    const result = await driverController.deleteDriver(Number(req.params.id));
    if ((result as any).affected === 0) {
      return res.status(404).json({ message: 'Driver not found' });
    }
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting driver: ' + error.message });
  }
});

// Doctor Routes
app.get('/doctors', async (req, res) => {
  try {
    const doctors = await AppDataSource.getRepository('Doctor').find();
    res.json(doctors);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching doctors: ' + error.message });
  }
});

app.get('/doctors/:id', async (req, res) => {
  try {
    const doctor = await doctorController.getDoctor(Number(req.params.id));
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    res.json(doctor);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching doctor: ' + error.message });
  }
});

app.post('/doctors', async (req, res) => {
  try {
    const doctor = await doctorController.createDoctor(req.body);
    res.status(201).json(doctor);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating doctor: ' + error.message });
  }
});

app.put('/doctors/:id', async (req, res) => {
  try {
    const doctor = await doctorController.updateDoctor(Number(req.params.id), req.body);
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    res.json(doctor);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating doctor: ' + error.message });
  }
});

app.delete('/doctors/:id', async (req, res) => {
  try {
    const result = await doctorController.deleteDoctor(Number(req.params.id));
    if ((result as any).affected === 0) {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting doctor: ' + error.message });
  }
});

// Hospital Routes
app.get('/hospitals', async (req, res) => {
  try {
    const hospitals = await AppDataSource.getRepository('Hospital').find();
    res.json(hospitals);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching hospitals: ' + error.message });
  }
});

app.get('/hospitals/:id', async (req, res) => {
  try {
    const hospital = await hospitalController.getHospital(Number(req.params.id));
    if (!hospital) {
      return res.status(404).json({ message: 'Hospital not found' });
    }
    res.json(hospital);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching hospital: ' + error.message });
  }
});

app.post('/hospitals', async (req, res) => {
  try {
    const hospital = await hospitalController.createHospital(req.body);
    res.status(201).json(hospital);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating hospital: ' + error.message });
  }
});

app.put('/hospitals/:id', async (req, res) => {
  try {
    const hospital = await hospitalController.updateHospital(Number(req.params.id), req.body);
    if (!hospital) {
      return res.status(404).json({ message: 'Hospital not found' });
    }
    res.json(hospital);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating hospital: ' + error.message });
  }
});

app.delete('/hospitals/:id', async (req, res) => {
  try {
    const result = await hospitalController.deleteHospital(Number(req.params.id));
    if ((result as any).affected === 0) {
      return res.status(404).json({ message: 'Hospital not found' });
    }
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting hospital: ' + error.message });
  }
});

// Medical Appointment Routes
app.get('/appointments', async (req, res) => {
  try {
    const appointments = await AppDataSource.getRepository('MedicalAppointment').find();
    res.json(appointments);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching appointments: ' + error.message });
  }
});

app.get('/appointments/:id', async (req, res) => {
  try {
    const appointment = await appointmentController.getAppointment(Number(req.params.id));
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.json(appointment);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching appointment: ' + error.message });
  }
});

app.post('/appointments', async (req, res) => {
  try {
    const appointment = await appointmentController.createAppointment(req.body);
    res.status(201).json(appointment);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating appointment: ' + error.message });
  }
});

app.put('/appointments/:id', async (req, res) => {
  try {
    const appointment = await appointmentController.updateAppointment(Number(req.params.id), req.body);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.json(appointment);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating appointment: ' + error.message });
  }
});

app.delete('/appointments/:id', async (req, res) => {
  try {
    const result = await appointmentController.deleteAppointment(Number(req.params.id));
    if ((result as any).affected === 0) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting appointment: ' + error.message });
  }
});

// Helpline Routes
app.get('/helplines', async (req, res) => {
  try {
    const helplines = await AppDataSource.getRepository('Helpline').find({ order: { priority: 'DESC', created_at: 'DESC' } });
    res.json(helplines);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching helplines: ' + error.message });
  }
});

app.get('/helplines/:id', async (req, res) => {
  try {
    const helpline = await helplineController.getHelpline(Number(req.params.id));
    if (!helpline) return res.status(404).json({ message: 'Helpline not found' });
    res.json(helpline);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching helpline: ' + error.message });
  }
});

app.post('/helplines', async (req, res) => {
  try {
    const helpline = await helplineController.createHelpline(req.body);
    res.status(201).json(helpline);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating helpline: ' + error.message });
  }
});

app.put('/helplines/:id', async (req, res) => {
  try {
    const helpline = await helplineController.updateHelpline(Number(req.params.id), req.body);
    if (!helpline) return res.status(404).json({ message: 'Helpline not found' });
    res.json(helpline);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating helpline: ' + error.message });
  }
});

app.delete('/helplines/:id', async (req, res) => {
  try {
    const result = await helplineController.deleteHelpline(Number(req.params.id));
    if ((result as any).affected === 0) return res.status(404).json({ message: 'Helpline not found' });
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting helpline: ' + error.message });
  }
});

// Health Insurance Routes
app.get('/health-insurance', async (req, res) => {
  try {
    const policies = await AppDataSource.getRepository('HealthInsurance').find();
    res.json(policies);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching health insurance: ' + error.message });
  }
});

app.get('/health-insurance/:id', async (req, res) => {
  try {
    const policy = await healthInsuranceController.getHealthInsurance(Number(req.params.id));
    if (!policy) return res.status(404).json({ message: 'Policy not found' });
    res.json(policy);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching health insurance: ' + error.message });
  }
});

app.post('/health-insurance', async (req, res) => {
  try {
    const policy = await healthInsuranceController.createHealthInsurance(req.body);
    res.status(201).json(policy);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating health insurance: ' + error.message });
  }
});

app.put('/health-insurance/:id', async (req, res) => {
  try {
    const policy = await healthInsuranceController.updateHealthInsurance(Number(req.params.id), req.body);
    if (!policy) return res.status(404).json({ message: 'Policy not found' });
    res.json(policy);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating health insurance: ' + error.message });
  }
});

app.delete('/health-insurance/:id', async (req, res) => {
  try {
    const result = await healthInsuranceController.deleteHealthInsurance(Number(req.params.id));
    if ((result as any).affected === 0) return res.status(404).json({ message: 'Policy not found' });
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting health insurance: ' + error.message });
  }
});

// Term Insurance Routes
app.get('/term-insurance', async (req, res) => {
  try {
    const policies = await AppDataSource.getRepository('TermInsurance').find();
    res.json(policies);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching term insurance: ' + error.message });
  }
});

app.get('/term-insurance/:id', async (req, res) => {
  try {
    const policy = await termInsuranceController.getTermInsurance(Number(req.params.id));
    if (!policy) return res.status(404).json({ message: 'Policy not found' });
    res.json(policy);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching term insurance: ' + error.message });
  }
});

app.post('/term-insurance', async (req, res) => {
  try {
    const policy = await termInsuranceController.createTermInsurance(req.body);
    res.status(201).json(policy);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating term insurance: ' + error.message });
  }
});

app.put('/term-insurance/:id', async (req, res) => {
  try {
    const policy = await termInsuranceController.updateTermInsurance(Number(req.params.id), req.body);
    if (!policy) return res.status(404).json({ message: 'Policy not found' });
    res.json(policy);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating term insurance: ' + error.message });
  }
});

app.delete('/term-insurance/:id', async (req, res) => {
  try {
    const result = await termInsuranceController.deleteTermInsurance(Number(req.params.id));
    if ((result as any).affected === 0) return res.status(404).json({ message: 'Policy not found' });
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting term insurance: ' + error.message });
  }
});

// User Preferences Routes
app.post('/preferences/modules', async (req, res) => {
  try {
    const { user_id, enabled_modules } = req.body;
    if (!user_id || !Array.isArray(enabled_modules)) {
      return res.status(400).json({ message: 'Invalid request body' });
    }
    // Save preferences to database (currently just storing in memory/localStorage)
    // In production, you would save this to a preferences table
    res.status(201).json({ message: 'Module preferences saved successfully', user_id, enabled_modules });
  } catch (error: any) {
    res.status(500).json({ message: 'Error saving preferences: ' + error.message });
  }
});

app.get('/preferences/modules/:userId', async (req, res) => {
  try {
    const userId = Number(req.params.userId);
    // Retrieve preferences from database
    // For now, return default (all modules enabled)
    const defaultModules = ['dashboard', 'vehicles', 'drivers', 'doctors', 'hospitals', 'appointments', 'insurance', 'helplines', 'bills', 'reminders'];
    res.json({ user_id: userId, enabled_modules: defaultModules });
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching preferences: ' + error.message });
  }
});

// Fuel Expense Routes
app.get('/fuel-expenses/:vehicleId', async (req, res) => {
  try {
    const expenses = await fuelExpenseController.getFuelExpensesByVehicle(Number(req.params.vehicleId));
    res.json(expenses);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching fuel expenses: ' + error.message });
  }
});

app.get('/fuel-expenses/:id', async (req, res) => {
  try {
    const expense = await fuelExpenseController.getFuelExpense(Number(req.params.id));
    if (!expense) return res.status(404).json({ message: 'Fuel expense not found' });
    res.json(expense);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching fuel expense: ' + error.message });
  }
});

app.post('/fuel-expenses', async (req, res) => {
  try {
    const expense = await fuelExpenseController.createFuelExpense(req.body);
    res.status(201).json(expense);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating fuel expense: ' + error.message });
  }
});

app.put('/fuel-expenses/:id', async (req, res) => {
  try {
    const expense = await fuelExpenseController.updateFuelExpense(Number(req.params.id), req.body);
    if (!expense) return res.status(404).json({ message: 'Fuel expense not found' });
    res.json(expense);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating fuel expense: ' + error.message });
  }
});

app.delete('/fuel-expenses/:id', async (req, res) => {
  try {
    const result = await fuelExpenseController.deleteFuelExpense(Number(req.params.id));
    if ((result as any).affected === 0) return res.status(404).json({ message: 'Fuel expense not found' });
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting fuel expense: ' + error.message });
  }
});

// Maintenance Expense Routes
app.get('/maintenance-expenses/:vehicleId', async (req, res) => {
  try {
    const expenses = await maintenanceExpenseController.getMaintenanceExpensesByVehicle(Number(req.params.vehicleId));
    res.json(expenses);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching maintenance expenses: ' + error.message });
  }
});

app.post('/maintenance-expenses', async (req, res) => {
  try {
    const expense = await maintenanceExpenseController.createMaintenanceExpense(req.body);
    res.status(201).json(expense);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating maintenance expense: ' + error.message });
  }
});

app.put('/maintenance-expenses/:id', async (req, res) => {
  try {
    const expense = await maintenanceExpenseController.updateMaintenanceExpense(Number(req.params.id), req.body);
    if (!expense) return res.status(404).json({ message: 'Maintenance expense not found' });
    res.json(expense);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating maintenance expense: ' + error.message });
  }
});

app.delete('/maintenance-expenses/:id', async (req, res) => {
  try {
    const result = await maintenanceExpenseController.deleteMaintenanceExpense(Number(req.params.id));
    if ((result as any).affected === 0) return res.status(404).json({ message: 'Maintenance expense not found' });
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting maintenance expense: ' + error.message });
  }
});

// Vehicle Insurance Routes
app.get('/vehicle-insurance/:vehicleId', async (req, res) => {
  try {
    const policies = await vehicleInsuranceController.getVehicleInsuranceByVehicle(Number(req.params.vehicleId));
    res.json(policies);
  } catch (error: any) {
    res.status(500).json({ message: 'Error fetching vehicle insurance: ' + error.message });
  }
});

app.post('/vehicle-insurance', async (req, res) => {
  try {
    const policy = await vehicleInsuranceController.createVehicleInsurance(req.body);
    res.status(201).json(policy);
  } catch (error: any) {
    res.status(500).json({ message: 'Error creating vehicle insurance: ' + error.message });
  }
});

app.put('/vehicle-insurance/:id', async (req, res) => {
  try {
    const policy = await vehicleInsuranceController.updateVehicleInsurance(Number(req.params.id), req.body);
    if (!policy) return res.status(404).json({ message: 'Vehicle insurance not found' });
    res.json(policy);
  } catch (error: any) {
    res.status(500).json({ message: 'Error updating vehicle insurance: ' + error.message });
  }
});

app.delete('/vehicle-insurance/:id', async (req, res) => {
  try {
    const result = await vehicleInsuranceController.deleteVehicleInsurance(Number(req.params.id));
    if ((result as any).affected === 0) return res.status(404).json({ message: 'Vehicle insurance not found' });
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: 'Error deleting vehicle insurance: ' + error.message });
  }
});

if (require.main === module) {
  initDB().then(() => {
    app.listen(PORT, () => {
      console.log(`✅ Server is running on http://localhost:${PORT}`);
    });
  });
}
