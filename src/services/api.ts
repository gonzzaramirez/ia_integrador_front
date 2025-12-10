import type { RecommendResponse, AllParkingItem } from "../types/parking";

// URL del backend desde variable de entorno
const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
  throw new Error(
    "VITE_API_URL no está definida. Por favor, configura la variable de entorno en el archivo .env"
  );
}

export interface RecommendRequest {
  lat: number;
  lon: number;
  weight_distance: number;
  weight_lugares: number;
  weight_garage: number;
  max_radius: number;
}

export async function getRecommendations(
  request: RecommendRequest
): Promise<RecommendResponse> {
  const response = await fetch(`${API_URL}/recommend`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    throw new Error("Error al obtener recomendaciones");
  }

  return response.json();
}

export async function getAllParking(): Promise<AllParkingItem[]> {
  const response = await fetch(`${API_URL}/all-parking`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    throw new Error("Error al obtener todos los estacionamientos");
  }

  return response.json();
}
