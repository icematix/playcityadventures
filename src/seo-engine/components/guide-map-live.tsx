"use client";

import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import type { MapPoint } from "./guide-map";

function popup(point: MapPoint): HTMLElement {
  // Built from text nodes: nothing from the guide is read as HTML.
  const box = document.createElement("div");
  const name = document.createElement("strong");
  name.textContent = point.name;
  box.append(name);
  if (point.note) {
    const note = document.createElement("p");
    note.textContent = point.note;
    note.style.margin = "4px 0 0";
    box.append(note);
  }
  return box;
}

export default function GuideMapLive({ points, routeIds, focus }: { points: MapPoint[]; routeIds: string[]; focus: string | null }) {
  const holder = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markers = useRef(new Map<string, L.Marker>());

  useEffect(() => {
    if (!holder.current) return;
    const view = L.map(holder.current, { scrollWheelZoom: false });
    map.current = view;
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(view);
    const line = routeIds.map((id) => points.find((point) => point.id === id)).filter((point) => point !== undefined);
    if (line.length > 1) L.polyline(line.map((point) => [point.lat, point.lng]), { color: "#a4553c", weight: 4, dashArray: "2 9", lineCap: "round" }).addTo(view);
    const list = markers.current;
    for (const point of points) {
      const icon = L.divIcon({
        className: "",
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        html: `<span style="display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#203d32;color:#faf9f5;border:3px solid #faf9f5;font:700 13px/1 Inter,sans-serif;box-shadow:0 4px 12px rgba(16,36,29,.35)">${Number(point.number)}</span>`,
      });
      list.set(point.id, L.marker([point.lat, point.lng], { icon, title: point.name, alt: point.name }).addTo(view).bindPopup(popup(point)));
    }
    view.fitBounds(L.latLngBounds(points.map((point) => [point.lat, point.lng] as [number, number])), { padding: [36, 36], maxZoom: 17 });
    return () => {
      view.remove();
      map.current = null;
      list.clear();
    };
  }, [points, routeIds]);

  useEffect(() => {
    const marker = focus ? markers.current.get(focus) : undefined;
    if (!marker || !map.current) return;
    map.current.setView(marker.getLatLng(), 17);
    marker.openPopup();
  }, [focus]);

  return <div ref={holder} className="absolute inset-0 z-0" />;
}
