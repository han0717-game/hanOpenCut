import type { TrackType } from "@/timeline";

export const DEFAULT_TRACK_NAMES: Record<TrackType, string> = {
	video: "影片軌道",
	text: "文字軌道",
	audio: "音訊軌道",
	graphic: "圖形軌道",
	effect: "特效軌道",
} as const;
