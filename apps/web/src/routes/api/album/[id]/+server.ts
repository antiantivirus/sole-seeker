import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'
import { error, json } from '@sveltejs/kit'

export const GET = async ({ params, cookies }) => {
	const cookie = cookies.get('auth')
	if (!cookie) error(401)

	const { username, password } = JSON.parse(cookie)
	const client = createClient(NAVIDROME_URL, username, password)
	const { album } = await client.getAlbum({ id: params.id })
	return json(album)
}
