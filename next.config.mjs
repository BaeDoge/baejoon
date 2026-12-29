/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx'],
  // Export every route and metadata asset at build time. Cloudflare Workers Static Assets serves
  // the generated files directly, so visitor requests do not invoke Next.js.
  output: 'export',
  images: {
    // Static export has no Next.js image optimizer server.
    unoptimized: true,
  },
};
export default nextConfig;
