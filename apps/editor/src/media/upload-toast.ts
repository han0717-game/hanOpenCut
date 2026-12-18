import { toast } from "sonner";

export interface MediaUploadToastResult {
	uploadedCount: number;
	assetNames?: string[];
}

function getAssetLabel({ count }: { count: number }): string {
	return count === 1 ? "媒體素材" : "多個媒體素材";
}

function waitForNextPaint(): Promise<void> {
	return new Promise((resolve) => {
		requestAnimationFrame(() => {
			requestAnimationFrame(() => resolve());
		});
	});
}

export async function showMediaUploadToast<T extends MediaUploadToastResult>({
	filesCount,
	promise,
}: {
	filesCount: number;
	promise: Promise<T> | (() => Promise<T>);
}) {
	const run = typeof promise === "function" ? promise : () => promise;
	const toastPromise = toast.promise(async () => {
		await waitForNextPaint();
		return run();
	}, {
		loading: `正在上傳${getAssetLabel({ count: filesCount })}…`,
		success: ({ uploadedCount, assetNames }) => {
			if (uploadedCount === 1) {
				const assetName = assetNames?.[0];
				return assetName
					? `已上傳 ${assetName}`
					: "已上傳 1 個媒體素材";
			}

			if (uploadedCount > 1) {
				return `已上傳 ${uploadedCount} 個媒體素材`;
			}

			return "沒有上傳任何媒體素材";
		},
		error: `無法上傳${getAssetLabel({ count: filesCount })}`,
	});

	return toastPromise.unwrap();
}
