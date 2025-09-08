<template>
  <v-card width="95%" class="character-card rounded-lg" @click="goToDetail">
    <div class="rounded-full" :class="getStatusColor(character.status)"></div>
    <v-img :src="character.image" max-height="450px" cover class="character-image" />
    <v-card-title class="font-weight-bold card-title">{{ character.name }}</v-card-title>
    <v-card-subtitle
      ><span class="text-start font-weight-medium">Especie:</span> {{ character.species }}
    </v-card-subtitle>
    <v-card-subtitle class="mb-4"
      ><span class="text-start font-weight-medium">Status:</span>
      {{ character.status }}</v-card-subtitle
    >
  </v-card>
</template>

<script setup lang="ts">
import type { Character } from '../../domain/character'
import { useRouter } from 'vue-router'

const props = defineProps<{ character: Character }>()
const router = useRouter()

function goToDetail() {
  router.push(`/characters/${props.character.id}`)
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Alive':
      return 'alive-circle'
    case 'Dead':
      return 'dead-circle'
    default:
      return 'unknown-circle'
  }
}
</script>

<style scoped>
.rounded-full {
  position: absolute;
  width: 20px;
  height: 20px;
  border: 1px solid white;
  border-radius: 50%;
  margin: 5px;
  right: 0;
  z-index: 1;
}

.alive-circle {
  background-color: #22c55e;
}

.dead-circle {
  background-color: #ef4444;
}

.unknown-circle {
  background-color: #a0aec0;
}

.character-card {
  cursor: pointer;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.character-card:hover {
  transform: scale(1.03);
  box-shadow: 0px 6px 20px rgba(0, 0, 0, 0.25);
}

.character-image {
  transition: transform 0.3s ease;
}

.character-card:hover .character-image {
  transform: scale(1.03);
}

.character-card:hover .card-title {
  color: rgba(83, 228, 83, 0.877);
}
</style>
