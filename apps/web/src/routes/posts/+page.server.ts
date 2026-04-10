import { fail } from '@sveltejs/kit'
import { marked } from 'marked'
import db from '$lib/server/db'
import { getAllPosts, countAllPosts, createPost, deletePost } from '@sole-seeker/social'
import type { PageServerLoad } from './$types'

marked.setOptions({ breaks: true })

const PAGE_SIZE = 20

export const load: PageServerLoad = async ({ url, locals }) => {
	const offset = Number(url.searchParams.get('offset') ?? 0)

	const raw = getAllPosts(db, PAGE_SIZE, offset)
	const total = countAllPosts(db)

	const posts = raw.map(post => ({
		...post,
		content_html: marked.parse(post.content) as string
	}))

	return { posts, total, offset, pageSize: PAGE_SIZE, user: locals.user }
}

export const actions = {
	create: async ({ request, locals }) => {
		if (!locals.user) return fail(401)
		const data = await request.formData()
		const content = (data.get('content') as string).trim()
		if (!content) return fail(400, { error: 'Post cannot be empty' })
		createPost(db, locals.user.username, content)
	},

	delete: async ({ request, locals }) => {
		if (!locals.user) return fail(401)
		const data = await request.formData()
		const id = Number(data.get('id'))
		deletePost(db, id, locals.user.username)
	}
}
