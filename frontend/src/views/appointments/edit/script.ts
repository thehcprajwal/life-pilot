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
  user_id?: number
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'AppointmentEdit',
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
      isNewAppointment: true,
      statusOptions: ['scheduled', 'completed', 'cancelled', 'no-show']
    }
  },
  computed: {
    appointmentId(): number | null {
      const id = this.$route.params.id
      return id ? parseInt(id as string, 10) : null
    }
  },
  mounted() {
    if (this.appointmentId) {
      this.loadAppointment()
    }
  },
  methods: {
    getEmptyForm(): MedicalAppointment {
      return {
        doctor_id: 0,
        doctor_name: '',
        hospital_id: undefined,
        hospital_name: '',
        appointment_date: '',
        appointment_time: '',
        reason_for_visit: '',
        symptoms: '',
        status: 'scheduled',
        consultation_fee: undefined,
        notes: {
          diagnosis: '',
          prescription: '',
          follow_up_date: ''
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
    async loadAppointment(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<MedicalAppointment>(`${API_BASE_URL}/appointments/${this.appointmentId}`)
        this.form = { ...response.data }
        this.isNewAppointment = false
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading appointment: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.push({ name: 'AppointmentsList' })
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    async saveAppointment(): Promise<void> {
      if (!this.form.doctor_name.trim()) {
        this.showSnackbar('Doctor name is required', 'warning')
        return
      }
      if (!this.form.appointment_date) {
        this.showSnackbar('Appointment date is required', 'warning')
        return
      }
      if (!this.form.appointment_time) {
        this.showSnackbar('Appointment time is required', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNewAppointment) {
          await axios.post(`${API_BASE_URL}/appointments`, {
            ...this.form,
            doctor_id: this.form.doctor_id || 1,
            user_id: 1
          })
          this.showSnackbar('Appointment booked successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/appointments/${this.appointmentId}`, this.form)
          this.showSnackbar('Appointment updated successfully!', 'success')
        }
        setTimeout(() => {
          this.$router.push({ name: 'AppointmentsList' })
        }, 1500)
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving appointment: ${errorMsg}`, 'error')
      } finally {
        this.saving = false
      }
    },
    cancel(): void {
      this.$router.back()
    }
  }
})
