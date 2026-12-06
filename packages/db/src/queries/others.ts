import type { Database } from "../index";
import { department, faculty, profile, university } from "../schema";

interface CreateProfileInput {
	departmentId: string;
	facultyId: string;
	identifier: string;
	kind: "lecturer" | "student";
	universityId: string;
	userId: string;
}

export async function createProfile(db: Database, values: CreateProfileInput) {
	return await db.insert(profile).values(values);
}

export async function getUniversities(db: Database) {
	return await db.query.university.findMany();
}

export async function getFaculties(db: Database, universityId: string) {
	return await db.query.faculty.findMany({
		where: { universityId },
	});
}

export async function getDepartments(db: Database, facultyId: string) {
	return await db.query.department.findMany({
		where: { facultyId },
	});
}

export async function createUniversity(
	db: Database,
	{ name, shortName }: { name: string; shortName?: string }
) {
	return await db.insert(university).values({ name, shortName });
}

export async function createFaculty(
	db: Database,
	{ universityId, name }: { universityId: string; name: string }
) {
	return await db.insert(faculty).values({ universityId, name });
}

export async function createDepartment(
	db: Database,
	{ facultyId, name }: { facultyId: string; name: string }
) {
	return await db.insert(department).values({ facultyId, name });
}
