<template>
  <v-card class="episode-card pa-4" elevation="3">
    <v-card-title>{{ episode.name }}</v-card-title>
    <v-card-subtitle>{{ episode.episode }} • {{ episode.air_date }}</v-card-subtitle>
  </v-card>
</template>

<script setup lang="ts">
import type { Episode } from '../../domain/episode'
defineProps<{ episode: Episode }>()
</script>

<style scoped>
.episode-card {
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.episode-card:hover {
  transform: scale(1.03);
  box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.25);
  cursor: pointer;
}
</style>
