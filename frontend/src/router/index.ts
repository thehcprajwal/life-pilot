import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

// Legacy components (to be deprecated)
import Dashboard from '../components/Dashboard/index'
import ModuleSelection from '../components/ModuleSelection/index'
import ReminderSettings from '../components/ReminderSettings/index'

// Vehicle views
import VehiclesList from '../views/vehicles/index/index'
import VehicleView from '../views/vehicles/view/index'
import VehicleEdit from '../views/vehicles/edit/index'
import FuelExpensesList from '../views/vehicles/fuel-expenses/index/index'
import FuelExpenseEdit from '../views/vehicles/fuel-expenses/edit/index'
import MaintenanceExpensesList from '../views/vehicles/maintenance-expenses/index/index'
import MaintenanceExpenseEdit from '../views/vehicles/maintenance-expenses/edit/index'
import VehicleInsuranceList from '../views/vehicles/vehicle-insurance/index/index'
import VehicleInsuranceEdit from '../views/vehicles/vehicle-insurance/edit/index'

// Bill views
import BillsList from '../views/bills/index/index'
import BillView from '../views/bills/view/index'
import BillEdit from '../views/bills/edit/index'

// Driver views
import DriversList from '../views/drivers/index/index'
import DriverView from '../views/drivers/view/index'
import DriverEdit from '../views/drivers/edit/index'

// Doctor views
import DoctorsList from '../views/doctors/index/index'
import DoctorView from '../views/doctors/view/index'
import DoctorEdit from '../views/doctors/edit/index'

// Hospital views
import HospitalsList from '../views/hospitals/index/index'
import HospitalView from '../views/hospitals/view/index'
import HospitalEdit from '../views/hospitals/edit/index'

// Appointment views
import AppointmentsList from '../views/appointments/index/index'
import AppointmentView from '../views/appointments/view/index'
import AppointmentEdit from '../views/appointments/edit/index'

// Insurance views
import InsuranceOverview from '../views/insurance/overview/index'
import HealthInsuranceView from '../views/insurance/health-view/index'
import HealthInsuranceEdit from '../views/insurance/health-edit/index'
import TermInsuranceView from '../views/insurance/term-view/index'
import TermInsuranceEdit from '../views/insurance/term-edit/index'

// Helpline views
import HelplinesList from '../views/helplines/index/index'
import HelplineView from '../views/helplines/view/index'
import HelplineEdit from '../views/helplines/edit/index'

// Admin Panel
import AdminPanel from '../components/ModuleSelection/index'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Dashboard',
    component: Dashboard,
  },
  {
    path: '/admin',
    name: 'AdminPanel',
    component: AdminPanel,
  },
  {
    path: '/reminders',
    name: 'ReminderSettings',
    component: ReminderSettings,
  },
  // Vehicle routes
  {
    path: '/vehicles',
    name: 'VehiclesList',
    component: VehiclesList,
  },
  {
    path: '/vehicles/:id',
    name: 'VehicleView',
    component: VehicleView,
    props: true,
  },
  {
    path: '/vehicles/:id/edit',
    name: 'VehicleEdit',
    component: VehicleEdit,
    props: true,
  },
  {
    path: '/vehicles/create',
    name: 'VehicleCreate',
    component: VehicleEdit,
    props: { id: null },
  },
  // Fuel Expense routes
  {
    path: '/vehicles/:vehicleId/fuel-expenses',
    name: 'FuelExpensesList',
    component: FuelExpensesList,
    props: true,
  },
  {
    path: '/vehicles/:vehicleId/fuel-expenses/create',
    name: 'FuelExpenseCreate',
    component: FuelExpenseEdit,
    props: { id: null },
  },
  {
    path: '/vehicles/:vehicleId/fuel-expenses/:id/edit',
    name: 'FuelExpenseEdit',
    component: FuelExpenseEdit,
    props: true,
  },
  // Maintenance Expense routes
  {
    path: '/vehicles/:vehicleId/maintenance-expenses',
    name: 'MaintenanceExpensesList',
    component: MaintenanceExpensesList,
    props: true,
  },
  {
    path: '/vehicles/:vehicleId/maintenance-expenses/create',
    name: 'MaintenanceExpenseCreate',
    component: MaintenanceExpenseEdit,
    props: { id: null },
  },
  {
    path: '/vehicles/:vehicleId/maintenance-expenses/:id/edit',
    name: 'MaintenanceExpenseEdit',
    component: MaintenanceExpenseEdit,
    props: true,
  },
  // Vehicle Insurance routes
  {
    path: '/vehicles/:vehicleId/insurance',
    name: 'VehicleInsuranceList',
    component: VehicleInsuranceList,
    props: true,
  },
  {
    path: '/vehicles/:vehicleId/insurance/create',
    name: 'VehicleInsuranceCreate',
    component: VehicleInsuranceEdit,
    props: { id: null },
  },
  {
    path: '/vehicles/:vehicleId/insurance/:id/edit',
    name: 'VehicleInsuranceEdit',
    component: VehicleInsuranceEdit,
    props: true,
  },
  // Bill routes
  {
    path: '/bills',
    name: 'BillsList',
    component: BillsList,
  },
  {
    path: '/bills/:id',
    name: 'BillView',
    component: BillView,
    props: true,
  },
  {
    path: '/bills/:id/edit',
    name: 'BillEdit',
    component: BillEdit,
    props: true,
  },
  {
    path: '/bills/create',
    name: 'BillCreate',
    component: BillEdit,
    props: { id: null },
  },
  // Driver routes
  {
    path: '/drivers',
    name: 'DriversList',
    component: DriversList,
  },
  {
    path: '/drivers/:id',
    name: 'DriverView',
    component: DriverView,
    props: true,
  },
  {
    path: '/drivers/:id/edit',
    name: 'DriverEdit',
    component: DriverEdit,
    props: true,
  },
  {
    path: '/drivers/create',
    name: 'DriverCreate',
    component: DriverEdit,
    props: { id: null },
  },
  // Doctor routes
  {
    path: '/doctors',
    name: 'DoctorsList',
    component: DoctorsList,
  },
  {
    path: '/doctors/:id',
    name: 'DoctorView',
    component: DoctorView,
    props: true,
  },
  {
    path: '/doctors/:id/edit',
    name: 'DoctorEdit',
    component: DoctorEdit,
    props: true,
  },
  {
    path: '/doctors/create',
    name: 'DoctorCreate',
    component: DoctorEdit,
    props: { id: null },
  },
  // Hospital routes
  {
    path: '/hospitals',
    name: 'HospitalsList',
    component: HospitalsList,
  },
  {
    path: '/hospitals/:id',
    name: 'HospitalView',
    component: HospitalView,
    props: true,
  },
  {
    path: '/hospitals/:id/edit',
    name: 'HospitalEdit',
    component: HospitalEdit,
    props: true,
  },
  {
    path: '/hospitals/create',
    name: 'HospitalCreate',
    component: HospitalEdit,
    props: { id: null },
  },
  // Appointment routes
  {
    path: '/appointments',
    name: 'AppointmentsList',
    component: AppointmentsList,
  },
  {
    path: '/appointments/:id',
    name: 'AppointmentView',
    component: AppointmentView,
    props: true,
  },
  {
    path: '/appointments/:id/edit',
    name: 'AppointmentEdit',
    component: AppointmentEdit,
    props: true,
  },
  {
    path: '/appointments/create',
    name: 'AppointmentCreate',
    component: AppointmentEdit,
    props: { id: null },
  },
  // Insurance routes
  {
    path: '/insurance',
    name: 'InsuranceOverview',
    component: InsuranceOverview,
  },
  {
    path: '/health-insurance',
    name: 'HealthInsuranceList',
    component: InsuranceOverview,
  },
  {
    path: '/health-insurance/:id',
    name: 'HealthInsuranceView',
    component: HealthInsuranceView,
    props: true,
  },
  {
    path: '/health-insurance/:id/edit',
    name: 'HealthInsuranceEdit',
    component: HealthInsuranceEdit,
    props: true,
  },
  {
    path: '/health-insurance/create',
    name: 'HealthInsuranceCreate',
    component: HealthInsuranceEdit,
    props: { id: null },
  },
  {
    path: '/term-insurance/:id',
    name: 'TermInsuranceView',
    component: TermInsuranceView,
    props: true,
  },
  {
    path: '/term-insurance/:id/edit',
    name: 'TermInsuranceEdit',
    component: TermInsuranceEdit,
    props: true,
  },
  {
    path: '/term-insurance/create',
    name: 'TermInsuranceCreate',
    component: TermInsuranceEdit,
    props: { id: null },
  },
  // Helpline routes
  {
    path: '/helplines',
    name: 'HelplinesList',
    component: HelplinesList,
  },
  {
    path: '/helplines/:id',
    name: 'HelplineView',
    component: HelplineView,
    props: true,
  },
  {
    path: '/helplines/:id/edit',
    name: 'HelplineEdit',
    component: HelplineEdit,
    props: true,
  },
  {
    path: '/helplines/create',
    name: 'HelplineCreate',
    component: HelplineEdit,
    props: { id: null },
  },
]

const router = createRouter({
  history: createWebHistory('/'), // Explicitly set base path
  routes,
})

export default router
