// src/components/Menu.jsx — o menu de navegação (Etapa 1: sem destaque)
import Link from "next/link";

export default function Menu() {
  return (
     <nav className="app-nav">
       {/* Link do Next: navega sem recarregar a página, como o Link do react-router */}
       <Link href="/">Eventos</Link>
       <Link href="/sobre">Sobre</Link>
     </nav>
  );
}
