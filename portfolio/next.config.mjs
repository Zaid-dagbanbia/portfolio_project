/** @type {import('next').NextConfig} */
const nextConfig ={
  output: 'export',  // Enables static export (replaces next export command)
  images: {
    unoptimized: true,  // Required for static export
  },
  trailingSlash: true,  // Optional: helps with routing on static hosts
  // distDir: 'out',  // Default output directory - no need to specify
};

export default nextConfig;
