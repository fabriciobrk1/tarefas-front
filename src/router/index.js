import { createRouter, createWebHistory } from 'vue-router';
import TaskList from '../components/TaskList.vue';
import TaskForm from '../components/TaskForm.vue';

const routes = [
  { path: '/', name: 'Home', component: TaskList },
  { path: '/nova', name: 'NovaTarefa', component: TaskForm },
  { path: '/editar/:id', name: 'EditarTarefa', component: TaskForm, props: true },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
