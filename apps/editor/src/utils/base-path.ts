/**
 * 網站的網址前綴（例如 GitHub Pages 的 "/hanOpenCut"），部署在網域根目錄時為空字串。
 * Next.js 會自動為頁面連結與 /_next 資源加上前綴，但 public/ 內的檔案路徑要自己加。
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function withBasePath(path: string): string {
	return `${BASE_PATH}${path}`;
}
