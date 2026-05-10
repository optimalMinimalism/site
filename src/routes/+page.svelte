<script lang="ts">
	import Metadata from '$lib/components/metadata.svelte';
	import { onMount, tick } from 'svelte';

	const desktopBanner = `███████╗██╗██╗     ██╗██████╗ ███████╗    ██████╗ ███████╗██████╗ ████████╗ ██████╗ ██╗     ██╗   ██╗ ██████╗ ██████╗██╗
██╔════╝██║██║     ██║██╔══██╗██╔════╝    ██╔══██╗██╔════╝██╔══██╗╚══██╔══╝██╔═══██╗██║     ██║   ██║██╔════╝██╔════╝██║
█████╗  ██║██║     ██║██████╔╝█████╗      ██████╔╝█████╗  ██████╔╝   ██║   ██║   ██║██║     ██║   ██║██║     ██║     ██║
██╔══╝  ██║██║     ██║██╔═══╝ ██╔══╝      ██╔══██╗██╔══╝  ██╔══██╗   ██║   ██║   ██║██║     ██║   ██║██║     ██║     ██║
██║     ██║███████╗██║██║     ███████╗    ██████╔╝███████╗██║  ██║   ██║   ╚██████╔╝███████╗╚██████╔╝╚██████╗╚██████╗██║
╚═╝     ╚═╝╚══════╝╚═╝╚═╝     ╚══════╝    ╚═════╝ ╚══════╝╚═╝  ╚═╝   ╚═╝    ╚═════╝ ╚══════╝ ╚═════╝  ╚═════╝ ╚═════╝╚═╝`;

	const mobileBanner = `FILIPE
BERTOLUCCI`;

	const roles = ['Software Engineer', 'Embedded Systems Engineer', 'Embedded Linux Developer'];

	let isMobile = false;
	let bannerToType = '';
	let displayedBanner = '';
	let typedRoles = ['', '', ''];
	let bannerDone = false;
	let rolesDone = false;

	function sleep(ms: number) {
		return new Promise((resolve) => setTimeout(resolve, ms));
	}

	async function typeBanner(text: string, speed: number) {
		displayedBanner = '';
		for (let i = 1; i <= text.length; i++) {
			displayedBanner = text.slice(0, i);
			await tick();
			await sleep(speed);
		}
		bannerDone = true;
	}

	async function typeRole(index: number, text: string, speed: number) {
		let out = '';
		for (const ch of text) {
			out += ch;
			typedRoles[index] = out;
			typedRoles = [...typedRoles];
			await tick();
			await sleep(speed);
		}
	}

	onMount(async () => {
		console.log('Mounting page, starting animations...');
		isMobile = window.innerWidth < 640;
		bannerToType = isMobile ? mobileBanner : desktopBanner;

		await sleep(200);
		// Mobile: type banner
		// Desktop: show banner instantly
		if (isMobile) {
			await typeBanner(bannerToType, 18);
		} else {
			displayedBanner = bannerToType;
			bannerDone = true;
		}

		await sleep(180);
		await typeRole(0, roles[0], 18);
		await sleep(100);
		await typeRole(1, roles[1], 18);
		await sleep(100);
		await typeRole(2, roles[2], 18);

		rolesDone = true;
	});
</script>

<Metadata
	title="Filipe Bertolucci"
	description="Get to know me, Filipe Bertolucci, through this website! I care about building software that is simple, useful, and efficient.
	My work spans full-stack web development, and I’m currently exploring
	embedded Linux, embedded systems, and AI automation through an
	optimal functionalism mindset. Let’s connect and build something great together!"
/>

<section class="flex grow flex-col items-center justify-center space-y-2.5 md:space-y-5">
	<pre
		class:text-6xl={isMobile}
		class:text-center={isMobile}
		class:font-bold={isMobile}
		class:tracking-tight={isMobile}
		class:leading-[0.9]={isMobile}
		class:mx-auto={!isMobile}
		class:w-max={!isMobile}
		class:text-[8px]={!isMobile}
		class:leading-[0.82]={!isMobile}
		class:sm:text-[10px]={!isMobile}
		class:md:text-[12px]={!isMobile}
		class="whitespace-pre text-white"
		style="font-family: 'VT323', 'Press Start 2P', 'Perfect DOS VGA 437', 'Courier New', monospace;">
{displayedBanner}{#if !bannerDone}<span class="terminal-cursor">█</span>{/if}</pre>

	<p class="sr-only">Filipe Bertolucci</p>

	<div class="text-center font-mono text-white">
		<p>
			&gt; {typedRoles[0]}{#if bannerDone && typedRoles[0] !== roles[0]}<span class="terminal-cursor">█</span>{/if}
		</p>
		<p>
			&gt; {typedRoles[1]}{#if typedRoles[0] === roles[0] && typedRoles[1] !== roles[1]}<span class="terminal-cursor">█</span>{/if}
		</p>
		<p>
			&gt; {typedRoles[2]}{#if typedRoles[1] === roles[1] && typedRoles[2] !== roles[2]}<span class="terminal-cursor">█</span>{/if}
		</p>
	</div>
</section>

<style>
	.terminal-cursor {
		display: inline-block;
		animation: blink 0.9s step-end infinite;
	}

	@keyframes blink {
		0%,
		50% {
			opacity: 1;
		}
		50.01%,
		100% {
			opacity: 0;
		}
	}
</style>
