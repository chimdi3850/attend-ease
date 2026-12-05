import {
	index,
	integer,
	sqliteTable,
	text,
	uniqueIndex,
} from "drizzle-orm/sqlite-core";

import { user } from "./auth";
import { department, faculty, university } from "./organisation";
import { createdAt, pk, updatedAt } from "./shared";

export const PROFILE_KINDS = ["lecturer", "student"] as const;
export type ProfileKind = (typeof PROFILE_KINDS)[number];

/**
 * One row per user, created at /welcome.
 * `identifier` is the staff ID (lecturer) or matric/reg number (student).
 * universityId / facultyId / departmentId are kept together on purpose
 * (cheap filtering + the identity uniqueness below); the API must make sure
 * they are consistent with each other.
 */
export const profile = sqliteTable(
	"profile",
	{
		id: pk(),
		userId: text("user_id")
			.notNull()
			.unique()
			.references(() => user.id, { onDelete: "cascade" }),
		kind: text("kind", { enum: PROFILE_KINDS }).notNull(),
		universityId: text("university_id")
			.notNull()
			.references(() => university.id, { onDelete: "restrict" }),
		facultyId: text("faculty_id")
			.notNull()
			.references(() => faculty.id, { onDelete: "restrict" }),
		departmentId: text("department_id")
			.notNull()
			.references(() => department.id, { onDelete: "restrict" }),
		identifier: text("identifier").notNull(),
		/** Set by an admin once the identity is verified (admin flow comes later). */
		verifiedAt: integer("verified_at", { mode: "timestamp_ms" }),
		createdAt: createdAt(),
		updatedAt: updatedAt(),
	},
	(table) => [
		uniqueIndex("profile_identity_uq").on(
			table.universityId,
			table.kind,
			table.identifier
		),
		index("profile_department_idx").on(table.departmentId),
	]
);
