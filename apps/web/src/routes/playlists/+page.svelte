<script lang="ts">
	let { data } = $props()
</script>

<main>
	<h1>Playlists</h1>
	<div class="grid">
		{#each data.playlists as playlist}
			<a href="/playlists/{playlist.id}" class="playlist">
				<img src="/api/cover/{playlist.coverArt}" alt={playlist.name} />
				<span class="name">{playlist.name}</span>
				<span class="count">{playlist.songCount} tracks</span>
			</a>
		{:else}
			<p class="empty">No playlists yet.</p>
		{/each}
	</div>
</main>

<style>
	main {
		padding: 2rem;
		padding-bottom: 8rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
		gap: 1.5rem;
		margin-top: 1.5rem;
	}

	.playlist {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		text-decoration: none;
		color: inherit;
	}

	.playlist img {
		width: 100%;
		aspect-ratio: 1;
		object-fit: cover;
		border-radius: 4px;
		display: block;
	}

	.playlist:hover img {
		opacity: 0.8;
	}

	.name {
		font-size: 0.875rem;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.count {
		font-size: 0.75rem;
		color: #666;
	}

	.empty {
		color: #888;
		font-size: 0.875rem;
	}
</style>
