import type { Handle } from '@sveltejs/kit'

export const handle: Handle = async ({ event, resolve }) => {
	const cookie = event.cookies.get('auth')
	if (cookie) {
		try {
			const { username } = JSON.parse(cookie)
			event.locals.user = { username }
		} catch {
			event.cookies.delete('auth', { path: '/' })
		}
	} else {
		event.locals.user = null
	}
	return resolve(event)
}
