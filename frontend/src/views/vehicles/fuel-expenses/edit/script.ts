import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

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
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'FuelExpenseEdit',
  data() {
    return {
      form: this.getEmptyForm(),
      loading: false,
      saving: false,
      snackbar: { show: false, message: '', color: 'success' } as SnackbarState,
      isNew: true,
      vehicleName: ''
    }
  },
  computed: {
    vehicleId(): number {
      return parseInt(this.$route.params.vehicleId as string, 10)
    },
    expenseId(): number | null {
      const id = this.$route.params.id
      return id ? parseInt(id as string, 10) : null
    }
  },
  mounted() {
    if (this.expenseId) {
      this.loadExpense()
    }
    this.loadVehicleName()
  },
  methods: {
    getEmptyForm(): FuelExpense {
      return {
        vehicle_id: this.vehicleId,
        expense_date: new Date().toISOString().split('T')[0],
        quantity_liters: 0,
        price_per_liter: 0,
        total_amount: 0,
        odometer_reading: undefined,
        fuel_station: '',
        notes: ''
      }
    },
    calculateTotal(): string {
      const total = this.form.quantity_liters * this.form.price_per_liter
      this.form.total_amount = total
      return total.toFixed(2)
    },
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = { show: true, message, color }
    },
    async loadVehicleName(): Promise<void> {
      try {
        const response = await axios.get(`${API_BASE_URL}/vehicles/${this.vehicleId}`)
        this.vehicleName = response.data?.name || 'Vehicle'
      } catch (err) {
        this.vehicleName = 'Vehicle'
      }
    },
    async loadExpense(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<FuelExpense>(`${API_BASE_URL}/fuel-expenses/${this.expenseId}`)
        this.form = response.data
        this.isNew = false
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        this.showSnackbar(`Error loading expense: ${error.response?.data?.message || error.message}`, 'error')
        setTimeout(() => this.$router.back(), 2000)
      } finally {
        this.loading = false
      }
    },
    async saveFuelExpense(): Promise<void> {
      if (!this.form.expense_date.trim()) {
        this.showSnackbar('Please select an expense date', 'warning')
        return
      }
      if (this.form.quantity_liters <= 0) {
        this.showSnackbar('Quantity must be greater than 0', 'warning')
        return
      }
      if (this.form.price_per_liter <= 0) {
        this.showSnackbar('Price must be greater than 0', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNew) {
          await axios.post(`${API_BASE_URL}/fuel-expenses`, {
            ...this.form,
            user_id: 1,
            total_amount: this.calculateTotal()
          })
          this.showSnackbar('Fuel expense added successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/fuel-expenses/${this.expenseId}`, this.form)
          this.showSnackbar('Fuel expense updated successfully!', 'success')
        }
        setTimeout(() => {
          this.$router.push({
            name: 'FuelExpensesList',
            params: { vehicleId: this.vehicleId }
          })
        }, 1500)
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        this.showSnackbar(`Error: ${error.response?.data?.message || error.message}`, 'error')
      } finally {
        this.saving = false
      }
    },
    cancel(): void {
      this.$router.back()
    }
  }
})
