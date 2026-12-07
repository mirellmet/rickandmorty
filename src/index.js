import './style.scss';

import { createApp } from 'vue';

import App from './App.vue';

import { createWebHistory, createRouter } from 'vue-router';

import RickAndMorty from './pages/RickAndMorty.vue';

const routes = [
  { path: '/', component: RickAndMorty, name: 'Rick And Morty' },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

let app = createApp(App);
app.use(router);
app.mount('#app');