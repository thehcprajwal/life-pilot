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
  created_at?: string
  updated_at?: string
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'VehicleInsuranceList',
  data() {
    return {
      policies: [] as VehicleInsurance[],
      loading: false,
      snackbar: { show: false, message: '', color: 'success' } as SnackbarState,
      vehicleName: ''
    }
  },
  computed: {
    vehicleId(): number {
      return parseInt(this.$route.params.vehicleId as string, 10)
    }
  },
  mounted() {
    this.loadPolicies()
    this.loadVehicleName()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = { show: true, message, color }
    },
    formatDate(dateString: string): string {
      return new Date(dateString).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      })
    },
    getDaysUntilRenewal(renewalDate: string): number {
      const today = new Date()
      const renewal = new Date(renewalDate)
      const diff = renewal.getTime() - today.getTime()
      return Math.ceil(diff / (1000 * 60 * 60 * 24))
    },
    getPolicyTypeClass(type: string): string {
      if (type === 'third_party') return 'type-third-party'
      if (type === 'comprehensive') return 'type-comprehensive'
      return 'type-other'
    },
    async loadPolicies(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<VehicleInsurance[]>(`${API_BASE_URL}/vehicle-insurance/${this.vehicleId}`)
        this.policies = response.data || []
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading policies: ${errorMsg}`, 'error')
      } finally {
        this.loading = false
      }
    },
    async loadVehicleName(): Promise<void> {
      try {
        const response = await axios.get(`${API_BASE_URL}/vehicles/${this.vehicleId}`)
        this.vehicleName = response.data?.name || 'Vehicle'
      } catch (err) {
        this.vehicleName = 'Vehicle'
      }
    },
    async deletePolicy(id?: number): Promise<void> {
      if (!id) return
      if (!confirm('Delete this insurance policy?')) return
      try {
        await axios.delete(`${API_BASE_URL}/vehicle-insurance/${id}`)
        this.showSnackbar('Insurance policy deleted successfully!', 'success')
        await this.loadPolicies()
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        this.showSnackbar(`Error: ${error.response?.data?.message || error.message}`, 'error')
      }
    }
  }
})
