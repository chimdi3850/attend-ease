import { buttonVariants } from "@attend-ease/ui/components/button";
import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuItem,
} from "@attend-ease/ui/components/sidebar";
import { Link } from "@tanstack/react-router";
import {
	BookOpenText,
	FileChartColumn,
	GraduationCap,
	UserRoundCheck,
	UserRoundStar,
	UserShield,
} from "lucide-react";

export function AppSidebar() {
	return (
		<Sidebar>
			<SidebarHeader>
				<div className="h-16" />
			</SidebarHeader>
			<SidebarContent>
				<SidebarGroup>
					<SidebarGroupLabel>Academic Hub</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>
							<SidebarMenuItem>
								<Link
									className={buttonVariants({
										variant: "ghost",
										size: "lg",
										className: "w-full",
									})}
									to="/"
								>
									<UserShield /> Admin Overview
								</Link>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<Link
									className={buttonVariants({
										variant: "ghost",
										size: "lg",
										className: "w-full",
									})}
									to="/"
								>
									<GraduationCap /> Students & Enrollment
								</Link>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<Link
									className={buttonVariants({
										variant: "ghost",
										size: "lg",
										className: "w-full",
									})}
									to="/"
								>
									<BookOpenText /> Courses & Faculty
								</Link>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
				<SidebarGroup>
					<SidebarGroupLabel> Portals & Workspaces</SidebarGroupLabel>
					<SidebarGroupContent>
						<SidebarMenu>
							<SidebarMenuItem>
								<Link
									className={buttonVariants({
										variant: "ghost",
										size: "lg",
										className: "w-full",
									})}
									to="/"
								>
									<UserRoundStar />
									Lecturer Portal
								</Link>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<Link
									className={buttonVariants({
										variant: "ghost",
										size: "lg",
										className: "w-full",
									})}
									to="/"
								>
									<UserRoundCheck /> Student Portal
								</Link>
							</SidebarMenuItem>
							<SidebarMenuItem>
								<Link
									className={buttonVariants({
										variant: "ghost",
										size: "lg",
										className: "w-full",
									})}
									to="/"
								>
									<FileChartColumn /> Report & AUdit Trail
								</Link>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>
			</SidebarContent>
		</Sidebar>
	);
}
