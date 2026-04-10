<script lang="ts">
	let { data } = $props()

	const prevOffset = $derived(Math.max(0, data.offset - data.pageSize))
	const nextOffset = $derived(data.offset + data.pageSize)
	const hasPrev = $derived(data.offset > 0)
	const hasNext = $derived(data.albums.length === data.pageSize)
</script>

<main>
	<div class="header">
		<h1>Albums</h1>
		<div class="pagination">
			<a href="/albums?offset={prevOffset}" class="page-btn" class:disabled={!hasPrev} aria-disabled={!hasPrev}>&#8592; Prev</a>
			<span class="page-info">{data.offset + 1}–{data.offset + data.albums.length}</span>
			<a href="/albums?offset={nextOffset}" class="page-btn" class:disabled={!hasNext} aria-disabled={!hasNext}>Next &#8594;</a>
		</div>
	</div>
	<div class="grid">
		{#each data.albums as album}
			<div class="album">
				<a href="/albums/{album.id}">
					<img src="/api/cover/{album.coverArt}" alt={album.name} />
				</a>
				<span class="name">
					<a href="/albums/{album.id}">{album.name}</a>
				</span>
				<span class="artist">{album.artist}</span>
			</div>
		{/each}
	</div>
</main>

<style>
	main {
		padding: 2rem;
		padding-bottom: 8rem;
	}

	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.5rem;
	}

	h1 { margin: 0; }

	.pagination {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-size: 0.85rem;
	}

	.page-btn {
		text-decoration: none;
		color: inherit;
		padding: 0.25rem 0.625rem;
		border: 1px solid color-mix(in srgb, var(--color) 20%, transparent);
		border-radius: 4px;
	}

	.page-btn:hover:not(.disabled) { background: color-mix(in srgb, var(--color) 8%, transparent); }
	.page-btn.disabled { opacity: 0.3; pointer-events: none; }

	.page-info { color: color-mix(in srgb, var(--color) 50%, transparent); }

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
		gap: 1.5rem;
	}

	.album {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.album a {
		color: inherit;
		text-decoration: none;
	}

	.album a:hover {
		text-decoration: underline;
	}

	.album img {
		width: 100%;
		aspect-ratio: 1;
		object-fit: cover;
		border-radius: 4px;
		display: block;
	}

	.album a:hover img {
		opacity: 0.8;
	}

	.name {
		font-size: 0.875rem;
		font-weight: 600;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.artist {
		font-size: 0.75rem;
		color: #666;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
