import { defineRelationsPart } from "drizzle-orm";
import { attendance, qrToken } from "./attendance";
import { user } from "./auth";
import { classSession } from "./class-session";
import { course } from "./course";
import { department, faculty, university } from "./organisation";
import { attendancePolicy } from "./policy";
import { profile } from "./profile";

export const appRelations = defineRelationsPart(
	{
		user,
		university,
		faculty,
		department,
		profile,
		course,
		classSession,
		qrToken,
		attendance,
		attendancePolicy,
	},
	(r) => ({
		university: {
			faculties: r.many.faculty({
				from: r.university.id,
				to: r.faculty.universityId,
			}),
		},
		faculty: {
			university: r.one.university({
				from: r.faculty.universityId,
				to: r.university.id,
				optional: false,
			}),
			departments: r.many.department({
				from: r.faculty.id,
				to: r.department.facultyId,
			}),
		},
		department: {
			faculty: r.one.faculty({
				from: r.department.facultyId,
				to: r.faculty.id,
				optional: false,
			}),
		},
		profile: {
			user: r.one.user({
				from: r.profile.userId,
				to: r.user.id,
				optional: false,
			}),
			university: r.one.university({
				from: r.profile.universityId,
				to: r.university.id,
				optional: false,
			}),
			faculty: r.one.faculty({
				from: r.profile.facultyId,
				to: r.faculty.id,
				optional: false,
			}),
			department: r.one.department({
				from: r.profile.departmentId,
				to: r.department.id,
				optional: false,
			}),
		},
		course: {
			university: r.one.university({
				from: r.course.universityId,
				to: r.university.id,
				optional: false,
			}),
			department: r.one.department({
				from: r.course.departmentId,
				to: r.department.id,
			}),
			creator: r.one.user({
				from: r.course.createdBy,
				to: r.user.id,
			}),
		},
		classSession: {
			lecturer: r.one.user({
				from: r.classSession.lecturerId,
				to: r.user.id,
				optional: false,
			}),
			course: r.one.course({
				from: r.classSession.courseId,
				to: r.course.id,
				optional: false,
			}),
			qrTokens: r.many.qrToken({
				from: r.classSession.id,
				to: r.qrToken.sessionId,
			}),
			attendances: r.many.attendance({
				from: r.classSession.id,
				to: r.attendance.sessionId,
			}),
		},
		qrToken: {
			session: r.one.classSession({
				from: r.qrToken.sessionId,
				to: r.classSession.id,
				optional: false,
			}),
		},
		attendance: {
			session: r.one.classSession({
				from: r.attendance.sessionId,
				to: r.classSession.id,
				optional: false,
			}),
			student: r.one.user({
				from: r.attendance.studentId,
				to: r.user.id,
			}),
			qrToken: r.one.qrToken({
				from: r.attendance.qrTokenId,
				to: r.qrToken.id,
			}),
		},
		attendancePolicy: {
			university: r.one.university({
				from: r.attendancePolicy.universityId,
				to: r.university.id,
			}),
			updater: r.one.user({
				from: r.attendancePolicy.updatedBy,
				to: r.user.id,
			}),
		},
	})
);
