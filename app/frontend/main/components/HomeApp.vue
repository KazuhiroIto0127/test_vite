<template>
  <b-container class="py-3">
    <b-button class="mr-2" variant="primary" @click="$router.push('/')">Home</b-button>
    <b-button variant="outline-primary" @click="$router.push('/about')">About</b-button>
    <div class="mt-3">
      <router-view />
    </div>
  </b-container>
</template>

<script>
export default {
  name: 'HomeApp',
}
</script>
