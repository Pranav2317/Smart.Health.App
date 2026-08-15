/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Keep tesseract.js as an external server-side package so that the worker
  // thread can resolve its own file paths from node_modules at runtime.
  // Without this, Next.js would bundle it and break the worker path resolution.
  // NOTE: In Next.js 14, this key lives under "experimental". It moves to the
  // top level as "serverExternalPackages" in Next.js 15.
  experimental: {
    serverComponentsExternalPackages: ["tesseract.js", "tesseract.js-core"],
    outputFileTracingIncludes: {
      "/api/**/*": ["./node_modules/tesseract.js-core/**/*", "./node_modules/tesseract.js/**/*"],
    },
  },
};

export default nextConfig;