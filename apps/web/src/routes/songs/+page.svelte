<script lang="ts">
	import TrackList from '$lib/components/TrackList.svelte'

	let { data } = $props()
</script>

<main>
	<h1>Songs</h1>
	<TrackList tracks={data.songs} />
</main>

<style>
	main {
		padding: 2rem;
		padding-bottom: 8rem;
	}
</style>
