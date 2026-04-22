import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata = {
  title: "WeatherVibe – Clima Dinámico en Tiempo Real",
  description:
    "Descubre el clima con una experiencia visual única. Los colores de la app cambian según la sensación térmica real. Rápido, preciso y moderno.",
  keywords: ["clima", "weather", "nextjs", "dinámico", "pronóstico"],
  authors: [{ name: "WeatherVibe Team" }],
  openGraph: {
    title: "WeatherVibe – Tu Clima, Tu Estilo",
    description: "Consulta el clima con una interfaz dinámica que reacciona a la temperatura.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
