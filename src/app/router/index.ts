import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Personagens',
      component: () => import('@/modules/characters/presentation/pages/CharacterList.vue'),
    },
    {
      path: '/episodes',
      name: 'Episodes',
      component: () => import('@/modules/episodes/presentation/pages/EpisodeList.vue'),
    },
    {
      path: '/characters/:id',
      name: 'Detalhes',
      component: () => import('@/modules/characters/presentation/pages/CharacterDetail.vue'),
    },
    {
      path: '/favorites',
      name: 'Favoritos',
      component: () => import('@/modules/characters/presentation/pages/CharacterFavorites.vue'),
    },
  ],
})

const DEFAULT_TITLE: string = 'Rick & Morty'
router.beforeEach((to) => {
  document.title = DEFAULT_TITLE + ' - ' + to.name?.toString() || DEFAULT_TITLE
})
export default router
