/**
 * Old site posts whose slug changed in the move (old .html name → new slug). Checked before the
 * generic `/blogs/:slug.html` rule below, which would otherwise send them to a page that doesn't exist.
 */
const RENAMED_POSTS = {
  "what-is-raci-matrix": "raci-matrix",
  "top-5-it-training-centers-in-kathmandu": "top-it-training-centers-kathmandu",
};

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
      // The old site was static .html pages; send its URLs to the new ones (308, permanent).
      {
        source: "/index.html",
        destination: "/",
        permanent: true,
      },
      {
        source: "/blogs.html",
        destination: "/blogs",
        permanent: true,
      },
      ...Object.entries(RENAMED_POSTS).flatMap(([from, to]) =>
        [`/blogs/${from}.html`, `/blogs/${from}`].map((source) => ({
          source,
          destination: `/blogs/${to}`,
          permanent: true,
        })),
      ),
      // Old coursework pages under /blogs/assignments/ weren't carried over.
      {
        source: "/blogs/assignments/:path*",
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
