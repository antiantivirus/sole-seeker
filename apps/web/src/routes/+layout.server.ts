import { redirect } from '@sveltejs/kit'
import { NAVIDROME_URL } from '$env/static/private'
import { createClient } from '@sole-seeker/subsonic'
import { dev } from '$app/environment'

export const load = async ({ locals, url, cookies }) => {
	if (!locals.user && url.pathname !== '/login') {
		redirect(302, '/login')
	}

	if (!locals.user) return { user: null, streamAuth: null }

	let { username, password, token, salt } = JSON.parse(cookies.get('auth')!)

	// Old cookie format — fetch and persist token + salt
	if (!token || !salt) {
		const client = createClient(NAVIDROME_URL, username, password)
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

	return {
		user: locals.user,
		streamAuth: { url: NAVIDROME_URL, username, token, salt }
	}
}
