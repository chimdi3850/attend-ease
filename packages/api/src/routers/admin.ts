import {z} from "zod";
import { adminProcedure } from "../index";

export const adminRouter = {
    createUniversity: adminProcedure.input(z.object({})).handler(async ({context, input}) => {})
}