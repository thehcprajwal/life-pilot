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
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'HospitalEdit',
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
      isNewHospital: true
    }
  },
  computed: {
    hospitalId(): number | null {
      const id = this.$route.params.id
      return id ? parseInt(id as string, 10) : null
    }
  },
  mounted() {
    if (this.hospitalId) {
      this.loadHospital()
    }
  },
  methods: {
    getEmptyForm(): Hospital {
      return {
        name: '',
        type: '',
        accreditation: '',
        phone: '',
        email: '',
        address: '',
        website: '',
        bed_capacity: undefined,
        departments: [],
        facilities: [],
        emergency_24_7: false,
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
    async loadHospital(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Hospital>(`${API_BASE_URL}/hospitals/${this.hospitalId}`)
        this.form = { ...response.data }
        this.isNewHospital = false
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading hospital: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.push({ name: 'HospitalsList' })
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    async saveHospital(): Promise<void> {
      if (!this.form.name.trim()) {
        this.showSnackbar('Hospital name is required', 'warning')
        return
      }
      if (!this.form.type.trim()) {
        this.showSnackbar('Hospital type is required', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNewHospital) {
          await axios.post(`${API_BASE_URL}/hospitals`, {
            ...this.form,
            user_id: 1
          })
          this.showSnackbar('Hospital added successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/hospitals/${this.hospitalId}`, this.form)
          this.showSnackbar('Hospital updated successfully!', 'success')
        }
        setTimeout(() => {
          this.$router.push({ name: 'HospitalsList' })
        }, 1500)
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving hospital: ${errorMsg}`, 'error')
      } finally {
        this.saving = false
      }
    },
    cancel(): void {
      this.$router.back()
    }
  }
})
