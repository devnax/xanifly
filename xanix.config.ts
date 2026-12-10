
import react from "xanix/react";
import type { XanixConfig } from "xanix";
const config: XanixConfig = {
  adapters: [react()],
  apps: [
    { dir: "apps" },
    { dir: "layout" },
  ],
  cache: {
    storage: { name: "memory" },
  },
};

export default config;
