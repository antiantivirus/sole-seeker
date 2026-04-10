<script lang="ts">
	import type { Child } from '@sole-seeker/subsonic'

	type StreamAuth = {
		url: string
		username: string
		token: string
		salt: string
	}

	type Props = {
		tracks: Child[]
		index: number
		albumCoverArt: string
		streamAuth: StreamAuth
		onIndexChange: (i: number) => void
	}

	let { tracks, index, albumCoverArt, streamAuth, onIndexChange }: Props = $props()

	let audioEl = $state<HTMLAudioElement | null>(null)
	let paused = $state(true)
	let currentTime = $state(0)
	let duration = $state(0)

	const track = $derived(tracks[index])

	function streamUrl(id: string) {
		const { url, username, token, salt } = streamAuth
		return `${url}/rest/stream?id=${id}&u=${username}&t=${token}&s=${salt}&v=1.16.1&c=sole-seeker`
	}

	function fmt(secs: number) {
		if (!secs || isNaN(secs)) return '0:00'
		const m = Math.floor(secs / 60)
		const s = Math.floor(secs % 60).toString().padStart(2, '0')
		return `${m}:${s}`
	}

	function seek(e: Event) {
		if (!audioEl) return
		audioEl.currentTime = Number((e.target as HTMLInputElement).value)
	}

	function prev() {
		if (index > 0) onIndexChange(index - 1)
	}

	function next() {
		if (index < tracks.length - 1) onIndexChange(index + 1)
	}

	$effect(() => {
		if (audioEl && track) {
			audioEl.src = streamUrl(track.id)
			audioEl.play()
		}
	})
</script>

<div class="player">
	<audio
		bind:this={audioEl}
		bind:paused
		bind:currentTime
		bind:duration
		onended={next}
	></audio>

	<img
		src="/api/cover/{track.coverArt ?? albumCoverArt}"
		alt={track.title}
		class="thumb"
	/>

	<div class="info">
		<span class="title">{track.title}</span>
		<span class="artist">{track.artist}</span>
	</div>

	<div class="controls">
		<button onclick={prev} disabled={index === 0} aria-label="Previous">&#9664;&#9664;</button>
		<button
			class="play"
			onclick={() => paused ? audioEl?.play() : audioEl?.pause()}
			aria-label={paused ? 'Play' : 'Pause'}
		>
			{paused ? '▶' : '⏸'}
		</button>
		<button onclick={next} disabled={index >= tracks.length - 1} aria-label="Next">&#9654;&#9654;</button>
	</div>

	<div class="progress">
		<span class="time">{fmt(currentTime)}</span>
		<input
			type="range"
			min="0"
			max={duration || 0}
			value={currentTime}
			oninput={seek}
		/>
		<span class="time">{fmt(duration)}</span>
	</div>

</div>

<style>
	.player {
		position: sticky;
		bottom: 0;
		background: color-mix(in srgb, var(--bg) 92%, var(--color));
		color: var(--color);
		display: grid;
		grid-template-columns: auto 1fr auto;
		grid-template-rows: auto auto;
		align-items: center;
		gap: 0.75rem 1rem;
		padding: 0.75rem 1.5rem;
		z-index: 100;
		border-top: 1px solid color-mix(in srgb, var(--color) 10%, transparent);
		backdrop-filter: blur(8px);
	}

	.thumb {
		width: 48px;
		height: 48px;
		object-fit: cover;
		border-radius: 2px;
		grid-row: 1 / 3;
	}

	.info {
		display: flex;
		flex-direction: column;
		overflow: hidden;
		grid-column: 2;
		grid-row: 1;
	}

	.title {
		font-size: 0.875rem;
		font-weight: 600;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.artist {
		font-size: 0.75rem;
		color: color-mix(in srgb, var(--color) 55%, transparent);
	}

	.controls {
		display: flex;
		gap: 0.5rem;
		align-items: center;
		grid-column: 3;
		grid-row: 1;
	}

	.controls button {
		background: none;
		border: none;
		color: var(--color);
		cursor: pointer;
		font-size: 0.875rem;
		padding: 0.25rem 0.375rem;
	}

	.controls button:disabled {
		color: color-mix(in srgb, var(--color) 25%, transparent);
		cursor: default;
	}

	.controls .play {
		font-size: 1.25rem;
	}

	.progress {
		grid-column: 2 / 4;
		grid-row: 2;
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.progress input[type='range'] {
		flex: 1;
		accent-color: var(--color);
		height: 3px;
	}

	.time {
		font-size: 0.7rem;
		color: color-mix(in srgb, var(--color) 55%, transparent);
		font-variant-numeric: tabular-nums;
		min-width: 2.5rem;
	}

	.time:last-child {
		text-align: right;
	}

</style>
