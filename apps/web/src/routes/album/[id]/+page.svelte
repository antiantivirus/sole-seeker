<script lang="ts">
	import { play, player } from '$lib/player.svelte.ts'

	let { data } = $props()

	const { album } = data
	const tracks = album.song ?? []

	function fmt(secs: number) {
		if (!secs) return '0:00'
		const m = Math.floor(secs / 60)
		const s = (secs % 60).toString().padStart(2, '0')
		return `${m}:${s}`
	}

	const isThisAlbumPlaying = $derived(
		player.tracks.length > 0 && player.tracks[0].albumId === album.id
	)
</script>

<main>
	<div class="header">
		<img src="/api/cover/{album.coverArt}" alt={album.name} class="cover" />
		<div class="meta">
			<h1>{album.name}</h1>
			<p class="artist">{album.artist}</p>
			{#if album.year}<p class="detail">{album.year}</p>{/if}
			<p class="detail">{tracks.length} tracks</p>
			<button class="play-all" onclick={() => play(tracks, 0, album.coverArt ?? '')}>
				Play all
			</button>
		</div>
	</div>

	<ol class="tracklist">
		{#each tracks as track, i}
			<li>
				<button
					class="track"
					class:active={isThisAlbumPlaying && player.index === i}
					onclick={() => play(tracks, i, album.coverArt ?? '')}
				>
					<span class="num">{track.track ?? i + 1}</span>
					<span class="title">{track.title}</span>
					<span class="duration">{fmt(track.duration ?? 0)}</span>
				</button>
			</li>
		{/each}
	</ol>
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

	.artist {
		font-size: 1rem;
		color: #444;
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

	.tracklist {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.tracklist li {
		border-bottom: 1px solid #f0f0f0;
	}

	.track {
		display: grid;
		grid-template-columns: 2rem 1fr auto;
		align-items: center;
		gap: 0.75rem;
		width: 100%;
		padding: 0.625rem 0.5rem;
		background: none;
		border: none;
		cursor: pointer;
		color: inherit;
		text-align: left;
		border-radius: 4px;
	}

	.track:hover {
		background: #f5f5f5;
	}

	.track.active {
		font-weight: 600;
	}

	.num {
		font-size: 0.875rem;
		color: #aaa;
		text-align: right;
	}

	.track.active .num {
		color: #000;
	}

	.title {
		font-size: 0.875rem;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.duration {
		font-size: 0.8rem;
		color: #aaa;
		font-variant-numeric: tabular-nums;
	}
</style>
