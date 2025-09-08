<template>
  <v-container v-if="store.currentCharacter" class=" rounded-lg mt-6 w-full elevation-2">
    <v-row>
      <v-col cols="12" md="4">
        <v-img :src="store.currentCharacter.image" height="300px" class="rounded-lg" cover />
      </v-col>
      <v-col cols="12" md="8">
        <div class="d-flex w-100 justify-space-between">
          <h1>{{ store.currentCharacter.name }}</h1>
          <v-chip :color="getStatusColor(store.currentCharacter.status)" variant="flat">
            <span class="text-white">{{ store.currentCharacter.status }}</span>
          </v-chip>
        </div>

        <p><strong>Espécie:</strong> {{ store.currentCharacter.species }}</p>
      </v-col>
    </v-row>
  </v-container>

  <v-container v-else class="text-center mt-6">
    <v-progress-circular indeterminate color="primary" size="64" />
  </v-container>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCharacterStore } from '../../store/character.store'

const store = useCharacterStore()
const route = useRoute()


const getStatusColor = (status: string) => {
  switch (status) {
    case 'Alive':
      return '#22c55e';
    case 'Dead':
      return '#ef4444';
    default:
      return '#a0aec0';
  }
}

onMounted(() => {
  const id = route.params.id as string
  store.loadCharacterById(Number(id))
})
</script>
