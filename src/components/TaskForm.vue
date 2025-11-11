<template>
  <div>
    <h2>{{ isEdit ? 'Editar Tarefa' : 'Nova Tarefa' }}</h2>

    <form @submit.prevent="salvar">
      <div style="margin-bottom:.5rem;">
        <label>Título</label><br />
        <input v-model="form.titulo" required maxlength="150" style="width:100%;padding:.5rem;" />
      </div>

      <div style="margin-bottom:.5rem;">
        <label>Descrição</label><br />
        <textarea v-model="form.descricao" style="width:100%;padding:.5rem;"></textarea>
      </div>

      <div style="margin-bottom:.5rem;">
        <label>
          <input type="checkbox" v-model="form.concluida" />
          Concluída
        </label>
      </div>

      <div style="display:flex;gap:.5rem;">
        <button type="submit">{{ isEdit ? 'Salvar' : 'Criar' }}</button>
        <router-link to="/"><button type="button">Voltar</button></router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import api from '../services/api';

const route = useRoute();
const router = useRouter();
const id = route.params.id;
const isEdit = !!id;

const form = ref({
  titulo: '',
  descricao: '',
  concluida: false
});

onMounted(async () => {
  if (isEdit) {
    try {
      const res = await api.getTarefa(id);
      form.value = {
        titulo: res.data.titulo,
        descricao: res.data.descricao || '',
        concluida: res.data.concluida || false
      };
    } catch (err) {
      console.error(err);
      alert('Erro ao carregar tarefa.');
      router.push('/');
    }
  }
});

async function salvar() {
  try {
    if (isEdit) {
      const payload = { id: Number(id), ...form.value, dataCriacao: new Date().toISOString() };
      await api.atualizarTarefa(id, payload);
      alert('Tarefa atualizada.');
    } else {
      await api.criarTarefa(form.value);
      alert('Tarefa criada.');
    }
    router.push('/');
  } catch (err) {
    console.error(err);
    alert('Erro ao salvar tarefa.');
  }
}
</script>
