import { fileURLToPath } from "node:url";

export default {
  turbopack: { root: fileURLToPath(new URL(".", import.meta.url)) },
  devIndicators: false,
  trailingSlash: true,
  async redirects() {
    return [{ source: "/contact-us/", destination: "/contact/", permanent: true }];
  },
};
