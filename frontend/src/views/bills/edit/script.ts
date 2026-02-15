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
  name: 'BillEdit',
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
      isNewBill: true
    }
  },
  computed: {
    billId(): number | null {
      const id = this.$route.params.id
      return id ? parseInt(id as string, 10) : null
    }
  },
  mounted() {
    if (this.billId) this.loadBill()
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
      this.snackbar = { show: true, message, color }
    },
    async loadBill(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Bill>(`${API_BASE_URL}/bills/${this.billId}`)
        this.form = { ...response.data }
        this.isNewBill = false
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        this.showSnackbar(`Error loading bill: ${error.response?.data?.message || error.message}`, 'error')
        setTimeout(() => this.$router.push({ name: 'BillsList' }), 2000)
      } finally {
        this.loading = false
      }
    },
    async saveBill(): Promise<void> {
      if (!this.form.description.trim() || !this.form.due_date || !this.form.amount) {
        this.showSnackbar('All fields are required', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNewBill) {
          await axios.post(`${API_BASE_URL}/bills`, { ...this.form, user_id: 1 })
          this.showSnackbar('Bill created successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/bills/${this.billId}`, this.form)
          this.showSnackbar('Bill updated successfully!', 'success')
        }
        setTimeout(() => this.$router.push({ name: 'BillsList' }), 1500)
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        this.showSnackbar(`Error saving bill: ${error.response?.data?.message || error.message}`, 'error')
      } finally {
        this.saving = false
      }
    },
    cancel(): void {
      this.$router.back()
    }
  }
})
