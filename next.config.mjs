/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  experimental: {
    // Always load fresh data when moving between tabs. A longer cache made lists show old data
    // after saving (Next 14 doesn't reliably clear it after a save that redirects).
    // loading.tsx still gives instant feedback.
    staleTimes: { dynamic: 0 },
    // Room for CSV imports (the import itself allows 4 MB).
    serverActions: { bodySizeLimit: "5mb" },
  },
};
export default nextConfig;
