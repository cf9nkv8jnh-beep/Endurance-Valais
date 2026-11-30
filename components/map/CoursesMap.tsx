"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import type { CourseSummary } from "@/data/courses";

// Cadre du Valais
const VALAIS_BOUNDS: L.LatLngBoundsExpression = [
  [45.85, 6.75],
  [46.45, 8.45],
];

// Marqueur en CSS (évite les icônes par défaut de Leaflet, cassées avec les bundlers)
const pin = (past: boolean) =>
  L.divIcon({
    className: "",
    html: `<span style="display:block;width:22px;height:22px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${past ? "#71717a" : "#1c1c1c"};border:3px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.4)"></span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 22],
    popupAnchor: [0, -22],
  });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);

const popupHtml = (c: CourseSummary, detailsLabel: string) => `
  <p style="margin:0;font-size:14px;font-weight:600">${escapeHtml(c.name)}</p>
  <p style="margin:4px 0 0;font-size:12px;color:#4b5563">${escapeHtml(c.dateLabel)} · ${escapeHtml(c.place)}</p>
  ${c.provisional ? `<p style="margin:2px 0 0;font-size:11px;color:#6b7280">${escapeHtml(c.provisional)}</p>` : ""}
  <a href="${c.href}" data-internal style="display:inline-block;margin-top:8px;font-size:12px;text-transform:uppercase;color:#000">
    ${escapeHtml(detailsLabel)} →
  </a>`;

/**
 * Carte Leaflet pilotée directement (sans react-leaflet) : elle est créée au montage
 * et détruite au démontage, ce qui fonctionne avec le double montage de React
 * en développement et avec les pages gardées en mémoire par Next.
 */
export default function CoursesMap({
  courses,
  detailsLabel,
}: {
  courses: CourseSummary[];
  detailsLabel: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const map = L.map(container, { scrollWheelZoom: false, minZoom: 8 });

    // Cadrage sur les courses affichées (ou tout le Valais s'il n'y en a pas)
    if (courses.length > 0) {
      map.fitBounds(L.latLngBounds(courses.map((c) => c.coords)), { padding: [60, 60], maxZoom: 12 });
    } else {
      map.fitBounds(VALAIS_BOUNDS);
    }

    // Carte nationale suisse (swisstopo) : gratuite, sans clé API
    L.tileLayer(
      "https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.pixelkarte-farbe/default/current/3857/{z}/{x}/{y}.jpeg",
      {
        maxZoom: 18,
        attribution: '&copy; <a href="https://www.swisstopo.admin.ch/" target="_blank">swisstopo</a>',
      },
    ).addTo(map);

    for (const c of courses) {
      L.marker(c.coords, { icon: pin(c.past), title: c.name, alt: c.name })
        .bindPopup(popupHtml(c, detailsLabel))
        .addTo(map);
    }

    // Recalcule la taille si le conteneur change (ex. page ré-affichée)
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(container);

    return () => {
      observer.disconnect();
      map.remove();
    };
  }, [courses, detailsLabel]);

  // Les liens des bulles naviguent sans recharger la page
  const onClick = (e: React.MouseEvent) => {
    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-internal]");
    if (link && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      router.push(link.getAttribute("href")!);
    }
  };

  return <div ref={containerRef} onClick={onClick} className="h-full w-full" />;
}
