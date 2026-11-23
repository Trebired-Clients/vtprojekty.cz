import { defineConfig } from "@trebired/code-discipline";

export default defineConfig({
    forVersion: "8.0.0",
    presets: {
      use: ["@trebired/configs/code-discipline/preset_01"],
    },
    helpers: {
      nodeProcessBoundary: {
        processBoundaryFiles: ["src/bin/dev.ts", "src/bin/frontend/build.ts"],
      },
    },
    rules: {
      bannedPatterns: {
        patterns: [
          { value: "vtprojekty.cz", allowedFiles: ["package.json"] },
          { value: "3000", allowedFiles: [".trebired/startup/config.ts"] },
        ],
      },
    },
});
