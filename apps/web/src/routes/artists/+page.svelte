<script lang="ts">
	let { data } = $props()

	const prevOffset = $derived(Math.max(0, data.offset - data.pageSize))
	const nextOffset = $derived(data.offset + data.pageSize)
	const hasPrev = $derived(data.offset > 0)
	const hasNext = $derived(data.offset + data.pageSize < data.total)
</script>

<main>
	<div class="header">
		<h1>Artists</h1>
		<div class="pagination">
			<a href="/artists?offset={prevOffset}" class="page-btn" class:disabled={!hasPrev} aria-disabled={!hasPrev}>&#8592; Prev</a>
			<span class="page-info">{data.offset + 1}–{data.offset + data.artists.length} of {data.total}</span>
			<a href="/artists?offset={nextOffset}" class="page-btn" class:disabled={!hasNext} aria-disabled={!hasNext}>Next &#8594;</a>
		</div>
	</div>

	<ul>
		{#each data.artists as artist}
			<li>
				<a href="/artist/{artist.id}">
					<span class="name">{artist.name}</span>
					<span class="meta">{artist.albumCount} album{artist.albumCount === 1 ? '' : 's'}</span>
				</a>
			</li>
		{/each}
	</ul>
</main>

<style>
	main {
		padding: 2rem;
		padding-bottom: 8rem;
		max-width: 700px;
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

	ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	a {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.375rem 0.5rem;
		border-radius: 4px;
		text-decoration: none;
		color: inherit;
	}

	a:hover { background: color-mix(in srgb, var(--color) 6%, transparent); }

	.name { flex: 1; font-size: 0.9rem; }

	.meta {
		font-size: 0.8rem;
		color: color-mix(in srgb, var(--color) 40%, transparent);
	}
</style>
