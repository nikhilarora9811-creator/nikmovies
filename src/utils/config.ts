const rawApiBaseUrl = import.meta.env.VITE_TMDB_API_BASE_URL;
const rawApiKey = import.meta.env.VITE_API_KEY;

// Normalize env values to avoid malformed request URLs from accidental spaces.
export const TMDB_API_BASE_URL: string = (rawApiBaseUrl || "https://api.themoviedb.org/3")
  .trim()
  .replace(/\/+$/, "");
export const API_KEY: string = (rawApiKey || "").trim();

export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;
export const GOOGLE_AD_SLOT=import.meta.env.VITE_GOOGLE_AD_SLOT;
export const GOOGLE_AD_CLIENT=import.meta.env.VITE_GOOGLE_AD_CLIENT

export const THROTTLE_DELAY = 150;
