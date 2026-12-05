import { sqliteTable, text, unique } from "drizzle-orm/sqlite-core";

import { createdAt, pk } from "./shared";

export const university = sqliteTable("university", {
	id: pk(),
	name: text("name").notNull().unique(),
	shortName: text("short_name").unique(),
	createdAt: createdAt(),
});

export const faculty = sqliteTable(
	"faculty",
	{
		id: pk(),
		universityId: text("university_id")
			.notNull()
			.references(() => university.id, { onDelete: "cascade" }),
		name: text("name").notNull(),
		createdAt: createdAt(),
	},
	(table) => [
		unique("faculty_university_name_uq").on(table.universityId, table.name),
	]
);

export const department = sqliteTable(
	"department",
	{
		id: pk(),
		facultyId: text("faculty_id")
			.notNull()
			.references(() => faculty.id, { onDelete: "cascade" }),
		name: text("name").notNull(),
		createdAt: createdAt(),
	},
	(table) => [
		unique("department_faculty_name_uq").on(table.facultyId, table.name),
	]
);
