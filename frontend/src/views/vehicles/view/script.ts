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
  created_at?: string
  updated_at?: string
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'VehicleView',
  data() {
    return {
      vehicle: null as Vehicle | null,
      loading: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState
    }
  },
  computed: {
    vehicleId(): number {
      return parseInt(this.$route.params.id as string, 10)
    }
  },
  mounted() {
    this.loadVehicle()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadVehicle(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Vehicle>(`${API_BASE_URL}/vehicles/${this.vehicleId}`)
        this.vehicle = response.data
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading vehicle: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.back()
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    formatDate(dateString?: string): string {
      if (!dateString) return '-'
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    },
    formatCurrency(amount?: number): string {
      if (!amount) return '-'
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
    },
    hasData(obj?: any): boolean {
      return obj && Object.keys(obj).length > 0
    },
    async deleteVehicle(): Promise<void> {
      if (!this.vehicle || !confirm('Are you sure you want to delete this vehicle?')) return

      try {
        await axios.delete(`${API_BASE_URL}/vehicles/${this.vehicle.id}`)
        this.showSnackbar('Vehicle deleted successfully!', 'success')
        setTimeout(() => {
          this.$router.push({ name: 'VehicleList' })
        }, 1500)
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting vehicle: ${errorMsg}`, 'error')
      }
    }
  }
})
