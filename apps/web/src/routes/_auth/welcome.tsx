import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@attend-ease/ui/components/card";
import { FieldGroup, FieldLabel, FieldError, Field } from "@attend-ease/ui/components/field";
import { useField, useForm } from "@tanstack/react-form";
import { useMutation, useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { z } from "zod";
import { orpc } from "@/utils/orpc";
import {Combobox, ComboboxInput,ComboboxItem, ComboboxLabel, ComboboxEmpty, ComboboxList, ComboboxContent} from '@attend-ease/ui/components/combobox'

const formSchema = z.object({
	universityId: z.string(),
	facultyId: z.string(),
	departmentId: z.string(),
	kind: z.enum(["lecturer", "student"]),
	identifier: z.string(),
});

export const Route = createFileRoute("/_auth/welcome")({
	component: RouteComponent,
});

function RouteComponent() {
	const { mutateAsync } = useMutation(orpc.user.welcome.mutationOptions());
	const { data: universities } = useQuery(
		orpc.user.getUniversities.queryOptions()
	);
	const form = useForm({
		defaultValues: {
			universityId: "",
			facultyId: "",
			departmentId: "",
			kind: "student",
			identifier: "",
		} as z.input<typeof formSchema>,
		validators: {
			onSubmit: formSchema,
		},
		onSubmit: ({ value }) => {
			toast.promise(mutateAsync(value), {
				loading: "Creating profile...",
				success: "Profile created successfully",
				error: "Failed to create profile",
			});
		},
	});
	const universityId = useField({ form, name: "universityId" });
	const facultyId = useField({ form, name: "facultyId" });
	const kind = useField({ form, name: "kind" });
	const { data: faculties } = useQuery(
		orpc.user.getFaculties.queryOptions({
			input: { universityId: universityId.state.value },
			enabled: !!universityId.state.value,
		})
	);
	const { data: departments } = useQuery(
		orpc.user.getDepartments.queryOptions({
			input: { facultyId: facultyId.state.value },
			enabled: !!facultyId.state.value,
		})
	);
	return (
		<Card className="w-full max-w-md">
			<CardHeader>
				<CardTitle>Welcome</CardTitle>
				<CardDescription>Create your profile</CardDescription>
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
						<form.Field name='universityId'>
							{field => {
								const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
								return (
									<Field data-invalid={isInvalid}>
										<FieldLabel htmlFor={field.name}>University</FieldLabel>
									</Field>
								)
							}}
						</form.Field>
					</FieldGroup>
				</form>
			</CardContent>
		</Card>
	);
}
