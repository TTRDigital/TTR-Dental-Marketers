import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Third parties on this site: the YouTube testimonial (privacy-enhanced
// embed) and the GoHighLevel booking calendar. Add domains here if you add tags.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://link.msgsndr.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src 'self' https://www.youtube-nocookie.com https://api.leadconnectorhq.com https://link.msgsndr.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "Content-Security-Policy", value: csp },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Temporary forward: every page goes to the dental page of the main website.
  // Remove this block to bring the site back. The Google verification file and
  // the build's own files under /_next stay reachable.
  async redirects() {
    return [
      {
        source: "/:path((?!_next/|google2a5f5160521b4915\\.html).*)",
        destination: "https://www.ttrdigitalmarketing.com/dental-marketing",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
