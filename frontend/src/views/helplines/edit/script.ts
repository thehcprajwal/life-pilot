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
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'HelplineEdit',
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
      isNewHelpline: true,
      categoryOptions: ['Vehicle', 'Health', 'Insurance', 'Emergency', 'Utility'],
      availabilityOptions: ['24/7', '9 AM - 5 PM', '9 AM - 9 PM', 'Business Hours', 'Custom']
    }
  },
  computed: {
    helplineId(): number | null {
      const id = this.$route.params.id
      return id ? parseInt(id as string, 10) : null
    }
  },
  mounted() {
    if (this.helplineId) {
      this.loadHelpline()
    }
  },
  methods: {
    getEmptyForm(): Helpline {
      return {
        category: 'Emergency',
        name: '',
        phone_number: '',
        provider: '',
        availability: '24/7',
        website: '',
        app_link: '',
        notes: '',
        is_favorite: false,
        priority: 0
      }
    },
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
        this.form = { ...response.data }
        this.isNewHelpline = false
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading helpline: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.push({ name: 'HelplinesList' })
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    async saveHelpline(): Promise<void> {
      if (!this.form.name.trim()) {
        this.showSnackbar('Helpline name is required', 'warning')
        return
      }
      if (!this.form.phone_number.trim()) {
        this.showSnackbar('Phone number is required', 'warning')
        return
      }
      if (!this.form.category) {
        this.showSnackbar('Category is required', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNewHelpline) {
          await axios.post(`${API_BASE_URL}/helplines`, {
            ...this.form,
            user_id: 1
          })
          this.showSnackbar('Helpline added successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/helplines/${this.helplineId}`, this.form)
          this.showSnackbar('Helpline updated successfully!', 'success')
        }
        setTimeout(() => {
          this.$router.push({ name: 'HelplinesList' })
        }, 1500)
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving helpline: ${errorMsg}`, 'error')
      } finally {
        this.saving = false
      }
    },
    cancel(): void {
      this.$router.back()
    }
  }
})
