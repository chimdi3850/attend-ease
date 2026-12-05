import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

import { user } from "./auth";
import { university } from "./organisation";
import { pk, updatedAt } from "./shared";

/**
 * Admin-only attendance settings. Lecturers never see or set these.
 *
 * `universityId` NULL = the global default row (seeded with id 'global').
 * A row with a universityId overrides the default for that university.
 * Resolution: university row -> global row -> constants in code.
 * The server snapshots the resolved values onto class_session at go-live.
 *
 * The defaults below are starting guesses; tune them on a real class.
 */
export const attendancePolicy = sqliteTable("attendance_policy", {
	id: pk(),
	universityId: text("university_id")
		.unique()
		.references(() => university.id, { onDelete: "cascade" }),
	qrTtlSeconds: integer("qr_ttl_seconds").notNull().default(30),
	qrMaxUses: integer("qr_max_uses").notNull().default(15),
	qrGraceSeconds: integer("qr_grace_seconds").notNull().default(5),
	radiusM: integer("radius_m").notNull().default(75),
	maxAccuracyM: integer("max_accuracy_m").notNull().default(100),
	pendingClaimTtlSeconds: integer("pending_claim_ttl_seconds")
		.notNull()
		.default(600),
	/** Minutes after endsAt during which check-in is still accepted. */
	lateGraceMinutes: integer("late_grace_minutes").notNull().default(15),
	updatedBy: text("updated_by").references(() => user.id, {
		onDelete: "set null",
	}),
	updatedAt: updatedAt(),
});
