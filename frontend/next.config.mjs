const nextConfig = {
  output: 'export',
  reactStrictMode: false,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:8000/:path*',
      }
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*.{jpg,jpeg,png,gif,ico,bmp,webp,svg,woff2,woff,ttf,otf,eot}',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          }
        ]
      }
    ]
  }
}

export default nextConfig;
