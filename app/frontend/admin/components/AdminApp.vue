<template>
  <div>
    <nav>
      <router-link to="/">Dashboard</router-link>
      <span> | </span>
      <router-link to="/users">Users</router-link>
    </nav>
    <router-view />
  </div>
</template>

<script setup>
</script>
