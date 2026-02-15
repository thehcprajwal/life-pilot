import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Vehicle {
  id?: number
  user_id?: number
  name?: string
  purchase_date?: string
  acquisition_cost?: number
  kilometers_driven?: number
  loan_details?: object
  insurance_details?: object
  service_history?: object
  traffic_fines?: object
  fuel_expenses?: object
  emergency_numbers?: object
  compliance_dates?: object
  driver_details?: object
  created_at?: string
  updated_at?: string
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'VehicleList',
  data() {
    return {
      vehicles: [] as Vehicle[],
      loading: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      sortBy: 'name' as 'name' | 'purchase_date' | 'acquisition_cost',
      sortOrder: 'asc' as 'asc' | 'desc'
    }
  },
  computed: {
    sortedVehicles(): Vehicle[] {
      const sorted = [...this.vehicles]
      sorted.sort((a, b) => {
        let aVal: any
        let bVal: any

        if (this.sortBy === 'name') {
          aVal = (a.name || '').toLowerCase()
          bVal = (b.name || '').toLowerCase()
        } else if (this.sortBy === 'purchase_date') {
          aVal = new Date(a.purchase_date || 0).getTime()
          bVal = new Date(b.purchase_date || 0).getTime()
        } else if (this.sortBy === 'acquisition_cost') {
          aVal = a.acquisition_cost || 0
          bVal = b.acquisition_cost || 0
        }

        if (this.sortOrder === 'asc') {
          return aVal > bVal ? 1 : aVal < bVal ? -1 : 0
        } else {
          return aVal < bVal ? 1 : aVal > bVal ? -1 : 0
        }
      })
      return sorted
    }
  },
  mounted() {
    this.loadVehicles()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadVehicles(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Vehicle[]>(`${API_BASE_URL}/vehicles`)
        this.vehicles = response.data
      } catch (err) {
        const error = err as AxiosError
        this.showSnackbar('Error loading vehicles', 'error')
        this.vehicles = []
      } finally {
        this.loading = false
      }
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
    formatDate(dateString?: string): string {
      if (!dateString) return '-'
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    },
    formatCurrency(amount?: number): string {
      if (!amount) return '-'
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
    },
    toggleSortOrder(): void {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc'
    }
  }
})
