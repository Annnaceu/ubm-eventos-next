// src/app/eventos/[id]/loading.js — o "carregando" da página de detalhe
// O Next usa o loading.js MAIS PRÓXIMO da página: este vale para /eventos/1, /eventos/2...
export default function CarregandoEvento() {
  return <p className="aviso">Carregando o evento...</p>;
}
