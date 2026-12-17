/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  eslint: { ignoreDuringBuilds: true },
  async redirects() {
    return [
      { source: '/enterprise-stories', destination: '/customer-stories', permanent: true },
      { source: '/federal', destination: '/public-sector', permanent: true },
      { source: '/join-us', destination: '/careers', permanent: true },
      { source: '/frequently-asked-questions', destination: '/faq', permanent: true },
      { source: '/data-development', destination: '/data-annotation', permanent: true },
      { source: '/signin', destination: '/login', permanent: true },
    ];
  },
};
export default nextConfig;
