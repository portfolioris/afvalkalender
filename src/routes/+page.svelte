<script lang="ts">
	import { onMount } from 'svelte';
	import FormField from '$lib/molecules/FormField.svelte';
	import Flow from '$lib/atoms/objects/Flow.svelte';

	let errors: Record<string, string> = $state({});
	let novalidate = $state(false);

	onMount(() => {
		novalidate = true;
	});

	const getInput = (e: Event): HTMLInputElement | null => {
		return e.target instanceof HTMLInputElement ? e.target : null;
	};

	const handleInvalid = (e: Event) => {
		const field = getInput(e);
		if (!field) return;
		errors[field.name] = field.validationMessage;
	};

	const handleInput = (e: Event) => {
		const field = getInput(e);
		if (!field) return;
		if (errors[field.name] && field.checkValidity()) {
			delete errors[field.name];
		}
	};

	const handleChange = (e: Event) => {
		const field = getInput(e);
		if (!field) return;
		if (!field.checkValidity()) {
			errors[field.name] = field.validationMessage;
		} else if (errors[field.name]) {
			delete errors[field.name];
		}
	};

	const handleSubmit = (e: SubmitEvent) => {
		const form = e.target;
		if (!form || !(form instanceof HTMLFormElement)) return;
		if (!form.checkValidity()) {
			e.preventDefault();
			Array.from(form.elements).forEach((field) => {
				if (!(field instanceof HTMLInputElement)) return;
				if (field.name && !field.checkValidity()) {
					errors[field.name] = field.validationMessage;
				}
			});
		}
	};
</script>

<form
	method="post"
	oninvalidcapture={handleInvalid}
	oninput={handleInput}
	onchange={handleChange}
	onsubmit={handleSubmit}
	{novalidate}
>
	<Flow>
		<FormField
			label="Postcode"
			id="zipcode"
			pattern="[1-9][0-9]{3} ?[a-zA-Z]{2}"
			required
			{errors}
		/>
		<FormField label="Huisnummer" id="housenumber" pattern="[0-9]+" required {errors} />

		<button type="submit">Submit</button>
	</Flow>
</form>
