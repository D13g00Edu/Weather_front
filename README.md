# WeatherVibe 🌍

WeatherVibe es una aplicación de clima premium construida con **Next.js**. Ofrece una experiencia visual dinámica donde el diseño de la aplicación reacciona en tiempo real a la percepción térmica del lugar buscado.

## Características Principales

- 🌤️ **Diseño Dinámico**: Los temas (Cálido/Frío) y las partículas ambientales cambian según la sensación térmica, la nubosidad y el momento del día.
- 🔐 **Sesiones de Usuario**: Sistema de autenticación integrado con NextAuth (Demo user: `demo` / `demo`).
- 🛡️ **Rate Limiting**: Protección de API integrada para limitar las peticiones por usuario.
- 📱 **Totalmente Responsivo**: Diseño premium optimizado para móviles, tablets y escritorio.
- ⚡ **Alto Rendimiento**: Construido con Next.js App Router para una carga instantánea.

## Tecnologías Utilizadas

- **Core**: Next.js 16+
- **Estilos**: Vanilla CSS Modules (Glassmorphism UI)
- **Autenticación**: NextAuth.js
- **API**: WeatherAPI.com
- **Rate Limiting**: LRU Cache en memoria

## Configuración Local

1. Clona el repositorio.
2. Instala las dependencias: `npm install`.
3. Crea un archivo `.env.local` con las siguientes claves:
   ```env
   WEATHER_API_KEY=tu_clave_aqui
   NEXTAUTH_SECRET=tu_secreto_aqui
   ```
4. Inicia el servidor de desarrollo: `npm run dev`.

---
*Powered by WeatherAPI*
