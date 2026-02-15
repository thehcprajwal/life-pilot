import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface User {
  id?: number
  name: string
  email: string
  preferences?: object
  enabled_modules?: object
  created_at?: string
  updated_at?: string
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'UserProfile',
  data() {
    return {
      user: {} as User,
      form: this.getEmptyForm(),
      editMode: false,
      loading: false,
      saving: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      userId: 1
    }
  },
  mounted() {
    this.loadUserProfile()
  },
  methods: {
    getEmptyForm(): User {
      return {
        name: '',
        email: '',
        preferences: {},
        enabled_modules: {}
      }
    },
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadUserProfile(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<User>(`${API_BASE_URL}/users/${this.userId}`)
        this.user = response.data
        this.form = { ...response.data }
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading profile: ${errorMsg}`, 'error')
        this.form = this.getEmptyForm()
      } finally {
        this.loading = false
      }
    },
    async saveProfile(): Promise<void> {
      if (!this.form.name.trim() || !this.form.email.trim()) {
        this.showSnackbar('Please fill in all required fields', 'warning')
        return
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(this.form.email)) {
        this.showSnackbar('Please enter a valid email address', 'warning')
        return
      }

      this.saving = true
      try {
        const updateData = {
          name: this.form.name,
          email: this.form.email,
          preferences: this.form.preferences || {},
          enabled_modules: this.form.enabled_modules || {}
        }
        await axios.put(`${API_BASE_URL}/users/${this.userId}`, updateData)
        this.user = { ...this.form }
        this.editMode = false
        this.showSnackbar('Profile updated successfully!', 'success')
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error updating profile: ${errorMsg}`, 'error')
      } finally {
        this.saving = false
      }
    },
    enterEditMode(): void {
      this.form = { ...this.user }
      this.editMode = true
    },
    cancelEdit(): void {
      this.form = { ...this.user }
      this.editMode = false
    },
    formatDate(dateString?: string): string {
      if (!dateString) return '-'
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    }
  }
})
