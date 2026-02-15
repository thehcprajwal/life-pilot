import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Doctor {
  id?: number
  name: string
  specialization: string
  qualification: string
  license_number: string
  registration_number: string
  phone?: string
  email?: string
  clinic_address?: string
  years_of_experience?: number
  rating?: number
  working_hours?: Record<string, string>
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
  name: 'DoctorView',
  data() {
    return {
      doctor: null as Doctor | null,
      loading: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState
    }
  },
  computed: {
    doctorId(): number {
      return parseInt(this.$route.params.id as string, 10)
    }
  },
  mounted() {
    this.loadDoctor()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadDoctor(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Doctor>(`${API_BASE_URL}/doctors/${this.doctorId}`)
        this.doctor = response.data
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading doctor: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.back()
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    async deleteDoctor(): Promise<void> {
      if (!this.doctor) return
      if (!confirm('Are you sure you want to delete this doctor?')) return

      try {
        await axios.delete(`${API_BASE_URL}/doctors/${this.doctor.id}`)
        this.showSnackbar('Doctor deleted successfully!', 'success')
        this.$router.push({ name: 'DoctorsList' })
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting doctor: ${errorMsg}`, 'error')
      }
    }
  }
})
