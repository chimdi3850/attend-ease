import type { RouterClient } from "@orpc/server";
import { userRouter } from "./user";
import { adminRouter } from "./admin";

export const appRouter = {
	user: userRouter,
	admin: adminRouter,
};
export type AppRouter = typeof appRouter;
export type AppRouterClient = RouterClient<typeof appRouter>;
