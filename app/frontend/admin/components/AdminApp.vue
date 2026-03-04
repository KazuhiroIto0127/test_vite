<template>
  <v-app>
    <v-main>
      <v-container class="py-6">
        <v-card class="pa-4" color="red-lighten-5" rounded="lg" border>
          <div class="d-flex align-center justify-space-between mb-4">
            <div>
              <div class="text-h6 text-red-darken-2">Admin Panel</div>
              <div class="text-body-2 text-medium-emphasis">Vuetify UI enabled</div>
            </div>
            <v-chip color="red-darken-1" text-color="white">VUETIFY</v-chip>
          </div>

          <v-btn class="mr-2" color="red-darken-1" @click="goTo('/')">Dashboard</v-btn>
          <v-btn color="red" variant="outlined" @click="goTo('/users')">Users</v-btn>

          <v-divider class="my-4" />

          <router-view />
        </v-card>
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
