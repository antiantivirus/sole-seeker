<script lang="ts">
	import favicon from '$lib/assets/favicon.svg'
	import Player from '$lib/components/Player.svelte'
	import { player } from '$lib/player.svelte.ts'
	import { page } from '$app/state'

	let { children, data } = $props()

	$effect(() => {
		if (data.streamAuth) player.streamAuth = data.streamAuth
	})

	const navLinks = [
		{ href: '/', label: 'Albums' },
		{ href: '/songs', label: 'Songs' },
		{ href: '/playlists', label: 'Playlists' }
	]
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="app">
	{#if data.user}
		<nav class="sidebar">
			<a href="/" class="logo">Sole Seeker</a>
			<ul>
				{#each navLinks as link}
					<li>
						<a
							href={link.href}
							class:active={page.url.pathname === link.href}
						>{link.label}</a>
					</li>
				{/each}
			</ul>
		</nav>
	{/if}

	<div class="content">
		{@render children()}
	</div>
</div>

{#if player.tracks.length && player.streamAuth}
	<Player
		tracks={player.tracks}
		index={player.index}
		albumCoverArt={player.albumCoverArt}
		streamAuth={player.streamAuth}
		onIndexChange={(i) => (player.index = i)}
	/>
{/if}

<style>
	.app {
		display: grid;
		grid-template-columns: 200px 1fr;
		min-height: 100vh;
	}

	.sidebar {
		display: flex;
		flex-direction: column;
		gap: 2rem;
		padding: 1.5rem 1rem;
		border-right: 1px solid #eee;
		position: sticky;
		top: 0;
		height: 100vh;
	}

	.logo {
		font-weight: 700;
		font-size: 1.1rem;
		text-decoration: none;
		color: inherit;
	}

	ul {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	li a {
		display: block;
		padding: 0.375rem 0.625rem;
		border-radius: 4px;
		text-decoration: none;
		color: #555;
		font-size: 0.9rem;
	}

	li a:hover {
		background: #f5f5f5;
		color: #000;
	}

	li a.active {
		background: #f0f0f0;
		color: #000;
		font-weight: 600;
	}

	.content {
		min-width: 0;
	}
</style>
