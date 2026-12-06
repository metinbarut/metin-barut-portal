const nextConfig = {
  eslint: { ignoreDuringBuilds: true },
  async rewrites() {
    const origin = process.env.GAME_ORIGIN;
    return origin ? [{ source: "/game/:path*", destination: `${origin}/game/:path*` }] : [];
  },
};
export default nextConfig;
