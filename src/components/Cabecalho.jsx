// src/components/Cabecalho.jsx — a faixa azul do topo (era o Header.jsx do portal)
// Server Component: não tem estado nem eventos; vira HTML pronto no servidor
export default function Cabecalho() {
  return (
     <header className="app-header">
       <h1>UBM Eventos</h1>
       <p>Portal de eventos acadêmicos do Centro Universitário de Barra Mansa</p>
     </header>
  );
}
