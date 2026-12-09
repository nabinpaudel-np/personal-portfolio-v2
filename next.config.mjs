/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/blogs.html",
        destination: "/blogs",
        permanent: true,
      },
      {
        source: "/blogs/:slug.html",
        destination: "/blogs/:slug",
        permanent: true,
      },
      {
        source: "/case-studies/:slug.html",
        destination: "/case-studies/:slug",
        permanent: true,
      },
      // The text-only Webpoint case study was removed; send old links to its section on /work.
      // Temporary (307), so the URL can host a real case study later without stale browser caches.
      {
        source: "/case-studies/webpoint-solutions",
        destination: "/work#webpoint",
        permanent: false,
      },
      // The services page is off for now, so the site can focus on work, case studies and the blog.
      // Temporary (307), so /services can come back without stale browser caches.
      {
        source: "/services",
        destination: "/work",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
