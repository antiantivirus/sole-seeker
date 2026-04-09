import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'

export const load = async ({ cookies }) => {
	const { username, password } = JSON.parse(cookies.get('auth')!)
	const client = createClient(NAVIDROME_URL, username, password)
	const { playlists } = await client.getPlaylists()
	return { playlists: playlists.playlist ?? [] }
}
