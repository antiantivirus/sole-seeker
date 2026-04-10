import { AVATAR_DIR } from '$env/static/private'
import { error } from '@sveltejs/kit'
import { readFile, writeFile, mkdir } from 'fs/promises'
import { join, extname } from 'path'
import db from '$lib/server/db'
import { getProfile, upsertProfile } from '@sole-seeker/social'
import { processAvatar } from '$lib/server/image'

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/gif', 'image/webp'])

function letterSvg(username: string): string {
	const letter = username[0].toUpperCase()
	// Pick a hue based on username for variety
	const hue = [...username].reduce((n, c) => n + c.charCodeAt(0), 0) % 360
	return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40">
		<rect width="40" height="40" fill="hsl(${hue},40%,50%)"/>
		<text x="20" y="27" text-anchor="middle" fill="white" font-size="20"
			font-family="system-ui,sans-serif" font-weight="600">${letter}</text>
	</svg>`
}

function mimeFromExt(ext: string): string {
	return { '.png': 'image/png', '.gif': 'image/gif', '.webp': 'image/webp' }[ext] ?? 'image/jpeg'
}

export const GET = async ({ params }) => {
	const { username } = params

	const profile = getProfile(db, username)

	// Local file stored from a previous upload
	if (profile?.avatar_url && !profile.avatar_url.startsWith('http')) {
		try {
			const buf = await readFile(join(AVATAR_DIR, profile.avatar_url))
			const ext = extname(profile.avatar_url)
			return new Response(buf, {
				headers: {
					'Content-Type': mimeFromExt(ext),
					'Cache-Control': 'no-cache'
				}
			})
		} catch {
			// File missing — fall through to letter SVG
		}
	}

	// External URL — redirect
	if (profile?.avatar_url?.startsWith('http')) {
		return new Response(null, {
			status: 302,
			headers: { Location: profile.avatar_url }
		})
	}

	// Default: generated letter SVG
	return new Response(letterSvg(username), {
		headers: {
			'Content-Type': 'image/svg+xml',
			'Cache-Control': 'public, max-age=300'
		}
	})
}

export const POST = async ({ params, request, locals }) => {
	if (locals.user?.username !== params.username) error(403)

	const form = await request.formData()
	const file = form.get('avatar') as File | null
	if (!file || file.size === 0) error(400, 'No file provided')
	if (!ALLOWED_TYPES.has(file.type)) error(400, 'Unsupported image type')
	if (file.size > 1 * 1024 * 1024) error(400, 'File too large (max 1 MB)')

	// Always save as JPEG after resizing to 300×300
	const filename = `${params.username}.jpg`
	const compressed = await processAvatar(Buffer.from(await file.arrayBuffer()))

	await mkdir(AVATAR_DIR, { recursive: true })
	await writeFile(join(AVATAR_DIR, filename), compressed)

	upsertProfile(db, params.username, { avatar_url: filename })

	return new Response(null, { status: 204 })
}
