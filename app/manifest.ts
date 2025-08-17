export default function manifest() {
  return {
    name: "Hologram Portfolio",
    short_name: "Hologram",
    description: "Designing intelligent systems with a sci‑fi touch.",
    theme_color: "#0b1026",
    background_color: "#050a1a",
    display: "standalone",
    start_url: "/",
    icons: [
      { src: "/icons/icon-192.svg", sizes: "192x192", type: "image/svg+xml" },
      { src: "/icons/icon-512.svg", sizes: "512x512", type: "image/svg+xml" },
    ],
  } as const;
}
