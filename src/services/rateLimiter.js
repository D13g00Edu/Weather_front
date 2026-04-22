import { LRUCache } from "lru-cache";

// Configuración del Rate Limiter en memoria
const cache = new LRUCache({
  max: 500, // Seguimiento de hasta 500 identidadores únicos
  ttl: 60 * 1000, // Reinicio cada minuto
});

const LIMIT = 5;

/**
 * Comprueba si un identificador ha excedido su límite de peticiones.
 * @param {string} identifier - El ID del usuario o su dirección IP.
 * @returns {Object} { allowed: boolean, count: number }
 */
export function checkRateLimit(identifier) {
  const current = cache.get(identifier) || 0;
  
  if (current >= LIMIT) {
    return { allowed: false, count: current };
  }
  
  cache.set(identifier, current + 1);
  return { allowed: true, count: current + 1 };
}
