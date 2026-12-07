// src/app/layout.js — o layout RAIZ: a moldura de TODAS as páginas
// Faz o papel do index.html + Layout.jsx do portal React
import Cabecalho from "@/components/Cabecalho"; // @ = a pasta src (jsconfig.json)
import Menu from "@/components/Menu";
import "./globals.css"; // o CSS global, importado UMA vez, aqui

// metadata: o Next escreve o <title> e a <meta description> no <head>
export const metadata = {
   title: "UBM Eventos",
   description: "Portal de eventos acadêmicos do Centro Universitário de Barra Mansa",
};

// children = a página da rota atual (o papel do <Outlet /> do react-router)
export default function RootLayout({ children }) {
  return (
     <html lang="pt-BR">
       <body>
         <Cabecalho />
         <Menu />
         <main className="pagina">{children}</main>
       </body>
     </html>
  );
}
