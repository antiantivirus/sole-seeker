import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'
import type { PageServerLoad } from './$types'

const PAGE_SIZE = 50

export const load: PageServerLoad = async ({ cookies, url }) => {
	const offset = Number(url.searchParams.get('offset') ?? 0)
	const { username, password } = JSON.parse(cookies.get('auth')!)
	const client = createClient(NAVIDROME_URL, username, password)
	const { artists } = await client.getArtists()

	const all = (artists.index ?? []).flatMap(group => group.artist)
	const page = all.slice(offset, offset + PAGE_SIZE)

	return { artists: page, total: all.length, offset, pageSize: PAGE_SIZE }
}
