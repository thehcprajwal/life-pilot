import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Driver {
  id?: number
  name: string
  dl_number: string
  date_of_birth: string
  license_issue_date: string
  license_valid_till: string
  contact_number?: string
  email?: string
  reminder_preferences?: {
    enabled?: boolean
    frequency?: string
    reminder_type?: 'email' | 'sms' | 'push'
    days_before?: number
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
  name: 'DriverView',
  data() {
    return {
      driver: null as Driver | null,
      loading: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState
    }
  },
  computed: {
    driverId(): number {
      return parseInt(this.$route.params.id as string, 10)
    }
  },
  mounted() {
    this.loadDriver()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadDriver(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Driver>(`${API_BASE_URL}/drivers/${this.driverId}`)
        this.driver = response.data
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading driver: ${errorMsg}`, 'error')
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
    isLicenseExpiringSoon(expiryDate?: string): boolean {
      if (!expiryDate) return false
      const today = new Date()
      const expiry = new Date(expiryDate)
      const daysUntilExpiry = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
      return daysUntilExpiry <= 30 && daysUntilExpiry >= 0
    },
    async deleteDriver(): Promise<void> {
      if (!this.driver) return
      if (!confirm('Are you sure you want to delete this driver?')) return

      try {
        await axios.delete(`${API_BASE_URL}/drivers/${this.driver.id}`)
        this.showSnackbar('Driver deleted successfully!', 'success')
        this.$router.push({ name: 'DriversList' })
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting driver: ${errorMsg}`, 'error')
      }
    }
  }
})
