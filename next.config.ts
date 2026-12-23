import type { NextConfig } from "next";
import { missing } from "./content/site.ts";

// Placeholders must never reach the public by accident.
if (process.env.NEXT_PUBLIC_SITE_LIVE === "true" && missing.length > 0) {
  throw new Error(
    `NEXT_PUBLIC_SITE_LIVE is true, but ${missing.length} items still need Carter. Run: npm run todo`,
  );
}

const config: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default config;
