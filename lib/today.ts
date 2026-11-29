import { cacheLife } from "next/cache";

// Avec `cacheComponents`, `new Date()` est interdit pendant le pré-rendu.
// On met donc la date du jour en cache, rafraîchie chaque jour.
export async function getToday() {
  "use cache";
  cacheLife("days");
  return new Date().toISOString().slice(0, 10);
}
