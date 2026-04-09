import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'

const PAGE_SIZE = 50

export const load = async ({ cookies, url }) => {
	const offset = Number(url.searchParams.get('offset') ?? 0)
	const { username, password } = JSON.parse(cookies.get('auth')!)
	const client = createClient(NAVIDROME_URL, username, password)
	const { searchResult3 } = await client.search3({
		query: '',
		songCount: PAGE_SIZE,
		songOffset: offset,
		albumCount: 0,
		artistCount: 0
	})
	return {
		songs: searchResult3.song ?? [],
		offset,
		pageSize: PAGE_SIZE
	}
}
