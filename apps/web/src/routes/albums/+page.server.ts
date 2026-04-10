import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'
import type { PageServerLoad } from './$types'

const PAGE_SIZE = 24

export const load: PageServerLoad = async ({ cookies, url }) => {
	const offset = Number(url.searchParams.get('offset') ?? 0)
	const { username, password } = JSON.parse(cookies.get('auth')!)
	const client = createClient(NAVIDROME_URL, username, password)
	const { albumList2 } = await client.getAlbumList2({
		type: 'alphabeticalByName',
		size: PAGE_SIZE,
		offset
	})
	return { albums: albumList2.album ?? [], offset, pageSize: PAGE_SIZE }
}
