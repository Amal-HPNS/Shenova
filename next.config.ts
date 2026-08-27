import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  /**
   * Apex Auto moved from /examples/automotive to
   * /examples/automotive/dealership so /examples/automotive could
   * become the Auto & Dealerships category selector (choosing between
   * Apex Auto and Summit Auto Care). These permanent redirects keep
   * any previously-shared/bookmarked deep links into the dealership
   * demo (inventory list + individual vehicle detail pages) working
   * rather than resolving to the selector or a 404.
   */
  async redirects() {
    return [
      {
        source: "/examples/automotive/inventory",
        destination: "/examples/automotive/dealership/inventory",
        permanent: true,
      },
      {
        source: "/examples/automotive/inventory/:slug",
        destination: "/examples/automotive/dealership/inventory/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
