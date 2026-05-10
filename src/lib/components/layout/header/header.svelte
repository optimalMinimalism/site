<script lang="ts">
	interface $$Props {
		isFullscreen: boolean;
		onMouseDown: (e: MouseEvent) => void;
		toggleFullscreen: () => void;
	}

	let { isFullscreen, onMouseDown, toggleFullscreen }: $$Props = $props();

	function handleHeaderKeyDown(event: KeyboardEvent) {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			toggleFullscreen();
		}
	}
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<header
	class={`relative flex cursor-default items-center justify-between overflow-hidden px-4 py-3 ${isFullscreen ? 'lg:cursor-pointer' : 'lg:cursor-grab lg:active:cursor-grabbing'}`}
	ondblclick={toggleFullscreen}
	onmousedown={onMouseDown}
	onkeydown={handleHeaderKeyDown}
	data-umami-event-ondblclick="window-dblclick"
>
	<p class="not-sr-only mx-auto hidden font-semibold select-none lg:block">filipe@optimalMinimalism:~$</p>
	<p class="not-sr-only mx-auto block font-semibold select-none lg:hidden">optimalMinimalism</p>
</header>
