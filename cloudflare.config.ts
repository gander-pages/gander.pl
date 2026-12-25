import { bindings, defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "gander-pl",
    compatibilityDate: "2026-10-08",
    entrypoint: "worker/index.js",
    workersDev: false,
    previewUrls: true,
    observability: {
      enabled: true,
      headSamplingRate: 1,
      redactQueryString: false,
      issues: { enabled: true },
      logs: { enabled: true, headSamplingRate: 1, invocationLogs: true, persist: true },
      traces: { enabled: true, headSamplingRate: 1, persist: true },
    },
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
      runWorkerFirst: ["/*", "!/_astro/*", "!/*.*"],
    },
    env: { ASSETS: bindings.assets() },
  },
});
