<template>
  <v-container class="search-container">
    <v-text-field
      v-model="searchInput"
      label="Buscar personagem"
      prepend-inner-icon="mdi-magnify"
      clearable
      variant="outlined"
      hide-details
      single-line
      @input="onSearch"
      @click:clear="onClearClicked"
    ></v-text-field>
    <v-select
      :items="statusOptions"
      label="Status"
      variant="outlined"
      hide-details="auto"
      v-model="selectedStatus"
      item-title="text"
      item-value="value"
      @update:model-value="onStatusChange"
    />
    <v-select
      :items="genderOptions"
      label="Gender"
      variant="outlined"
      hide-details="auto"
      v-model="selectedGender"
      item-title="text"
      item-value="value"
      @update:model-value="onGenderChange"
    />
  </v-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CharacterStatus } from '../../domain/character-status'
import { useCharacterStore } from '../../store/character.store'
import { CharacterGender } from '../../domain/character-gender'

const searchInput = ref('')
const selectedStatus = ref<CharacterStatus | null>(null)
const selectedGender = ref<CharacterGender | null>(null)

const store = useCharacterStore()

let timeout: number
const statusOptions = [
  { text: 'Todos', value: null },
  { text: 'Vivo', value: CharacterStatus.Alive },
  { text: 'Morto', value: CharacterStatus.Dead },
  { text: 'Desconhecido', value: CharacterStatus.Unknown },
]
const genderOptions = [
  { text: 'Todos', value: null },
  { text: 'Masculino', value: CharacterGender.Male },
  { text: 'Feminino', value: CharacterGender.Female },
  { text: 'Sem Genero', value: CharacterGender.Genderless },
  { text: 'Desconhecido', value: CharacterGender.Unknown },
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

function onGenderChange() {
  clearTimeout(timeout)
  timeout = window.setTimeout(() => {
    store.setGender(selectedGender.value)
  }, 500)
}
</script>

<style scoped>
.search-container {
  padding: 25px;
  background-color: white;
  border-radius: 15px;
  box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.25);
  display: flex;
  gap: 16px;
}
</style>
