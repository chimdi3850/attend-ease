import {
	createDepartment,
	createFaculty,
	createUniversity,
} from "@attend-ease/db/queries/others";
import { ORPCError } from "@orpc/server";
import { z } from "zod";
import { adminProcedure } from "../index";

export const adminRouter = {
	createUniversity: adminProcedure
		.input(
			z.object({
				name: z.string(),
				shortName: z.string().optional(),
			})
		)
		.handler(async ({ context, input }) => {
			const { success } = await createUniversity(context.db, input);
			if (!success) {
				throw new ORPCError("INTERNAL_SERVER_ERROR", {
					message: "Failed to create university",
				});
			}
			return { success };
		}),
	createFaculty: adminProcedure
		.input(
			z.object({
				universityId: z.string(),
				name: z.string(),
			})
		)
		.handler(async ({ context, input }) => {
			const { success } = await createFaculty(context.db, input);
			if (!success) {
				throw new ORPCError("INTERNAL_SERVER_ERROR", {
					message: "Failed to create faculty",
				});
			}
			return { success };
		}),
	createDepartment: adminProcedure
		.input(
			z.object({
				facultyId: z.string(),
				name: z.string(),
			})
		)
		.handler(async ({ context, input }) => {
			const { success } = await createDepartment(context.db, input);
			if (!success) {
				throw new ORPCError("INTERNAL_SERVER_ERROR", {
					message: "Failed to create department",
				});
			}
			return { success };
		}),
};
