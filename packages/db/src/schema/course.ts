import { index, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

import { user } from "./auth";
import { department, university } from "./organisation";
import { createdAt, pk } from "./shared";

/**
 * Course catalogue, searched by code and/or title when a lecturer creates a class.
 * departmentId is nullable because general/cross-department courses exist.
 * Normalise `code` (trim, uppercase, single space) in the API before writing.
 */
export const course = sqliteTable(
	"course",
	{
		id: pk(),
		universityId: text("university_id")
			.notNull()
			.references(() => university.id, { onDelete: "cascade" }),
		departmentId: text("department_id").references(() => department.id, {
			onDelete: "set null",
		}),
		code: text("code").notNull(),
		title: text("title").notNull(),
		createdBy: text("created_by").references(() => user.id, {
			onDelete: "set null",
		}),
		createdAt: createdAt(),
	},
	(table) => [
		uniqueIndex("course_university_code_uq").on(table.universityId, table.code),
		index("course_department_idx").on(table.departmentId),
	]
);
