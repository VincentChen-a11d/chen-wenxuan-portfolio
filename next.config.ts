import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 输出纯静态文件，适用于 Cloudflare Pages、GitHub Pages 等静态托管平台。
  output: "export",
  trailingSlash: true,
  images: {
    // 静态导出没有 Next.js 图片优化服务器，使用已经压缩好的本地图片。
    unoptimized: true,
  },
};

export default nextConfig;
