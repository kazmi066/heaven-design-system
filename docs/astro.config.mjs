import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  server: { port: 4330 },
  devToolbar: { enabled: false },
  vite: {
    server: { fs: { allow: [".."] } },
  },
});
