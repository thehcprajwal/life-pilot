import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Helpline {
  id?: number
  category: string
  name: string
  phone_number: string
  provider?: string
  availability?: string
  website?: string
  app_link?: string
  notes?: string
  is_favorite?: boolean
  priority?: number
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
  name: 'HelplineView',
  data() {
    return {
      helpline: null as Helpline | null,
      loading: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState
    }
  },
  computed: {
    helplineId(): number {
      return parseInt(this.$route.params.id as string, 10)
    }
  },
  mounted() {
    this.loadHelpline()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadHelpline(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Helpline>(`${API_BASE_URL}/helplines/${this.helplineId}`)
        this.helpline = response.data
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading helpline: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.back()
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    async deleteHelpline(): Promise<void> {
      if (!this.helpline) return
      if (!confirm('Are you sure you want to delete this helpline?')) return

      try {
        await axios.delete(`${API_BASE_URL}/helplines/${this.helpline.id}`)
        this.showSnackbar('Helpline deleted successfully!', 'success')
        this.$router.push({ name: 'HelplinesList' })
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting helpline: ${errorMsg}`, 'error')
      }
    }
  }
})
