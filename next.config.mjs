import nextConstants from "next/constants.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["images.pexels.com"],
    formats: ['image/avif', 'image/webp'],
  },
};

export default (phase) => ({
  ...nextConfig,
  // Production builds must not overwrite a running dev server's assets.
  distDir: phase === nextConstants.PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
});
