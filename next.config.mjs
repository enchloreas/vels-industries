import { createRequire } from "node:module";

// Node v24 on Windows throws a bogus EISDIR from fs.readlink on regular files,
// which breaks Next's dependency tracer. Normalise it before the build runs.
createRequire(import.meta.url)("./patch-readlink.cjs");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
