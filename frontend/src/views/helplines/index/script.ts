import { defineComponent } from 'vue'
import { AxiosError } from 'axios'
import { fetchAllHelplines, updateHelpline, deleteHelpline } from '../../../services/api'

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
  name: 'HelplinesList',
  data() {
    return {
      helplines: [] as Helpline[],
      loading: false,
      selectedCategory: 'all',
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      categories: [
        'all',
        'Vehicle',
        'Health',
        'Insurance',
        'Emergency',
        'Utility'
      ]
    }
  },
  computed: {
    filteredHelplines(): Helpline[] {
      if (this.selectedCategory === 'all') {
        return this.helplines.sort((a, b) => (b.is_favorite ? 1 : 0) - (a.is_favorite ? 1 : 0))
      }
      return this.helplines
        .filter(h => h.category === this.selectedCategory)
        .sort((a, b) => (b.is_favorite ? 1 : 0) - (a.is_favorite ? 1 : 0))
    },
    favoriteCount(): number {
      return this.helplines.filter(h => h.is_favorite).length
    }
  },
  mounted() {
    this.loadHelplines()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadHelplines(): Promise<void> {
      this.loading = true
      try {
        const response = await fetchAllHelplines()
        this.helplines = response.data || []
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading helplines: ${errorMsg}`, 'error')
      } finally {
        this.loading = false
      }
    },
    async toggleFavorite(helpline: Helpline): Promise<void> {
      if (!helpline.id) return
      try {
        await updateHelpline(helpline.id, {
          ...helpline,
          is_favorite: !helpline.is_favorite
        })
        await this.loadHelplines()
        this.showSnackbar(
          !helpline.is_favorite ? 'Added to favorites!' : 'Removed from favorites!',
          'success'
        )
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error updating helpline: ${errorMsg}`, 'error')
      }
    },
    async deleteHelpline(id?: number): Promise<void> {
      if (!id) return
      if (!confirm('Are you sure you want to delete this helpline?')) return

      try {
        await deleteHelpline(id)
        this.showSnackbar('Helpline deleted successfully!', 'success')
        await this.loadHelplines()
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting helpline: ${errorMsg}`, 'error')
      }
    },
    callHelpline(phoneNumber: string): void {
      window.location.href = `tel:${phoneNumber}`
    },
    getCategoryColor(category: string): string {
      const colors: { [key: string]: string } = {
        Vehicle: '#ff9800',
        Health: '#f44336',
        Insurance: '#2196f3',
        Emergency: '#d32f2f',
        Utility: '#4caf50'
      }
      return colors[category] || '#666'
    }
  }
})
