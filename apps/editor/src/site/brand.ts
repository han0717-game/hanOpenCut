import { withBasePath } from "@/utils/base-path";

export const SITE_URL =
	process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const SITE_INFO = {
	title: "OpenCut 影片編輯器",
	description: "簡單又強大的影片編輯器，直接在瀏覽器中使用，影片不會離開你的裝置。",
	url: SITE_URL,
	favicon: withBasePath("/favicon.ico"),
};

export const DEFAULT_LOGO_URL = withBasePath("/logos/opencut/svg/logo.svg");
