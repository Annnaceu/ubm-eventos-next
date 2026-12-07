"use client"; // a FRONTEIRA: daqui para baixo, o código também roda no navegador

// src/components/BuscaEventos.jsx — o campo de busca e a lista filtrada
// Client Component: tem estado (useState) e responde à digitação (onChange)
import { useState } from "react";
import EventoCard from "./EventoCard"; // importado por um Client: vai junto para o navegador

// eventos chega PRONTO do servidor, como prop (a Home já buscou na API)
export default function BuscaEventos({ eventos }) {
  const [busca, setBusca] = useState(""); // o texto digitado (Aula 4)

  // dado derivado: recalculado a cada renderização, sem estado próprio
  const eventosFiltrados = eventos.filter((evento) =>
     evento.titulo.toLowerCase().includes(busca.toLowerCase()),
  );

  return (
    <>
       <div className="busca">
         {/* formulário controlado: o valor vem do estado; cada tecla atualiza o estado */}
         <input
            type="search"
            placeholder="Buscar evento pelo título"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
         />
         <span className="busca-contador">
            {eventosFiltrados.length} de {eventos.length} eventos
         </span>
       </div>

           {/* ternário: escolhe entre dois pedaços da MESMA tela */}
           {eventosFiltrados.length > 0 ? (
              <div className="lista-eventos">
                {eventosFiltrados.map((evento) => (
                   <EventoCard key={evento.id} {...evento} />
                ))}
              </div>
           ) : (
              <p className="aviso">
                Nenhum evento encontrado para “{busca}”.{" "}
                <button className="busca-limpar" onClick={() => setBusca("")}>
                   Limpar busca
                </button>
              </p>
           )}
         </>
    );
}
