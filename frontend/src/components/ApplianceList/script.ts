import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Appliance {
  id?: number
  user_id?: number
  name: string
  purchase_date?: string
  acquisition_cost?: number
  warranty_expiry?: string
  model?: string
  created_at?: string
  updated_at?: string
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'ApplianceList',
  data() {
    return {
      appliances: [] as Appliance[],
      showForm: false,
      editingId: null as number | null,
      loading: false,
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      form: this.getEmptyForm(),
      userId: 1
    }
  },
  mounted() {
    this.loadAppliances()
  },
  methods: {
    getEmptyForm(): Appliance {
      return {
        name: '',
        purchase_date: '',
        acquisition_cost: undefined,
        warranty_expiry: '',
        model: ''
      }
    },
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadAppliances(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Appliance[]>(`${API_BASE_URL}/appliances`)
        this.appliances = response.data
      } catch (err) {
        const error = err as AxiosError
        this.showSnackbar('Error loading appliances', 'error')
        this.appliances = []
      } finally {
        this.loading = false
      }
    },
    async saveAppliance(): Promise<void> {
      if (!this.form.name.trim()) {
        this.showSnackbar('Please fill in appliance name', 'warning')
        return
      }

      try {
        if (this.editingId) {
          await axios.put(`${API_BASE_URL}/appliances/${this.editingId}`, this.form)
          const index = this.appliances.findIndex(a => a.id === this.editingId)
          if (index !== -1) {
            this.appliances[index] = { ...this.form, id: this.editingId }
          }
          this.showSnackbar('Appliance updated successfully!', 'success')
        } else {
          const response = await axios.post<Appliance>(`${API_BASE_URL}/appliances`, {
            ...this.form,
            user_id: this.userId
          })
          this.appliances.push(response.data)
          this.showSnackbar('Appliance added successfully!', 'success')
        }
        this.resetForm()
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving appliance: ${errorMsg}`, 'error')
      }
    },
    editAppliance(appliance: Appliance): void {
      this.form = { ...appliance }
      this.editingId = appliance.id || null
      this.showForm = true
    },
    async deleteAppliance(id?: number): Promise<void> {
      if (!id) return

      try {
        await axios.delete(`${API_BASE_URL}/appliances/${id}`)
        this.appliances = this.appliances.filter(a => a.id !== id)
        this.showSnackbar('Appliance deleted successfully!', 'success')
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting appliance: ${errorMsg}`, 'error')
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
    }
  }
})
