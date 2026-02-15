import { defineStore } from 'pinia';

export const useModuleSelectionStore = defineStore('moduleSelection', {
  state: () => ({
    enabledModules: {
      dashboard: true,
      vehicles: true,
      drivers: true,
      doctors: true,
      hospitals: true,
      appointments: true,
      insurance: true,
      helplines: true,
      bills: true,
      reminders: true,
    },
  }),
  actions: {
    enableModule(moduleName: string) {
      this.enabledModules[moduleName] = true;
    },
    disableModule(moduleName: string) {
      this.enabledModules[moduleName] = false;
    },
    toggleModule(moduleName: string) {
      this.enabledModules[moduleName] = !this.enabledModules[moduleName];
    },
    setModules(modules: Record<string, boolean>) {
      this.enabledModules = modules;
    },
  },
  getters: {
    isModuleEnabled: (state) => {
      return (moduleName: string) => !!state.enabledModules[moduleName];
    },
  },
});
