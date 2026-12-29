import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Дає відкривати dev-сервер за адресою 127.0.0.1, а не лише localhost. */
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  /* Кейси читаються з файлів: беремо їх і в серверну збірку, щоб сторінка могла оновити кеш на сайті. */
  outputFileTracingIncludes: { "/": ["./content/**/*"], "/work": ["./content/**/*"], "/work/*": ["./content/**/*"] },
  partialPrefetching: true,
  /* Storybook збирається в public/storybook: коротка адреса /storybook веде на його сторінку. */
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
