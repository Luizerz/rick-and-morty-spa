<script setup lang="ts">
import CustomHeader from './components/CustomHeader.vue';


</script>

<template>
  <v-app>
    <v-main>
      <CustomHeader />
      <router-view />
    </v-main>
  </v-app>
</template>

<style scoped></style>
