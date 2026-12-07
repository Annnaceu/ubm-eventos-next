// src/app/not-found.js — a página de "não encontrado" (era o NaoEncontrado.jsx)
// Aparece para qualquer URL sem pasta correspondente e quando uma página chama
notFound()
import Link from "next/link";

export default function NaoEncontrado() {
  return (
     <section className="aviso">
       <h2>Página não encontrada</h2>
       <p>O endereço digitado não corresponde a nenhuma página do portal.</p>
       <Link href="/" className="botao-voltar">
         Voltar para a lista de eventos
       </Link>
     </section>
  );
}
