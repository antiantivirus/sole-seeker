import { AVATAR_DIR } from '$env/static/private'
import { error } from '@sveltejs/kit'
import { readFile } from 'fs/promises'
import { join, extname, basename } from 'path'

function mimeFromExt(ext: string): string {
	return { '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp' }[ext] ?? 'image/jpeg'
}

export const GET = async ({ params }) => {
	// Prevent path traversal
	const filename = basename(params.filename)
	const ext = extname(filename)

	try {
		const buf = await readFile(join(AVATAR_DIR, 'posts', filename))
		return new Response(buf, {
			headers: {
				'Content-Type': mimeFromExt(ext),
				'Cache-Control': 'public, max-age=31536000, immutable'
			}
		})
	} catch {
		error(404)
	}
}
