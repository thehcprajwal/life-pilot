import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface ReminderPreferences {
  frequency?: string
  reminder_type?: 'email' | 'sms' | 'push'
  days_before?: number
  enabled?: boolean
}

interface Bill {
  id?: number
  description: string
  due_date?: string
  amount?: number
  reminder_preferences?: ReminderPreferences
  user_id?: number
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'Bills',
  data() {
    return {
      bills: [] as Bill[],
      showForm: false,
      editingId: null as number | null,
      loading: false,
      error: null as string | null,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      form: this.getEmptyForm(),
      expandedBillId: null as number | null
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
    }
  },
  mounted() {
    this.loadBills()
  },
  methods: {
    getEmptyForm(): Bill {
      return {
        description: '',
        due_date: '',
        amount: undefined,
        reminder_preferences: {
          enabled: true,
          frequency: '7 days before',
          reminder_type: 'email',
          days_before: 7
        }
      }
    },
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadBills(): Promise<void> {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get<Bill[]>(`${API_BASE_URL}/bills`)
        this.bills = response.data
      } catch (err) {
        const error = err as AxiosError
        this.error = `Failed to load bills: ${error.message}`
        this.bills = []
        this.showSnackbar('Error loading bills', 'error')
      } finally {
        this.loading = false
      }
    },
    async saveBill(): Promise<void> {
      if (!this.form.description.trim() || !this.form.due_date || !this.form.amount) {
        this.showSnackbar('Please fill in all required fields', 'warning')
        return
      }

      try {
        if (this.editingId) {
          await axios.put(`${API_BASE_URL}/bills/${this.editingId}`, this.form)
          const index = this.bills.findIndex(b => b.id === this.editingId)
          if (index !== -1) {
            this.bills[index] = { ...this.form, id: this.editingId }
          }
          this.showSnackbar('Bill updated successfully!', 'success')
        } else {
          const response = await axios.post<Bill>(`${API_BASE_URL}/bills`, {
            ...this.form,
            user_id: 1
          })
          this.bills.push(response.data)
          this.showSnackbar('Bill added successfully!', 'success')
        }
        this.resetForm()
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving bill: ${errorMsg}`, 'error')
      }
    },
    editBill(bill: Bill): void {
      this.form = {
        ...bill,
        reminder_preferences: bill.reminder_preferences || this.getEmptyForm().reminder_preferences
      }
      this.editingId = bill.id || null
      this.showForm = true
      this.expandedBillId = null
    },
    async deleteBill(id?: number): Promise<void> {
      if (!id) return

      try {
        await axios.delete(`${API_BASE_URL}/bills/${id}`)
        this.bills = this.bills.filter(b => b.id !== id)
        this.showSnackbar('Bill deleted successfully!', 'success')
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting bill: ${errorMsg}`, 'error')
      }
    },
    resetForm(): void {
      this.form = this.getEmptyForm()
      this.showForm = false
      this.editingId = null
    },
    formatDate(dateString?: string): string {
      if (!dateString) return ''
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    },
    toggleExpandedBill(billId?: number): void {
      this.expandedBillId = this.expandedBillId === billId ? null : (billId || null)
    },
    getReminderLabel(preferences?: ReminderPreferences): string {
      if (!preferences || !preferences.enabled) return 'Reminders Disabled'
      return `${preferences.frequency || 'No reminder set'} (${preferences.reminder_type || 'email'})`
    }
  }
})
