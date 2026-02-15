import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Bill {
  id?: number
  description: string
  due_date?: string
  amount?: number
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
  name: 'BillView',
  data() {
    return {
      bill: null as Bill | null,
      loading: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState
    }
  },
  computed: {
    billId(): number {
      return parseInt(this.$route.params.id as string, 10)
    }
  },
  mounted() {
    this.loadBill()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = { show: true, message, color }
    },
    async loadBill(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Bill>(`${API_BASE_URL}/bills/${this.billId}`)
        this.bill = response.data
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        this.showSnackbar(`Error loading bill: ${error.response?.data?.message || error.message}`, 'error')
        setTimeout(() => this.$router.back(), 2000)
      } finally {
        this.loading = false
      }
    },
    formatDate(dateString?: string): string {
      if (!dateString) return '-'
      return new Date(dateString).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    },
    formatCurrency(amount?: number): string {
      if (!amount) return '-'
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
    },
    async deleteBill(): Promise<void> {
      if (!this.bill) return
      if (!confirm('Are you sure you want to delete this bill?')) return

      try {
        await axios.delete(`${API_BASE_URL}/bills/${this.bill.id}`)
        this.showSnackbar('Bill deleted successfully!', 'success')
        this.$router.push({ name: 'BillsList' })
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        this.showSnackbar(`Error deleting bill: ${error.response?.data?.message || error.message}`, 'error')
      }
    }
  }
})
