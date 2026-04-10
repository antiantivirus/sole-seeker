import { fail } from '@sveltejs/kit'
import { AVATAR_DIR } from '$env/static/private'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import db from '$lib/server/db'
import { getProfile, upsertProfile } from '@sole-seeker/social'
import { updateNavidromeDisplayName } from '$lib/server/navidrome-api'
import { processAvatar } from '$lib/server/image'

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/gif', 'image/webp'])

export const load = async ({ params, locals }) => {
	const { username } = params
	const isOwn = locals.user?.username === username

	upsertProfile(db, username, {})
	const profile = getProfile(db, username)!

	return { profile, isOwn }
}

export const actions = {
	updateProfile: async ({ request, locals, params, cookies }) => {
		if (locals.user?.username !== params.username) return fail(403)

		const data = await request.formData()
		const bio = data.get('bio') as string || undefined
		const display_name = data.get('display_name') as string || undefined

		const avatarFile = data.get('avatar') as File | null
		let avatar_url: string | undefined

		if (avatarFile && avatarFile.size > 0) {
			if (!ALLOWED_TYPES.has(avatarFile.type)) return fail(400, { error: 'Unsupported image type' })
			if (avatarFile.size > 1 * 1024 * 1024) return fail(400, { error: 'File too large (max 1 MB)' })

			const compressed = await processAvatar(Buffer.from(await avatarFile.arrayBuffer()))
			const filename = `${params.username}.jpg`
			await mkdir(AVATAR_DIR, { recursive: true })
			await writeFile(join(AVATAR_DIR, filename), compressed)
			avatar_url = filename
		}

		upsertProfile(db, params.username, { bio, display_name, avatar_url })

		if (display_name) {
			try {
				const { password } = JSON.parse(cookies.get('auth')!)
				await updateNavidromeDisplayName(params.username, password, display_name)
			} catch (e) {
				console.warn('[profile] Navidrome name sync failed:', e)
			}
		}
	}
}
