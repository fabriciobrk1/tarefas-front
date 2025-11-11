import axios from 'axios';


const API_BASE_URL = 'https://localhost:7187'; // api

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  
});

export default {
  getTarefas() {
    return api.get('/tarefas');
  },
  getTarefa(id) {
    return api.get(`/tarefas/${id}`);
  },
  criarTarefa(tarefa) {
    return api.post('/tarefas', tarefa);
  },
  atualizarTarefa(id, tarefa) {
    return api.put(`/tarefas/${id}`, tarefa);
  },
  concluirTarefa(id) {
    return api.patch(`/tarefas/${id}/concluir`);
  },
  deletarTarefa(id) {
    return api.delete(`/tarefas/${id}`);
  }
};
