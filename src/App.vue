<template>
  <div class="container">
    <header>
      <h1>📝 Lista de tarefas</h1>
      <router-link to="/nova">
        <button>+ Nova Tarefa</button>
      </router-link>
    </header>

    <router-view />
  </div>
</template>


<script>
export default {
  name: 'App'
};
</script>
