<script lang="ts">
	import { page } from '$app/state';
	import { onDestroy } from 'svelte';
	import { createWebHaptics } from 'web-haptics/svelte';

	import Icon from '$lib/components/icon.svelte';

	import type { LayoutProps } from './$types';

	let { children, data }: LayoutProps = $props();

	const { trigger, destroy } = createWebHaptics();

	onDestroy(destroy);

	type Lang = {
		name: string;
		value: number;
		color: string;
	};

	// placeholder values — change these to your real project language percentages
	const languages: Lang[] = [
		{ name: 'TypeScript', value: 42, color: '#7CFFB2' },
		{ name: 'Svelte', value: 24, color: '#4ADE80' },
		{ name: 'Java', value: 16, color: '#84CC16' },
		{ name: 'Python', value: 12, color: '#65A30D' },
		{ name: 'Other', value: 6, color: '#3F6212' }
	];

	const total = languages.reduce((sum, lang) => sum + lang.value, 0);

	let current = 0;
	const stops = languages
		.map((lang) => {
			const start = current;
			current += (lang.value / total) * 100;
			return `${lang.color} ${start}% ${current}%`;
		})
		.join(', ');

	const pieStyle = `background: conic-gradient(${stops});`;

	const aboutLines = [
		'> whoami',
		'Developer focused on minimal interfaces, practical engineering,',
		'and projects that feel sharp, sober, and intentional.',
		'',
		'> current_focus',
		'Building clean systems with a terminal-inspired visual language,',
		'strong structure, and readable architecture.',
		'',
		'> stack_note',
		'Languages shown here represent the percentual knowledge and usage',
		'across the projects presented in this section.'
	];
</script>

<section class="flex-1 grow overflow-y-auto bg-[#050505] px-3 py-3 lg:px-4">
	<div class="mx-auto max-w-7xl">
		<div class="overflow-hidden rounded-2xl border border-[#9fef0030] bg-black shadow-[0_0_0_1px_rgba(159,239,0,0.04),0_0_30px_rgba(159,239,0,0.03)]">
			<!-- terminal top bar -->
			<div class="border-b border-[#9fef0020] bg-[#0a0a0a] px-4 py-3">
				<div class="flex items-center justify-between gap-4">
					<div class="flex items-center gap-2">
						<span class="h-2.5 w-2.5 rounded-full bg-[#7CFFB2]/80"></span>
						<span class="h-2.5 w-2.5 rounded-full bg-[#84CC16]/70"></span>
						<span class="h-2.5 w-2.5 rounded-full bg-[#3F6212]/70"></span>
					</div>

					<div class="font-mono text-[11px] tracking-[0.24em] text-[#9fef00aa] uppercase">about://terminal</div>
				</div>
			</div>

			<!-- top about block -->
			<div class="grid gap-5 border-b border-[#9fef0018] p-4 lg:grid-cols-[1.15fr_0.85fr]">
				<!-- about text -->
				<div class="rounded-xl border border-[#9fef0020] bg-[#050505] p-4">
					<div class="mb-4 flex items-center gap-2 font-mono text-sm text-[#7CFFB2]">
						<span class="text-[#9fef00]">$</span>
						<span>cat about_me.txt</span>
					</div>

					<div class="space-y-2 font-mono text-sm leading-7 text-[#d8ffd8]/88">
						{#each aboutLines as line}
							<p class={line.startsWith('>') ? 'text-[#7CFFB2]' : 'text-[#d8ffd8]/88'}>
								{line || '\u00A0'}
							</p>
						{/each}
					</div>
				</div>

				<!-- pie chart -->
				<div class="rounded-xl border border-[#9fef0020] bg-[#050505] p-4">
					<div class="mb-5 flex items-center gap-2 font-mono text-sm text-[#7CFFB2]">
						<span class="text-[#9fef00]">$</span>
						<span>cat language_distribution.log</span>
					</div>

					<div class="flex flex-col items-center gap-5">
						<div class="relative grid place-items-center">
							<div
								class="h-52 w-52 rounded-full border border-[#d8ffd822] shadow-[0_0_24px_rgba(159,239,0,0.05)_inset]"
								style={pieStyle}
								aria-label="Project language distribution pie chart"
							></div>

							<div class="absolute grid h-24 w-24 place-items-center rounded-full border border-[#9fef0020] bg-[#050505]">
								<div class="text-center font-mono">
									<p class="text-[10px] tracking-[0.2em] text-[#9fef00aa] uppercase">stack</p>
									<p class="text-lg text-[#d8ffd8]">{total}%</p>
								</div>
							</div>
						</div>

						<div class="w-full space-y-3 font-mono text-sm">
							{#each languages as lang}
								<div class="grid grid-cols-[auto_1fr_auto] items-center gap-3">
									<span class="h-3 w-3 rounded-[2px] border border-white/10" style={`background:${lang.color}`}></span>

									<div class="h-2 overflow-hidden rounded-full bg-[#101810]">
										<div class="h-full rounded-full" style={`width:${lang.value}%; background:${lang.color}`}></div>
									</div>

									<span class="text-[#d8ffd8]/85">{lang.name} {lang.value}%</span>
								</div>
							{/each}
						</div>
					</div>
				</div>
			</div>

			<!-- nav tabs -->
			<nav class="sticky top-0 z-40 flex items-center overflow-x-auto border-b border-[#9fef0018] bg-[#0a0a0a] select-none">
				{#each data.posts as post, i (i)}
					<a
						onclick={() => trigger()}
						href={`/abouts/${post.slug}`}
						class="flex shrink-0 items-center gap-1.5 border-r border-[#9fef0015] px-3 py-2 font-mono text-sm leading-none text-[#9fef00aa] transition-all hover:bg-[#101810] hover:text-[#d8ffd8] data-[active=true]:bg-[#b7ffda] data-[active=true]:text-[#081008]"
						data-active={page.params.slug === post.slug}
						data-umami-event="about-tab"
						data-umami-event-section={post.slug}
					>
						<Icon name={post.title.split('.').pop() ?? ''} />
						{post.title}
					</a>
				{/each}
			</nav>

			<!-- markdown content / children -->
			<div class="p-4">
				<div class="rounded-xl border border-[#9fef0018] bg-[#050505] p-4">
					{@render children()}
				</div>
			</div>
		</div>
	</div>
</section>
