<script lang="ts">
	import '../app.css'
	import favicon from '$lib/assets/favicon.svg'
	import Player from '$lib/components/Player.svelte'
	import ThemePicker from '$lib/components/ThemePicker.svelte'
	import { player } from '$lib/player.svelte.ts'
	import { page } from '$app/state'

	let { children, data } = $props()

	$effect(() => {
		if (data.streamAuth) player.streamAuth = data.streamAuth
	})

	const navLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/albums', label: 'Albums' },
		{ href: '/artists', label: 'Artists' },
		{ href: '/songs', label: 'Songs' },
		{ href: '/playlists', label: 'Playlists' },
		{ href: '/posts', label: 'Posts' }
	]

</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="app">
	{#if data.user}
		<nav class="sidebar">
			<a href="/" class="logo">Sole Seeker</a>
			<form action="/search" method="get" class="search-form">
				<input
					name="q"
					type="search"
					placeholder="Search…"
					value={page.url.pathname === '/search' ? (page.url.searchParams.get('q') ?? '') : ''}
					class="search-input"
				/>
			</form>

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
			<div class="sidebar-footer">
				<a href="/profile/{data.user.username}" class="profile-link">
					<img src="/api/avatar/{data.user.username}?v={data.avatarVersion}" alt={data.user.username} class="profile-avatar" />
					<span>{data.displayName ?? data.user.username}</span>
				</a>
				<ThemePicker />
			</div>
		</nav>
	{/if}

	<div class="content">
		{@render children()}
		{#if player.tracks.length && player.streamAuth}
			<Player
				tracks={player.tracks}
				index={player.index}
				albumCoverArt={player.albumCoverArt}
				streamAuth={player.streamAuth}
				onIndexChange={(i) => (player.index = i)}
			/>
		{/if}
	</div>
</div>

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
		border-right: 1px solid color-mix(in srgb, var(--color) 10%, transparent);
		position: sticky;
		top: 0;
		height: 100vh;
	}

	.sidebar-footer {
		margin-top: auto;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.profile-link {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		text-decoration: none;
		color: inherit;
		font-size: 0.85rem;
		font-weight: 600;
		padding: 0.25rem 0;
	}

	.profile-link:hover { text-decoration: none; opacity: 0.8; }

	.profile-avatar {
		width: 28px;
		height: 28px;
		border-radius: 50%;
		object-fit: cover;
	}

	.logo {
		font-weight: 700;
		font-size: 1.1rem;
		text-decoration: none;
		color: inherit;
	}

	.search-form { display: contents; }

	.search-input {
		width: 100%;
		padding: 0.375rem 0.625rem;
		border: 1px solid color-mix(in srgb, var(--color) 15%, transparent);
		border-radius: 4px;
		background: color-mix(in srgb, var(--color) 5%, transparent);
		color: inherit;
		font-size: 0.85rem;
	}

	.search-input::placeholder { color: color-mix(in srgb, var(--color) 35%, transparent); }
	.search-input:focus { outline: none; border-color: color-mix(in srgb, var(--color) 40%, transparent); }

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
		color: color-mix(in srgb, var(--color) 60%, transparent);
		font-size: 0.9rem;
	}

	li a:hover {
		background: color-mix(in srgb, var(--color) 6%, transparent);
		color: var(--color);
	}

	li a.active {
		background: color-mix(in srgb, var(--color) 10%, transparent);
		color: var(--color);
		font-weight: 600;
	}

	.content {
		min-width: 0;
	}
</style>
