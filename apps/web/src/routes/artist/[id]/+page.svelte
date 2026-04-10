<script lang="ts">
	let { data } = $props()
	const { artist, albums } = $derived(data)
</script>

<main>
	<h1>{artist.name}</h1>
	<p class="meta">{albums.length} album{albums.length === 1 ? '' : 's'}</p>

	<div class="grid">
		{#each albums as album}
			<a href="/albums/{album.id}" class="album-card">
				<img src="/api/cover/{album.id}" alt={album.name} class="cover" />
				<p class="album-name">{album.name}</p>
				{#if album.year}
					<p class="album-year">{album.year}</p>
				{/if}
			</a>
		{/each}
	</div>
</main>

<style>
	main {
		padding: 2rem;
		padding-bottom: 8rem;
	}

	h1 { margin-bottom: 0.25rem; }

	.meta {
		font-size: 0.85rem;
		color: color-mix(in srgb, var(--color) 45%, transparent);
		margin-bottom: 2rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
		gap: 1.25rem;
	}

	.album-card {
		text-decoration: none;
		color: inherit;
	}

	.cover {
		width: 100%;
		aspect-ratio: 1;
		object-fit: cover;
		border-radius: 4px;
		display: block;
		margin-bottom: 0.5rem;
	}

	.album-card:hover .cover { opacity: 0.85; }

	.album-name {
		font-size: 0.875rem;
		font-weight: 600;
		margin: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.album-year {
		font-size: 0.8rem;
		color: color-mix(in srgb, var(--color) 45%, transparent);
		margin: 0.15rem 0 0;
	}
</style>
