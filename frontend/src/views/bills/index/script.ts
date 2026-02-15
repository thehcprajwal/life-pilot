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
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'BillsList',
  data() {
    return {
      bills: [] as Bill[],
      loading: false,
      search: '',
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      filterStatus: 'all' as 'all' | 'upcoming' | 'overdue',
      headers: [
        { title: 'Description', key: 'description' },
        { title: 'Due Date', key: 'due_date' },
        { title: 'Amount', key: 'amount' },
        { title: 'Reminder', key: 'reminder_preferences' },
      ]
    }
  },
  computed: {
    upcomingBills(): Bill[] {
      const today = new Date()
      const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)
      return this.bills.filter(bill => {
        if (!bill.due_date) return false
        const dueDate = new Date(bill.due_date)
        return dueDate >= today && dueDate <= thirtyDaysFromNow
      })
    },
    filteredBills(): Bill[] {
      if (this.filterStatus === 'upcoming') return this.upcomingBills
      return this.bills
    }
  },
  mounted() {
    this.loadBills()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = { show: true, message, color }
    },
    async loadBills(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Bill[]>(`${API_BASE_URL}/bills`)
        this.bills = response.data
      } catch (err) {
        const error = err as AxiosError
        this.showSnackbar('Error loading bills', 'error')
      } finally {
        this.loading = false
      }
    },
    async deleteBill(id?: number): Promise<void> {
      if (!id || !confirm('Delete this bill?')) return
      try {
        await axios.delete(`${API_BASE_URL}/bills/${id}`)
        this.bills = this.bills.filter(b => b.id !== id)
        this.showSnackbar('Bill deleted successfully!', 'success')
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        this.showSnackbar(`Error deleting bill: ${error.response?.data?.message || error.message}`, 'error')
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
    viewBill(event: any, { item }: { item: Bill }): void {
      this.$router.push({ name: 'BillView', params: { id: item.id } })
    }
  }
})
