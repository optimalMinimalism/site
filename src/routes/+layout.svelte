<script lang="ts">
	import { MediaQuery } from 'svelte/reactivity';
	// import { PUBLIC_UMAMI_TRACKING_ID } from '$env/static/public';

	import '../app.css';
	// import { dev } from '$app/environment';
	import Header from '$lib/components/layout/header/header.svelte';
	import Navbar from '$lib/components/layout/navbar/navbar.svelte';

	import { onMount } from 'svelte';
	import { lang } from '$lib/i18n';

	onMount(() => {
		lang.init();
	});

	let { children } = $props();

	let dragging = $state(false);
	let isFullscreen = $state(false);
	let offset = $state({ x: 0, y: 0 });
	let position = $state({ x: 0, y: 0 });
	let containerElement = $state<HTMLElement | null>(null);
	let isMobile = $derived(new MediaQuery('(max-width: 1024px)').current);

	function toggleFullscreen() {
		if (isMobile) return;
		if (!isFullscreen) containerElement?.requestFullscreen();
		else {
			document.exitFullscreen();
			position = { x: 0, y: 0 };
		}
		isFullscreen = !isFullscreen;
	}

	function onMouseDown(e: MouseEvent) {
		if (isMobile) return;
		dragging = true;
		offset = { x: e.clientX - position.x, y: e.clientY - position.y };
	}

	$effect(() => {
		const controller = new AbortController();

		const handleMouseUp = () => (dragging = false);

		const handleMouseMove = (e: MouseEvent) => {
			if (dragging) position = { x: e.clientX - offset.x, y: e.clientY - offset.y };
		};

		const handleFullscreenChange = () => {
			if (!document.fullscreenElement) isFullscreen = false;
		};

		window.addEventListener('mouseup', handleMouseUp, { signal: controller.signal });
		window.addEventListener('mousemove', handleMouseMove, { signal: controller.signal });
		document.addEventListener('fullscreenchange', handleFullscreenChange, { signal: controller.signal });

		return () => controller.abort();
	});

	$effect(() => {
		if (!isMobile) return;

		position = { x: 0, y: 0 };
	});
</script>

<svelte:head>
	<!-- {#if !dev}
		<script defer src="https://umami.wiscaksono.com/script.js" data-website-id={PUBLIC_UMAMI_TRACKING_ID}></script>
	{/if} -->
</svelte:head>

<main
	bind:this={containerElement}
	data-fullscreen={isFullscreen || isMobile}
	class="from-ash-950 to-ash-950 z-10 flex h-dvh w-dvw flex-col overflow-hidden bg-linear-to-tr data-[fullscreen=true]:rounded-none lg:h-[75dvh] lg:w-[70dvw]"
	class:container-shadow={!isFullscreen || !isMobile}
	style:transform="translate({position.x}px, {position.y}px)"
	style:transition={dragging ? 'none' : 'all 0.2s ease-out'}
>
	<Header {isFullscreen} {onMouseDown} {toggleFullscreen} />
	{@render children()}
	<Navbar />
</main>

<div class="grid-pattern absolute top-0 left-0 h-full w-full" aria-hidden="true"></div>
<div class="grain-noise pointer-events-none fixed top-0 size-[300%]" aria-hidden="true"></div>

<style>
	.grid-pattern {
		background-image:
			linear-gradient(to right, var(--color-ash-500) 2px, transparent 2px), linear-gradient(to bottom, var(--color-ash-500) 2px, transparent 2px);
		background-size: 5vh 5vh;
		background-position: center;
		opacity: 0.2;
	}

	.grain-noise {
		background-image: url('/grain.webp');
		animation: animate-grain 8s steps(10) infinite;
		opacity: 0.05;
	}

	.container-shadow {
		animation: animate-wave-shadow 8s ease-in-out infinite;
		mask-image: radial-gradient(ellipse 120% 110% at 50% 50%, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.95) 70%, rgba(0, 0, 0, 0.7) 85%, rgba(0, 0, 0, 0) 100%);
		-webkit-mask-image: radial-gradient(
			ellipse 120% 110% at 50% 50%,
			rgba(0, 0, 0, 1) 0%,
			rgba(0, 0, 0, 0.95) 70%,
			rgba(0, 0, 0, 0.7) 85%,
			rgba(0, 0, 0, 0) 100%
		);
	}

	@keyframes animate-wave-shadow {
		0%,
		100% {
			box-shadow:
				0px 0px 40px 0px rgba(0, 0, 0, 0.6),
				0px 0px 80px 20px rgba(0, 0, 0, 0.5),
				0px 0px 150px 40px rgba(0, 0, 0, 0.4);
		}
		25% {
			box-shadow:
				0px 0px 50px 0px rgba(0, 0, 0, 0.65),
				0px 0px 100px 25px rgba(0, 0, 0, 0.55),
				0px 0px 180px 50px rgba(0, 0, 0, 0.45);
		}
		50% {
			box-shadow:
				0px 0px 40px 0px rgba(0, 0, 0, 0.6),
				0px 0px 80px 20px rgba(0, 0, 0, 0.5),
				0px 0px 150px 40px rgba(0, 0, 0, 0.4);
		}
		75% {
			box-shadow:
				0px 0px 50px 0px rgba(0, 0, 0, 0.65),
				0px 0px 100px 25px rgba(0, 0, 0, 0.55),
				0px 0px 180px 50px rgba(0, 0, 0, 0.45);
		}
	}

	@keyframes animate-grain {
		0%,
		100% {
			transform: translate(0);
		}
		10%,
		30%,
		50%,
		70%,
		90% {
			transform: translate(-5%, -10%);
		}
		20%,
		40%,
		60%,
		80%,
		100% {
			transform: translate(-15%, -20%);
		}
	}
</style>
