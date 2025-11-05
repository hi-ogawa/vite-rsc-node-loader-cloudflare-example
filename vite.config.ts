import { unstable_reactRouterRSC as reactRouterRSC } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import rsc from "@vitejs/plugin-rsc";
import { defineConfig, type Plugin } from "vite";
import devtoolsJson from "vite-plugin-devtools-json";
import tsconfigPaths from "vite-tsconfig-paths";
import nodeLoaderCloudalre from "@hiogawa/node-loader-cloudflare/vite";

export default defineConfig({
  plugins: [
    tailwindcss(),
    tsconfigPaths(),
    reactRouterRSC(),
    rsc(),
    devtoolsJson(),
    nodeLoaderCloudalre({
      environments: ["rsc"],
    }),
    buildCloudflareEntryPlugin(),
  ],
  optimizeDeps: {
    include: ["react-router", "react-router/dom"],
  },
  environments: {
    rsc: {
      keepProcessEnv: false,
    },
    ssr: {
      keepProcessEnv: false,
    },
  },
});

function buildCloudflareEntryPlugin(): Plugin {
  return {
    name: "build-cloudflare-entry",
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "cloudflare.js",
        source: `\
import * as build from './index.js';
export default { fetch: build.default };
`,
      });
    },
  };
}
