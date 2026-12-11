/**
 * La page admin peut enregistrer un champ vide sous forme de "" ou de null.
 * On les retire (ainsi que les objets devenus vides, ex. un organisateur sans nom)
 * pour que le site se comporte comme si le champ n'avait jamais été rempli.
 */
export function cleanContent<T>(value: T): T {
  if (Array.isArray(value)) return value.map(cleanContent) as T;
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, v] of Object.entries(value)) {
      const cleaned = cleanContent(v);
      if (cleaned === null || cleaned === undefined || cleaned === "") continue;
      if (typeof cleaned === "object" && !Array.isArray(cleaned) && Object.keys(cleaned).length === 0) continue;
      out[key] = cleaned;
    }
    return out as T;
  }
  return value;
}
