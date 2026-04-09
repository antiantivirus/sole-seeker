import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'

export const load = async ({ cookies }) => {
	const { username, password } = JSON.parse(cookies.get('auth')!)
	const client = createClient(NAVIDROME_URL, username, password)

	const [{ albumList2 }, session] = await Promise.all([
		client.getAlbumList2({ type: 'newest', size: 24 }),
		client.navidromeSession()
	])

	return {
		albums: albumList2.album ?? [],
		streamAuth: {
			url: NAVIDROME_URL,
			username: session.username,
			token: session.subsonicToken,
			salt: session.subsonicSalt
		}
	}
}
