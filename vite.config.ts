import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Bundle ber-hash masuk ke /static supaya bisa di-cache immutable.
// Folder assets/ (gambar pratinjau) disalin ke dist/assets saat build, lihat script "build".
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: { assetsDir: "static" },
});
