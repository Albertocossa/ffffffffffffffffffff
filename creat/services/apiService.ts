
import { Client } from "../types";

// Em produção (Vercel), a API está no mesmo domínio
// Em desenvolvimento, você pode precisar ajustar para http://localhost:3000/api se estiver rodando localmente
const API_URL = '/api';

export const apiService = {
  async getClients(): Promise<Client[]> {
    const response = await fetch(`${API_URL}/clients`);
    if (!response.ok) throw new Error('Erro ao buscar clientes');
    return response.json();
  },

  async createClient(client: Client): Promise<void> {
    const response = await fetch(`${API_URL}/clients`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(client),
    });
    if (!response.ok) throw new Error('Erro ao salvar cliente');
  },

  async updateClient(id: string, client: Partial<Client>): Promise<void> {
    const response = await fetch(`${API_URL}/clients/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(client),
    });
    if (!response.ok) throw new Error('Erro ao atualizar cliente');
  },

  async deleteClient(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/clients/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Erro ao excluir cliente');
  }
};
