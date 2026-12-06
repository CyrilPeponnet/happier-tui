import assert from "node:assert/strict";
import { test } from "node:test";
import { levelBars, modeMark } from "../src/ui/footer.js";

const plain = (s: string | null) => (s ?? "").replace(/\x1b\[[0-9;]*m/g, "");

test("permission modes show as a mark and a word, the default as nothing", () => {
	assert.equal(modeMark("default"), "");
	assert.equal(plain(modeMark("bypassPermissions")), "▸▸ yolo");
	assert.equal(plain(modeMark("yolo")), "▸▸ yolo");
	assert.equal(plain(modeMark("plan")), "‖ plan");
	assert.equal(plain(modeMark("acceptEdits")), "▸ edits");
	assert.equal(plain(modeMark("read-only")), "◌ read-only");
	assert.equal(plain(modeMark("something-new")), "something-new");
});

test("thinking levels show as one cell per level, filled up to the current one", () => {
	const claude = ["low", "medium", "high", "xhigh", "max"];
	assert.equal(plain(levelBars(claude, "high")), "▰▰▰▱▱");
	assert.equal(plain(levelBars(claude, "max")), "▰▰▰▰▰");
	// "off" fills no cell, rather than having one of its own.
	assert.equal(plain(levelBars(["off", "low", "medium", "high"], "off")), "▱▱▱");
	// A level not on the scale cannot be drawn.
	assert.equal(levelBars(claude, "turbo"), null);
	assert.equal(levelBars(["only"], "only"), null);
});
