import type { RouterClient } from "@orpc/server";
import { adminRouter } from "./admin";
import { userRouter } from "./user";

export const appRouter = {
	user: userRouter,
	admin: adminRouter,
};
export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
