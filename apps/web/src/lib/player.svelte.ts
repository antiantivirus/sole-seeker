import type { Child } from '@sole-seeker/subsonic'

export type StreamAuth = {
	url: string
	username: string
	token: string
	salt: string
}

export const player = $state({
	tracks: [] as Child[],
	index: 0,
	albumCoverArt: '',
	streamAuth: null as StreamAuth | null
})

export function play(tracks: Child[], index: number, albumCoverArt: string) {
	player.tracks = tracks
	player.index = index
	player.albumCoverArt = albumCoverArt
}
