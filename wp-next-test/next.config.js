// next.config.js - ES Module version
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Set the correct project root
  turbopack: {
    root: path.resolve(__dirname),
  },
  // Ensure webpack resolves paths correctly
  webpack: (config) => {
    config.resolve.modules.push(__dirname);
    return config;
  },
};

export default nextConfig;
