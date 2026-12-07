// src/app/page.js — a página da rota "/": um Server Component ASSÍNCRONO
// Roda no servidor do Next: busca os dados ANTES de o HTML sair
import EventoCard from "@/components/EventoCard";
import { listarEventos } from "@/servicos/eventos";

export default async function Home() {
  // sem useState, sem useEffect, sem "carregando": só esperar os dados
  const eventos = await listarEventos();

  return (
     <section>
       <h2 className="titulo-pagina">Próximos eventos</h2>
       <div className="lista-eventos">
         {eventos.map((evento) => (
           // o spread {...evento} passa id, titulo, tipo, data, local e vagas de uma vez
           <EventoCard key={evento.id} {...evento} />
         ))}
       </div>
     </section>
  );
}
