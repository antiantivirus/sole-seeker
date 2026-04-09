<script lang="ts">
	import type { AlbumWithSongsID3, Child } from '@sole-seeker/subsonic'
	import Player from '$lib/components/Player.svelte'

	let { data } = $props()

	let playerTracks = $state<Child[]>([])
	let playerIndex = $state(0)
	let playerAlbumCoverArt = $state('')

	async function playAlbum(albumId: string, fallbackCoverArt: string) {
		const res = await fetch(`/api/album/${albumId}`)
		const album: AlbumWithSongsID3 = await res.json()
		playerTracks = album.song ?? []
		playerAlbumCoverArt = fallbackCoverArt
		playerIndex = 0
	}
</script>

<main>
	<h1>New Albums</h1>
	<div class="grid">
		{#each data.albums as album}
			<button class="album" onclick={() => playAlbum(album.id, album.coverArt ?? '')}>
				<img src="/api/cover/{album.coverArt}" alt={album.name} />
				<span class="name">{album.name}</span>
				<span class="artist">{album.artist}</span>
			</button>
		{/each}
	</div>
</main>

{#if playerTracks.length}
	<Player
		tracks={playerTracks}
		index={playerIndex}
		albumCoverArt={playerAlbumCoverArt}
		streamAuth={data.streamAuth}
		onIndexChange={(i) => (playerIndex = i)}
	/>
{/if}

<style>
	main {
		padding: 2rem;
		padding-bottom: 8rem;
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
		background: none;
		border: none;
		cursor: pointer;
		padding: 0;
		color: inherit;
		text-align: left;
	}

	.album:hover img {
		opacity: 0.8;
	}

	.album img {
		width: 100%;
		aspect-ratio: 1;
		object-fit: cover;
		border-radius: 4px;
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
