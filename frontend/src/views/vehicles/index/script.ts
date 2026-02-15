import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Vehicle {
  id?: number
  name: string
  purchase_date?: string
  acquisition_cost?: number
  kilometers_driven?: number
  loan_details?: object
  insurance_details?: object
  service_history?: object
  traffic_fines?: object
  fuel_expenses?: object
  emergency_numbers?: object
  compliance_dates?: object
  driver_details?: object
  user_id?: number
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'VehiclesList',
  data() {
    return {
      vehicles: [] as Vehicle[],
      loading: false,
      search: '',
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      sortBy: 'name' as 'name' | 'purchase_date' | 'acquisition_cost',
      sortOrder: 'asc' as 'asc' | 'desc',
      headers: [
        { title: 'Name', key: 'name' },
        { title: 'Purchase Date', key: 'purchase_date' },
        { title: 'Cost', key: 'acquisition_cost' },
        { title: 'Mileage', key: 'kilometers_driven' },
      ],
      sortOptions: [
        { title: 'Name', value: 'name' },
        { title: 'Purchase Date', value: 'purchase_date' },
        { title: 'Cost', value: 'acquisition_cost' }
      ]
    }
  },
  computed: {
    sortedVehicles(): Vehicle[] {
      const sorted = [...this.vehicles];
      const sortBy = this.sortBy;
      const sortOrder = this.sortOrder;

      sorted.sort((a, b) => {
        let aVal: any = a[sortBy];
        let bVal: any = b[sortBy];

        if (typeof aVal === 'string') aVal = aVal.toLowerCase();
        if (typeof bVal === 'string') bVal = bVal.toLowerCase();

        if (sortBy === 'purchase_date') {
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
    this.loadVehicles()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadVehicles(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Vehicle[]>(`${API_BASE_URL}/vehicles`)
        this.vehicles = response.data
      } catch (err) {
        const error = err as AxiosError
        this.showSnackbar('Error loading vehicles', 'error')
        this.vehicles = []
      } finally {
        this.loading = false
      }
    },
    async deleteVehicle(id?: number): Promise<void> {
      if (!id || !confirm('Are you sure you want to delete this vehicle?')) return

      try {
        await axios.delete(`${API_BASE_URL}/vehicles/${id}`)
        this.vehicles = this.vehicles.filter(v => v.id !== id)
        this.showSnackbar('Vehicle deleted successfully!', 'success')
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting vehicle: ${errorMsg}`, 'error')
      }
    },
    formatDate(dateString?: string): string {
      if (!dateString) return '-'
      const date = new Date(dateString)
      if (isNaN(date.getTime())) { // Check if date is invalid
        return '-'
      }
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
    },
    formatCurrency(amount?: number): string {
      if (!amount) return '-'
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
    },
    toggleSortOrder(): void {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc'
    },
    viewVehicle(event: any, { item }: { item: Vehicle }): void {
      this.$router.push({ name: 'VehicleView', params: { id: item.id } })
    }
  }
})
