<template>
  <div>
    <p>Hello from Vue 2 + vite_rails (SFC)</p>
    <p>{{ sharedGreeting }} ({{ sharedBrand }})</p>
  </div>
</template>

<script>
import { sharedBrand, sharedGreeting } from '../../shared/messages'

export default {
  data() {
    return {
      sharedBrand,
      sharedGreeting,
    }
  },
}
</script>
