import {
	createProfile,
	getDepartments,
	getFaculties,
	getUniversities,
} from "@attend-ease/db/queries/others";
import { ORPCError } from "@orpc/server";
import { z } from "zod";
import { protectedProcedure } from "../index";

export const userRouter = {
	welcome: protectedProcedure
		.input(
			z.object({
				universityId: z.string(),
				facultyId: z.string(),
				departmentId: z.string(),
				kind: z.enum(["lecturer", "student"]),
				identifier: z.string(),
			})
		)
		.handler(async ({ context, input }) => {
			const profile = await createProfile(context.db, {
				...input,
				userId: context.session.user.id,
			});
			if (!profile.success) {
				throw new ORPCError("INTERNAL_SERVER_ERROR", {
					message: "Failed to create profile",
				});
			}
			return { success: profile.success };
		}),
	getUniversities: protectedProcedure.handler(
		async ({ context }) => await getUniversities(context.db)
	),
	getFaculties: protectedProcedure
		.input(z.object({ universityId: z.string() }))
		.handler(
			async ({ context, input }) =>
				await getFaculties(context.db, input.universityId)
		),
	getDepartments: protectedProcedure
		.input(z.object({ facultyId: z.string() }))
		.handler(
			async ({ context, input }) =>
				await getDepartments(context.db, input.facultyId)
		),
};
