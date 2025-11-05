# React Router RSC + Nitro

TODO: explain

```js
import { defineConfig } from "vite";
import rsc from "@vitejs/plugin-react-server";
import nodeLoaderCloudalre from "@hiogawa/node-loader-cloudflare/vite";

export default defineConfig({
  plugins: [
    ...,
    rsc(),
    nodeLoaderCloudflare({
      environments: ["rsc"],
    }),
  ],
});
```

## Notes

- This example uses "canary" react to fix https://github.com/facebook/react/issues/34751
