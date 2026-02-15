import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Notification {
  id?: number
  user_id?: number
  event_type: string
  due_date: string
  reminder_frequency?: string
  status: string
  created_at?: string
  updated_at?: string
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'NotificationList',
  data() {
    return {
      notifications: [] as Notification[],
      showForm: false,
      editingId: null as number | null,
      loading: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      form: this.getEmptyForm(),
      statusFilter: 'all',
      userId: 1
    }
  },
  computed: {
    filteredNotifications(): Notification[] {
      if (this.statusFilter === 'all') {
        return this.notifications
      }
      return this.notifications.filter(n => n.status === this.statusFilter)
    }
  },
  mounted() {
    this.loadNotifications()
  },
  methods: {
    getEmptyForm(): Notification {
      return {
        event_type: '',
        due_date: '',
        reminder_frequency: 'email',
        status: 'pending'
      }
    },
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadNotifications(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Notification[]>(`${API_BASE_URL}/notifications`)
        this.notifications = response.data
      } catch (err) {
        const error = err as AxiosError
        this.showSnackbar('Error loading notifications', 'error')
        this.notifications = []
      } finally {
        this.loading = false
      }
    },
    async saveNotification(): Promise<void> {
      if (!this.form.event_type.trim() || !this.form.due_date || !this.form.status.trim()) {
        this.showSnackbar('Please fill in all required fields', 'warning')
        return
      }

      try {
        if (this.editingId) {
          await axios.put(`${API_BASE_URL}/notifications/${this.editingId}`, this.form)
          const index = this.notifications.findIndex(n => n.id === this.editingId)
          if (index !== -1) {
            this.notifications[index] = { ...this.form, id: this.editingId }
          }
          this.showSnackbar('Notification updated successfully!', 'success')
        } else {
          const response = await axios.post<Notification>(`${API_BASE_URL}/notifications`, {
            ...this.form,
            user_id: this.userId
          })
          this.notifications.push(response.data)
          this.showSnackbar('Notification created successfully!', 'success')
        }
        this.resetForm()
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving notification: ${errorMsg}`, 'error')
      }
    },
    editNotification(notification: Notification): void {
      this.form = { ...notification }
      this.editingId = notification.id || null
      this.showForm = true
    },
    async deleteNotification(id?: number): Promise<void> {
      if (!id) return

      try {
        await axios.delete(`${API_BASE_URL}/notifications/${id}`)
        this.notifications = this.notifications.filter(n => n.id !== id)
        this.showSnackbar('Notification deleted successfully!', 'success')
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting notification: ${errorMsg}`, 'error')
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
    getStatusColor(status: string): string {
      switch (status) {
        case 'pending':
          return 'warning'
        case 'sent':
          return 'success'
        case 'failed':
          return 'error'
        default:
          return 'info'
      }
    }
  }
})
