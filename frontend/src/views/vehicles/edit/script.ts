import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Vehicle {
  id?: number
  name: string
  purchase_date?: string
  acquisition_cost?: number
  kilometers_driven?: number
  loan_details?: {
    amount?: number
    interest_rate?: number
    tenure_months?: number
  }
  insurance_details?: {
    provider?: string
    policy_number?: string
    expiry_date?: string
    coverage_amount?: number
  }
  service_history?: {
    last_service_date?: string
    next_service_date?: string
  }
  traffic_fines?: {
    pending_count?: number
    total_amount?: number
  }
  fuel_expenses?: {
    monthly_average?: number
    last_refill?: string
  }
  emergency_numbers?: {
    roadside_assistance?: string
    insurance_helpline?: string
  }
  compliance_dates?: {
    registration_renewal?: string
    pollution_check?: string
  }
  driver_details?: {
    primary_driver?: string
    license_number?: string
  }
  user_id?: number
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

export default defineComponent({
  name: 'VehicleEdit',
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
      isNewVehicle: true
    }
  },
  computed: {
    vehicleId(): number | null {
      const id = this.$route.params.id
      return id ? parseInt(id as string, 10) : null
    }
  },
  mounted() {
    if (this.vehicleId) {
      this.loadVehicle()
    }
  },
  methods: {
    getEmptyForm(): Vehicle {
      return {
        name: '',
        purchase_date: '',
        acquisition_cost: undefined,
        kilometers_driven: undefined,
        loan_details: {
          amount: undefined,
          interest_rate: undefined,
          tenure_months: undefined
        },
        insurance_details: {
          provider: '',
          policy_number: '',
          expiry_date: '',
          coverage_amount: undefined
        },
        service_history: {
          last_service_date: '',
          next_service_date: ''
        },
        compliance_dates: {
          registration_renewal: '',
          pollution_check: ''
        },
        driver_details: {
          primary_driver: '',
          license_number: ''
        },
        traffic_fines: {},
        fuel_expenses: {},
        emergency_numbers: {}
      }
    },
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    async loadVehicle(): Promise<void> {
      this.loading = true
      try {
        const response = await axios.get<Vehicle>(`${API_BASE_URL}/vehicles/${this.vehicleId}`)
        this.form = {
          ...response.data,
          loan_details: {
            amount: response.data.loan_details?.amount,
            interest_rate: response.data.loan_details?.interest_rate,
            tenure_months: response.data.loan_details?.tenure_months
          },
          insurance_details: {
            provider: response.data.insurance_details?.provider || '',
            policy_number: response.data.insurance_details?.policy_number || '',
            expiry_date: response.data.insurance_details?.expiry_date || '',
            coverage_amount: response.data.insurance_details?.coverage_amount
          },
          service_history: {
            last_service_date: response.data.service_history?.last_service_date || '',
            next_service_date: response.data.service_history?.next_service_date || ''
          },
          compliance_dates: {
            registration_renewal: response.data.compliance_dates?.registration_renewal || '',
            pollution_check: response.data.compliance_dates?.pollution_check || ''
          },
          driver_details: {
            primary_driver: response.data.driver_details?.primary_driver || '',
            license_number: response.data.driver_details?.license_number || ''
          }
        }
        this.isNewVehicle = false
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error loading vehicle: ${errorMsg}`, 'error')
        setTimeout(() => {
          this.$router.push({ name: 'VehiclesList' })
        }, 2000)
      } finally {
        this.loading = false
      }
    },
    async saveVehicle(): Promise<void> {
      if (!this.form.name.trim()) {
        this.showSnackbar('Vehicle name is required', 'warning')
        return
      }

      this.saving = true
      try {
        if (this.isNewVehicle) {
          await axios.post(`${API_BASE_URL}/vehicles`, {
            ...this.form,
            user_id: 1
          })
          this.showSnackbar('Vehicle created successfully!', 'success')
        } else {
          await axios.put(`${API_BASE_URL}/vehicles/${this.vehicleId}`, this.form)
          this.showSnackbar('Vehicle updated successfully!', 'success')
        }
        setTimeout(() => {
          this.$router.push({ name: 'VehiclesList' })
        }, 1500)
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving vehicle: ${errorMsg}`, 'error')
      } finally {
        this.saving = false
      }
    },
    cancel(): void {
      this.$router.back()
    }
  }
})
