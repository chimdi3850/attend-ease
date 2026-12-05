import type { Session } from "@attend-ease/auth";
import type { Database } from "@attend-ease/db";

export interface Context {
	db: Database;
	session: Session | null;
}
