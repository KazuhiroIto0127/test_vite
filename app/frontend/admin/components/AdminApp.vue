<template>
  <v-app>
    <v-main>
      <v-container class="py-6">
        <v-btn class="mr-2" color="primary" @click="goTo('/')">Dashboard</v-btn>
        <v-btn color="secondary" @click="goTo('/users')">Users</v-btn>
        <div class="mt-4">
          <router-view />
        </div>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goTo(path) {
  router.push(path)
}
</script>
