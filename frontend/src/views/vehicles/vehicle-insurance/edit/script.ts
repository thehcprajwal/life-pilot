import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface VehicleInsurance {
  id?: number
  vehicle_id: number
  policy_number: string
  insurance_provider: string
  insurance_type: string
  premium_amount: number
  start_date: string
  renewal_date: string
  coverage_type?: string
  claim_history?: string
  notes?: string
  user_id?: number
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'VehicleInsuranceEdit',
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
    policyId(): number | null {
      const id = this.$route.params.id
      return id ? parseInt(id as string, 10) : null
    }
  },
  mounted() {
    if (this.policyId) {
      this.loadPolicy()
    }
    this.loadVehicleName()
  },
  methods: {
    getEmptyForm(): VehicleInsurance {
      return {
        vehicle_id: this.vehicleId,
        policy_number: '',
        insurance_provider: '',
        insurance_type: '',
        premium_amount: 0,
        start_date: new Date().toISOString().split('T')[0],
        renewal_date: new Date(new Date().getFullYear() + 1, new Date().getMonth(), new Date().getDate()).toISOString().split('T')[0],
        coverage_type: '',
        claim_history: '',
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
    async loadPolicy(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<VehicleInsurance>(`${API_BASE_URL}/vehicle-insurance/${this.policyId}`)
        this.form = response.data
        this.isNew = false
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        this.showSnackbar(`Error loading policy: ${error.response?.data?.message || error.message}`, 'error')
        setTimeout(() => this.$router.back(), 2000)
      } finally {
        this.loading = false
      }
    },
    async savePolicy(): Promise<void> {
      if (!this.form.policy_number.trim()) {
        this.showSnackbar('Policy number is required', 'warning')
        return
      }
      if (!this.form.insurance_provider.trim()) {
        this.showSnackbar('Insurance provider is required', 'warning')
        return
      }
      if (!this.form.insurance_type) {
        this.showSnackbar('Please select an insurance type', 'warning')
        return
      }
      if (this.form.premium_amount <= 0) {
        this.showSnackbar('Premium amount must be greater than 0', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNew) {
          await axios.post(`${API_BASE_URL}/vehicle-insurance`, {
            ...this.form,
            user_id: 1
          })
          this.showSnackbar('Insurance policy added successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/vehicle-insurance/${this.policyId}`, this.form)
          this.showSnackbar('Insurance policy updated successfully!', 'success')
        }
        setTimeout(() => {
          this.$router.push({
            name: 'VehicleInsuranceList',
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
