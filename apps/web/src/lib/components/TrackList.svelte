<script lang="ts">
	import type { Child } from '@sole-seeker/subsonic'
	import { play, player } from '$lib/player.svelte.ts'

	type Props = {
		tracks: Child[]
		albumCoverArt?: string
		queueId?: string // used to detect if this list is the active queue
	}

	let { tracks, albumCoverArt = '', queueId = '' }: Props = $props()

	function fmt(secs: number) {
		if (!secs) return '0:00'
		const m = Math.floor(secs / 60)
		const s = (secs % 60).toString().padStart(2, '0')
		return `${m}:${s}`
	}

	const isActiveQueue = $derived(
		queueId !== '' && player.tracks[0]?.id === tracks[0]?.id && player.tracks.length === tracks.length
	)
</script>

<ol class="tracklist">
	{#each tracks as track, i}
		<li>
			<button
				class="track"
				class:active={isActiveQueue && player.index === i}
				onclick={() => play(tracks, i, albumCoverArt)}
			>
				<span class="num">{track.track ?? i + 1}</span>
				<span class="title">{track.title}</span>
				<span class="artist">{track.artist}</span>
				<span class="duration">{fmt(track.duration ?? 0)}</span>
			</button>
		</li>
	{/each}
</ol>

<style>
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
		grid-template-columns: 2rem 1fr 1fr auto;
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

	.artist {
		font-size: 0.875rem;
		color: #666;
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
