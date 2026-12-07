// src/servicos/eventos.js — as conversas do Next com a API (roda SÓ no servidor)
import "server-only"; // se um Client Component importar este arquivo, o build falha

// sem o prefixo NEXT_PUBLIC_, a variável existe só no servidor:
// nunca vai parar no JavaScript que o navegador baixa
const API_URL = process.env.API_URL;

// lista todos os eventos (GET /eventos)
export async function listarEventos() {
  const resposta = await fetch(`${API_URL}/eventos`);
  // o fetch NÃO lança erro em 404 ou 500: quem confere o status somos nós
  if (!resposta.ok) {
    throw new Error(`A API respondeu ${resposta.status} em GET /eventos`);
  }
  return resposta.json(); // o corpo da resposta, convertido de JSON
}

// busca um evento pelo id (GET /eventos/:id); devolve null se não existe
export async function buscarEvento(id) {
  const resposta = await fetch(`${API_URL}/eventos/${id}`);
  if (resposta.status === 404) return null; // "não existe" não é falha
  if (!resposta.ok) {
    throw new Error(`A API respondeu ${resposta.status} em GET /eventos/${id}`);
  }
  return resposta.json();
}
