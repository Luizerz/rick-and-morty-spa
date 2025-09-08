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

<style>
@import url('https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');

#app {
  font-family: 'Roboto', 'sans-serif';
}
</style>
