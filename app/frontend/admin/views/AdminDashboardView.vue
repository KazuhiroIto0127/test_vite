<template>
  <div>
    <p>Hello from Vue 3 admin namespace (SFC)</p>
    <p>{{ sharedGreeting }} ({{ sharedBrand }})</p>
  </div>
</template>

<script setup>
import { sharedBrand, sharedGreeting } from '../../shared/messages'
</script>
