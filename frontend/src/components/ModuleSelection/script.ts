import { defineComponent } from 'vue'
import axios, { AxiosError } from 'axios'

const API_BASE_URL = 'http://localhost:3000'

interface Module {
  id: string
  name: string
  icon: string
  description: string
  enabled: boolean
}

interface SnackbarState {
  show: boolean
  message: string
  color: 'success' | 'error' | 'warning' | 'info'
}

interface ModulePreference {
  user_id: number
  enabled_modules: string[]
}

export default defineComponent({
  name: 'ModuleSelection',
  data() {
    return {
      modules: [] as Module[],
      snackbar: {
        show: false,
        message: '',
        color: 'success'
      } as SnackbarState,
      saving: false
    }
  },
  mounted() {
    this.loadModulesFromAPI()
  },
  methods: {
    async loadModulesFromAPI(): Promise<void> {
      try {
        // Fetch user preferences from backend
        const response = await axios.get(`${API_BASE_URL}/preferences/modules/1`)
        const savedEnabledModules = response.data.enabled_modules
        this.initializeModules(savedEnabledModules)
      } catch (err) {
        // Fallback to localStorage or defaults
        this.initializeModules()
      }
    },
    initializeModules(enabledModules?: string[]): void {
      const defaultModules: Module[] = [
        { id: 'dashboard', name: 'Dashboard', icon: '📊', description: 'View overview and statistics', enabled: true },
        { id: 'vehicles', name: 'Vehicles', icon: '🚗', description: 'Track vehicle maintenance, insurance, and expenses', enabled: true },
        { id: 'drivers', name: 'Drivers', icon: '👨‍✈️', description: 'Manage driver information and licenses', enabled: true },
        { id: 'doctors', name: 'Doctors', icon: '👨‍⚕️', description: 'Keep track of your doctors and specialists', enabled: true },
        { id: 'hospitals', name: 'Hospitals', icon: '🏥', description: 'Hospital contacts and information', enabled: true },
        { id: 'appointments', name: 'Appointments', icon: '📅', description: 'Schedule and manage medical appointments', enabled: true },
        { id: 'insurance', name: 'Insurance', icon: '📋', description: 'Health and term insurance policy management', enabled: true },
        { id: 'helplines', name: 'Helplines', icon: '📞', description: 'Emergency and support helpline numbers', enabled: true },
        { id: 'bills', name: 'Bills', icon: '💰', description: 'Manage recurring and one-time bills', enabled: true },
        { id: 'reminders', name: 'Reminders', icon: '🔔', description: 'Set reminders for important tasks', enabled: true }
      ]
      
      // Load from API if provided, otherwise from localStorage
      let moduleIds = enabledModules
      if (!moduleIds) {
        const saved = localStorage.getItem('enabledModules')
        if (saved) {
          try {
            moduleIds = JSON.parse(saved)
          } catch (err) {
            moduleIds = undefined
          }
        }
      }
      
      if (moduleIds) {
        this.modules = defaultModules.map(m => ({
          ...m,
          enabled: moduleIds.includes(m.id)
        }))
      } else {
        this.modules = defaultModules
      }
    },
    toggleModule(moduleId: string): void {
      const module = this.modules.find(m => m.id === moduleId)
      if (module) {
        module.enabled = !module.enabled
      }
    },
    async saveModules(): Promise<void> {
      const enabledModuleIds = this.modules
        .filter(m => m.enabled)
        .map(m => m.id)
      
      this.saving = true
      try {
        // Save to backend API
        await axios.post(`${API_BASE_URL}/preferences/modules`, {
          user_id: 1,
          enabled_modules: enabledModuleIds
        } as ModulePreference)
        
        // Save to localStorage as backup
        localStorage.setItem('enabledModules', JSON.stringify(enabledModuleIds))
        
        // Trigger storage event to update navbar immediately
        window.dispatchEvent(new Event('storage'))
        
        this.showSnackbar('Module settings saved successfully!', 'success')
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>
        const errorMsg = error.response?.data?.message || error.message
        this.showSnackbar(`Error saving preferences: ${errorMsg}`, 'error')
      } finally {
        this.saving = false
      }
    },
    showSnackbar(message: string, color: SnackbarState['color'] = 'success'): void {
      this.snackbar = {
        show: true,
        message,
        color
      }
    },
    resetToDefaults(): void {
      if (confirm('Reset all modules to default (all enabled)? This cannot be undone.')) {
        this.modules.forEach(m => (m.enabled = true))
        this.saveModules()
      }
    }
  }
})