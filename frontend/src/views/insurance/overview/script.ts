import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface HealthInsurance {
  id?: number
  policy_number: string
  provider: string
  plan_name: string
  coverage_type?: string
  sum_insured?: number
  start_date: string
  renewal_date: string
  annual_premium?: number
  status: string
}

interface TermInsurance {
  id?: number
  policy_number: string
  provider: string
  plan_name: string
  sum_assured?: number
  premium_amount?: number
  start_date: string
  maturity_date: string
  status: string
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'InsuranceOverview',
  data() {
    return {
      healthPolicies: [] as HealthInsurance[],
      termPolicies: [] as TermInsurance[],
      loading: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState
    }
  },
  computed: {
    activePolicies(): number {
      return (this.healthPolicies.filter(p => p.status === 'active').length +
              this.termPolicies.filter(p => p.status === 'active').length)
    },
    totalAnnualPremium(): number {
      return this.healthPolicies.reduce((sum, p) => sum + (p.annual_premium || 0), 0) +
             this.termPolicies.reduce((sum, p) => sum + ((p.premium_amount || 0) * 12), 0)
    },
    expiringPolicies(): Array<{type: string; policy: HealthInsurance | TermInsurance}> {
      const today = new Date()
      const next60Days = new Date(today.getTime() + 60 * 24 * 60 * 60 * 1000)
      
      const expiring = [] as Array<{type: string; policy: HealthInsurance | TermInsurance}>
      
      this.healthPolicies.forEach(p => {
        const renewalDate = new Date(p.renewal_date)
        if (renewalDate >= today && renewalDate <= next60Days) {
          expiring.push({ type: 'health', policy: p })
        }
      })
      
      this.termPolicies.forEach(p => {
        const maturityDate = new Date(p.maturity_date)
        if (maturityDate >= today && maturityDate <= next60Days) {
          expiring.push({ type: 'term', policy: p })
        }
      })
      
      return expiring
    }
  },
  mounted() {
    this.loadData()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = { show: true, message, color }
    },
    async loadData(): Promise<void> {
      this.loading = true
      try {
        const [healthRes, termRes] = await Promise.all([
          axios.get<HealthInsurance[]>(`${API_BASE_URL}/health-insurance`),
          axios.get<TermInsurance[]>(`${API_BASE_URL}/term-insurance`)
        ])
        this.healthPolicies = healthRes.data || []
        this.termPolicies = termRes.data || []
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading insurance data: ${errorMsg}`, 'error')
      } finally {
        this.loading = false
      }
    },
    formatDate(dateString: string): string {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    },
    daysUntilExpiry(dateString: string): number {
      const today = new Date()
      const expiryDate = new Date(dateString)
      return Math.floor((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    },
    getStatusColor(status: string): string {
      switch (status) {
        case 'active':
          return 'green'
        case 'expiring':
          return 'orange'
        case 'expired':
          return 'red'
        default:
          return 'grey'
      }
    }
  }
})
