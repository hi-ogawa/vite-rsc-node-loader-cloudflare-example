# React Router RSC + Cloudflare Workers

https://react-router-rsc-node-loader.hiro18181.workers.dev

React Router RSC framework mode example with Cloudflare Bindings from `import { env } from "cloudflare:workers"` using [`@hiogawa/node-loader-cloudflare`](https://github.com/hi-ogawa/vite-plugins/tree/main/packages/node-loader-cloudflare).

## Config

```ts
import { defineConfig } from "vite";
import rsc from "@vitejs/plugin-rsc";
import nodeLoaderCloudflare from "@hiogawa/node-loader-cloudflare/vite";

export default defineConfig({
  plugins: [
    // ...
    rsc(),
    nodeLoaderCloudflare({
      environments: ["rsc"],
    }),
  ],
});
```

## Development

```bash
# Development
pnpm dev

# Build and preview locally
pnpm build
pnpm preview

# Create remote bindings
pnpm exec wrangler kv namespace create vite-rsc-node-loader-cloudflare-kv --binding KV

# Deploy to Cloudflare Workers
pnpm release
```

## Notes

- This example uses "canary" React to fix https://github.com/facebook/react/issues/34751
