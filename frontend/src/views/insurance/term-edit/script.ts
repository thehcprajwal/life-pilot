import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface TermInsurance {
  id?: number
  policy_number: string
  provider: string
  plan_name: string
  sum_assured?: number
  premium_amount?: number
  premium_frequency?: string
  auto_debit_enabled?: boolean
  start_date: string
  maturity_date: string
  premium_due_date?: string
  term_years?: number
  provider_contact?: string
  policy_manager_contact?: string
  user_id?: number
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'TermInsuranceEdit',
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
      isNewPolicy: true,
      premiumFrequencyOptions: ['monthly', 'quarterly', 'semi-annual', 'annual']
    }
  },
  computed: {
    policyId(): number | null {
      const id = this.$route.params.id
      return id ? parseInt(id as string, 10) : null
    }
  },
  mounted() {
    if (this.policyId) {
      this.loadPolicy()
    }
  },
  methods: {
    getEmptyForm(): TermInsurance {
      return {
        policy_number: '',
        provider: '',
        plan_name: '',
        sum_assured: undefined,
        premium_amount: undefined,
        premium_frequency: 'monthly',
        auto_debit_enabled: false,
        start_date: '',
        maturity_date: '',
        premium_due_date: '',
        term_years: undefined,
        provider_contact: '',
        policy_manager_contact: ''
      }
    },
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadPolicy(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<TermInsurance>(`${API_BASE_URL}/term-insurance/${this.policyId}`)
        this.form = { ...response.data }
        this.isNewPolicy = false
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading policy: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.push({ name: 'InsuranceOverview' })
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    async savePolicy(): Promise<void> {
      if (!this.form.policy_number.trim()) {
        this.showSnackbar('Policy number is required', 'warning')
        return
      }
      if (!this.form.provider.trim()) {
        this.showSnackbar('Provider is required', 'warning')
        return
      }
      if (!this.form.plan_name.trim()) {
        this.showSnackbar('Plan name is required', 'warning')
        return
      }
      if (!this.form.start_date) {
        this.showSnackbar('Start date is required', 'warning')
        return
      }
      if (!this.form.maturity_date) {
        this.showSnackbar('Maturity date is required', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNewPolicy) {
          await axios.post(`${API_BASE_URL}/term-insurance`, {
            ...this.form,
            user_id: 1
          })
          this.showSnackbar('Term insurance policy added successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/term-insurance/${this.policyId}`, this.form)
          this.showSnackbar('Term insurance policy updated successfully!', 'success')
        }
        setTimeout(() => {
          this.$router.push({ name: 'InsuranceOverview' })
        }, 1500)
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving policy: ${errorMsg}`, 'error')
      } finally {
        this.saving = false
      }
    },
    cancel(): void {
      this.$router.back()
    }
  }
})
