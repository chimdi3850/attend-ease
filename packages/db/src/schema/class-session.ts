import { sql } from "drizzle-orm";
import {
	check,
	index,
	integer,
	real,
	sqliteTable,
	text,
} from "drizzle-orm/sqlite-core";

import { user } from "./auth";
import { course } from "./course";
import { createdAt, pk, updatedAt } from "./shared";

export const CLASS_SESSION_STATUSES = ["scheduled", "live", "ended"] as const;
export type ClassSessionStatus = (typeof CLASS_SESSION_STATUSES)[number];

/**
 * A single class meeting (not the recurring course).
 *
 * - `publicCode` is the short slug used in the shareable link.
 * - The anchor location is captured when the lecturer goes live, not at creation.
 * - The policy columns (qrTtlSeconds, qrMaxUses, qrGraceSeconds, radiusM,
 *   maxAccuracyM) are a snapshot of the resolved attendance policy, written by
 *   the server at go-live. They are never accepted from the client.
 */
export const classSession = sqliteTable(
	"class_session",
	{
		id: pk(),
		publicCode: text("public_code").notNull().unique(),
		lecturerId: text("lecturer_id")
			.notNull()
			.references(() => user.id, { onDelete: "restrict" }),
		courseId: text("course_id")
			.notNull()
			.references(() => course.id, { onDelete: "restrict" }),
		startsAt: integer("starts_at", { mode: "timestamp_ms" }).notNull(),
		endsAt: integer("ends_at", { mode: "timestamp_ms" }).notNull(),
		status: text("status", { enum: CLASS_SESSION_STATUSES })
			.notNull()
			.default("scheduled"),
		startedAt: integer("started_at", { mode: "timestamp_ms" }),
		endedAt: integer("ended_at", { mode: "timestamp_ms" }),

		anchorLat: real("anchor_lat"),
		anchorLng: real("anchor_lng"),
		anchorAccuracyM: real("anchor_accuracy_m"),

		qrTtlSeconds: integer("qr_ttl_seconds"),
		qrMaxUses: integer("qr_max_uses"),
		qrGraceSeconds: integer("qr_grace_seconds"),
		radiusM: integer("radius_m"),
		maxAccuracyM: integer("max_accuracy_m"),

		createdAt: createdAt(),
		updatedAt: updatedAt(),
	},
	(table) => [
		index("class_session_lecturer_starts_idx").on(
			table.lecturerId,
			table.startsAt
		),
		index("class_session_course_idx").on(table.courseId),
		check("class_session_window_ck", sql`${table.endsAt} > ${table.startsAt}`),
	]
);
