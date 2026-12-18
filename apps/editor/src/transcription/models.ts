import type {
	TranscriptionModel,
	TranscriptionModelId,
} from "./types";

export const TRANSCRIPTION_MODELS: TranscriptionModel[] = [
	{
		id: "whisper-tiny",
		name: "極小",
		huggingFaceId: "onnx-community/whisper-tiny",
		description: "速度最快，準確度較低",
	},
	{
		id: "whisper-small",
		name: "小型",
		huggingFaceId: "onnx-community/whisper-small",
		description: "速度與準確度兼顧",
	},
	{
		id: "whisper-medium",
		name: "中型",
		huggingFaceId: "onnx-community/whisper-medium",
		description: "準確度較高，速度較慢",
	},
	{
		id: "whisper-large-v3-turbo",
		name: "Large v3 Turbo",
		huggingFaceId: "onnx-community/whisper-large-v3-turbo",
		description: "準確度最佳，需要 WebGPU 才能順暢執行",
	},
];

export const DEFAULT_TRANSCRIPTION_MODEL: TranscriptionModelId =
	"whisper-small";
