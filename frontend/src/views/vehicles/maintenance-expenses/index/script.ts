import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface MaintenanceExpense {
  id?: number
  vehicle_id: number
  expense_date: string
  maintenance_type: string
  description?: string
  amount_spent: number
  odometer_reading?: number
  next_service_date?: string
  mechanic_name?: string
  notes?: string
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
  name: 'MaintenanceExpensesList',
  data() {
    return {
      expenses: [] as MaintenanceExpense[],
      loading: false,
      sortBy: 'expense_date',
      sortOrder: 'desc' as 'asc' | 'desc',
      snackbar: { show: false, message: '', color: 'success' } as SnackbarState,
      vehicleName: ''
    }
  },
  computed: {
    vehicleId(): number {
      return parseInt(this.$route.params.vehicleId as string, 10)
    },
    sortedExpenses(): MaintenanceExpense[] {
      const sorted = [...this.expenses]
      sorted.sort((a, b) => {
        let aVal: any, bVal: any
        if (this.sortBy === 'expense_date') {
          aVal = new Date(a.expense_date).getTime()
          bVal = new Date(b.expense_date).getTime()
        } else if (this.sortBy === 'amount_spent') {
          aVal = a.amount_spent
          bVal = b.amount_spent
        } else if (this.sortBy === 'maintenance_type') {
          aVal = a.maintenance_type
          bVal = b.maintenance_type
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
    this.loadExpenses()
    this.loadVehicleName()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = { show: true, message, color }
    },
    formatDate(dateString: string): string {
      return new Date(dateString).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    },
    formatType(type: string): string {
      return type
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
    },
    async loadExpenses(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<MaintenanceExpense[]>(`${API_BASE_URL}/maintenance-expenses/${this.vehicleId}`)
        this.expenses = response.data || []
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading maintenance records: ${errorMsg}`, 'error')
      } finally {
        this.loading = false
      }
    },
    async loadVehicleName(): Promise<void> {
      try {
        const response = await axios.get(`${API_BASE_URL}/vehicles/${this.vehicleId}`)
        this.vehicleName = response.data?.name || 'Vehicle'
      } catch (err) {
        this.vehicleName = 'Vehicle'
      }
    },
    async deleteExpense(id?: number): Promise<void> {
      if (!id) return
      if (!confirm('Delete this maintenance record?')) return
      try {
        await axios.delete(`${API_BASE_URL}/maintenance-expenses/${id}`)
        this.showSnackbar('Maintenance record deleted successfully!', 'success')
        await this.loadExpenses()
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        this.showSnackbar(`Error: ${error.response?.data?.message || error.message}`, 'error')
      }
    },
    toggleSort(): void {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc'
    }
  }
})
