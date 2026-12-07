// src/app/page.js — a página da rota "/": um Server Component ASSÍNCRONO
// Roda no servidor do Next: busca os dados ANTES de o HTML sair
import BuscaEventos from "@/components/BuscaEventos"; // ALTERADO (Etapa 4)
import { listarEventos } from "@/servicos/eventos";

export default async function Home() {
  // sem useState, sem useEffect, sem "carregando": só esperar os dados
  const eventos = await listarEventos();

    return (
       <section>
         <h2 className="titulo-pagina">Próximos eventos</h2>
         {/* ALTERADO (Etapa 4): o servidor busca; o Client Component filtra */}
         <BuscaEventos eventos={eventos} />
       </section>
    );
}
