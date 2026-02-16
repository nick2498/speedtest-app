import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "Speed Test",
        short_name: "SpeedTest",
        start_url: "/",
        display: "standalone",
        background_color: "#0f2027",
        theme_color: "#00c6ff",
        icons: [
          {
            src: "public/icon-192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "public/icon-512.png",
            sizes: "192x192",
            type: "image/png"
          }
        ]
      }
    })
  ]
});