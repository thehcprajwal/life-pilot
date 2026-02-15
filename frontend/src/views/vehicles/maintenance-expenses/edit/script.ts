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
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'MaintenanceExpenseEdit',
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
    getEmptyForm(): MaintenanceExpense {
      return {
        vehicle_id: this.vehicleId,
        expense_date: new Date().toISOString().split('T')[0],
        maintenance_type: '',
        description: '',
        amount_spent: 0,
        odometer_reading: undefined,
        next_service_date: undefined,
        mechanic_name: '',
        notes: ''
      }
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
        const response = await axios.get<MaintenanceExpense>(`${API_BASE_URL}/maintenance-expenses/${this.expenseId}`)
        this.form = response.data
        this.isNew = false
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        this.showSnackbar(`Error loading record: ${error.response?.data?.message || error.message}`, 'error')
        setTimeout(() => this.$router.back(), 2000)
      } finally {
        this.loading = false
      }
    },
    async saveExpense(): Promise<void> {
      if (!this.form.expense_date.trim()) {
        this.showSnackbar('Please select an expense date', 'warning')
        return
      }
      if (!this.form.maintenance_type.trim()) {
        this.showSnackbar('Please select a maintenance type', 'warning')
        return
      }
      if (this.form.amount_spent <= 0) {
        this.showSnackbar('Amount must be greater than 0', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNew) {
          await axios.post(`${API_BASE_URL}/maintenance-expenses`, {
            ...this.form,
            user_id: 1
          })
          this.showSnackbar('Maintenance record added successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/maintenance-expenses/${this.expenseId}`, this.form)
          this.showSnackbar('Maintenance record updated successfully!', 'success')
        }
        setTimeout(() => {
          this.$router.push({
            name: 'MaintenanceExpensesList',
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
