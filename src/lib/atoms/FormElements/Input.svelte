<script lang="ts">
	let { id, type, required, pattern, errors } = $props();
</script>

<input
	{type}
	{id}
	name={id}
	{required}
	{pattern}
	aria-invalid={errors[id] ? 'true' : undefined}
	aria-describedby={errors[id] ? `error-${id}` : undefined}
/>

<style>
	input {
		inline-size: 100%;
		border-radius: var(--border-radius-input);
		border: var(--border-input);
	}
</style>
