/**
 * Lógica para determinar si el ambiente se percibe como "cálido" o "frío".
 * En lugar de solo usar la temperatura, consideramos sensación térmica,
 * condiciones del cielo y si es de día o de noche.
 */
export function checkIsWarm(data) {
  if (!data) return false;
  
  const { tempC, feelsLikeC, condition, isDay } = data;
  
  // 1. Sensación térmica alta (> 24°C) es cálido sin importar lo demás
  if (feelsLikeC > 24) return true;
  
  // 2. Si es de día y está soleado/despejado, el ambiente se percibe cálido desde los 20°C
  const warmConditions = [
    "Sunny", "Clear", "Partly cloudy", 
    "Soleado", "Despejado", "Parcialmente nublado"
  ];
  if (isDay && warmConditions.includes(condition) && tempC >= 20) return true;
  
  // 3. Sensación térmica agradable (> 21°C) durante el día
  if (feelsLikeC >= 21 && isDay) return true;

  // En cualquier otro caso (noche, nublado, lluvia, frío), devolvemos false
  return false;
}
