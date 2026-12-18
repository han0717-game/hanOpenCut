import type { NextConfig } from "next";

// 輸出為純靜態網站（next build → out/），可直接放上 GitHub Pages。
// NEXT_PUBLIC_BASE_PATH 為網址前綴，例如 "/hanOpenCut"；部署在網域根目錄時不設定。
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
	output: "export",
	basePath: basePath || undefined,
	images: {
		unoptimized: true,
	},
	compiler: {
		removeConsole: process.env.NODE_ENV === "production",
	},
	reactStrictMode: true,
};

export default nextConfig;
