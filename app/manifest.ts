import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest { return { name: "Portfolio | Enrique Emmanuel Jaime", short_name: "Portfolio EJ", description: "Portfolio profesional de datos, software e inteligencia artificial.", start_url: "/", display: "standalone", background_color: "#070a12", theme_color: "#7c83ff", lang: "es-AR", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }] }; }
