import { AVATAR_DIR } from '$env/static/private'
import { error } from '@sveltejs/kit'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { randomUUID } from 'crypto'
import { processPostImage } from '$lib/server/image'

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/gif', 'image/webp'])

export const POST = async ({ request, locals }) => {
	if (!locals.user) error(401)

	const form = await request.formData()
	const file = form.get('image') as File | null
	if (!file || file.size === 0) error(400, 'No file')
	if (!ALLOWED_TYPES.has(file.type)) error(400, 'Unsupported type')
	if (file.size > 10 * 1024 * 1024) error(400, 'Max 10 MB before compression')

	const compressed = await processPostImage(Buffer.from(await file.arrayBuffer()))
	const filename = randomUUID() + '.jpg'
	const dir = join(AVATAR_DIR, 'posts')
	await mkdir(dir, { recursive: true })
	await writeFile(join(dir, filename), compressed)

	return Response.json({ url: `/api/image/${filename}` })
}
