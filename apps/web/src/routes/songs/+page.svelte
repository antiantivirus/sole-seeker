<script lang="ts">
	import TrackList from '$lib/components/TrackList.svelte'

	let { data } = $props()

	const prevOffset = $derived(Math.max(0, data.offset - data.pageSize))
	const nextOffset = $derived(data.offset + data.pageSize)
	const hasPrev = $derived(data.offset > 0)
	const hasNext = $derived(data.songs.length === data.pageSize)
</script>

<main>
	<div class="header">
		<h1>Songs</h1>
		<div class="pagination">
			<a
				href="/songs?offset={prevOffset}"
				class="page-btn"
				class:disabled={!hasPrev}
				aria-disabled={!hasPrev}
			>&#8592; Prev</a>
			<span class="page-info">
				{data.offset + 1}–{data.offset + data.songs.length}
			</span>
			<a
				href="/songs?offset={nextOffset}"
				class="page-btn"
				class:disabled={!hasNext}
				aria-disabled={!hasNext}
			>Next &#8594;</a>
		</div>
	</div>

	<TrackList tracks={data.songs} showAlbum />

	<div class="pagination bottom">
		<a
			href="/songs?offset={prevOffset}"
			class="page-btn"
			class:disabled={!hasPrev}
			aria-disabled={!hasPrev}
		>&#8592; Prev</a>
		<span class="page-info">
			{data.offset + 1}–{data.offset + data.songs.length}
		</span>
		<a
			href="/songs?offset={nextOffset}"
			class="page-btn"
			class:disabled={!hasNext}
			aria-disabled={!hasNext}
		>Next &#8594;</a>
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

	h1 {
		margin: 0;
	}

	.pagination {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.pagination.bottom {
		margin-top: 1.5rem;
		justify-content: center;
	}

	.page-btn {
		padding: 0.375rem 0.875rem;
		border: 1px solid #ddd;
		border-radius: 4px;
		text-decoration: none;
		color: #000;
		font-size: 0.875rem;
	}

	.page-btn:hover:not(.disabled) {
		background: #f5f5f5;
	}

	.page-btn.disabled {
		color: #bbb;
		pointer-events: none;
		border-color: #eee;
	}

	.page-info {
		font-size: 0.875rem;
		color: #666;
	}
</style>
