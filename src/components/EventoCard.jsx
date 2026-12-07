// src/components/EventoCard.jsx — o cartão de UM evento (veio do portal React)
// Sem hooks e sem eventos: funciona como Server OU Client Component
import Link from "next/link"; // ALTERADO (Aula 13): o Link agora é do Next

export default function EventoCard({ id, titulo, tipo, data, local, vagas }) {
  return (
     <article className="evento-card">
       <span className="evento-tipo">{tipo}</span>
       <h3>{titulo}</h3>
       <p className="evento-info">
         {data} — {local}
       </p>
       <p className="evento-vagas">{vagas} vagas</p>
       {/* href no lugar do to: a única diferença para o Link do react-router */}
       <Link href={`/eventos/${id}`} className="evento-link">
         Ver detalhes
       </Link>
     </article>
  );
}
