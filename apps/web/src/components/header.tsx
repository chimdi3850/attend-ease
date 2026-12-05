/** biome-ignore-all assist/source/organizeImports: <explanation> */
import { Separator } from "@attend-ease/ui/components/separator";
import { SidebarTrigger } from "@attend-ease/ui/components/sidebar";
import { CalendarIcon, Bell } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@attend-ease/ui/components/tabs";
import { authClient } from "@/lib/auth-client";

export function Header() {
	const { data } = authClient.useSession();
	return (
		<header className="flex h-16 items-center gap-2 border-b bg-background px-4">
			<SidebarTrigger className="-ml-1" />
			<Separator
				className="mr-2 data-[orientation=vertical]:h-16"
				orientation="vertical"
			/>
			<div className="flex items-center justify-center">
				<div className="flex flex-row gap-4" id="left">
					<img className="size-8" src="/logo.png" />
					<div className="gap-20">
						<h3>AttendEase</h3>
						<p>Smart Attendance System</p>
					</div>
				</div>
				<div className="flex flex-row gap-20" id="center p-20">
					<CalendarIcon />
					<h4>Fall 2026/ Spring Semester</h4>
					<Tabs className="w-100" defaultValue="overview">
						<TabsList className="rounded-3xl">
							<TabsTrigger value="overview">Admin</TabsTrigger>
							<TabsTrigger value="analytics">Lecturer</TabsTrigger>
							<TabsTrigger value="reports">Students</TabsTrigger>
						</TabsList>
					</Tabs>
				</div>
				<div className="flex flex-row gap-8" id="right">
					<Bell />
					<div id="admin">
						<h4>{data?.user.name}</h4>
						<h4>{data?.user.email}</h4>
						<h4>{data?.user.image}</h4>
					</div>
				</div>
			</div>
		</header>
	);
}
