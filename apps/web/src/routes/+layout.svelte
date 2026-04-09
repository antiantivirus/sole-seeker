<script lang="ts">
	import favicon from '$lib/assets/favicon.svg'
	import Player from '$lib/components/Player.svelte'
	import { player } from '$lib/player.svelte.ts'

	let { children, data } = $props()

	$effect(() => {
		if (data.streamAuth) player.streamAuth = data.streamAuth
	})
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}

{#if player.tracks.length && player.streamAuth}
	<Player
		tracks={player.tracks}
		index={player.index}
		albumCoverArt={player.albumCoverArt}
		streamAuth={player.streamAuth}
		onIndexChange={(i) => (player.index = i)}
	/>
{/if}
