import type { APIRoute } from "astro";
import wedding from "../data/wedding.json";
import { url } from "../lib/url";

export const GET: APIRoute = () =>
  Response.json({
    id: url("/"),
    name: wedding.names + " · Wedding Day",
    short_name: wedding.names,
    start_url: url("/"),
    scope: url("/"),
    display: "standalone",
    theme_color: "#f4f7f2",
    background_color: "#f4f7f2",
    icons: [192, 512].map((size) => ({
      src: url(`/assets/app-icon-${size}.png`),
      sizes: `${size}x${size}`,
      type: "image/png",
      purpose: "any maskable",
    })),
    shortcuts: [
      { name: "Schedule", url: url("/schedule/") },
      { name: "Seating", url: url("/seating/") },
    ],
  }, {
    headers: { "Content-Type": "application/manifest+json" },
  });
