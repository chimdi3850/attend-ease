/** biome-ignore-all lint/performance/noJsxPropsBind: <something> */

import { Button } from "@attend-ease/ui/components/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@attend-ease/ui/components/card";
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@attend-ease/ui/components/field";
import { Input } from "@attend-ease/ui/components/input";
import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
} from "@attend-ease/ui/components/input-group";
import { useForm } from "@tanstack/react-form";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { authClient } from "@/lib/auth-client";

const formSchema = z
	.object({
		name: z.string().min(1, "Name is required"),
		email: z.email("Enter a valid email address"),
		password: z.string().min(8, "Password must be at least 8 characters"),
		confirmPassword: z
			.string()
			.min(8, "Password must be at least 8 characters"),
	})
	.refine((values) => values.confirmPassword === values.password, {
		message: "Passwords don't match",
		path: ["confirmPassword"],
	});
export const Route = createFileRoute("/_auth/signup")({
	component: RouteComponent,
});

function RouteComponent() {
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const form = useForm({
		defaultValues: {
			email: "",
			password: "",
			name: "",
			confirmPassword: "",
		},
		validators: {
			onSubmit: formSchema,
		},
		onSubmit: ({ value }) => {
			toast.promise(
				authClient.signUp.email({
					...value,
					callbackURL: `${window.location.origin}/welcome`,
				}),
				{
					loading: "Signing you up..",
					error: "Failed to sign up",
					success: (res) => {
						if (res.error) {
							return {
								message: "Failed to sign up",
								description: res.error.message,
								type: "error" as const,
							};
						}
						return { message: "Signup is Successful!!" };
					},
				}
			);
		},
	});
	return (
		<div className="flex h-screen flex-col items-center justify-center">
			<Card className="w-full max-w-md">
				<CardHeader>
					<CardTitle>Create an account</CardTitle>
					<CardDescription>
						Enter your information below to create your account
					</CardDescription>
				</CardHeader>
				<CardContent>
					<form
						className="w-full"
						onSubmit={(e) => {
							e.preventDefault();
							form.handleSubmit();
						}}
					>
						<FieldGroup>
							<form.Field name="name">
								{(field) => {
									const isInvalid =
										field.state.meta.isTouched && !field.state.meta.isValid;
									return (
										<Field data-invalid={isInvalid}>
											<FieldLabel htmlFor={field.name}>Full Name</FieldLabel>
											<Input
												aria-invalid={isInvalid}
												autoComplete="name"
												className="rounded-sm"
												onBlur={field.handleBlur}
												onChange={(e) => field.handleChange(e.target.value)}
												placeholder="Red John"
												type="text"
											/>
											{isInvalid ? (
												<FieldError errors={field.state.meta.errors} />
											) : null}
										</Field>
									);
								}}
							</form.Field>
							<form.Field name="email">
								{(field) => {
									const isInvalid =
										field.state.meta.isTouched && !field.state.meta.isValid;
									return (
										<Field data-invalid={isInvalid}>
											<FieldLabel htmlFor={field.name}>Email</FieldLabel>
											<Input
												aria-invalid={isInvalid}
												autoComplete="email"
												className="rounded-sm"
												onBlur={field.handleBlur}
												onChange={(e) => field.handleChange(e.target.value)}
												placeholder="m@example.com"
												type="email"
											/>
											{isInvalid ? (
												<FieldError errors={field.state.meta.errors} />
											) : null}
											<FieldDescription>
												We'll use this to contact you. We will not share <br />
												your email with anyone else.
											</FieldDescription>
										</Field>
									);
								}}
							</form.Field>
							<form.Field name="password">
								{(field) => {
									const isInvalid =
										field.state.meta.isTouched && !field.state.meta.isValid;
									return (
										<Field data-invalid={isInvalid}>
											<FieldLabel
												className="flex items-center justify-between"
												htmlFor={field.name}
											>
												<span>Password</span>
											</FieldLabel>
											<InputGroup>
												<InputGroupInput
													aria-invalid={isInvalid}
													autoComplete="new-password"
													id={field.name}
													onBlur={field.handleBlur}
													onChange={(e) => field.handleChange(e.target.value)}
													type={showPassword ? "text" : "password"}
													value={field.state.value}
												/>
												<InputGroupAddon align={"inline-end"}>
													<InputGroupButton
														onClick={() => setShowPassword(!showPassword)}
													>
														{showPassword ? <EyeOff /> : <Eye />}
													</InputGroupButton>
												</InputGroupAddon>
											</InputGroup>
											<FieldDescription>
												Password message be at least 8 characters.
											</FieldDescription>
											{isInvalid ? (
												<FieldError errors={field.state.meta.errors} />
											) : null}
										</Field>
									);
								}}
							</form.Field>
							<form.Field name="confirmPassword">
								{(field) => {
									const isInvalid =
										field.state.meta.isTouched && !field.state.meta.isValid;
									return (
										<Field data-invalid={isInvalid}>
											<FieldLabel
												className="flex items-center justify-between"
												htmlFor={field.name}
											>
												<span>Confirm password</span>
											</FieldLabel>
											<InputGroup>
												<InputGroupInput
													aria-invalid={isInvalid}
													autoComplete="new-password"
													id={field.name}
													onBlur={field.handleBlur}
													onChange={(e) => field.handleChange(e.target.value)}
													type={showConfirmPassword ? "text" : "password"}
													value={field.state.value}
												/>
												<InputGroupAddon align={"inline-end"}>
													<InputGroupButton
														onClick={() =>
															setShowConfirmPassword(!showConfirmPassword)
														}
													>
														{showConfirmPassword ? <EyeOff /> : <Eye />}
													</InputGroupButton>
												</InputGroupAddon>
											</InputGroup>
											<FieldDescription>
												Please confirm your password.
											</FieldDescription>
											{isInvalid ? (
												<FieldError errors={field.state.meta.errors} />
											) : null}
										</Field>
									);
								}}
							</form.Field>
							<FieldGroup>
								<form.Subscribe selector={(state) => state.isSubmitting}>
									{(s) => (
										<Button
											className="w-full rounded-sm"
											disabled={s}
											type="submit"
										>
											Create Account
										</Button>
									)}
								</form.Subscribe>
								<Button className="w-full rounded-sm" variant={"outline"}>
									Sign up with Google
								</Button>
							</FieldGroup>
							<FieldDescription className="text-center">
								Already have an account?{" "}
								<Link className="underline underline-offset-4" to="/login">
									Log In
								</Link>
							</FieldDescription>
						</FieldGroup>
					</form>
				</CardContent>
			</Card>
		</div>
	);
}
