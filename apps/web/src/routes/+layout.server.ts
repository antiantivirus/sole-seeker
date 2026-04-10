import { redirect } from '@sveltejs/kit'
import { NAVIDROME_URL } from '$env/static/private'
import { createClient } from '@sole-seeker/subsonic'
import { dev } from '$app/environment'
import db from '$lib/server/db'
import { getProfile, upsertProfile } from '@sole-seeker/social'
import type { LayoutServerLoad } from './$types'

export const load: LayoutServerLoad = async ({ locals, url, cookies }) => {
	if (!locals.user && url.pathname !== '/login') {
		redirect(302, '/login')
	}

	if (!locals.user) return { user: null, streamAuth: null }

	let { username, password, token, salt } = JSON.parse(cookies.get('auth')!)

	const client = createClient(NAVIDROME_URL, username, password)

	// Old cookie format — fetch and persist token + salt
	if (!token || !salt) {
		const session = await client.navidromeSession()
		token = session.subsonicToken
		salt = session.subsonicSalt
		cookies.set('auth', JSON.stringify({ username, password, token, salt }), {
			path: '/',
			httpOnly: true,
			secure: !dev,
			sameSite: 'lax',
			maxAge: 60 * 60 * 24 * 30
		})
	}

	upsertProfile(db, username, {})
	const profile = getProfile(db, username)!

	return {
		user: locals.user,
		displayName: profile.display_name || username,
		avatarVersion: profile.avatar_url ?? '0',
		streamAuth: { url: NAVIDROME_URL, username, token, salt }
	}
}
