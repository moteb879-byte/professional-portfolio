import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
if (basePath && !/^\/[a-zA-Z0-9_-][a-zA-Z0-9_.-]*$/.test(basePath)) {
  throw new Error(
    "Set NEXT_PUBLIC_BASE_PATH to a single repository path such as /portfolio, or leave it empty.",
  );
}
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  devIndicators: false,
};
export default config;
