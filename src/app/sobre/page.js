// src/app/sobre/page.js — a pasta "sobre" vira a rota /sobre

// NOVO (Etapa 3): pelo template do layout, a aba mostra "Sobre | UBM Eventos"
export const metadata = { title: "Sobre" };
export default function Sobre() {
  return (
     <section className="sobre">
       <h2 className="titulo-pagina">Sobre o UBM Eventos</h2>
       <p>
         O UBM Eventos reúne os eventos acadêmicos do Centro Universitário de
         Barra Mansa: congressos, workshops, palestras, minicursos e feiras.
       </p>
       <p>
         Projeto integrador da disciplina Laboratório de Programação Front End,
         do curso de Engenharia de Software.
       </p>
     </section>
  );
}
