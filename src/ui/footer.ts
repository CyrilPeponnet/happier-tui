import { c } from "./theme.js";

/**
 * The permission mode as a mark and a word, or nothing for the default. The marks are plain
 * text glyphs: ⏵⏵ and ⏸, as Claude Code uses them, draw as wide emoji in some fonts.
 */
export function modeMark(mode: string): string {
	switch (mode) {
		case "default":
			return "";
		case "read-only":
		case "read_only":
			return c.dim("◌ read-only");
		case "plan":
			return c.accent("‖ plan");
		case "acceptEdits":
		case "safe-yolo":
			return c.dim("▸ edits");
		case "auto":
			return c.dim("▸ auto");
		case "yolo":
		case "bypassPermissions":
			return c.err("▸▸ yolo");
		default:
			return c.dim(mode);
	}
}

const OFF = /^(off|none|disabled)$/i;

/**
 * A thinking level as a row of cells, one per level the model has, filled up to the current one:
 * `▰▰▰▱▱`, amber at the top level. Null when the current level is not among them.
 */
export function levelBars(levels: string[], current: string): string | null {
	const scale = levels.filter((l) => !OFF.test(l));
	const at = OFF.test(current) ? -1 : scale.indexOf(current);
	if (scale.length < 2 || (at < 0 && !OFF.test(current))) return null;
	const top = at === scale.length - 1;
	return scale
		.map((_, i) => (i <= at ? (top ? c.warn("▰") : c.accent("▰")) : c.faint("▱")))
		.join("");
}
