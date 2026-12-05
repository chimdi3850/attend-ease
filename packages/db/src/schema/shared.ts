import { sql } from "drizzle-orm";
import { integer, text } from "drizzle-orm/sqlite-core";

const NOW_MS = sql`(cast(unixepoch('subsecond') * 1000 as integer))`;

export const pk = () =>
	text("id")
		.primaryKey()
		.$defaultFn(() => crypto.randomUUID());

export const createdAt = () =>
	integer("created_at", { mode: "timestamp_ms" }).default(NOW_MS).notNull();

export const updatedAt = () =>
	integer("updated_at", { mode: "timestamp_ms" })
		.default(NOW_MS)
		.$onUpdate(() => new Date())
		.notNull();

export const nowMs = NOW_MS;
