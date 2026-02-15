import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'ReminderSettings',
  setup() {
    const selectedFrequency = ref('7 days before')

    return { selectedFrequency }
  }
})
