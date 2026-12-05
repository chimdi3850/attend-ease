import { sql } from "drizzle-orm";
import {
	check,
	index,
	integer,
	real,
	sqliteTable,
	text,
	uniqueIndex,
} from "drizzle-orm/sqlite-core";

import { user } from "./auth";
import { classSession } from "./class-session";
import { nowMs, pk } from "./shared";

/**
 * Short-lived, limited-use QR token for a live class session.
 * Valid while: now < expiresAt + grace, and useCount < maxUses.
 * Claim it atomically:
 *   UPDATE qr_token SET use_count = use_count + 1
 *   WHERE id = ? AND use_count < max_uses AND expires_at + grace > now
 * and check the affected row count. The CHECK below is a safety net.
 */
export const qrToken = sqliteTable(
	"qr_token",
	{
		id: pk(),
		sessionId: text("session_id")
			.notNull()
			.references(() => classSession.id, { onDelete: "cascade" }),
		token: text("token").notNull().unique(),
		issuedAt: integer("issued_at", { mode: "timestamp_ms" })
			.default(nowMs)
			.notNull(),
		expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
		maxUses: integer("max_uses").notNull(),
		useCount: integer("use_count").notNull().default(0),
	},
	(table) => [
		index("qr_token_session_expires_idx").on(table.sessionId, table.expiresAt),
		check(
			"qr_token_use_count_ck",
			sql`${table.useCount} >= 0 AND ${table.useCount} <= ${table.maxUses}`
		),
	]
);

export const ATTENDANCE_STATUSES = ["pending", "confirmed", "expired"] as const;
export type AttendanceStatus = (typeof ATTENDANCE_STATUSES)[number];

export const AFFILIATIONS = [
	"same_department",
	"same_faculty",
	"same_university",
	"external",
] as const;
export type Affiliation = (typeof AFFILIATIONS)[number];

/**
 * A student's check-in for a class session.
 *
 * Created at scan time, after the location and QR claim succeed:
 * - existing member: studentId is set and status can be `confirmed` straight away;
 * - not yet a member: studentId is NULL and status is `pending`; the
 *   `claimSecret` (kept in a cookie) lets the student finish signup, then the
 *   row is attached to them and confirmed. Stale pending rows are `expired`.
 *
 * SQLite treats NULLs as distinct, so many pending rows (studentId NULL) are
 * allowed per session while a confirmed student can only appear once.
 *
 * `affiliation` is a snapshot computed when the student is known (it needs
 * their profile), so it is NULL while pending.
 */
export const attendance = sqliteTable(
	"attendance",
	{
		id: pk(),
		sessionId: text("session_id")
			.notNull()
			.references(() => classSession.id, { onDelete: "cascade" }),
		studentId: text("student_id").references(() => user.id, {
			onDelete: "cascade",
		}),
		qrTokenId: text("qr_token_id").references(() => qrToken.id, {
			onDelete: "set null",
		}),
		status: text("status", { enum: ATTENDANCE_STATUSES })
			.notNull()
			.default("pending"),
		claimSecret: text("claim_secret").notNull().unique(),
		checkedInAt: integer("checked_in_at", { mode: "timestamp_ms" })
			.default(nowMs)
			.notNull(),
		confirmedAt: integer("confirmed_at", { mode: "timestamp_ms" }),

		distanceM: real("distance_m"),
		accuracyM: real("accuracy_m"),
		/** Raw coordinates are optional; drop these two if you only want to keep distance. */
		lat: real("lat"),
		lng: real("lng"),

		affiliation: text("affiliation", { enum: AFFILIATIONS }),
	},
	(table) => [
		uniqueIndex("attendance_session_student_uq").on(
			table.sessionId,
			table.studentId
		),
		index("attendance_session_status_idx").on(table.sessionId, table.status),
		index("attendance_student_idx").on(table.studentId),
	]
);
