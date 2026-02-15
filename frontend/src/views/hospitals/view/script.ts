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

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'HospitalView',
  data() {
    return {
      hospital: null as Hospital | null,
      loading: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState
    }
  },
  computed: {
    hospitalId(): number {
      return parseInt(this.$route.params.id as string, 10)
    }
  },
  mounted() {
    this.loadHospital()
  },
  methods: {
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
        this.hospital = response.data
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading hospital: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.back()
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    async deleteHospital(): Promise<void> {
      if (!this.hospital) return
      if (!confirm('Are you sure you want to delete this hospital?')) return

      try {
        await axios.delete(`${API_BASE_URL}/hospitals/${this.hospital.id}`)
        this.showSnackbar('Hospital deleted successfully!', 'success')
        this.$router.push({ name: 'HospitalsList' })
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting hospital: ${errorMsg}`, 'error')
      }
    }
  }
})
