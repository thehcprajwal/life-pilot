import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Doctor {
  id?: number
  name: string
  specialization: string
  qualification: string
  license_number: string
  registration_number: string
  phone?: string
  email?: string
  clinic_address?: string
  years_of_experience?: number
  rating?: number
  working_hours?: Record<string, string>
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
  name: 'DoctorsList',
  data() {
    return {
      doctors: [] as Doctor[],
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
        { title: 'Specialization', key: 'specialization' },
        { title: 'Qualification', key: 'qualification' },
        { title: 'License #', key: 'license_number' },
        { title: 'Experience', key: 'years_of_experience' },
        { title: 'Rating', key: 'rating' },
      ],
      sortOptions: [
        { title: 'Name', value: 'name' },
        { title: 'Specialization', value: 'specialization' },
        { title: 'Rating', value: 'rating' }
      ]
    }
  },
  computed: {
    sortedDoctors(): Doctor[] {
      const sorted = [...this.doctors];
      const sortBy = this.sortBy as keyof Doctor;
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
    this.loadDoctors()
  },
  methods: {
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadDoctors(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Doctor[]>(`${API_BASE_URL}/doctors`)
        this.doctors = response.data || []
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading doctors: ${errorMsg}`, 'error')
      } finally {
        this.loading = false
      }
    },
    async deleteDoctor(id?: number): Promise<void> {
      if (!id) return
      if (!confirm('Are you sure you want to delete this doctor?')) return

      try {
        await axios.delete(`${API_BASE_URL}/doctors/${id}`)
        this.showSnackbar('Doctor deleted successfully!', 'success')
        await this.loadDoctors()
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error deleting doctor: ${errorMsg}`, 'error')
      }
    },
    toggleSortOrder(): void {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc'
    },
    viewDoctor(event: any, { item }: { item: Doctor }): void {
      this.$router.push({ name: 'DoctorView', params: { id: item.id } })
    }
  }
})
