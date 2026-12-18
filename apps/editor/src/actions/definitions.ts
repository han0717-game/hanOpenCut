import type { ShortcutKey } from "@/actions/keybinding";
import type {
	TActionWithArgs,
	TActionWithOptionalArgs,
} from "./types";

export type TActionCategory =
	| "playback"
	| "navigation"
	| "editing"
	| "selection"
	| "history"
	| "timeline"
	| "controls"
	| "assets";

export interface TActionBaseDefinition {
	description: string;
	category: TActionCategory;
	args?: Record<string, unknown>;
}

export interface TActionDefinition extends TActionBaseDefinition {
	defaultShortcuts?: readonly ShortcutKey[];
}

export const ACTIONS = {
	"toggle-play": {
		description: "播放／暫停",
		category: "playback",
	},
	"stop-playback": {
		description: "停止播放",
		category: "playback",
	},
	"seek-forward": {
		description: "快轉 1 秒",
		category: "playback",
		args: { seconds: "number" },
	},
	"seek-backward": {
		description: "倒轉 1 秒",
		category: "playback",
		args: { seconds: "number" },
	},
	"frame-step-forward": {
		description: "下一個影格",
		category: "navigation",
	},
	"frame-step-backward": {
		description: "上一個影格",
		category: "navigation",
	},
	"jump-forward": {
		description: "往後跳 5 秒",
		category: "navigation",
		args: { seconds: "number" },
	},
	"jump-backward": {
		description: "往前跳 5 秒",
		category: "navigation",
		args: { seconds: "number" },
	},
	"goto-start": {
		description: "跳到時間軸開頭",
		category: "navigation",
	},
	"goto-end": {
		description: "跳到時間軸結尾",
		category: "navigation",
	},
	split: {
		description: "在播放頭處分割片段",
		category: "editing",
	},
	"split-left": {
		description: "分割並移除左側",
		category: "editing",
	},
	"split-right": {
		description: "分割並移除右側",
		category: "editing",
	},
	"delete-selected": {
		description: "刪除目前選取項目",
		category: "editing",
	},
	"copy-selected": {
		description: "複製選取的片段",
		category: "editing",
	},
	"paste-copied": {
		description: "在播放頭處貼上片段",
		category: "editing",
	},
	"toggle-snapping": {
		description: "切換自動貼齊",
		category: "editing",
	},
	"toggle-ripple-editing": {
		description: "切換漣漪編輯",
		category: "editing",
	},
	"toggle-source-audio": {
		description: "分離或還原原始音訊",
		category: "editing",
	},
	"select-all": {
		description: "全選片段",
		category: "selection",
	},
	"cancel-interaction": {
		description: "取消目前操作",
		category: "controls",
	},
	"deselect-all": {
		description: "取消選取所有片段",
		category: "selection",
	},
	"duplicate-selected": {
		description: "為選取的片段建立副本",
		category: "selection",
	},
	"toggle-elements-muted-selected": {
		description: "將選取的片段靜音／取消靜音",
		category: "selection",
	},
	"toggle-elements-visibility-selected": {
		description: "顯示／隱藏選取的片段",
		category: "selection",
	},
	"toggle-bookmark": {
		description: "在播放頭處新增／移除書籤",
		category: "timeline",
	},
	undo: {
		description: "復原",
		category: "history",
	},
	redo: {
		description: "重做",
		category: "history",
	},
	"remove-media-asset": {
		description: "移除媒體素材",
		category: "assets",
		args: { projectId: "string", assetId: "string" },
	},
	"remove-media-assets": {
		description: "移除多個媒體素材",
		category: "assets",
		args: { projectId: "string", assetIds: "string[]" },
	},
} as const satisfies Record<string, TActionBaseDefinition>;

export type TAction = keyof typeof ACTIONS;

const ACTION_DEFAULT_SHORTCUTS = [
	["toggle-play", ["space", "k"]],
	["seek-forward", ["l"]],
	["seek-backward", ["j"]],
	["frame-step-forward", ["right"]],
	["frame-step-backward", ["left"]],
	["jump-forward", ["shift+right"]],
	["jump-backward", ["shift+left"]],
	["goto-start", ["home", "enter"]],
	["goto-end", ["end"]],
	["split", ["s"]],
	["split-left", ["q"]],
	["split-right", ["w"]],
	["delete-selected", ["backspace", "delete"]],
	["copy-selected", ["ctrl+c"]],
	["paste-copied", ["ctrl+v"]],
	["toggle-snapping", ["n"]],
	["select-all", ["ctrl+a"]],
	["cancel-interaction", ["escape"]],
	["duplicate-selected", ["ctrl+d"]],
	["undo", ["ctrl+z"]],
	["redo", ["ctrl+shift+z", "ctrl+y"]],
] as const satisfies ReadonlyArray<
	readonly [TActionWithOptionalArgs, readonly ShortcutKey[]]
>;

const ACTION_DEFAULT_SHORTCUTS_BY_ACTION = new Map<
	TAction,
	readonly ShortcutKey[]
>(ACTION_DEFAULT_SHORTCUTS);

export function getActionDefinition({
	action,
}: {
	action: TAction;
}): TActionDefinition {
	return {
		...ACTIONS[action],
		defaultShortcuts: ACTION_DEFAULT_SHORTCUTS_BY_ACTION.get(action),
	};
}

/** Actions whose argument is required, so they cannot be bound to a key. */
const ACTIONS_WITH_REQUIRED_ARGS: ReadonlySet<string> = new Set<
	Exclude<TActionWithArgs, TActionWithOptionalArgs>
>(["remove-media-asset", "remove-media-assets"]);

/** Runtime check for values read from storage or imported files. */
export function isActionWithOptionalArgs(
	value: unknown,
): value is TActionWithOptionalArgs {
	return (
		typeof value === "string" &&
		Object.hasOwn(ACTIONS, value) &&
		!ACTIONS_WITH_REQUIRED_ARGS.has(value)
	);
}

export function getDefaultShortcuts(): Map<
	ShortcutKey,
	TActionWithOptionalArgs
> {
	const shortcuts = new Map<ShortcutKey, TActionWithOptionalArgs>();

	for (const [action, defaultShortcuts] of ACTION_DEFAULT_SHORTCUTS) {
		for (const shortcut of defaultShortcuts) {
			shortcuts.set(shortcut, action);
		}
	}

	return shortcuts;
}
