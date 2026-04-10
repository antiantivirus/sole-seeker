<script lang="ts">
	import type { Child } from '@sole-seeker/subsonic'
	import { play, player } from '$lib/player.svelte.ts'

	type Props = {
		tracks: Child[]
		albumCoverArt?: string
		queueId?: string
		showAlbum?: boolean
	}

	let { tracks, albumCoverArt = '', queueId = '', showAlbum = false }: Props = $props()

	function fmt(secs: number) {
		if (!secs) return '0:00'
		const m = Math.floor(secs / 60)
		const s = (secs % 60).toString().padStart(2, '0')
		return `${m}:${s}`
	}

	const LOSSLESS = new Set(['FLAC', 'ALAC', 'WAV', 'AIFF', 'APE', 'WV', 'TTA'])

	function qualityLabel(track: Child): string {
		const suffix = (track.suffix ?? '').toUpperCase()
		if (!suffix) return ''
		if (LOSSLESS.has(suffix)) return suffix
		if (track.bitRate) return `${track.bitRate}k`
		return suffix
	}


	const isActiveQueue = $derived(
		queueId !== '' &&
		player.tracks[0]?.id === tracks[0]?.id &&
		player.tracks.length === tracks.length
	)
</script>

<table>
	<thead>
		<tr>
			<th class="num">#</th>
			<th class="title">Title</th>
			<th class="artist">Artist</th>
			{#if showAlbum}<th class="album">Album</th>{/if}
			<th class="quality">Quality</th>
			<th class="duration">Duration</th>
		</tr>
	</thead>
	<tbody>
		{#each tracks as track, i}
			<tr
				class:active={isActiveQueue && player.index === i}
				onclick={() => play(tracks, i, albumCoverArt)}
				role="button"
				tabindex="0"
				onkeydown={(e) => e.key === 'Enter' && play(tracks, i, albumCoverArt)}
			>
				<td class="num">{track.track ?? i + 1}</td>
				<td class="title">{track.title}</td>
				<td class="artist">{track.artist}</td>
				{#if showAlbum}<td class="album">{track.album}</td>{/if}
				<td class="quality">{qualityLabel(track)}</td>
				<td class="duration">{fmt(track.duration ?? 0)}</td>
			</tr>
		{/each}
	</tbody>
</table>

<style>
	tbody tr {
		cursor: pointer;
	}

	tbody tr.active {
		font-weight: 600;
	}

	.num {
		width: 2.5rem;
		color: #aaa;
		text-align: right;
	}

	tbody tr.active .num {
		color: #000;
	}

	.title { max-width: 280px; }

	.artist, .album {
		max-width: 200px;
		color: #555;
	}

	.quality {
		width: 4.5rem;
		text-align: right;
		font-size: 0.75rem;
		font-variant-numeric: tabular-nums;
		color: color-mix(in srgb, var(--color) 45%, transparent);
	}

	.duration {
		width: 4rem;
		text-align: right;
		color: #aaa;
		font-variant-numeric: tabular-nums;
	}
</style>
