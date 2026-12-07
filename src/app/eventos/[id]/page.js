// src/app/eventos/[id]/page.js — a página de UM evento: atende a /eventos/1, /eventos/2...
// A pasta [id] (com colchetes) é um SEGMENTO DINÂMICO: o pedaço da URL vira params.id
import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarEvento } from "@/servicos/eventos";

// generateMetadata: o título da aba e a descrição SÃO DESTE evento.
// Faz o mesmo fetch da página — e o Next o executa uma única vez (memoização)
export async function generateMetadata({ params }) {
  const { id } = await params;
  const evento = await buscarEvento(id);
  if (!evento) return { title: "Evento não encontrado" };
  return { title: evento.titulo, description: evento.descricao };
}

export default async function EventoDetalhe({ params }) {
  // params é uma Promise: é preciso esperar para ler o id (texto: "2", e não 2)
  const { id } = await params;
  const evento = await buscarEvento(id);

   // a API respondeu 404: o Next desenha o not-found.js mais próximo
   if (!evento) notFound();

   // valor derivado: calculado aqui, a cada pedido, sem estado
   const esgotado = evento.vagasRestantes <= 0;

  return (
    <article className="detalhe">
      <span className="evento-tipo">{evento.tipo}</span>
      <h2>{evento.titulo}</h2>
      <p className="evento-info">
        {evento.data} — {evento.local}
      </p>
      <p className="detalhe-descricao">{evento.descricao}</p>
      {/* template string monta a lista de classes: "detalhe-vagas" ou "detalhe-vagas esgotado" */}
      <p className={`detalhe-vagas ${esgotado ? "esgotado" : ""}`}>
        {esgotado
           ? "Vagas esgotadas"
           : `${evento.vagasRestantes} de ${evento.vagas} vagas disponíveis`}
      </p>
      <p>
        <Link href="/" className="botao-voltar">
           ← Voltar para a lista
        </Link>
      </p>
    </article>
    );
}
