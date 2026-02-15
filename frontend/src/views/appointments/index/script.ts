import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Hospital {
  id?: number
  name: string
  type: string
  accreditation?: string
  phone?: string
  email?: string
  address?: string
  website?: string
  bed_capacity?: number
  departments?: string[]
  facilities?: string[]
  emergency_24_7?: boolean
  rating?: number
  user_id?: number
  created_at?: string
  updated_at?: string
}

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
  name: 'AppointmentsList',
  data() {
    return {
      appointments: [] as MedicalAppointment[],
      loading: false,
      search: '',
      filterStatus: 'all',
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      headers: [
        { title: 'Doctor', key: 'doctor_name' },
        { title: 'Hospital', key: 'hospital_name' },
        { title: 'Date & Time', key: 'appointment_date' },
        { title: 'Reason', key: 'reason_for_visit' },
        { title: 'Status', key: 'status' },
      ]
    }
  },
  computed: {
    filteredAppointments(): MedicalAppointment[] {
      if (this.filterStatus === 'all') {
        return this.appointments
      }
      return this.appointments.filter(a => a.status === this.filterStatus)
    },
    upcomingAppointments(): MedicalAppointment[] {
      const today = new Date()
      return this.appointments.filter(apt => {
        const aptDate = new Date(apt.appointment_date)
        return aptDate >= today && apt.status === 'scheduled'
      })
    }
  },
  mounted() {
    this.loadAppointments()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadAppointments(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<MedicalAppointment[]>(`${API_BASE_URL}/appointments`)
        this.appointments = response.data || []
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading appointments: ${errorMsg}`, 'error')
      } finally {
        this.loading = false
      }
    },
    async deleteAppointment(id?: number): Promise<void> {
      if (!id) return
      if (!confirm('Are you sure you want to cancel this appointment?')) return

      try {
        await axios.delete(`${API_BASE_URL}/appointments/${id}`)
        this.showSnackbar('Appointment cancelled successfully!', 'success')
        await this.loadAppointments()
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting appointment: ${errorMsg}`, 'error')
      }
    },
    formatDate(dateString: string): string {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    },
    formatTime(timeString: string): string {
      return timeString.substring(0, 5)
    },
    isUpcoming(apt: MedicalAppointment): boolean {
      return this.upcomingAppointments.some(a => a.id === apt.id)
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
    },
    viewAppointment(event: any, { item }: { item: MedicalAppointment }): void {
      this.$router.push({ name: 'AppointmentView', params: { id: item.id } })
    }
  }
})
