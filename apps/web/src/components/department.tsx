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
	FieldError,
	FieldGroup,
	FieldLabel,
} from "@attend-ease/ui/components/field";
import { Input } from "@attend-ease/ui/components/input";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { z } from "zod";
import { orpc } from "@/utils/orpc";

export const Route = createFileRoute("/admin/")({
	component: RouteComponent,
});

const formSchema = z.object({
	facultyId: z.string(),
	name: z.string(),
});

function RouteComponent() {
	const { mutateAsync } = useMutation(
		orpc.admin.createDepartment.mutationOptions()
	);
	const form = useForm({
		defaultValues: {
			facultyId: "",
			name: "",
		},
		validators: {
			onSubmit: formSchema,
		},
		onSubmit: ({ value }) => {
			toast.promise(mutateAsync(value), {
				loading: " Searching for Department..",
				success: "Department Found Successfully",
				error: "Could not Find Department",
			});
		},
	});
	return (
		<Card>
			<CardHeader>
				<CardTitle>Locate Your Department</CardTitle>
				<CardDescription>
					Fill in the details to locate Your Department.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<form className="w-full" />
				<FieldGroup>
					<form.Field name="facultyId">
						{(field) => {
							const isInvalid =
								field.state.meta.isTouched && !field.state.meta.isValid;
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor={field.name}>Faculty ID</FieldLabel>
									<Input
										aria-invalid={isInvalid}
										autoComplete="facultyId"
										className="rounded-sm"
										onBlur={field.handleBlur}
										onChange={(e) => field.handleChange(e.target.value)}
										placeholder="Your Faculty ID"
										type="text"
									/>
									{isInvalid ? (
										<FieldError errors={field.state.meta.errors} />
									) : null}
								</Field>
							);
						}}
					</form.Field>
					<form.Field name="name">
						{(field) => {
							const isInvalid =
								field.state.meta.isTouched && !field.state.meta.isValid;
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor={field.name}>Department Name</FieldLabel>
									<Input
										aria-invalid={isInvalid}
										autoComplete="name"
										className="rounded-sm"
										onBlur={field.handleBlur}
										onChange={(e) => field.handleChange(e.target.value)}
										placeholder="Your Department Name"
										type="text"
									/>
									{isInvalid ? (
										<FieldError errors={field.state.meta.errors} />
									) : null}
								</Field>
							);
						}}
					</form.Field>
					<Button
						className="w-full rounded-sm"
						type="submit"
						variant={"outline"}
					>
						Locate Department
					</Button>
				</FieldGroup>
			</CardContent>
		</Card>
	);
}

// three forms, ome for creating a university, one for creating a faculty, and one for creating a department. Each form should have the necessary input fields and a submit button. When the form is submitted, it should call the appropriate API endpoint to create the entity.
