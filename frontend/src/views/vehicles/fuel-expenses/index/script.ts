import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'
import { SearchFilter, SearchOptions } from '../../../../utils/searchFilter'

const API_BASE_URL = 'http://localhost:3000'

interface FuelExpense {
  id?: number
  vehicle_id: number
  expense_date: string
  quantity_liters: number
  price_per_liter: number
  total_amount: number
  odometer_reading?: number
  fuel_station?: string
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
  name: 'FuelExpensesList',
  data() {
    return {
      expenses: [] as FuelExpense[],
      loading: false,
      sortBy: 'expense_date',
      sortOrder: 'desc' as 'asc' | 'desc',
      searchQuery: '',
      minAmount: 0,
      maxAmount: 10000,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      vehicleName: ''
    }
  },
  computed: {
    vehicleId(): number {
      return parseInt(this.$route.params.vehicleId as string, 10)
    },
    sortedExpenses(): FuelExpense[] {
      let filtered = this.expenses

      // Apply search
      if (this.searchQuery) {
        const searchOptions: SearchOptions = {
          query: this.searchQuery,
          fields: ['fuel_station', 'notes']
        }
        filtered = SearchFilter.search(filtered, searchOptions)
      }

      // Apply amount range filter
      filtered = filtered.filter(
        (e) => e.total_amount >= this.minAmount && e.total_amount <= this.maxAmount
      )

      // Sort
      const sorted = [...filtered]
      sorted.sort((a, b) => {
        let aVal: any, bVal: any
        if (this.sortBy === 'expense_date') {
          aVal = new Date(a.expense_date).getTime()
          bVal = new Date(b.expense_date).getTime()
        } else if (this.sortBy === 'total_amount') {
          aVal = a.total_amount
          bVal = b.total_amount
        } else if (this.sortBy === 'quantity_liters') {
          aVal = a.quantity_liters
          bVal = b.quantity_liters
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
    this.loadFuelExpenses()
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
    async loadFuelExpenses(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<FuelExpense[]>(`${API_BASE_URL}/fuel-expenses/${this.vehicleId}`)
        this.expenses = response.data || []
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading fuel expenses: ${errorMsg}`, 'error')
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
    async deleteFuelExpense(id?: number): Promise<void> {
      if (!id) return
      if (!confirm('Delete this fuel expense?')) return
      try {
        await axios.delete(`${API_BASE_URL}/fuel-expenses/${id}`)
        this.showSnackbar('Fuel expense deleted successfully!', 'success')
        await this.loadFuelExpenses()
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
