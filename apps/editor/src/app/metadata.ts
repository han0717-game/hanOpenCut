import type { Metadata } from "next";
import { SITE_INFO, SITE_URL } from "@/site/brand";
import { withBasePath } from "@/utils/base-path";

const icon = (path: string, size?: number) =>
	size
		? { url: withBasePath(path), sizes: `${size}x${size}`, type: "image/png" }
		: { url: withBasePath(path) };

export const baseMetaData: Metadata = {
	metadataBase: new URL(SITE_URL),
	title: SITE_INFO.title,
	description: SITE_INFO.description,
	openGraph: {
		title: SITE_INFO.title,
		description: SITE_INFO.description,
		url: SITE_URL,
		siteName: SITE_INFO.title,
		locale: "zh_TW",
		type: "website",
	},
	robots: {
		index: true,
		follow: true,
	},
	icons: {
		icon: [
			icon("/favicon.ico"),
			icon("/icons/favicon-16x16.png", 16),
			icon("/icons/favicon-32x32.png", 32),
			icon("/icons/favicon-96x96.png", 96),
		],
		apple: [57, 60, 72, 76, 114, 120, 144, 152, 180].map((size) =>
			icon(`/icons/apple-icon-${size}x${size}.png`, size),
		),
		shortcut: [withBasePath("/favicon.ico")],
	},
	appleWebApp: {
		capable: true,
		title: "OpenCut",
	},
	manifest: withBasePath("/manifest.json"),
	other: {
		"msapplication-config": withBasePath("/browserconfig.xml"),
	},
};
