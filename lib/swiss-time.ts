/**
 * Convertit une date (et une heure) suisse en timestamp (millisecondes).
 * Gère automatiquement l'heure d'hiver (+01:00) et d'été (+02:00).
 *
 * swissTime("2026-12-05")          → 5 décembre 2026 à 00:00, heure suisse
 * swissTime("2027-03-01", "12:00") → 1er mars 2027 à 12:00, heure suisse
 */
export function swissTime(date: string, time = "00:00"): number {
  const [y, m, d] = date.split("-").map(Number);
  const [hh, mm] = time.split(":").map(Number);
  const asUtc = Date.UTC(y, m - 1, d, hh, mm);

  // Décalage horaire de la Suisse ce jour-là, ex. "GMT+01:00"
  const offset =
    new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Zurich", timeZoneName: "longOffset" })
      .formatToParts(new Date(asUtc))
      .find((p) => p.type === "timeZoneName")?.value ?? "GMT+01:00";
  const match = offset.match(/([+-])(\d{2}):(\d{2})/);
  const minutes = match
    ? (match[1] === "-" ? -1 : 1) * (Number(match[2]) * 60 + Number(match[3]))
    : 60;

  return asUtc - minutes * 60_000;
}

/** Accepte "AAAA-MM-JJ" ou "AAAA-MM-JJTHH:MM" (heure suisse). */
export function parseSwissDateTime(value: string): number {
  const [date, time] = value.split("T");
  return swissTime(date, time);
}
