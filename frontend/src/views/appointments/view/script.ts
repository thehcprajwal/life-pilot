import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface MedicalAppointment {
  id?: number
  doctor_id: number
  doctor_name: string
  hospital_id?: number
  hospital_name?: string
  appointment_date: string
  appointment_time: string
  reason_for_visit?: string
  symptoms?: string
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show'
  consultation_fee?: number
  notes?: { diagnosis?: string; prescription?: string; follow_up_date?: string }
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
  name: 'AppointmentView',
  data() {
    return {
      appointment: null as MedicalAppointment | null,
      loading: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState
    }
  },
  computed: {
    appointmentId(): number {
      return parseInt(this.$route.params.id as string, 10)
    }
  },
  mounted() {
    this.loadAppointment()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadAppointment(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<MedicalAppointment>(`${API_BASE_URL}/appointments/${this.appointmentId}`)
        this.appointment = response.data
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading appointment: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.back()
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    async deleteAppointment(): Promise<void> {
      if (!this.appointment) return
      if (!confirm('Are you sure you want to delete this appointment?')) return

      try {
        await axios.delete(`${API_BASE_URL}/appointments/${this.appointment.id}`)
        this.showSnackbar('Appointment deleted successfully!', 'success')
        this.$router.push({ name: 'AppointmentsList' })
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting appointment: ${errorMsg}`, 'error')
      }
    },
    formatDate(dateString?: string): string {
      if (!dateString) return '-'
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    },
    formatTime(timeString?: string): string {
      if (!timeString) return '-'
      return timeString.substring(0, 5)
    },
    getStatusColor(status: string): string {
      switch (status) {
        case 'scheduled':
          return 'blue'
        case 'completed':
          return 'green'
        case 'cancelled':
          return 'red'
        default:
          return 'grey'
      }
    }
  }
})
