import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'

export const load = async ({ cookies, params }) => {
	const { username, password } = JSON.parse(cookies.get('auth')!)
	const client = createClient(NAVIDROME_URL, username, password)
	const { artist } = await client.getArtist({ id: params.id })
	return { artist, albums: artist.album ?? [] }
}
