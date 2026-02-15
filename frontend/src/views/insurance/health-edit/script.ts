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
  deductible?: number
  co_pay_percentage?: number
  start_date: string
  renewal_date: string
  premium_due_date?: string
  annual_premium?: number
  provider_contact?: string
  claim_helpline?: string
  user_id?: number
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'HealthInsuranceEdit',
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
      isNewPolicy: true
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
    getEmptyForm(): HealthInsurance {
      return {
        policy_number: '',
        provider: '',
        plan_name: '',
        coverage_type: '',
        sum_insured: undefined,
        deductible: undefined,
        co_pay_percentage: undefined,
        start_date: '',
        renewal_date: '',
        premium_due_date: '',
        annual_premium: undefined,
        provider_contact: '',
        claim_helpline: ''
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
        const response = await axios.get<HealthInsurance>(`${API_BASE_URL}/health-insurance/${this.policyId}`)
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
      if (!this.form.renewal_date) {
        this.showSnackbar('Renewal date is required', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNewPolicy) {
          await axios.post(`${API_BASE_URL}/health-insurance`, {
            ...this.form,
            user_id: 1
          })
          this.showSnackbar('Health insurance policy added successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/health-insurance/${this.policyId}`, this.form)
          this.showSnackbar('Health insurance policy updated successfully!', 'success')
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
