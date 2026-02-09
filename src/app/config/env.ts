export const env = {
  MAPTILER_KEY: import.meta.env.VITE_MAPTILER_KEY as string,
  API_BASE_URL: (import.meta.env.VITE_API_BASE_URL as string) || "",
};
