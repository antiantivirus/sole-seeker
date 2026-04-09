import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'

export const load = async ({ cookies }) => {
	const { username, password } = JSON.parse(cookies.get('auth')!)
	const client = createClient(NAVIDROME_URL, username, password)
	const { randomSongs } = await client.getRandomSongs({ size: 50 })
	return { songs: randomSongs.song ?? [] }
}
