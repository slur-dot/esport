/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  webpack: (config) => {
    // Avoid Webpack WasmHash on some Node/OS combos (e.g., Node 22 on Windows)
    // Fallback to a crypto hash function that doesn't use WASM
    config.output.hashFunction = 'sha256'
    return config
  },
}

export default nextConfig
