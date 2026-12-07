/** @type {import('next').NextConfig} */
const nextConfig = {
   /* config options here */
   cacheComponents: true,
   partialPrefetching: true,
   // NOVO (Aula 13): mostra no terminal do Next cada fetch feito no servidor
   logging: {
      fetches: { fullUrl: true },
   },
};

export default nextConfig;
