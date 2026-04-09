import { fail, redirect } from '@sveltejs/kit'
import { authenticate } from '@sole-seeker/subsonic'
import { NAVIDROME_URL } from '$env/static/private'
import { dev } from '$app/environment'

export const load = async ({ locals }) => {
	if (locals.user) redirect(302, '/')
}

export const actions = {
	default: async ({ request, cookies }) => {
		const data = await request.formData()
		const username = data.get('username') as string
		const password = data.get('password') as string

		if (!username || !password) {
			return fail(400, { error: 'Username and password are required' })
		}

		let token: string, salt: string
		try {
			const { createClient } = await import('@sole-seeker/subsonic')
			const client = createClient(NAVIDROME_URL, username, password)
			await authenticate(NAVIDROME_URL, username, password)
			const session = await client.navidromeSession()
			token = session.subsonicToken
			salt = session.subsonicSalt
		} catch (err) {
			console.error('[login] failed:', err)
			return fail(401, { error: 'Invalid credentials' })
		}

		cookies.set('auth', JSON.stringify({ username, password, token, salt }), {
			path: '/',
			httpOnly: true,
			secure: !dev,
			sameSite: 'lax',
			maxAge: 60 * 60 * 24 * 30
		})

		redirect(302, '/')
	}
}
