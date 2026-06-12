import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// const repository = process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "";
// console.log("🚀 ~ repository:", repository);
// const isPagesBuild = process.env.GITHUB_ACTIONS === "true";
// console.log("🚀 ~ isPagesBuild:", isPagesBuild);

export default defineConfig({
  plugins: [react()],
  base: "/",
});
