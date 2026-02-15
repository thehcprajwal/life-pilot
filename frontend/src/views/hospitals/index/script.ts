import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Hospital {
  id?: number
  name: string
  type: string
  accreditation?: string
  phone?: string
  email?: string
  address?: string
  website?: string
  bed_capacity?: number
  departments?: string[]
  facilities?: string[]
  emergency_24_7?: boolean
  rating?: number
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
  name: 'HospitalsList',
  data() {
    return {
      hospitals: [] as Hospital[],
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
        { title: 'Type', key: 'type' },
        { title: 'Beds', key: 'bed_capacity' },
        { title: 'Emergency', key: 'emergency_24_7' },
        { title: 'Rating', key: 'rating' },
      ],
      sortOptions: [
        { title: 'Name', value: 'name' },
        { title: 'Type', value: 'type' },
        { title: 'Rating', value: 'rating' }
      ]
    }
  },
  computed: {
    sortedHospitals(): Hospital[] {
      const sorted = [...this.hospitals];
      const sortBy = this.sortBy as keyof Hospital;
      const sortOrder = this.sortOrder;

      sorted.sort((a, b) => {
        let aVal: any = a[sortBy];
        let bVal: any = b[sortBy];

        if (typeof aVal === 'string') aVal = aVal.toLowerCase();
        if (typeof bVal === 'string') bVal = bVal.toLowerCase();

        if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });

      return sorted;
    }
  },
  mounted() {
    this.loadHospitals()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadHospitals(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Hospital[]>(`${API_BASE_URL}/hospitals`)
        this.hospitals = response.data || []
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading hospitals: ${errorMsg}`, 'error')
      } finally {
        this.loading = false
      }
    },
    async deleteHospital(id?: number): Promise<void> {
      if (!id) return
      if (!confirm('Are you sure you want to delete this hospital?')) return

      try {
        await axios.delete(`${API_BASE_URL}/hospitals/${id}`)
        this.showSnackbar('Hospital deleted successfully!', 'success')
        await this.loadHospitals()
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting hospital: ${errorMsg}`, 'error')
      }
    },
    toggleSortOrder(): void {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc'
    },
    viewHospital(event: any, { item }: { item: Hospital }): void {
      this.$router.push({ name: 'HospitalView', params: { id: item.id } })
    }
  }
})
