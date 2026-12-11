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
	name: z.string(),
	shortName: z.string(),
});

function RouteComponent() {
	const { mutateAsync } = useMutation(
		orpc.admin.createUniversity.mutationOptions()
	);
	const form = useForm({
		defaultValues: {
			name: "",
			shortName: "",
		},
		validators: {
			onSubmit: formSchema,
		},
		onSubmit: ({ value }) => {
			toast.promise(mutateAsync(value), {
				loading: "Creating University..",
				success: "University Created Successfully",
				error: "Failed to Create University",
			});
		},
	});
	return (
		<Card>
			<CardHeader>
				<CardTitle>Create Your University</CardTitle>
				<CardDescription>
					Fill in the details to create Your University.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<form className="w-full" />
				<FieldGroup>
					<form.Field name="name">
						{(field) => {
							const isInvalid =
								field.state.meta.isTouched && !field.state.meta.isValid;
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor={field.name}>University Name</FieldLabel>
									<Input
										aria-invalid={isInvalid}
										autoComplete="name"
										className="rounded-sm"
										onBlur={field.handleBlur}
										onChange={(e) => field.handleChange(e.target.value)}
										placeholder="Your University Name"
										type="text"
									/>
									{isInvalid ? (
										<FieldError errors={field.state.meta.errors} />
									) : null}
								</Field>
							);
						}}
					</form.Field>
					<form.Field name="shortName">
						{(field) => {
							const isInvalid =
								field.state.meta.isTouched && !field.state.meta.isValid;
							return (
								<Field data-invalid={isInvalid}>
									<FieldLabel htmlFor={field.name}>
										University Short Name
									</FieldLabel>
									<Input
										aria-invalid={isInvalid}
										autoComplete="shortName"
										className="rounded-sm"
										onBlur={field.handleBlur}
										onChange={(e) => field.handleChange(e.target.value)}
										placeholder="Your University Short Name"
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
						Create University
					</Button>
				</FieldGroup>
			</CardContent>
		</Card>
	);
}

// three forms, ome for creating a university, one for creating a faculty, and one for creating a department. Each form should have the necessary input fields and a submit button. When the form is submitted, it should call the appropriate API endpoint to create the entity.
