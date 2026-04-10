import { createClient } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'
import { marked } from 'marked'
import db from '$lib/server/db'
import { getAllPosts } from '@sole-seeker/social'
import type { PageServerLoad } from './$types'

marked.setOptions({ breaks: true })

export const load: PageServerLoad = async ({ cookies }) => {
	const { username, password } = JSON.parse(cookies.get('auth')!)
	const client = createClient(NAVIDROME_URL, username, password)

	const [{ albumList2 }, rawPosts] = await Promise.all([
		client.getAlbumList2({ type: 'newest', size: 12 }),
		Promise.resolve(getAllPosts(db, 8, 0))
	])

	const posts = rawPosts.map(post => ({
		...post,
		content_html: marked.parse(post.content) as string
	}))

	return {
		albums: albumList2.album ?? [],
		posts
	}
}
