import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Driver {
  id?: number
  name: string
  dl_number: string
  date_of_birth: string
  license_issue_date: string
  license_valid_till: string
  contact_number?: string
  email?: string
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
  name: 'DriversList',
  data() {
    return {
      drivers: [] as Driver[],
      loading: false,
      search: '',
      sortBy: 'name',
      sortOrder: 'asc' as 'asc' | 'desc',
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      headers: [
        { title: 'Name', key: 'name' },
        { title: 'DL Number', key: 'dl_number' },
        { title: 'Date of Birth', key: 'date_of_birth' },
        { title: 'License Valid Till', key: 'license_valid_till' },
        { title: 'Status', key: 'status', sortable: false },
      ],
      sortOptions: [
        { title: 'Name', value: 'name' },
        { title: 'License Expiry', value: 'license_valid_till' },
        { title: 'Date of Birth', value: 'date_of_birth' }
      ]
    }
  },
  computed: {
    sortedDrivers(): Driver[] {
      const sorted = [...this.drivers];
      const sortBy = this.sortBy as keyof Driver;
      const sortOrder = this.sortOrder;

      sorted.sort((a, b) => {
        let aVal: any = a[sortBy];
        let bVal: any = b[sortBy];

        if (typeof aVal === 'string') aVal = aVal.toLowerCase();
        if (typeof bVal === 'string') bVal = bVal.toLowerCase();

        if (['license_valid_till', 'date_of_birth'].includes(this.sortBy)) {
          aVal = new Date(aVal || 0).getTime();
          bVal = new Date(bVal || 0).getTime();
        }

        if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });

      return sorted;
    }
  },
  mounted() {
    this.loadDrivers()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadDrivers(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Driver[]>(`${API_BASE_URL}/drivers`)
        this.drivers = response.data || []
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading drivers: ${errorMsg}`, 'error')
      } finally {
        this.loading = false
      }
    },
    async deleteDriver(id?: number): Promise<void> {
      if (!id) return
      if (!confirm('Are you sure you want to delete this driver?')) return

      try {
        await axios.delete(`${API_BASE_URL}/drivers/${id}`)
        this.showSnackbar('Driver deleted successfully!', 'success')
        await this.loadDrivers()
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting driver: ${errorMsg}`, 'error')
      }
    },
    toggleSortOrder(): void {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc'
    },
    formatDate(dateString?: string): string {
      if (!dateString) return '-'
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    },
    isLicenseExpiringSoon(expiryDate?: string): boolean {
      if (!expiryDate) return false
      const today = new Date()
      const expiry = new Date(expiryDate)
      const daysUntilExpiry = Math.floor((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
      return daysUntilExpiry <= 30 && daysUntilExpiry >= 0
    },
    viewDriver(event: any, { item }: { item: Driver }): void {
      this.$router.push({ name: 'DriverView', params: { id: item.id } })
    }
  }
})
