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
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'DriverEdit',
  data() {
    return {
      form: this.getEmptyForm(),
      loading: false,
      saving: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      isNewDriver: true
    }
  },
  computed: {
    driverId(): number | null {
      const id = this.$route.params.id
      return id ? parseInt(id as string, 10) : null
    }
  },
  mounted() {
    if (this.driverId) {
      this.loadDriver()
    }
  },
  methods: {
    getEmptyForm(): Driver {
      return {
        name: '',
        dl_number: '',
        date_of_birth: '',
        license_issue_date: '',
        license_valid_till: '',
        contact_number: '',
        email: '',
        reminder_preferences: {
          enabled: true,
          frequency: '7 days before',
          reminder_type: 'email',
          days_before: 7
        }
      }
    },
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
        this.form = { ...response.data }
        this.isNewDriver = false
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading driver: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.push({ name: 'DriversList' })
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    async saveDriver(): Promise<void> {
      if (!this.form.name.trim()) {
        this.showSnackbar('Driver name is required', 'warning')
        return
      }
      if (!this.form.dl_number.trim()) {
        this.showSnackbar('DL number is required', 'warning')
        return
      }
      if (!this.form.date_of_birth) {
        this.showSnackbar('Date of birth is required', 'warning')
        return
      }
      if (!this.form.license_valid_till) {
        this.showSnackbar('License valid till date is required', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNewDriver) {
          await axios.post(`${API_BASE_URL}/drivers`, {
            ...this.form,
            user_id: 1
          })
          this.showSnackbar('Driver created successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/drivers/${this.driverId}`, this.form)
          this.showSnackbar('Driver updated successfully!', 'success')
        }
        setTimeout(() => {
          this.$router.push({ name: 'DriversList' })
        }, 1500)
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving driver: ${errorMsg}`, 'error')
      } finally {
        this.saving = false
      }
    },
    cancel(): void {
      this.$router.back()
    }
  }
})
