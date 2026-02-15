import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Vehicle {
  id?: number
  name: string
  purchase_date?: string
  acquisition_cost?: number
  kilometers_driven?: number
  loan_details?: {
    amount?: number
    interest_rate?: number
    tenure_months?: number
  }
  insurance_details?: {
    provider?: string
    policy_number?: string
    expiry_date?: string
    coverage_amount?: number
  }
  service_history?: {
    last_service_date?: string
    next_service_date?: string
  }
  traffic_fines?: {
    pending_count?: number
    total_amount?: number
  }
  fuel_expenses?: {
    monthly_average?: number
    last_refill?: string
  }
  emergency_numbers?: {
    roadside_assistance?: string
    insurance_helpline?: string
  }
  compliance_dates?: {
    registration_renewal?: string
    pollution_check?: string
  }
  driver_details?: {
    primary_driver?: string
    license_number?: string
  }
  user_id?: number
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'Vehicles',
  data() {
    return {
      vehicles: [] as Vehicle[],
      showForm: false,
      editingId: null as number | null,
      loading: false,
      error: null as string | null,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      form: this.getEmptyForm(),
      expandedVehicle: null as number | null
    }
  },
  mounted() {
    this.loadVehicles()
  },
  methods: {
    getEmptyForm(): Vehicle {
      return {
        name: '',
        purchase_date: '',
        acquisition_cost: undefined,
        kilometers_driven: undefined,
        loan_details: {},
        insurance_details: {},
        service_history: {},
        traffic_fines: {},
        fuel_expenses: {},
        emergency_numbers: {},
        compliance_dates: {},
        driver_details: {}
      }
    },
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadVehicles(): Promise<void> {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get<Vehicle[]>(`${API_BASE_URL}/vehicles`)
        this.vehicles = response.data
      } catch (err) {
        const error = err as AxiosError
        this.error = `Failed to load vehicles: ${error.message}`
        this.vehicles = []
        this.showSnackbar('Error loading vehicles', 'error')
      } finally {
        this.loading = false
      }
    },
    async saveVehicle(): Promise<void> {
      if (!this.form.name.trim()) {
        this.showSnackbar('Please fill in vehicle name', 'warning')
        return
      }

      try {
        if (this.editingId) {
          await axios.put(`${API_BASE_URL}/vehicles/${this.editingId}`, this.form)
          const index = this.vehicles.findIndex(v => v.id === this.editingId)
          if (index !== -1) {
            this.vehicles[index] = { ...this.form, id: this.editingId }
          }
          this.showSnackbar('Vehicle updated successfully!', 'success')
        } else {
          const response = await axios.post<Vehicle>(`${API_BASE_URL}/vehicles`, {
            ...this.form,
            user_id: 1
          })
          this.vehicles.push(response.data)
          this.showSnackbar('Vehicle added successfully!', 'success')
        }
        this.resetForm()
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving vehicle: ${errorMsg}`, 'error')
      }
    },
    editVehicle(vehicle: Vehicle): void {
      this.form = {
        ...vehicle,
        loan_details: vehicle.loan_details || {},
        insurance_details: vehicle.insurance_details || {},
        service_history: vehicle.service_history || {},
        traffic_fines: vehicle.traffic_fines || {},
        fuel_expenses: vehicle.fuel_expenses || {},
        emergency_numbers: vehicle.emergency_numbers || {},
        compliance_dates: vehicle.compliance_dates || {},
        driver_details: vehicle.driver_details || {}
      }
      this.editingId = vehicle.id || null
      this.showForm = true
      this.expandedVehicle = null
    },
    async deleteVehicle(id?: number): Promise<void> {
      if (!id) return

      try {
        await axios.delete(`${API_BASE_URL}/vehicles/${id}`)
        this.vehicles = this.vehicles.filter(v => v.id !== id)
        this.showSnackbar('Vehicle deleted successfully!', 'success')
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting vehicle: ${errorMsg}`, 'error')
      }
    },
    resetForm(): void {
      this.form = this.getEmptyForm()
      this.showForm = false
      this.editingId = null
    },
    toggleExpandedVehicle(vehicleId?: number): void {
      this.expandedVehicle = this.expandedVehicle === vehicleId ? null : (vehicleId || null)
    },
    hasAdvancedData(vehicle: Vehicle): boolean {
      return Boolean(
        (vehicle.loan_details && Object.keys(vehicle.loan_details).length > 0) ||
        (vehicle.insurance_details && Object.keys(vehicle.insurance_details).length > 0) ||
        (vehicle.service_history && Object.keys(vehicle.service_history).length > 0) ||
        (vehicle.traffic_fines && Object.keys(vehicle.traffic_fines).length > 0) ||
        (vehicle.fuel_expenses && Object.keys(vehicle.fuel_expenses).length > 0) ||
        (vehicle.emergency_numbers && Object.keys(vehicle.emergency_numbers).length > 0) ||
        (vehicle.compliance_dates && Object.keys(vehicle.compliance_dates).length > 0) ||
        (vehicle.driver_details && Object.keys(vehicle.driver_details).length > 0)
      )
    }
  }
})
