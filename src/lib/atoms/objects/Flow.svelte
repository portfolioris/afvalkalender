<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		element?: 'div' | 'ul' | 'ol';
		space?: 1 | 2 | 3 | 4;
		children?: Snippet;
	}

	let { element = 'div', space = 3, children }: Props = $props();
</script>

<svelte:element
	this={element}
	class="o-flow"
	class:o-list-clean={element === 'ul' || element === 'ol'}
	class:o-flow-1={space === 1}
	class:o-flow-2={space === 2}
	class:o-flow-3={space === 3}
	class:o-flow-4={space === 4}
>
	{@render children?.()}
</svelte:element>

<style>
	.o-flow-1 {
		--foo: 1rem;
		--bar: 2rem;

		:global(> * + *) {
			margin-block-start: var(--space-1);
		}
	}

	.o-flow-2 {
		:global(> * + *) {
			margin-block-start: var(--space-2);
		}
	}

	.o-flow-3 {
		:global(> * + *) {
			margin-block-start: var(--space-3);
		}
	}

	.o-flow-4 {
		:global(> * + *) {
			margin-block-start: var(--space-4);
		}
	}
</style>
