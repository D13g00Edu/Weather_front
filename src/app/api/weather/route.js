import { getCurrentWeather } from "@/services/weatherService";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";
import { checkRateLimit } from "@/services/rateLimiter";

export async function GET(request) {
  // 1. Identificación del usuario (Sesión o IP)
  const session = await getServerSession(authOptions);
  const identifier = session?.user?.name || request.headers.get("x-forwarded-for") || "anonymous";

  // 2. Control de Rate Limiting
  const { allowed } = checkRateLimit(identifier);
  if (!allowed) {
    return Response.json(
      { error: "Has superado el límite de 5 búsquedas por minuto. Espera un momento." }, 
      { status: 429 }
    );
  }

  // 3. Procesamiento de la petición
  const { searchParams } = new URL(request.url);
  const location = searchParams.get("location");

  if (!location) {
    return Response.json({ error: "Se requiere una ubicación." }, { status: 400 });
  }

  try {
    const data = await getCurrentWeather(location);
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 400 });
  }
}
