<script lang="ts">
	import Flow from '$lib/atoms/objects/Flow.svelte';
	import Label from '$lib/atoms/FormElements/Label.svelte';
	import Input from '$lib/atoms/FormElements/Input.svelte';

	interface Props {
		id: string;
		label: string;
		errors: Record<string, string>;
		type?: string;
		pattern?: string;
		required?: boolean;
	}

	let { id, label, errors, type = 'text', pattern, required }: Props = $props();
</script>

<Flow space={1}>
	<Label for={id}>{label}</Label>

	<Input
		{type}
		{id}
		{required}
		{pattern}
		{errors}
	/>

	<span id={`error-${id}`} style="color: red;" aria-live="assertive"
		>{#if errors[id]}
			{errors[id]}{/if}
	</span>
</Flow>
