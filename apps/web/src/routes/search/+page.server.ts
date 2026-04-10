import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'

export const load = async ({ cookies, url }) => {
	const q = url.searchParams.get('q')?.trim() ?? ''
	if (!q) return { q, artists: [], albums: [], songs: [] }

	const { username, password } = JSON.parse(cookies.get('auth')!)
	const client = createClient(NAVIDROME_URL, username, password)

	const { searchResult3 } = await client.search3({
		query: q,
		artistCount: 5,
		albumCount: 10,
		songCount: 20
	})

	return {
		q,
		artists: searchResult3.artist ?? [],
		albums: searchResult3.album ?? [],
		songs: searchResult3.song ?? []
	}
}
