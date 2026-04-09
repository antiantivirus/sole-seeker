<script lang="ts">
	let { data } = $props()
</script>

<main>
	<h1>New Albums</h1>
	<div class="grid">
		{#each data.albums as album}
			<div class="album">
				<a href="/album/{album.id}">
					<img src="/api/cover/{album.coverArt}" alt={album.name} />
				</a>
				<span class="name">
					<a href="/album/{album.id}">{album.name}</a>
				</span>
				<span class="artist">{album.artist}</span>
			</div>
		{/each}
	</div>
</main>

<style>
	main {
		padding: 2rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
		gap: 1.5rem;
		margin-top: 1.5rem;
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
