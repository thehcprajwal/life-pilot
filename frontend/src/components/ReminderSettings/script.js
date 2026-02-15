import { ref } from 'vue';

const selectedFrequency = ref('7 days before');

export default {
  setup() {
    return { selectedFrequency };
  }
};
