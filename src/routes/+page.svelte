<script lang="ts">
	import Metadata from '$lib/components/metadata.svelte';

	const desktopBanner = `███████╗██╗██╗     ██╗██████╗ ███████╗    ██████╗ ███████╗██████╗ ████████╗ ██████╗ ██╗     ██╗   ██╗ ██████╗ ██████╗██╗
██╔════╝██║██║     ██║██╔══██╗██╔════╝    ██╔══██╗██╔════╝██╔══██╗╚══██╔══╝██╔═══██╗██║     ██║   ██║██╔════╝██╔════╝██║
█████╗  ██║██║     ██║██████╔╝█████╗      ██████╔╝█████╗  ██████╔╝   ██║   ██║   ██║██║     ██║   ██║██║     ██║     ██║
██╔══╝  ██║██║     ██║██╔═══╝ ██╔══╝      ██╔══██╗██╔══╝  ██╔══██╗   ██║   ██║   ██║██║     ██║   ██║██║     ██║     ██║
██║     ██║███████╗██║██║     ███████╗    ██████╔╝███████╗██║  ██║   ██║   ╚██████╔╝███████╗╚██████╔╝╚██████╗╚██████╗██║
╚═╝     ╚═╝╚══════╝╚═╝╚═╝     ╚══════╝    ╚═════╝ ╚══════╝╚═╝  ╚═╝   ╚═╝    ╚═════╝ ╚══════╝ ╚═════╝  ╚═════╝ ╚═════╝╚═╝`;

	const mobileBanner = `FILIPE
BERTOLUCCI`;
</script>

<Metadata
	title="Filipe Bertolucci"
	description="Get to know me, Filipe Bertolucci, through this website! I care about building software that is simple, useful, and efficient.
    My work spans full-stack web development, and I’m currently exploring
    embedded Linux, embedded systems, and AI automation through an
    optimal functionalism mindset. Let’s connect and build something great together!"
/>

<section class="flex grow flex-col items-center justify-center space-y-2.5 md:space-y-5">
	<div class="block sm:hidden">
		<pre
			class="text-center text-6xl leading-[0.9] font-bold tracking-tight text-white"
			style="font-family: 'VT323', 'Press Start 2P', 'Perfect DOS VGA 437', 'Courier New', monospace;">
{mobileBanner}
  </pre>
	</div>

	<div class="hidden w-full overflow-x-auto sm:block">
		<pre class="mx-auto w-max font-mono text-[8px] leading-[0.82] sm:text-[10px] md:text-[12px]">
{desktopBanner}
  </pre>
	</div>

	<p class="sr-only">Filipe Bertolucci</p>

	<div class="text-center">
		<p><strong>Software Engineer</strong></p>
		<p>I build clean, functional software — from full-stack web apps to embedded systems and AI automation.</p>
	</div>
</section>
