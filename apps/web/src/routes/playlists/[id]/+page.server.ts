import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'

export const load = async ({ params, cookies }) => {
	const { username, password } = JSON.parse(cookies.get('auth')!)
	const client = createClient(NAVIDROME_URL, username, password)
	const { playlist } = await client.getPlaylist({ id: params.id })
	return { playlist }
}
