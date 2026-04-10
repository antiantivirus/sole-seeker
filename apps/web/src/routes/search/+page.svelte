<script lang="ts">
	import { player, play } from '$lib/player.svelte.ts'

	let { data } = $props()

	const LOSSLESS = new Set(['FLAC', 'ALAC', 'WAV', 'AIFF', 'APE', 'WV', 'TTA'])

	function qualityLabel(song: typeof data.songs[0]): string {
		const suffix = (song.suffix ?? '').toUpperCase()
		if (!suffix) return ''
		if (LOSSLESS.has(suffix)) return suffix
		if (song.bitRate) return `${song.bitRate}k`
		return suffix
	}

</script>

<main>
	{#if !data.q}
		<p class="hint">Type something in the search bar to get started.</p>
	{:else if !data.artists.length && !data.albums.length && !data.songs.length}
		<p class="hint">No results for <strong>{data.q}</strong></p>
	{:else}
		{#if data.artists.length}
			<section>
				<h2>Artists</h2>
				<ul class="artist-list">
					{#each data.artists as artist}
						<li>
							<a href="/artist/{artist.id}" class="artist-row">
								<span class="artist-name">{artist.name}</span>
								<span class="artist-meta">{artist.albumCount} album{artist.albumCount === 1 ? '' : 's'}</span>
							</a>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		{#if data.albums.length}
			<section>
				<h2>Albums</h2>
				<ul class="album-list">
					{#each data.albums as album}
						<li>
							<a href="/albums/{album.id}" class="album-row">
								<img src="/api/cover/{album.id}" alt={album.name} class="album-art" />
								<span class="album-name">{album.name}</span>
								<span class="album-artist">{album.artist}</span>
								<span class="album-year">{album.year ?? ''}</span>
							</a>
						</li>
					{/each}
				</ul>
			</section>
		{/if}

		{#if data.songs.length}
			<section>
				<h2>Songs</h2>
				<table>
					<thead>
						<tr>
							<th>Title</th>
							<th>Artist</th>
							<th>Album</th>
							<th class="num">Quality</th>
							<th class="num">Duration</th>
						</tr>
					</thead>
					<tbody>
						{#each data.songs as song, i}
							<tr
								class:playing={player.tracks[player.index]?.id === song.id}
								onclick={() => play([song], 0, '')}
							>
								<td>{song.title}</td>
								<td class="muted">{song.artist ?? '—'}</td>
								<td class="muted">
									{#if song.albumId}
										<a href="/albums/{song.albumId}" onclick={(e) => e.stopPropagation()}>{song.album ?? '—'}</a>
									{:else}
										{song.album ?? '—'}
									{/if}
								</td>
								<td class="num quality">{qualityLabel(song)}</td>
								<td class="num muted">{song.duration ? `${Math.floor(song.duration / 60)}:${String(song.duration % 60).padStart(2, '0')}` : '—'}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</section>
		{/if}
	{/if}
</main>

<style>
	main {
		padding: 2rem;
		padding-bottom: 8rem;
		max-width: 800px;
	}

	.hint {
		color: color-mix(in srgb, var(--color) 45%, transparent);
		font-size: 0.9rem;
		margin-top: 1rem;
	}

	section {
		margin-bottom: 2.5rem;
	}

	h2 {
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.07em;
		color: color-mix(in srgb, var(--color) 45%, transparent);
		margin: 0 0 0.75rem;
	}

	/* Artists */
	.artist-list, .album-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}

	.artist-row, .album-row {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.4rem 0.5rem;
		border-radius: 4px;
		text-decoration: none;
		color: inherit;
	}

	.artist-row:hover, .album-row:hover {
		background: color-mix(in srgb, var(--color) 6%, transparent);
	}

	.artist-name { font-size: 0.9rem; flex: 1; }

	.artist-meta {
		font-size: 0.8rem;
		color: color-mix(in srgb, var(--color) 45%, transparent);
	}

	/* Albums */
	.album-art {
		width: 36px;
		height: 36px;
		border-radius: 2px;
		object-fit: cover;
		flex-shrink: 0;
	}

	.album-name { font-size: 0.9rem; flex: 1; }

	.album-artist, .album-year {
		font-size: 0.8rem;
		color: color-mix(in srgb, var(--color) 45%, transparent);
	}

	/* Songs table */
	table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.875rem;
	}

	th {
		text-align: left;
		font-size: 0.7rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		color: color-mix(in srgb, var(--color) 40%, transparent);
		padding: 0 0.5rem 0.5rem;
		border-bottom: 1px solid color-mix(in srgb, var(--color) 10%, transparent);
	}

	td {
		padding: 0.5rem;
		border-bottom: 1px solid color-mix(in srgb, var(--color) 6%, transparent);
	}

	tbody tr { cursor: pointer; }
	tbody tr:hover td { background: color-mix(in srgb, var(--color) 5%, transparent); }
	tbody tr.playing td { color: color-mix(in srgb, var(--color) 60%, var(--bg)); font-weight: 600; }

	.muted { color: color-mix(in srgb, var(--color) 55%, transparent); }
	.muted a { color: inherit; text-decoration: none; }
	.muted a:hover { text-decoration: underline; }
	.num { text-align: right; }

	.quality {
		font-size: 0.75rem;
		color: color-mix(in srgb, var(--color) 45%, transparent);
		font-variant-numeric: tabular-nums;
	}
</style>
