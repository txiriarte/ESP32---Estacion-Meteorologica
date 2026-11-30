// Expo sustituye estas referencias durante el bundle de desarrollo y EAS Build.
// EXPO_PUBLIC_* se incluye en la app y no debe contener credenciales privilegiadas.
export const DB_URL = process.env.EXPO_PUBLIC_DB_URL ?? '';
export const FIREBASE_SECRET = process.env.EXPO_PUBLIC_FIREBASE_SECRET ?? '';
export const AEMET_API_KEY = process.env.EXPO_PUBLIC_AEMET_API_KEY ?? '';
export const GRAFANA_URL = process.env.EXPO_PUBLIC_GRAFANA_URL ?? '';
