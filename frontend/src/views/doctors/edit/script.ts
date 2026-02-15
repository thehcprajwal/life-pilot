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
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'DoctorEdit',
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
      isNewDoctor: true
    }
  },
  computed: {
    doctorId(): number | null {
      const id = this.$route.params.id
      return id ? parseInt(id as string, 10) : null
    }
  },
  mounted() {
    if (this.doctorId) {
      this.loadDoctor()
    }
  },
  methods: {
    getEmptyForm(): Doctor {
      return {
        name: '',
        specialization: '',
        qualification: '',
        license_number: '',
        registration_number: '',
        phone: '',
        email: '',
        clinic_address: '',
        years_of_experience: undefined,
        rating: undefined
      }
    },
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
        this.form = { ...response.data }
        this.isNewDoctor = false
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading doctor: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.push({ name: 'DoctorsList' })
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    async saveDoctor(): Promise<void> {
      if (!this.form.name.trim()) {
        this.showSnackbar('Doctor name is required', 'warning')
        return
      }
      if (!this.form.specialization.trim()) {
        this.showSnackbar('Specialization is required', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNewDoctor) {
          await axios.post(`${API_BASE_URL}/doctors`, {
            ...this.form,
            user_id: 1
          })
          this.showSnackbar('Doctor added successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/doctors/${this.doctorId}`, this.form)
          this.showSnackbar('Doctor updated successfully!', 'success')
        }
        setTimeout(() => {
          this.$router.push({ name: 'DoctorsList' })
        }, 1500)
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving doctor: ${errorMsg}`, 'error')
      } finally {
        this.saving = false
      }
    },
    cancel(): void {
      this.$router.back()
    }
  }
})
