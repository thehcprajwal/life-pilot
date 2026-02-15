import { defineComponent } from 'vue'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface DashboardStats {
  totalVehicles: number
  totalFuelExpenses: number
  totalMaintenanceExpenses: number
  totalInsurancePremiums: number
  upcomingInsuranceRenewals: number
  upcomingMaintenance: number
  averageFuelPrice: number
  fuelEfficiency: number
}

interface Vehicle {
  id: number
  name: string
  kilometers_driven?: number
}

interface MonthlyExpense {
  month: string
  fuel: number
  maintenance: number
  insurance: number
}

export default defineComponent({
  name: 'Dashboard',
  data() {
    return {
      stats: {
        totalVehicles: 0,
        totalFuelExpenses: 0,
        totalMaintenanceExpenses: 0,
        totalInsurancePremiums: 0,
        upcomingInsuranceRenewals: 0,
        upcomingMaintenance: 0,
        averageFuelPrice: 0,
        fuelEfficiency: 0
      } as DashboardStats,
      vehicles: [] as Vehicle[],
      monthlyExpenses: [] as MonthlyExpense[],
      loading: true
    }
  },
  mounted() {
    this.loadDashboardData()
  },
  methods: {
    async loadDashboardData(): Promise<void> {
      try {
        this.loading = true
        
        // Load vehicles
        const vehiclesRes = await axios.get(`${API_BASE_URL}/vehicles`)
        this.vehicles = vehiclesRes.data || []
        this.stats.totalVehicles = this.vehicles.length
        
        // Calculate expenses and analytics
        await this.calculateExpenseMetrics()
        await this.calculateInsuranceMetrics()
        
      } catch (err) {
        console.error('Error loading dashboard data:', err)
      } finally {
        this.loading = false
      }
    },
    async calculateExpenseMetrics(): Promise<void> {
      try {
        let totalFuel = 0
        let totalMaintenance = 0
        let fuelCount = 0
        let totalFuelPrice = 0
        let totalLiters = 0
        
        for (const vehicle of this.vehicles) {
          // Fuel expenses
          const fuelRes = await axios.get(`${API_BASE_URL}/fuel-expenses/${vehicle.id}`).catch(() => ({ data: [] }))
          const fuelExpenses = fuelRes.data || []
          const vehicleFuelSum = fuelExpenses.reduce((sum: number, e: any) => sum + (e.total_amount || 0), 0)
          totalFuel += vehicleFuelSum
          
          fuelCount += fuelExpenses.length
          totalFuelPrice += fuelExpenses.reduce((sum: number, e: any) => sum + (e.price_per_liter || 0), 0)
          totalLiters += fuelExpenses.reduce((sum: number, e: any) => sum + (e.quantity_liters || 0), 0)
          
          // Maintenance expenses
          const maintRes = await axios.get(`${API_BASE_URL}/maintenance-expenses/${vehicle.id}`).catch(() => ({ data: [] }))
          const maintExpenses = maintRes.data || []
          totalMaintenance += maintExpenses.reduce((sum: number, e: any) => sum + (e.amount_spent || 0), 0)
        }
        
        this.stats.totalFuelExpenses = Math.round(totalFuel * 100) / 100
        this.stats.totalMaintenanceExpenses = Math.round(totalMaintenance * 100) / 100
        this.stats.averageFuelPrice = fuelCount > 0 ? Math.round((totalFuelPrice / fuelCount) * 100) / 100 : 0
        
        // Simple fuel efficiency calculation (km/liter)
        if (this.vehicles.length > 0) {
          const totalKm = this.vehicles.reduce((sum, v) => sum + (v.kilometers_driven || 0), 0)
          this.stats.fuelEfficiency = totalLiters > 0 ? Math.round((totalKm / totalLiters) * 100) / 100 : 0
        }
      } catch (err) {
        console.error('Error calculating expense metrics:', err)
      }
    },
    async calculateInsuranceMetrics(): Promise<void> {
      try {
        let totalPremiums = 0
        let renewalCount = 0
        const today = new Date()
        
        for (const vehicle of this.vehicles) {
          const insRes = await axios.get(`${API_BASE_URL}/vehicle-insurance/${vehicle.id}`).catch(() => ({ data: [] }))
          const policies = insRes.data || []
          
          for (const policy of policies) {
            totalPremiums += policy.premium_amount || 0
            
            const renewalDate = new Date(policy.renewal_date)
            const daysUntilRenewal = Math.ceil((renewalDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
            
            if (daysUntilRenewal >= 0 && daysUntilRenewal <= 30) {
              renewalCount++
            }
          }
        }
        
        this.stats.totalInsurancePremiums = Math.round(totalPremiums * 100) / 100
        this.stats.upcomingInsuranceRenewals = renewalCount
      } catch (err) {
        console.error('Error calculating insurance metrics:', err)
      }
    },
    formatCurrency(value: number): string {
      return `₹${value.toFixed(2)}`
    },
    getStatColor(index: number): string {
      const colors = ['stat-blue', 'stat-green', 'stat-orange', 'stat-red']
      return colors[index % colors.length]
    }
  }
})
