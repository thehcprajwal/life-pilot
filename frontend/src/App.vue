<template>
  <v-app>
    <!-- Top Navigation Bar -->
    <v-app-bar app color="#001f3f" density="compact" elevation="4" class="navbar">
      <v-app-bar-title class="navbar-title">Asset Hub</v-app-bar-title>
      <v-spacer />
      
      <v-btn to="/admin" variant="text" class="navbar-btn">
        <v-icon>mdi-cog</v-icon>
        <span class="ml-2">Admin</span>
      </v-btn>
      
      <v-btn @click="logout" variant="text" class="navbar-btn">
        <v-icon>mdi-logout</v-icon>
        <span class="ml-2">Logout</span>
      </v-btn>
    </v-app-bar>

    <!-- Navigation Drawer -->
    <v-navigation-drawer app v-model="drawer" elevation="1" width="260" permanent>
      <v-list-item
        prepend-avatar="https://randomuser.me/api/portraits/women/81.jpg"
        title="John Doe"
        subtitle="Asset Manager"
      />

      <v-divider class="my-2" />

      <v-list nav density="compact">
        <v-tooltip v-for="item in navItems" :key="item.name" location="end">
          <template #activator="{ props }">
            <v-list-item
              v-bind="props"
              :to="item.to"
              :prepend-icon="item.icon"
              :title="item.name"
              :value="item.name"
            />
          </template>
          <span>{{ item.name }}</span>
        </v-tooltip>
      </v-list>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-main class="main-content">
      <router-view />
    </v-main>
  </v-app>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { useModuleSelectionStore } from './stores/moduleSelectionStore'

export default defineComponent({
  name: 'App',
  data() {
    return {
      drawer: true,
      moduleStore: useModuleSelectionStore(),
      navItems: [
        { name: 'Dashboard', to: '/', icon: 'mdi-view-dashboard' },
        { name: 'Vehicles', to: '/vehicles', icon: 'mdi-car' },
        { name: 'Drivers', to: '/drivers', icon: 'mdi-account' },
        { name: 'Doctors', to: '/doctors', icon: 'mdi-doctor' },
        { name: 'Hospitals', to: '/hospitals', icon: 'mdi-hospital-building' },
        { name: 'Appointments', to: '/appointments', icon: 'mdi-calendar-clock' },
        { name: 'Insurance', to: '/insurance', icon: 'mdi-shield-check' },
        { name: 'Helplines', to: '/helplines', icon: 'mdi-phone' },
        { name: 'Bills', to: '/bills', icon: 'mdi-receipt' },
        { name: 'Reminders', to: '/reminders', icon: 'mdi-bell' }
      ]
    }
  },
  created() {
    // Initialize all modules as enabled
    this.moduleStore.setModules({
      dashboard: true,
      vehicles: true,
      drivers: true,
      doctors: true,
      hospitals: true,
      appointments: true,
      insurance: true,
      helplines: true,
      bills: true,
      reminders: true
    })
  },
  methods: {
    logout(): void {
      localStorage.removeItem('authToken')
      localStorage.removeItem('user')
      // Redirect to login or home after logout
      window.location.href = '/'
    }
  }
})
</script>

<style scoped>
.navbar {
  background: linear-gradient(90deg, #001f3f 0%, #003d7a 100%) !important;
}

.navbar-title {
  font-weight: 700;
  color: white !important;
  font-size: 20px;
  letter-spacing: 0.5px;
}

.navbar-btn {
  color: white !important;
  margin: 0 8px;
  font-weight: 500;
}

.navbar-btn:hover {
  background-color: rgba(16, 185, 129, 0.1) !important;
  color: #34d399 !important;
}

.navbar-btn :deep(.v-icon) {
  color: white !important;
}

.navbar-btn:hover :deep(.v-icon) {
  color: #34d399 !important;
}

.main-content {
  background-color: #f8f9fa;
}


:deep(.v-list-item) {
  min-height: 44px;
  padding: 8px 16px !important;
  margin: 0 !important;
}

:deep(.v-list-item--active) {
  color: #10b981 !important;
}

:deep(.v-list-item--active .v-icon) {
  color: #10b981 !important;
}

/* Navigation Drawer Styling */
:deep(.v-navigation-drawer) {
  background-color: #f5f5f5;
}

:deep(.v-navigation-drawer__content) {
  overflow-y: auto;
}
</style>
