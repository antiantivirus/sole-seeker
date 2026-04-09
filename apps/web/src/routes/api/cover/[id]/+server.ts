import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'
import { error } from '@sveltejs/kit'

export const GET = async ({ params, cookies }) => {
	const cookie = cookies.get('auth')
	if (!cookie) error(401)

	const { username, password } = JSON.parse(cookie)
	const client = createClient(NAVIDROME_URL, username, password)
	const response = await client.getCoverArt({ id: params.id, size: 300 })

	return new Response(response.body, {
		headers: {
			'Content-Type': response.headers.get('Content-Type') ?? 'image/jpeg',
			'Cache-Control': 'public, max-age=86400'
		}
	})
}
