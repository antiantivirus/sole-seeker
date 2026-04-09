<script lang="ts">
	import TrackList from '$lib/components/TrackList.svelte'
	import { play } from '$lib/player.svelte.ts'

	let { data } = $props()

	const { playlist } = data
	const tracks = playlist.entry ?? []
</script>

<main>
	<div class="header">
		<img src="/api/cover/{playlist.coverArt}" alt={playlist.name} class="cover" />
		<div class="meta">
			<h1>{playlist.name}</h1>
			{#if playlist.comment}<p class="comment">{playlist.comment}</p>{/if}
			<p class="detail">{tracks.length} tracks</p>
			<button class="play-all" onclick={() => play(tracks, 0, playlist.coverArt ?? '')}>
				Play all
			</button>
		</div>
	</div>

	<TrackList {tracks} albumCoverArt={playlist.coverArt ?? ''} queueId={playlist.id} />
</main>

<style>
	main {
		padding: 2rem;
		padding-bottom: 8rem;
		max-width: 800px;
	}

	.header {
		display: flex;
		gap: 2rem;
		align-items: flex-end;
		margin-bottom: 2rem;
	}

	.cover {
		width: 200px;
		height: 200px;
		object-fit: cover;
		border-radius: 4px;
		flex-shrink: 0;
	}

	.meta {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	h1 {
		margin: 0;
		font-size: 1.75rem;
	}

	.comment {
		font-size: 0.875rem;
		color: #555;
		margin: 0;
	}

	.detail {
		font-size: 0.875rem;
		color: #888;
		margin: 0;
	}

	.play-all {
		margin-top: 0.75rem;
		padding: 0.5rem 1.25rem;
		background: #000;
		color: #fff;
		border: none;
		border-radius: 4px;
		font-size: 0.875rem;
		cursor: pointer;
		align-self: flex-start;
	}

	.play-all:hover {
		background: #333;
	}
</style>
