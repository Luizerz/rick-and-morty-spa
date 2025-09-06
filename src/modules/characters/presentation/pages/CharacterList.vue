<template>
  <v-container class="d-flex flex-column ga-4">
    <header class="d-flex flex-column justify-center text-center">
      <h2>Rick and Morty Characters</h2>
      <p>Explore todos os personagens do multiverso de Rick and Morty</p>
    </header>

    <v-container class="search-container">
      <v-text-field v-model="searchInput" label="Buscar personagem" prepend-inner-icon="mdi-magnify" clearable
        variant="outlined" hide-details single-line @input="onSearch" @click:clear="onClearClicked"></v-text-field>
      <v-select :items="statusOptions" label="Status" variant="outlined" hide-details="auto" v-model="selectedStatus"
        item-title="text" item-value="value" @update:model-value="onStatusChange" />
    </v-container>

    <v-container v-if="!store.loading && !store.error">
      <v-row>
        <v-col v-for="character in store.characters" :key="character.id" cols="12" sm="6" md="4" lg="3"
          class="d-flex justify-center w-full">
          <CharacterCard :character="character" />
        </v-col>
      </v-row>

      <v-pagination :model-value="store.page" :length="store.totalPages"
        @update:model-value="(val) => store.setPage(val)" class="mt-4" :disabled="store.totalPages <= 1" />
    </v-container>


    <v-progress-circular class="loading" indeterminate :size="71" :width="12"
      v-if="store.loading"></v-progress-circular>

    <p v-if="store.error">{{ store.error }}</p>
  </v-container>
</template>

<script setup lang="ts">
import { useCharacterStore } from '../../storage/characterStore'
import CharacterCard from '@/modules/characters/presentation/components/CharacterCard.vue'
import { onMounted, ref } from 'vue'
import { CharacterStatus } from '../../domain/character-status'

const store = useCharacterStore()
const searchInput = ref('')
const selectedStatus = ref<CharacterStatus | null>(null)

onMounted(() => {
  store.loadCharacters()
})

let timeout: number
const statusOptions = [
  { text: 'Todos', value: null },
  { text: 'Vivo', value: CharacterStatus.Alive },
  { text: 'Morto', value: CharacterStatus.Dead },
  { text: 'Desconhecido', value: CharacterStatus.Unknown },
]


function onClearClicked() {
  searchInput.value = ''
  store.setSearch(searchInput.value)
}

function onSearch() {
  clearTimeout(timeout)
  timeout = window.setTimeout(() => {
    store.setSearch(searchInput.value)
  }, 500)
}


function onStatusChange() {
  clearTimeout(timeout)
  timeout = window.setTimeout(() => {
    store.setStatus(selectedStatus.value)
  }, 500)
}
</script>

<style scoped>
.loading {
  align-self: center;
  place-self: center;
  display: block;
}

.search-container {
  padding: 25px;
  background-color: white;
  border-radius: 15px;
  box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.25);
  display: flex;
  gap: 16px
}
</style>
