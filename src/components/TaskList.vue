<template>
  <div>
    <div v-if="loading">Carregando tarefas...</div>

    <div v-else>
      <div v-if="tarefas.length === 0">
        Nenhuma tarefa. Clique em "Nova Tarefa" para adicionar.
      </div>

      <ul style="list-style:none;padding:0;">
        <li v-for="t in tarefas" :key="t.id" style="display:flex;align-items:center;justify-content:space-between;padding:.6rem;border-bottom:1px solid #eee;">
          <div style="display:flex;align-items:center;gap:.8rem;">
            <input type="checkbox" :checked="t.concluida" @change="toggleConcluida(t)" />
            <div>
              <div :style="{ textDecoration: t.concluida ? 'line-through' : 'none' }">
                <strong>{{ t.titulo }}</strong>
              </div>
              <small v-if="t.descricao">{{ t.descricao }}</small>
            </div>
          </div>

          <div style="display:flex;gap:.5rem;">
            <router-link :to="`/editar/${t.id}`">
              <button>Editar</button>
            </router-link>
            <button @click="deletar(t.id)">Excluir</button>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from '../services/api';
import { useRouter } from 'vue-router';

const tarefas = ref([]);
const loading = ref(true);
const router = useRouter();

async function carregar() {
  loading.value = true;
  try {
    const res = await api.getTarefas();
    tarefas.value = res.data;
  } catch (err) {
    console.error('Erro ao carregar tarefas', err);
    alert('Erro ao carregar tarefas — ver console.');
  } finally {
    loading.value = false;
  }
}

async function toggleConcluida(t) {
  try {
    await api.concluirTarefa(t.id);
    // Atualiza localmente (mais rápido que recarregar tudo)
    t.concluida = !t.concluida;
  } catch (err) {
    console.error(err);
    alert('Erro ao alternar conclusão.');
  }
}

async function deletar(id) {
  if (!confirm('Deseja excluir essa tarefa?')) return;
  try {
    await api.deletarTarefa(id);
    // remover localmente
    tarefas.value = tarefas.value.filter(x => x.id !== id);
  } catch (err) {
    console.error(err);
    alert('Erro ao excluir tarefa.');
  }
}

onMounted(() => {
  carregar();
});
</script>
