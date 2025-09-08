<template>
  <v-container v-if="store.currentCharacter" class="w-75 h-screen ">
    <div class="d-flex rounded-lg overflow-hidden elevation-2">
      <v-img :src="store.currentCharacter.image" height="400px" cover />
      <div class="w-75 d-flex flex-column pa-8 ga-8">
        <div class="d-flex justify-space-between align-center w-100">
          <h4 class="text-h4">{{ store.currentCharacter.name }}</h4>
          <v-chip :color="getStatusColor(store.currentCharacter.status)" variant="flat">
            <span style="color: white !important;">{{ store.currentCharacter.status }}</span>
          </v-chip>
        </div>
        <v-row>
          <v-col cols="12" sm="6">
            <div>
              <h5 class="text-h5">Espécie</h5>
              <h5 class="text-h6">{{ store.currentCharacter.species }}</h5>
            </div>
            <div>
              <h5 class="text-h5">Genero</h5>
              <h5 class="text-h6">{{ store.currentCharacter.gender }}</h5>
            </div>
          </v-col>
          <v-col cols="12" sm="6" class="d-flex flex-column ">
            <div>
              <h5 class="text-h5">Origem</h5>
              <h5 class="text-h6">{{ store.currentCharacter.origin.name }}</h5>
            </div>
            <div>
              <h5 class="text-h5">Localizacao Atual</h5>
              <h5 class="text-h6">{{ store.currentCharacter.location.name }}</h5>
            </div>
            <div>
              <h5 class="text-h5">Criado em</h5>
              <h5 class="text-h6">{{ new Date(store.currentCharacter.created).toLocaleDateString() }}</h5>
            </div>
          </v-col>
        </v-row>
      </div>
    </div>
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
